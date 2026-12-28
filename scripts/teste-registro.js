// Teste do registro de erros (socorro.js + o trecho de rede do app.html), em node puro, sem rede e sem dependência.
// Uso: node scripts/teste-registro.js [pasta do app]   (saída 1 se algum caso falhar)
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const le = f => fs.readFileSync(path.join(raiz, f), 'utf8');
const socorro = le('socorro.js'), app = le('app.html');
const trecho = (de, ate) => { const i = app.indexOf(de), j = app.indexOf(ate, i); if (i < 0 || j < 0) throw new Error('trecho não achado no app.html: ' + de); return app.slice(i, j); };
const pausa = (ms = 30) => new Promise(ok => setTimeout(ok, ms));

// aparelho = o que sobrevive a fechar o app
const aparelho = () => ({ ls: new Map(), idb: new Map(), cheio: false, semBanco: false, demora: 0 });

function banco(ap) {
  return { open() {
    const rq = {}, abre = ap.demora ? f => setTimeout(f, ap.demora) : setImmediate;
    abre(() => {
      if (ap.semBanco) { rq.error = Object.assign(new Error('bloqueado'), { name: 'SecurityError' }); return rq.onerror(); }
      rq.result = { createObjectStore() {}, close() {}, transaction() {
        const tx = {}, fim = () => setImmediate(() => tx.oncomplete && tx.oncomplete());
        tx.objectStore = () => ({
          get: k => { const g = { result: ap.idb.has(k) ? structuredClone(ap.idb.get(k)) : undefined }; queueMicrotask(() => g.onsuccess && g.onsuccess()); return g; },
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
function abre(ap, resposta, tempo = setTimeout) {
  const pedidos = [], leituras = { n: 0 };
  const localStorage = {
    getItem: k => { leituras.n++; return ap.ls.has(k) ? ap.ls.get(k) : null; },
    setItem: (k, v) => { if (ap.cheio) throw Object.assign(new Error('cheio'), { name: 'QuotaExceededError' }); ap.ls.set(k, String(v)); },
    removeItem: k => ap.ls.delete(k),
    key: i => Array.from(ap.ls.keys())[i],
    get length() { return ap.ls.size; }
  };
  const c = { console, setTimeout: tempo, clearTimeout, setImmediate, AbortController, structuredClone, localStorage, indexedDB: banco(ap),
    navigator: { onLine: true, userAgent: 'teste' }, location: { pathname: '/maquinas.html' }, document: { querySelector: () => null },
    addEventListener() {}, setInterval: () => 0,
    fetch: (url, op = {}) => { pedidos.push(url); return Promise.resolve(resposta ? resposta(url, op) : new Response('', { status: 404 })); } };
  c.window = c;
  vm.createContext(c);
  vm.runInContext(socorro, c, { filename: 'socorro.js' });
  return { c, pedidos, leituras, roda: js => vm.runInContext(js, c), anel: () => c.erroAnel() };
}
function abreComApp(ap, resposta, tempo) {
  const s = abre(ap, resposta, tempo);
  s.roda(`const REPO = 'dona/caixa'; let token = 'ghp_segredoDeTeste123'; const pad = n => String(n).padStart(2, '0');
    const horaDe = t => pad(new Date(t).getHours()) + ':' + pad(new Date(t).getMinutes()); function chaveVenceu() {}`);
  s.roda(trecho('const store = {', '// texto com link tocável'));
  s.roda(trecho('let ultimaMudanca', 'async function apiOk'));
  return s;
}
const masters = s => s.pedidos.filter(u => u.endsWith('/commits/master')).length;
const github = status => url => url.endsWith('/commits/master') ? new Response('abcdef1234567', { status: 200 })
  : new Response(JSON.stringify({ message: 'resposta ' + status }), { status, headers: { 'x-ratelimit-remaining': '4000' } });

// o relataFalhas de verdade, com um GitHub falso que guarda o que subiu
const comRelato = s => { const subiu = []; s.c.subiu = subiu;
  s.roda(`const FALHAS_KEY = 'falhas-envio', FALHAS_ARQ = 'f.md', stamp = d => d.toISOString(), apiDe = a => a, b64encode = t => t, b64decode = t => t;
    api = async () => ({ status: 404 }); const apiOk = async (u, op) => { subiu.push(JSON.parse(op.body).content); };`);
  s.roda(trecho('let relatandoFalhas', 'function novoPendente')); return subiu; };
const telasDe = s => s.anel().map(x => x.tela);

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
      lerArquivoCacheavel: async a => { if (a === 'menu/menu.json') return JSON.stringify({ itens: [{ nome: 'Agenda', arq: 'casa/nova.json', fotos: ['f/apagada.png', 'f/ruim.png'] }] }); throw Object.assign(new Error('http 404'), { status: 404 }); },
      dadoGuarda: async () => {}, dadoLe: async () => ({ t: '{}' }), consSobeTudo: () => {}, RAW: {}, apiDe: a => a, tipoDe: () => 'image/png',
      api: async f => ({ ok: false, status: f === 'f/apagada.png' ? 404 : 500 }), erroDe: st => Object.assign(new Error('http ' + st), { status: st }),
      caches: { open: async () => ({ match: async () => undefined, put: async () => {} }) } });
    s.roda("window.caches = caches; const DADOS_OK = /^casa\\//, SEM_REDE_OK = ['Agenda'], CACHE_FOTOS = 'c'; const registraErro = o => vistos.push(o); var store = { get: () => '', set: () => true };");
    s.roda(trecho('const IMG_OFF', '\nfunction start()')); await s.roda('guardaSaude()');
    ok(vistos.join() === 'cópia sem internet: foto f/ruim.png', vistos.join(' | ') || 'nada registrado');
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

  async 'erro já enviado não sobe de novo depois de reabrir duas vezes'() {
    const ap = aparelho(); ap.cheio = true;
    const a = abreComApp(ap), sa = comRelato(a); await pausa(); a.c.registraErro('Geral', 'uma vez só', 500); await pausa();
    await a.roda('relataFalhas()'); await pausa(); ok(sa.length === 1 && sa[0].includes('uma vez só'), 'o 1º relato não subiu');
    ap.cheio = false;
    for (const vez of [1, 2]) { const b = abreComApp(ap), sb = comRelato(b); await pausa(); await b.roda('relataFalhas()'); await pausa(); ok(!sb.join().includes('uma vez só'), 'subiu de novo na abertura ' + vez); }
  },
  async 'commit do master que lança ou volta vazio: o 409 fica no anel'() {
    for (const f of ['() => { throw new Error("quebrou"); }', '() => Promise.resolve(null)']) {
      const s = abre(aparelho()); s.roda('window.commitMaster = ' + f); s.c.registraErro('gravar', { message: 'http 409', status: 409, gh: 'resposta 409' }); await pausa();
      ok(s.anel().some(x => x.st === '409' && x.gh === 'resposta 409'), f + ': ' + JSON.stringify(s.anel()));
    }
  },
  async 'cheio: a marca de enviado que não grava não gera relato novo'() {
    const ap = aparelho(), s = abreComApp(ap), subiu = comRelato(s); await pausa(); ap.cheio = true;
    s.c.registraErro('Geral', 'de verdade', 500); await pausa();
    for (let i = 0; i < 5; i++) { await s.roda('relataFalhas()'); await pausa(5); }
    ok(subiu.length === 1, subiu.length + ' relatos');
    s.c.registraErro('Agenda', 'outro de verdade', 500); await s.roda('relataFalhas()'); ok(subiu.length === 2 && subiu[1].includes('outro de verdade'), 'erro novo não subiu');
  },
  async 'cheio por várias aberturas: 1 linha só com a contagem, e a já enviada não sobe de novo'() {
    const ap = aparelho(); ap.cheio = true; let s;
    for (let i = 0; i < 5; i++) { s = abre(ap); await pausa(); if (!i) { s.c.registraErro('Geral', 'um erro'); await pausa(); } }
    let l = s.anel().filter(x => x.tela === 'armazenamento: erros-anel'); ok(l.length === 1 && l[0].n === 5 && s.anel().length === 2, JSON.stringify(s.anel()));
    const env = s.c.anelEnviado = Math.max(...s.anel().map(x => x.em)); s.c.anelMarcaCopia(); await pausa();
    s = abre(ap); await pausa(); l = s.anel().filter(x => x.tela === 'armazenamento: erros-anel');
    ok(l.length === 1 && l[0].n === 6 && !s.anel().some(x => x.em > env), 'depois de enviada: ' + JSON.stringify(s.anel()));
  },
  async 'banco lento na abertura: a cópia antiga não é apagada'() {
    for (const voltou of [false, true]) {
      const ap = aparelho(); ap.cheio = true; abre(ap).c.registraErro('Geral', 'de ontem'); await pausa();
      const rapido = (f, ms) => setTimeout(f, ms === 4000 ? 20 : ms);   // o teto de 4 s do banco vira 20 ms
      ap.demora = 60; const b = abre(ap, null, rapido); await pausa(40); ok(b.c.anelEstado() === '' && !b.anel().length, 'a leitura da abertura não falhou como o caso pede');
      ap.demora = 0; b.c.registraErro('Agenda', 'de agora'); if (voltou) queueMicrotask(() => { ap.cheio = false; b.c.registraErro('Saúde', 'voltou'); }); await pausa();
      ap.cheio = false; const c = abre(ap); await pausa(); const msgs = c.anel().map(x => x.msg);
      ok(msgs.includes('de ontem') && msgs.includes('de agora') && (!voltou || msgs.includes('voltou')), 'voltou=' + voltou + ' ' + JSON.stringify(msgs));
    }
  },

  async 'voltou o espaço e encheu de novo: a contagem da linha do cheio segue subindo'() {
    const ap = aparelho(), L = 'armazenamento: erros-anel'; ap.cheio = true;
    let s = abre(ap); await pausa(); s.c.registraErro('Geral', 'um'); await pausa();
    s.c.anelEnviado = Math.max(...s.anel().map(x => x.em)); s.c.anelMarcaCopia(); await pausa();
    ap.cheio = false; s.c.registraErro('Geral', 'dois'); await pausa(); ap.cheio = true;
    for (let i = 2; i <= 5; i++) { s = abre(ap); await pausa(); s.c.registraErro('Geral', 'erro ' + i); await pausa(); const l = s.anel().filter(x => x.tela === L); ok(l.length === 1 && l[0].n === i, 'abertura ' + i + ': ' + JSON.stringify(l)); }
  },
  async 'banco lento na abertura com espaço livre: o já enviado não sobe de novo e o da cópia sobe'() {
    const rapido = (f, ms) => setTimeout(f, ms === 4000 ? 20 : ms);
    for (const enviado of [true, false]) {
      const ap = aparelho(); ap.cheio = !enviado; const a = abreComApp(ap), sa = comRelato(a); await pausa(); a.c.registraErro('Geral', 'de ontem', 500); await pausa(); ap.cheio = true;   // já enviado: o erro está no normal e só a marca foi pra cópia
      if (enviado) { await a.roda('relataFalhas()'); await pausa(); ok(sa.length === 1, 'o 1º relato não subiu'); }
      ap.cheio = false; ap.demora = 60; const b = abreComApp(ap, null, rapido), sb = comRelato(b); await pausa(40); ap.demora = 0;
      b.c.registraErro('Agenda', 'de agora', 500); await b.roda('relataFalhas()'); await pausa();
      ok(sb.length === 1 && sb[0].includes('de agora') && sb[0].includes('de ontem') === !enviado, 'enviado=' + enviado + ' ' + JSON.stringify(sb));
    }
  },
  async 'erro que se repete durante o envio não esconde outro erro novo'() {
    const ap = aparelho(); ap.cheio = true; const s = abreComApp(ap), subiu = comRelato(s); await pausa();
    s.c.registraErro('Geral', 'repete', 500); await pausa();
    s.roda('api = async () => { await new Promise(ok => setTimeout(ok, 20)); return { status: 404 }; };');
    const envio = s.roda('relataFalhas()'); await pausa(8); s.c.registraErro('Agenda', 'novo no meio', 500); await pausa(4); s.c.registraErro('Geral', 'repete', 500); await envio; await pausa();
    await s.roda('relataFalhas()'); ok(subiu.length === 2 && !subiu[0].includes('novo no meio') && subiu[1].includes('novo no meio'), JSON.stringify(subiu));
  },

  async 'espaço volta logo depois do relato: a marca de enviado não se perde'() {
    const ap = aparelho(), a = abreComApp(ap), sa = comRelato(a); await pausa(); a.c.registraErro('Geral', 'um', 500); await pausa(); ap.cheio = true;
    await a.roda('relataFalhas()'); ap.cheio = false; a.c.registraErro('Agenda', 'dois', 500); await pausa(); ok(sa.length === 1, 'o 1º relato não subiu');
    const b = abreComApp(ap), sb = comRelato(b); await pausa(); await b.roda('relataFalhas()');
    ok(sb.length === 1 && sb[0].includes('| dois') && !sb[0].includes('| um |'), JSON.stringify(sb));
  },
  async 'anel cabe mas a marca de enviado não: vai pra cópia, sem travar nem subir de novo'() {
    const ap = aparelho(), a = abreComApp(ap), sa = comRelato(a); await pausa(); a.c.registraErro('Geral', 'um', 500);
    const grava = ap.ls.set.bind(ap.ls); ap.ls.set = (k, v) => { if (k === 'erros-anel-enviado') throw Object.assign(new Error('cheio'), { name: 'QuotaExceededError' }); return grava(k, v); };
    await a.roda('relataFalhas()'); await pausa(); ok(sa.length === 1, 'o 1º relato não subiu'); delete ap.ls.set;
    const b = abreComApp(ap), sb = comRelato(b); await pausa(); b.c.registraErro('Agenda', 'dois', 500); await b.roda('relataFalhas()');
    ok(sb.length === 1 && sb[0].includes('| dois') && !sb[0].includes('| um |'), JSON.stringify(sb));
  },
  async 'só a marca de enviado não cabe: 1 relato só na mesma sessão, e o anel que deixa de caber depois avisa'() {
    const ap = aparelho(), s = abreComApp(ap), subiu = comRelato(s); await pausa(); s.c.registraErro('Geral', 'um', 500);
    const grava = ap.ls.set.bind(ap.ls); ap.ls.set = (k, v) => { if (k === 'erros-anel-enviado') throw Object.assign(new Error('cheio'), { name: 'QuotaExceededError' }); return grava(k, v); };
    for (let i = 0; i < 6; i++) { await s.roda('relataFalhas()'); await pausa(5); }
    ok(subiu.length === 1, subiu.length + ' relatos'); ok(!telasDe(s).includes('armazenamento: erros-anel'), 'linha do cheio com o anel gravado');
    ap.cheio = true; s.c.registraErro('Agenda', 'dois', 500); await pausa(); ok(telasDe(s).includes('armazenamento: erros-anel'), 'anel não coube e ninguém avisou');
  },
  async 'null ou texto solto dentro do anel gravado: erro novo entra e o relato sobe'() {
    const ap = aparelho(); ap.ls.set('erros-anel', '[null,"solto",{"id":"a","em":1000,"tela":"Geral","msg":"antigo","st":""}]');
    const s = abreComApp(ap), subiu = comRelato(s); await pausa(); s.c.registraErro('Agenda', 'novo', 500); await s.roda('relataFalhas()');
    ok(s.anel().length === 2 && subiu.length === 1 && subiu[0].includes('| novo') && subiu[0].includes('| antigo'), JSON.stringify([s.anel(), subiu]));
  },
  async 'linha com a lista de telas estragada no anel gravado: erro sem internet entra e o relato sobe'() {
    const ap = aparelho(); ap.ls.set('erros-anel', JSON.stringify([{ id: 'x', em: 1000, tela: 'Geral', msg: 'telas texto', st: '500', telas: 'solto' }, { id: 'y', em: Date.now() - 1000, off: 1, n: 1, tela: 'sem internet (agrupado)', st: 'sem rede' }]));
    const s = abreComApp(ap), subiu = comRelato(s); await pausa(); s.c.navigator.onLine = false; s.c.registraErro('Agenda', 'caiu a rede', 'sem rede');
    ok(s.anel().some(x => x.off && (x.telas || []).includes('Agenda')), 'não entrou: ' + JSON.stringify(s.anel())); s.c.navigator.onLine = true; await s.roda('relataFalhas()'); ok(subiu.length === 1, subiu.length + ' relatos');
  },
  async 'erro no mesmo milissegundo da marca, ou com o relógio atrasado, sobe'() {
    for (const atraso of [0, 6e4]) {
      const s = abreComApp(aparelho()), subiu = comRelato(s); await pausa(); s.roda('const T0 = Date.now(); Date.now = () => T0'); s.c.registraErro('Geral', 'primeiro', 500);
      s.roda('api = async () => { await new Promise(ok => setTimeout(ok, 20)); return { status: 404 }; };');
      const envio = s.roda('relataFalhas()'); await pausa(8); s.roda('Date.now = () => T0 - ' + atraso); s.c.registraErro('Agenda', 'no meio', 500); await envio;
      await s.roda('relataFalhas()'); ok(subiu.length === 2 && !subiu[0].includes('no meio') && subiu[1].includes('no meio'), 'atraso ' + atraso + ': ' + JSON.stringify(subiu));
    }
  },
  async 'marca de enviado que subiu durante o envio não recua no fim'() {
    const s = abreComApp(aparelho()); comRelato(s); await pausa(); s.c.registraErro('Geral', 'um', 500); const maior = Date.now() + 1000;
    s.roda('api = async () => { window.anelEnviado = ' + maior + '; return { status: 404 }; };'); await s.roda('relataFalhas()');
    ok(s.c.anelEnviado === maior, 'recuou para ' + s.c.anelEnviado);
  },
  async 'várias telas esperando a cópia: uma releitura só'() {
    const ap = aparelho(); ap.demora = 60; const s = abre(ap, null, (f, ms) => setTimeout(f, ms === 4000 ? 20 : ms));
    let n = 0; const abreBanco = s.c.indexedDB.open; s.c.indexedDB.open = () => { n++; return abreBanco(); };
    await Promise.all([1, 2, 3, 4, 5].map(() => s.c.anelPronto())); ok(n === 1, n + ' releituras');
    ap.demora = 0; await s.c.anelPronto(); ok(n === 2, 'a releitura seguinte não aconteceu: ' + n);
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
