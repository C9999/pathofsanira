const RANKING_PATH='ranking.json';
const PLAYERS_PATH='jogadoras.json';
const unavailable=()=>Object.assign(new Error('Armazenamento do jogo indisponível.'),{statusCode:503});
function createStorage(blob) {
  async function read(path,kind,{missing=false}={}) {
    const result=await blob.get(path,{access:'private',useCache:false});
    if (!result) { if(missing)return null; throw unavailable(); }
    if (result.statusCode!==200 || !result.stream || !result.blob?.etag) throw unavailable();
    const data=JSON.parse(await new Response(result.stream).text());
    if (data.schemaVersion!==1 || !Array.isArray(data[kind])) throw unavailable();
    return {data,etag:result.blob.etag};
  }
  // Obtain a mutation ETag from the authoritative metadata API; a GET response may
  // provide a delivery ETag rather than the write precondition. Surround the origin
  // read with metadata checks to avoid pairing old bytes with a newer version.
  async function readForWrite(path,kind) {
    for(let attempt=0;attempt<6;attempt++){
      const before=await blob.head(path);
      const result=await read(path,kind);
      const after=await blob.head(path);
      if(before.etag && before.etag===after.etag) return {...result,etag:after.etag};
    }
    throw unavailable();
  }
  async function create(path,data) {
    return blob.put(path,JSON.stringify(data),{access:'private',addRandomSuffix:false,allowOverwrite:false,contentType:'application/json'});
  }
  async function append(record) {
    for(let attempt=0;attempt<6;attempt++){
      const {data,etag}=await readForWrite(RANKING_PATH,'partidas');
      const found=data.partidas.find(p=>p.id===record.id);
      if(found) {
        if(found.playerId!==record.playerId) throw Object.assign(new Error('Identificador da partida já utilizado.'),{statusCode:409});
        return {saved:true,duplicate:true};
      }
      try {
        await blob.put(RANKING_PATH,JSON.stringify({...data,partidas:[...data.partidas,record]}),{access:'private',addRandomSuffix:false,allowOverwrite:true,ifMatch:etag,contentType:'application/json'});
        return {saved:true,duplicate:false};
      } catch(error) {
        if (!(blob.BlobPreconditionFailedError && error instanceof blob.BlobPreconditionFailedError) && error.name!=='BlobPreconditionFailedError') throw error;
        await new Promise(r=>setTimeout(r,20+Math.random()*40*(attempt+1)));
      }
    }
    throw Object.assign(new Error('Conflito temporário de gravação. Tente novamente.'),{statusCode:503});
  }
  return {read,readForWrite,create,append};
}
let cached;
function storage(){return cached ||= createStorage(require('@vercel/blob'));}
module.exports={storage,createStorage,RANKING_PATH,PLAYERS_PATH};
