// Temporary protected preview route. Not included in the release commit.
const {JWT}=require('google-auth-library');
const {storage,RANKING_PATH,PLAYERS_PATH}=require('./_lib/storage');
const {migrateRows,resolveInterpretation}=require('./_lib/data');
const blob=require('@vercel/blob');
async function readSheet(range){
  const jwt=new JWT({email:process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,key:process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g,'\n'),scopes:['https://www.googleapis.com/auth/spreadsheets.readonly']});
  const {token}=await jwt.getAccessToken();
  const response=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(process.env.GOOGLE_SHEET_ID)+'/values/'+encodeURIComponent(range)+'?valueRenderOption=UNFORMATTED_VALUE',{headers:{Authorization:'Bearer '+token}});
  if(!response.ok)throw new Error('source-read-'+response.status);
  return (await response.json()).values||[];
}
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','private, no-store');
  if(req.method!=='GET'||process.env.VERCEL_ENV!=='preview'||process.env.VERCEL_GIT_COMMIT_REF!=='ranking-json-migration-v189')return res.status(404).json({error:'Not found'});
  let step="source";
  try{
    const [gameRows,playerRows]=await Promise.all([readSheet('partidas!A1:O850'),readSheet('jogadoras!A1:C1000')]);
    const {ranking,jogadoras}=migrateRows(gameRows,playerRows);
    if(ranking.partidas.length!==21||jogadoras.jogadoras.length!==6)throw new Error('unexpected-source-count');
    const historical=gameRows.slice(1).filter(r=>r[0]);
    if(!ranking.partidas.every((p,i)=>resolveInterpretation(p)===String(historical[i][13]||'') && p.createdAt===String(historical[i][1]||'')))throw new Error('migration-value-mismatch');
    step="readback";
    const store=storage();
    for(const [path,kind,expected] of [[RANKING_PATH,'partidas',ranking],[PLAYERS_PATH,'jogadoras',jogadoras]]){
      let existing=await store.read(path,kind,{missing:true});
      if(!existing){
        await store.create(path,expected);
        existing=await store.read(path,kind);
      }
      if(JSON.stringify(existing.data)!==JSON.stringify(expected)) throw new Error('existing-storage-mismatch');
    }
    step="conditional-read";
    const existing=await store.readForWrite(RANKING_PATH,'partidas');
    const players=await store.readForWrite(PLAYERS_PATH,'jogadoras');
    if(players.etag===existing.etag)throw new Error("same-etag");
    // Real CAS test uses the same bytes, never a fabricated game.
    step='conditional-reject';
    let rejected=false;
    try{await blob.put(RANKING_PATH,JSON.stringify(existing.data),{access:'private',allowOverwrite:true,ifMatch:players.etag,contentType:'application/json'});}
    catch(err){if((blob.BlobPreconditionFailedError && err instanceof blob.BlobPreconditionFailedError) || err.name==='BlobPreconditionFailedError')rejected=true;else throw err;}
    if(!rejected)throw new Error('conditional-write-not-enforced');
    step='conditional-accept';
    await blob.put(RANKING_PATH,JSON.stringify(existing.data),{access:'private',allowOverwrite:true,ifMatch:existing.etag,contentType:'application/json'});
    step='final-read';
    const confirmed=await store.read(RANKING_PATH,'partidas');
    if(JSON.stringify(confirmed.data)!==JSON.stringify(ranking))throw new Error('readback-mismatch');
    return res.status(200).json({migrated:true,games:ranking.partidas.length,players:jogadoras.jogadoras.length,active:jogadoras.jogadoras.filter(p=>p.active).length,referenced:ranking.partidas.filter(p=>p.interpretationId).length,legacy:ranking.partidas.filter(p=>p.legacyInterpretation).length,conditionalWrites:true,verified:true});
  }catch(err){console.error('[Path of Sanira migration]',{name:err.name,step,constructor:err.constructor?.name,code:err.code,status:err.statusCode,message:['unexpected-source-count','migration-value-mismatch','existing-storage-mismatch','conditional-write-not-enforced','readback-mismatch'].includes(err.message)?err.message:'storage-or-source-error'});return res.status(500).json({migrated:false,stage:step,errorType:err.name});}
};
