const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { createStorage } = require('../api/_lib/storage');
const { catalogue, playerId, interpretationFields, resolveInterpretation, migrateRows, rankings } = require('../api/_lib/data');
const source = name => readFileSync(join(__dirname, '..', name), 'utf8');
const entry = { id:'new-test-game-001', score:150, elapsedMs:100000, level:1, dreams:15, cards:['#F28C28','#5FCFE0','#A78BDB'] };
class BlobPreconditionFailedError extends Error {}
function mockBlob(initial) {
  let data=initial, version=0, writes=0;
  return {BlobPreconditionFailedError, writes:()=>writes, current:()=>data,
    head:async()=>({etag:String(version)}),
    get:async()=>data===null?null:{statusCode:200,stream:new Response(JSON.stringify(data)).body,blob:{etag:String(version)}},
    put:async(path,body,options)=>{
      if(options.ifMatch!==String(version)) throw new BlobPreconditionFailedError();
      data=JSON.parse(body);version++;writes++;
    }
  };
}
const owner={playerId:playerId('owner@example.com')};
const another={playerId:playerId('another@example.com')};
const cards=['louco','mago','sacer'];
const text=catalogue.combinacoes.louco_mago_sacer.mensagens[2];
const record={...entry,playerId:owner.playerId,createdAt:'2026-12-18T15:00:00Z',name:'Teste',cards,...interpretationFields(cards,text,'JSON','louco_mago_sacer_reflexao','2.1')};
test('new records store a versioned catalogue reference, not repeated text',()=>{
  assert.equal(record.interpretationId,'louco_mago_sacer_reflexao');
  assert.equal(record.legacyInterpretation,undefined);
  assert.equal(resolveInterpretation(record),text);
  assert.throws(()=>interpretationFields(cards,'wrong','JSON','louco_mago_sacer_reflexao','2.1'),/inválida/);
});
test('historical records preserve exact dates, text, names, scores and unmatched interpretations',()=>{
  const email='owner@example.com',date='2026-12-12T23:42:21.375-03:00';
  const rows=[['ID'],['old-game',date,'sub',email,'Teste',135,1234,2,10,JSON.stringify(['#5FCFE0','#A78BDB','#6CC38A']),'O Louco','O Mago','A Sacerdotisa',text,'JSON'],['old-other',date,'sub',email,'Teste',30,2222,1,0,JSON.stringify(['#5FCFE0','#A78BDB','#6CC38A']),'O Louco','O Mago','A Sacerdotisa','Texto antigo','JSON']];
  const migrated=migrateRows(rows,[['Email'],[email,'Teste',true],['inactive@example.com','Inativa',false]]);
  assert.equal(migrated.ranking.partidas.length,2);
  assert.equal(migrated.ranking.partidas[0].createdAt,date);
  assert.equal(migrated.ranking.partidas[0].score,135);
  assert.equal(resolveInterpretation(migrated.ranking.partidas[0]),text);
  assert.equal(resolveInterpretation(migrated.ranking.partidas[1]),'Texto antigo');
  assert.equal(migrated.jogadoras.jogadoras[1].active,false);
});
test('concurrent writes preserve both distinct results',async()=>{
  const blob=mockBlob({schemaVersion:1,partidas:[]}),store=createStorage(blob);
  await Promise.all([store.append(record),store.append({...record,id:'new-test-game-002'})]);
  assert.equal(blob.current().partidas.length,2);
  assert.equal(blob.writes(),2);
});
test('concurrent retries with same ID never create duplicates',async()=>{
  const blob=mockBlob({schemaVersion:1,partidas:[]}),store=createStorage(blob);
  const outcomes=await Promise.all([store.append(record),store.append(record)]);
  assert.equal(blob.current().partidas.length,1); assert.equal(blob.writes(),1);
  assert.equal(outcomes.filter(r=>r.duplicate).length,1);
  await assert.rejects(store.append({...record,playerId:another.playerId}),/utilizado/);
});
test('missing ranking fails closed instead of creating a blank history',async()=>{
  const blob=mockBlob(null),store=createStorage(blob);
  await assert.rejects(store.append(record),/indisponível/);assert.equal(blob.writes(),0);
});
test('rankings preserve general/secret behavior and do not expose other player interpretations or identifiers',()=>{
  const force={...record,id:'force',cards:['forca','mago','sacer'],score:1000};
  const ours=rankings([record,force],owner);
  assert.equal(ours.partidas[0].id,'force');assert.equal(ours.rankingSecreto.length,1);
  assert.equal(ours.rankingSecreto[0].interpretation,text);
  const privateView=rankings([record],another).partidas[0];
  assert.equal(privateView.isOwn,false);assert.equal(privateView.interpretation,'');
  assert.equal(privateView.playerId,undefined);assert.equal(privateView.googleSub,undefined);
});
for (const filename of ['index.html', 'beta.html']) {
  test(filename + ': reads ranking when POST fails and shows failed confirmation', async () => {
    const block = source(filename).match(/const loadRanking=async\(\)=>\{([\s\S]*?)\n \};/);
    assert.ok(block);
    const calls = [];
    const apiRequest = async url => {
      calls.push(url);
      if (url === '/api/partidas') throw new Error('Falha simulada');
      return { partidas: [{ id: 'old' }], rankingSecreto: [] };
    };
    const run = new Function('apiRequest', 'entry', 'googleCredential', 'return (async()=>{let ranking=[],rankingSecret=[],rankingError="",saveMessage="",savedConfirmed=false;' + block[1] + ';return {ranking,rankingSecret,rankingError,saveMessage};})()');
    const result = await run(apiRequest, entry, 'fake');
    assert.deepEqual(calls, ['/api/partidas', '/api/ranking']);
    assert.equal(result.ranking[0].id, 'old');
    assert.match(result.saveMessage, /Não foi possível confirmar/);
    assert.equal(result.rankingError, '');
  });
  test(filename + ': distinguishes failed ranking read from successful save', async () => {
    const block = source(filename).match(/const loadRanking=async\(\)=>\{([\s\S]*?)\n \};/);
    const apiRequest = async url => { if (url === '/api/partidas') return { saved: true }; throw new Error('Falha simulada'); };
    const run = new Function('apiRequest', 'entry', 'googleCredential', 'return (async()=>{let ranking=[],rankingSecret=[],rankingError="",saveMessage="",savedConfirmed=false;' + block[1] + ';return {ranking,rankingSecret,rankingError,saveMessage};})()');
    const result = await run(apiRequest, entry, 'fake');
    assert.match(result.saveMessage, /Partida registrada/);
    assert.match(result.rankingError, /Não foi possível consultar/);
  });
}

for (const filename of ['index.html', 'beta.html']) {
  test(filename + ': retry sends the same game ID without replaying', async () => {
    const html = source(filename);
    assert.match(html, /id="retrySave"/);
    assert.match(html, /rankingLoadPromise=loadRanking\(\);await showRanking\(\)/);
    const block = html.match(/const loadRanking=async\(\)=>\{([\s\S]*?)\n \};/);
    const posted = [];
    const apiRequest = async (url, options) => {
      if (url === '/api/partidas') {
        posted.push(JSON.parse(options.body).partida.id);
        if (posted.length === 1) throw new Error('403');
        return { saved: true };
      }
      return { partidas: posted.length === 1 ? [] : [{ id: entry.id }], rankingSecreto: [] };
    };
    const run = new Function('apiRequest', 'entry', 'googleCredential', 'return (async()=>{let ranking=[],rankingSecret=[],rankingError="",saveMessage="",savedConfirmed=false;const sync=async()=>{' + block[1] + '};await sync();const first=savedConfirmed;await sync();return { first, savedConfirmed, saveMessage };})()');
    const result = await run(apiRequest, entry, 'fake');
    assert.deepEqual(posted, [entry.id, entry.id]);
    assert.equal(result.first, false);
    assert.equal(result.savedConfirmed, true);
  });
}
