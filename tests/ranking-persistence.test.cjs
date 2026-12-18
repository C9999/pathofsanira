const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const user = { sub: 'test-sub', email: 'test@example.com', name: 'Test' };
const headers = Array.from({length: 15}, (_, i) => 'header' + i);
const rows = [
  headers,
  ['old-utc', '2026-12-11T01:39:21.048Z', user.sub, user.email, user.name, 80, 60000, 1, 8, '["#F28C28"]', 'A Força'],
  ['old-local', '2026-12-10T22:39:21.048-03:00', user.sub, user.email, user.name, 100, 70000, 1, 10, 'null']
];
const entry = { id: 'new-test-game-001', score: 150, elapsedMs: 100000, level: 1, dreams: 15, cards: ['#F28C28', '#5FCFE0', '#A78BDB'], interpretation: 'Teste', interpretationSource: 'JSON' };
const source = name => readFileSync(join(__dirname, '..', name), 'utf8');
function handler(name, mock) {
  const module = { exports: {} };
  runInNewContext(source(name), { module, require: () => mock, console: { warn() {} } }, { filename: name });
  return module.exports;
}
function response() {
  return { code: 0, data: null, setHeader() {}, status(code) { this.code = code; return this; }, json(data) { this.data = data; return this; } };
}
function mockSheets({ failFormatting = false, existing = rows } = {}) {
  const calls = [];
  return {
    calls,
    authorizePlayer: async () => user,
    sheetsRequest: async (range, options = {}) => {
      calls.push({ range, ...options });
      if (options.append) return { updates: { updatedRange: 'partidas!A4:O4' } };
      if (options.method === 'PUT') return {};
      return { values: range.endsWith('A1:O1') ? [headers] : existing };
    },
    getSheetId: async () => { if (failFormatting) throw new Error('Formatting unavailable'); return 1; },
    sheetsBatchUpdate: async () => {},
    sendError: (res, error) => res.status(500).json({ error: error.message })
  };
}
test('POST appends a UTC timestamp without rewriting old timestamps', async () => {
  const mock = mockSheets();
  const res = response();
  await handler('api/partidas.js', mock)({ method: 'POST', body: { credential: 'fake', partida: entry } }, res);
  assert.equal(res.code, 201);
  assert.equal(res.data.saved, true);
  const append = mock.calls.filter(call => call.append);
  assert.equal(append.length, 1);
  assert.equal(append[0].range, 'partidas!A3:O');
  assert.equal(append[0].insertDataOption, 'OVERWRITE');
  assert.match(append[0].body.values[0][1], /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
  assert.equal(mock.calls.filter(call => call.range.startsWith('partidas!B') && call.method === 'PUT').length, 0);
});
test('POST confirms a saved game even if formatting fails', async () => {
  const mock = mockSheets({ failFormatting: true });
  const res = response();
  await handler('api/partidas.js', mock)({ method: 'POST', body: { credential: 'fake', partida: entry } }, res);
  assert.equal(res.code, 201);
  assert.equal(res.data.saved, true);
  assert.equal(res.data.colorsFormatted, false);
  assert.equal(mock.calls.filter(call => call.append).length, 1);
});
test('POST prevents repeated sequential registration of the same id', async () => {
  const mock = mockSheets({ existing: [...rows, [entry.id]] });
  const res = response();
  await handler('api/partidas.js', mock)({ method: 'POST', body: { credential: 'fake', partida: entry } }, res);
  assert.equal(res.code, 200);
  assert.equal(res.data.duplicate, true);
  assert.equal(mock.calls.filter(call => call.append).length, 0);
});
test('GET returns both UTC and local historical rows even with malformed card data', async () => {
  const mock = mockSheets();
  const res = response();
  await handler('api/ranking.js', mock)({ method: 'GET', headers: { authorization: 'Bearer fake' } }, res);
  assert.equal(res.code, 200);
  assert.equal(res.data.partidas.length, 2);
  assert.equal(res.data.partidas[0].id, 'old-local');
  assert.equal(res.data.partidas[0].createdAt, rows[2][1]);
  assert.equal(res.data.partidas[1].createdAt, rows[1][1]);
  assert.equal(res.data.rankingSecreto.length, 1);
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

test('Sheets helper uses OVERWRITE and inspects protections on a 403 without retrying a write', async () => {
  const module = { exports: {} };
  const calls = [], warnings = [];
  class JWT { async getAccessToken() { return { token: 'fake-token' }; } }
  const process = { env: { GOOGLE_CLIENT_ID: 'fake', GOOGLE_SERVICE_ACCOUNT_EMAIL: 'service@example.com', GOOGLE_PRIVATE_KEY: 'fake', GOOGLE_SHEET_ID: 'fake-sheet' } };
  const fetch = async (url, options) => {
    calls.push({ url, method: options.method || 'GET' });
    return calls.length === 1
      ? { ok: false, status: 403, json: async () => ({ error: { message: 'Permission denied' } }) }
      : { ok: true, status: 200, json: async () => ({ sheets: [{ properties: { title: 'partidas' }, protectedRanges: [{ protectedRangeId: 12, range: { sheetId: 0 }, requestingUserCanEdit: false }] }] }) };
  };
  runInNewContext(source('api/_lib/google.js'), { module, require: () => ({ JWT, OAuth2Client: class {} }), process, fetch, AbortSignal, console: { warn: (...args) => warnings.push(args) } });
  await assert.rejects(module.exports.sheetsRequest('partidas!A3:O', { method: 'POST', append: true, insertDataOption: 'OVERWRITE', body: { values: [['test']] } }), /Permission denied/);
  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /insertDataOption=OVERWRITE/);
  assert.equal(calls[1].method, 'GET');
  assert.match(decodeURIComponent(calls[1].url), /protectedRanges/);
  assert.equal(warnings[1][1].protectedRanges[0].requestingUserCanEdit, false);
  assert.equal(JSON.stringify(warnings).includes('fake-token'), false);
});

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
