const { createHash } = require('node:crypto');
const catalogue = require('../../data/interpretacoes-tarot.json');

const COLORS = { louco:'#5FCFE0', mago:'#A78BDB', sacer:'#6CC38A', imper:'#F28FB1', carro:'#3FBFA8', forca:'#F28C28', eremita:'#5B8DEF', roda:'#B5D96B', morte:'#D95FD0', torre:'#E8604C', lua:'#E6E9F0', sol:'#F3C74F' };
const IDS = Object.fromEntries(Object.entries(COLORS).map(([id,color])=>[color,id]));
const normalizeEmail = email => String(email || '').trim().toLowerCase();
const playerId = email => createHash('sha256').update(normalizeEmail(email)).digest('hex');
const cardIds = cards => cards.map(c => IDS[String(c).trim().toUpperCase()] || String(c).trim());
const cardColors = cards => cards.map(c=>COLORS[c] || c);
const cardNames = cards => cards.map(c=>catalogue.cartas[c] || c);
const versionFor = version => String(catalogue.versao) === String(version) ? catalogue : catalogue.versoesAnteriores?.[String(version)];
function combinationKey(cards, data = catalogue) {
  const order = Object.keys(data.cartas);
  return [...cards].sort((a,b)=>order.indexOf(a)-order.indexOf(b)).join('_');
}
function lookupInterpretation(id, version) {
  const data = versionFor(version);
  if (!data || typeof id !== 'string') return '';
  const split = id.lastIndexOf('_');
  const key = id.slice(0, split), style = id.slice(split+1);
  const index = data.estilos.indexOf(style);
  return index < 0 ? '' : data.combinacoes[key]?.mensagens?.[index] || '';
}
function interpretationFields(cards, text, source, explicitId, explicitVersion) {
  const value = String(text || '').trim();
  // Do not change or reselect an interpretation when reading historical results.
  if (explicitId || explicitVersion) {
    const data = versionFor(explicitVersion);
    const match = lookupInterpretation(explicitId, explicitVersion);
    if (!data || !match || explicitId.slice(0,explicitId.lastIndexOf('_')) !== combinationKey(cards,data) || (value && value !== match)) {
      const error = new Error('A referência da interpretação é inválida.');
      error.statusCode = 400; throw error;
    }
    return { interpretationId: explicitId, interpretationVersion: String(explicitVersion), interpretationSource: source || 'JSON' };
  }
  const key = combinationKey(cards);
  const index = catalogue.combinacoes[key]?.mensagens?.indexOf(value) ?? -1;
  if (value && index >= 0 && source === 'JSON') return { interpretationId: key+'_'+catalogue.estilos[index], interpretationVersion: String(catalogue.versao), interpretationSource: 'JSON' };
  // Legacy and fallback texts which cannot be resolved in the catalogue must be kept verbatim.
  return { ...(value ? { legacyInterpretation: value } : {}), ...(source ? { interpretationSource: source } : {}) };
}
function resolveInterpretation(record) {
  if (record.interpretationId) return lookupInterpretation(record.interpretationId, record.interpretationVersion);
  return record.legacyInterpretation || '';
}
function migrateRows(partidasRows, jogadorasRows) {
  const players = jogadorasRows.slice(1).filter(r=>normalizeEmail(r[0])).map(r=>({ id:playerId(r[0]),email:normalizeEmail(r[0]),name:String(r[1]||''),active:String(r[2]).toUpperCase()==='TRUE' }));
  const games = partidasRows.slice(1).filter(r=>r[0]).map(row=>{
    let rawCards; try { rawCards=JSON.parse(String(row[9]||'[]')); } catch { rawCards=[]; }
    const cards = cardIds(Array.isArray(rawCards)?rawCards:[]);
    return { id:String(row[0]), createdAt:String(row[1]||''), playerId:playerId(row[3]), googleSub:String(row[2]||''), name:String(row[4]||'Jogadora'),
      score:Number(row[5])||0, elapsedMs:Number(row[6])||0, level:Number(row[7])||1, dreams:Number(row[8])||0, cards,
      ...([10,11,12].some((col,i)=>String(row[col]||'') !== (cardNames(cards)[i]||'')) ? {legacyCardNames:[10,11,12].map(col=>String(row[col]||''))} : {}),
      ...interpretationFields(cards,row[13],String(row[14]||'').trim().toUpperCase())
    };
  });
  if (new Set(players.map(p=>p.id)).size!==players.length || new Set(games.map(g=>g.id)).size!==games.length) throw new Error('Identificadores duplicados na origem.');
  return {ranking:{schemaVersion:1,partidas:games},jogadoras:{schemaVersion:1,jogadoras:players}};
}
function publicGame(game,user) {
  const isOwn=game.playerId===user.playerId;
  return { id:game.id, createdAt:game.createdAt, name:game.name, score:game.score, elapsedMs:game.elapsedMs, level:game.level,dreams:game.dreams,
    cards:cardColors(game.cards),cardNames:game.legacyCardNames || cardNames(game.cards),isOwn,interpretation:isOwn?resolveInterpretation(game):'' };
}
function rankings(records,user) {
  const partidas=records.map(game=>publicGame(game,user)).sort((a,b)=>(b.score-a.score)||(b.elapsedMs-a.elapsedMs));
  const rankingSecreto=partidas.filter(p=>!p.cards.some(c=>String(c).toUpperCase()===COLORS.forca) && !p.cardNames.some(n=>String(n).trim().toLowerCase()==='a força'));
  return {partidas,rankingSecreto};
}
module.exports={catalogue,COLORS,playerId,normalizeEmail,cardIds,cardColors,cardNames,combinationKey,lookupInterpretation,interpretationFields,resolveInterpretation,migrateRows,rankings};
