const {authorizePlayer,sendError}=require('./_lib/google');
const {storage,RANKING_PATH}=require('./_lib/storage');
const {rankings}=require('./_lib/data');
module.exports=async function handler(req,res){
  if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Método não permitido.'});}
  res.setHeader('Cache-Control','private, no-store');
  try{
    const user=await authorizePlayer(String(req.headers.authorization||'').replace(/^Bearer\s+/i,''));
    const {data}=await storage().read(RANKING_PATH,'partidas');
    return res.status(200).json(rankings(data.partidas,user));
  }catch(error){return sendError(res,error);}
};
