// Smoke test: playback.resolve GD netease failure -> cross-source fallback
import {readFileSync} from 'fs';
import vm from 'vm';

const script = readFileSync(new URL('./pkg/index.js', import.meta.url), 'utf8');
const OPS = new Map();
function gdHost(url) {
  const u = new URL(url);
  const q = u.searchParams;
  if (q.get('types') === 'url') {
    const source = q.get('source');
    if (source === 'netease') return mode === 'netease-ok' ? {code: 200, url: 'https://cdn.example.com/netease/' + q.get('id') + '.mp3', br: Number(q.get('br')), size: 5200} : {code: -1, url: null};
    return {code: 200, url: 'https://cdn.example.com/' + source + '/' + q.get('id') + '.mp3', br: Number(q.get('br')), size: 5200};
  }
  if (q.get('types') === 'search') {
    if (mode === 'all-fail') return [];
    if (q.get('source') === 'kuwo') return [
      {id: '999', name: 'whatever else', artist: 'nobody'},
      {id: '2287440', name: '告白气球 (Live)', artist: '周杰伦 / others'},
      {id: '2287441', name: '告白气球', artist: '周杰伦'},
    ];
    return [];
  }
  throw new Error('unexpected ' + url);
}
const netease = (path, body) => {
  if (path.startsWith('/api/v3/song/detail')) return {code: 200, songs: [{name: '告白气球', ar: [{id: 1, name: '周杰伦'}], dt: 215000}]};
  throw new Error('unexpected ' + path);
};
let requests = 0;
let mode = process.env.GD_MODE || 'fallback';
async function run() {
  const sandbox = {console, JSON, Date, Math, URL, Number, String, Array, Object, RegExp, Error};
  vm.createContext(sandbox);
  vm.runInContext(script + '\n;globalThis.__p = sourcePlugin;', sandbox, {timeout: 5000});
  const p = sandbox.__p;
  const storage = {};
  const context = {
    readOnlyStorage: true,
    config: {},
    secureRandomBase64: 'A'.repeat(256 * 4 / 3 | 0) + '==', // >= 80 raw bytes
    storage,
    fetch: null,
  };
  const ctx = new Proxy(context, {
    get(t, k) {
      if (k === 'device') return {installationId: 'smoke-test-device', model: 'test', brand: 'test', osVersion: '16'};
      if (k === 'secureRandomBase64') return t.secureRandomBase64;
      if (k === 'readOnlyStorage') return true;
      if (k === 'storage') return t.storage;
      if (k === 'config') return t.config;
      return undefined;
    }
  });
  // Host protocol: envelope {request} | {hostEffect, continuation} | {result, storage?}
  let params = {trackId: '186016', quality: 'exhigh'};
  let state = null, op = 'playback.resolve', response = null, hops = 0, continues = 0, pending = false;
  while (true) {
    hops++;
    if (hops > 60) throw new Error('too many hops');
    const envelope = pending ? p.onResponse(op, response, state, ctx) : p[op](params, ctx);
    pending = false;
    console.error('hop', hops, JSON.stringify(envelope).slice(0,200));
    if (envelope && envelope.request) {
      requests++;
      const r = envelope.request;
      if (r.sdk === 'netease.transport') {
        const path = new URL(r.url).pathname;
        response = {status: 200, body: JSON.stringify(netease(path, r.body))};
      } else {
        response = {status: 200, body: JSON.stringify(gdHost(r.url))};
      }
      state = envelope.state;
      pending = true;
      continue;
    }
    if (envelope && envelope.hostEffect && envelope.hostEffect.type === 'source.continue') {
      continues++;
      params = {$continuation: {state: envelope.continuation, effect: {ok: true}, token: 'tok'}};
      state = null; response = null;
      continue;
    }
    if (envelope && envelope.error) {
      console.log('ERROR envelope (expected for all-fail):', envelope.error);
      console.log('requests:', requests, 'continues:', continues);
      if (mode !== 'all-fail') { console.error('FAIL: unexpected error'); process.exit(1); }
      return;
    }
    if (envelope && envelope.result !== undefined) {
      console.log('OK result:', JSON.stringify(envelope.result));
      console.log('requests:', requests, 'continues:', continues);
      return;
    }
    throw new Error('unexpected envelope ' + JSON.stringify(envelope).slice(0, 300));
  }
}
run().catch(e => { console.error('FAIL', e); process.exit(1); });
