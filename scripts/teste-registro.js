// Teste do registro de erros (socorro.js + o trecho de rede do app.html), em node puro, sem rede e sem dependência.
// Uso: node scripts/teste-registro.js [pasta do app]   (saída 1 se algum caso falhar)
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const le = f => fs.readFileSync(path.join(raiz, f), 'utf8');
const socorro = le('socorro.js'), app = le('app.html');
const trecho = (de, ate) => { const i = app.indexOf(de), j = app.indexOf(ate, i); if (i < 0 || j < 0) throw new Error('trecho não achado no app.html: ' + de); return app.slice(i, j); };
const pausa = (ms = 30) => new Promise(ok => setTimeout(ok, ms));

// aparelho = o que sobrevive a fechar o app
const aparelho = () => ({ ls: new Map(), idb: new Map(), cheio: false, semBanco: false });

function banco(ap) {
  return { open() {
    const rq = {};
    setImmediate(() => {
      if (ap.semBanco) { rq.error = Object.assign(new Error('bloqueado'), { name: 'SecurityError' }); return rq.onerror(); }
      rq.result = { createObjectStore() {}, close() {}, transaction() {
        const tx = {}, fim = () => setImmediate(() => tx.oncomplete && tx.oncomplete());
        tx.objectStore = () => ({
          get: k => ({ result: ap.idb.has(k) ? structuredClone(ap.idb.get(k)) : undefined }),
          put: (v, k) => { ap.idb.set(k, JSON.parse(JSON.stringify(v))); return {}; },
          delete: k => { ap.idb.delete(k); return {}; }
        });
        fim(); return tx;
      } };
      rq.onsuccess();
    });
    return rq;
  } };
}

// uma sessão do app (abre no aparelho dado); resposta(url, op) = o GitHub falso
function abre(ap, resposta) {
  const pedidos = [], leituras = { n: 0 };
  const localStorage = {
    getItem: k => { leituras.n++; return ap.ls.has(k) ? ap.ls.get(k) : null; },
    setItem: (k, v) => { if (ap.cheio) throw Object.assign(new Error('cheio'), { name: 'QuotaExceededError' }); ap.ls.set(k, String(v)); },
    removeItem: k => ap.ls.delete(k),
    key: i => Array.from(ap.ls.keys())[i],
    get length() { return ap.ls.size; }
  };
  const c = { console, setTimeout, clearTimeout, setImmediate, AbortController, structuredClone, localStorage, indexedDB: banco(ap),
    navigator: { onLine: true, userAgent: 'teste' }, location: { pathname: '/maquinas.html' }, document: { querySelector: () => null },
    addEventListener() {}, setInterval: () => 0,
    fetch: (url, op = {}) => { pedidos.push(url); return Promise.resolve(resposta ? resposta(url, op) : new Response('', { status: 404 })); } };
  c.window = c;
  vm.createContext(c);
  vm.runInContext(socorro, c, { filename: 'socorro.js' });
  return { c, pedidos, leituras, roda: js => vm.runInContext(js, c), anel: () => c.erroAnel() };
}
function abreComApp(ap, resposta) {
  const s = abre(ap, resposta);
  s.roda(`const REPO = 'dona/caixa'; let token = 'ghp_segredoDeTeste123'; const pad = n => String(n).padStart(2, '0');
    const horaDe = t => pad(new Date(t).getHours()) + ':' + pad(new Date(t).getMinutes()); function chaveVenceu() {}`);
  s.roda(trecho('const store = {', '// texto com link tocável'));
  s.roda(trecho('let ultimaMudanca', 'async function apiOk'));
  return s;
}
const masters = s => s.pedidos.filter(u => u.endsWith('/commits/master')).length;
const github = status => url => url.endsWith('/commits/master') ? new Response('abcdef1234567', { status: 200 })
  : new Response(JSON.stringify({ message: 'resposta ' + status }), { status, headers: { 'x-ratelimit-remaining': '4000' } });

const casos = {
  // ---- o que o registro já prometia
  async 'falha de gravação registra chave e tamanho, nunca o valor'() {
    const ap = aparelho(), s = abreComApp(ap); ap.cheio = true;
    s.roda("store.set('rascunho', 'texto particular dela')"); await pausa();
    const e = s.anel().find(x => x.tela === 'armazenamento: rascunho');
    ok(e && /não gravou \d+ KB/.test(e.msg), 'sem a linha da chave com o tamanho');
    ok(!JSON.stringify([s.anel(), Array.from(ap.idb)]).includes('texto particular'), 'o valor vazou');
  },
  async 'mesmo erro em 5 min vira 1 linha com contagem e telas'() {
    const s = abre(aparelho());
    for (const t of ['Saúde', 'Agenda', 'Saúde']) s.c.registraErro(t, 'http 500', 500);
    const l = s.anel(); ok(l.length === 1 && l[0].n === 3 && l[0].telas.join() === 'Saúde,Agenda', JSON.stringify(l));
  },
  async 'chave do GitHub é filtrada'() {
    const s = abre(aparelho()); s.c.registraErro('x', 'token: ghp_abc123DEF falhou');
    ok(!JSON.stringify(s.anel()).includes('ghp_abc'), 'chave no anel');
  },

  // ---- 404 esperado não custa rede nem segura a tela
  async '404 de áudio/foto que não existe: nenhum pedido além do próprio'() {
    const s = abreComApp(aparelho(), github(404));
    await s.roda("api('https://api.github.com/repos/dona/caixa/contents/a.m4a', { method: 'HEAD' })"); await pausa();
    ok(s.pedidos.length === 1, 'pedidos: ' + s.pedidos.join(' '));
  },
  async 'resposta de erro não espera a consulta do commit'() {
    const s = abreComApp(aparelho(), url => url.endsWith('/commits/master') ? new Promise(() => {}) : new Response('{}', { status: 500 }));
    const r = await Promise.race([s.roda("api('https://api.github.com/repos/dona/caixa/contents/x')"), pausa(300).then(() => null)]);
    ok(r && r.status === 500, 'api() ficou presa esperando commits/master');
  },
  async 'falha que entra no anel ganha o commit do master, 1 consulta só'() {
    const s = abreComApp(aparelho(), github(409));
    for (const n of [1, 2]) await s.roda("api('https://api.github.com/repos/dona/caixa/contents/x').then(r => registraErro('gravar " + n + "', erroDe(r.status, { gh: r.gh })))");
    await pausa();
    const l = s.anel(); ok(l.length === 1 && /resposta 409; restam 4000; master abcdef1/.test(l[0].gh), JSON.stringify(l));
    ok(masters(s) === 1, masters(s) + ' consultas');
  },
  async 'cópia sem internet: arquivo/foto 404 não vira erro, outra falha vira'() {
    const s = abre(aparelho()), vistos = [];
    Object.assign(s.c, { vistos,
      lerArquivo: async a => { if (a === 'menu/menu.json') return JSON.stringify({ itens: [{ nome: 'Agenda', arq: 'casa/nova.json', fotos: ['apagada.png', 'ruim.png'] }] }); throw Object.assign(new Error('http 404'), { status: 404 }); },
      fotoUrl: async f => { throw Object.assign(new Error('falhou'), { status: f === 'apagada.png' ? 404 : 500 }); } });
    s.roda("const DADOS_OK = /^casa\\//, SEM_REDE_OK = ['Agenda']; const registraErro = o => vistos.push(o);");
    s.roda(trecho('async function guardaSaude', '\nfunction start()')); await s.roda('guardaSaude()');
    ok(vistos.join() === 'cópia sem internet: foto ruim.png', vistos.join(' | ') || 'nada registrado');
  },

  // ---- armazenamento cheio ou bloqueado
  async 'armazenamento cheio: o registro volta depois de fechar e abrir'() {
    const ap = aparelho(); ap.cheio = true;
    const a = abre(ap); a.c.registraErro('Geral', 'primeiro erro'); a.c.registraErro('Agenda', 'segundo erro'); await pausa();
    const b = abre(ap); await pausa();
    const msgs = b.anel().map(x => x.msg);
    ok(msgs.includes('primeiro erro') && msgs.includes('segundo erro'), 'sumiu: ' + JSON.stringify(msgs));
    ok(msgs.some(m => m.includes('QuotaExceededError')), 'sem a causa registrada');
  },
  async 'erro logo ao abrir não apaga a cópia anterior'() {
    const ap = aparelho(); ap.cheio = true;
    abre(ap).c.registraErro('Geral', 'de ontem'); await pausa();
    const b = abre(ap); b.c.registraErro('Geral', 'de agora'); await pausa();   // antes de a leitura da cópia terminar
    const c = abre(ap); await pausa();
    const msgs = c.anel().map(x => x.msg); ok(msgs.includes('de ontem') && msgs.includes('de agora'), JSON.stringify(msgs));
  },
  async 'armazenamento voltou: passa pro normal e a cópia sai'() {
    const ap = aparelho(); ap.cheio = true;
    const a = abre(ap); a.c.registraErro('Geral', 'no cheio'); await pausa();
    ap.cheio = false; const b = abre(ap); await pausa();
    ok((ap.ls.get('erros-anel') || '').includes('no cheio'), 'não voltou pro armazenamento normal');
    ok(!ap.idb.size, 'cópia ficou pra trás'); ok(b.c.anelEstado() === '', b.c.anelEstado());
  },
  async 'sem onde guardar: avisa que some ao fechar, com a causa'() {
    const ap = aparelho(); ap.cheio = true; ap.semBanco = true;
    const s = abre(ap); s.c.registraErro('Geral', 'x'); await pausa();
    const t = s.c.anelEstado(); ok(/somem quando fechar/.test(t) && /QuotaExceededError/.test(t) && /SecurityError/.test(t), t);
    ok(s.anel().some(x => x.msg === 'x'), 'nem na memória ficou');
  },

  // ---- medida do armazenamento
  async 'rajada de falhas varre o armazenamento uma vez só'() {
    const ap = aparelho(); for (let i = 0; i < 200; i++) ap.ls.set('chave' + i, 'v'.repeat(100));
    const s = abreComApp(ap); ap.cheio = true; await pausa(); s.leituras.n = 0;
    for (let i = 0; i < 20; i++) s.roda("store.set('nova" + i + "', 'v')");
    ok(s.leituras.n < 400, s.leituras.n + ' leituras em 20 falhas');
  }
};
function ok(v, m) { if (!v) throw new Error(m || 'falhou'); }

(async () => {
  let ruins = 0;
  for (const [nome, f] of Object.entries(casos)) {
    let tm;
    try { await Promise.race([f(), new Promise((_, erro) => { tm = setTimeout(() => erro(new Error('passou de 5 s')), 5000); })]); console.log('PASSOU ', nome); }
    catch (e) { ruins++; console.log('FALHOU ', nome, '->', String(e.message).slice(0, 200)); }
    finally { clearTimeout(tm); }
  }
  console.log((Object.keys(casos).length - ruins) + ' de ' + Object.keys(casos).length);
  process.exit(ruins ? 1 : 0);
})();
