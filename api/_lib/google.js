const { OAuth2Client } = require('google-auth-library');
const {playerId,normalizeEmail}=require('./data');
const {storage,PLAYERS_PATH}=require('./storage');

async function verifyGoogleCredential(credential) {
  if (!process.env.GOOGLE_CLIENT_ID) throw Object.assign(new Error('Login Google não configurado.'),{statusCode:503});
  if (typeof credential !== 'string' || !credential) throw Object.assign(new Error('Faça login com sua conta Google.'),{statusCode:401});
  let payload;
  try {
    const ticket=await new OAuth2Client(process.env.GOOGLE_CLIENT_ID).verifyIdToken({idToken:credential,audience:process.env.GOOGLE_CLIENT_ID});
    payload=ticket.getPayload();
  }catch(_){throw Object.assign(new Error('Não foi possível confirmar sua conta Google.'),{statusCode:401});}
  if(!payload?.sub || !payload.email || payload.email_verified!==true || !['accounts.google.com','https://accounts.google.com'].includes(payload.iss)) throw Object.assign(new Error('Não foi possível confirmar sua conta Google.'),{statusCode:401});
  return {sub:payload.sub,email:normalizeEmail(payload.email),name:payload.name || payload.given_name || payload.email.split('@')[0]};
}
async function authorizePlayer(credential) {
  const user=await verifyGoogleCredential(credential);
  const {data}=await storage().read(PLAYERS_PATH,'jogadoras');
  if(data.jogadoras.length>50) throw Object.assign(new Error('O cadastro ultrapassou o limite de 50 jogadoras. Procure a administração.'),{statusCode:503});
  const player=data.jogadoras.find(p=>p.active===true && normalizeEmail(p.email)===user.email && p.id===playerId(user.email));
  if(!player) throw Object.assign(new Error('Este e-mail não está autorizado a acessar o Path of Sanira.'),{statusCode:403});
  return {...user,playerId:player.id,name:String(player.name||user.name).trim()};
}
function sendError(res,error) {
  const status=error.statusCode>=400 && error.statusCode<=599?error.statusCode:500;
  if(status>=500) console.error('[Path of Sanira API]',{name:error.name,status});
  return res.status(status).json({error:status>=500?'Não foi possível concluir a operação. Tente novamente.':error.message});
}
module.exports={authorizePlayer,verifyGoogleCredential,sendError};
