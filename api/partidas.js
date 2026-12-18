const {authorizePlayer,sendError}=require('./_lib/google');
const {storage}=require('./_lib/storage');
const {cardIds,interpretationFields}=require('./_lib/data');
module.exports=async function handler(req,res){
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Método não permitido.'});}
  res.setHeader('Cache-Control','private, no-store');
  try{
    const user=await authorizePlayer(req.body?.credential);
    const p=req.body?.partida||{};
    const id=String(p.id||''),score=Number(p.score),elapsedMs=Number(p.elapsedMs),level=Number(p.level),dreams=Number(p.dreams);
    const rawCards=Array.isArray(p.cards)?p.cards:[];
    if(!/^[a-zA-Z0-9_-]{12,100}$/.test(id)||!Number.isSafeInteger(score)||score<0||!Number.isSafeInteger(elapsedMs)||elapsedMs<0||!Number.isSafeInteger(level)||level<1||!Number.isSafeInteger(dreams)||dreams<0||rawCards.length>20||rawCards.some(c=>typeof c!=='string'||c.length>80)) return res.status(400).json({error:'Os dados da partida são inválidos.'});
    const text=String(p.interpretation||'').trim(),source=String(p.interpretationSource||'').trim().toUpperCase();
    if(text.length>3000||(source&&!['JSON','IA'].includes(source))||(text&&!source)|| (p.interpretationId && typeof p.interpretationId!=='string') || (p.interpretationVersion && typeof p.interpretationVersion!=='string'))return res.status(400).json({error:'A interpretação ou sua fonte são inválidas.'});
    const cards=cardIds(rawCards);
    const record={id,createdAt:new Date().toISOString(),playerId:user.playerId,googleSub:user.sub,name:user.name,score,elapsedMs,level,dreams,cards,...interpretationFields(cards,text,source,p.interpretationId,p.interpretationVersion)};
    const result=await storage().append(record);
    return res.status(result.duplicate?200:201).json(result);
  }catch(error){return sendError(res,error);}
};
