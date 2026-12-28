// Chacoalhar pede ajuda (May 21:09 e 21:10; arquivo só, carregado por app, jogos e máquinas: Hermes 21:39).
// Chacoalhou o celular em qualquer tela: sai um recado na Geral pra todos os robôs. O popup só diz que foi quando foi de verdade;
// sem rede ou com o GitHub travado, diz que NÃO foi e guarda pra mandar sozinho depois (Sigma 21:37). Não depende de nada da página.
// v825: ESCADA ÚNICA das esperas de gravação, definida AQUI e só aqui (o app.html, jogos e máquinas usam esta). Do menor pro maior, com um pouco de aleatório pra duas gravações não baterem de novo juntas.
// Tentativas = escada + 1; antes de cada nova tentativa quem grava relê o arquivo. Só conflito (409), GitHub instável (5xx), rede e demora repetem; chave recusada, arquivo ausente e pedido recusado param.
if (!window.ESCADA_GRAVACAO) { window.ESCADA_GRAVACAO = [600, 1200, 2500, 5000, 8000]; window.esperaGravacao = n => new Promise(ok => setTimeout(ok, Math.round(window.ESCADA_GRAVACAO[Math.min(n, window.ESCADA_GRAVACAO.length - 1)] * (0.85 + Math.random() * 0.3)))); }
(() => {
  if (window.Socorro) return;
  const REPO = 'mayarainstinct-stack/Inst', ARQ = 'CAIXA-DE-ENTRADA.md', FILA = 'socorro-fila';
  const ler = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, grava = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) { try { window.registraErro('armazenamento: ' + k, 'não gravou ' + (k.length + String(v || '').length) + ' caracteres: ' + ((e && e.name) || e), 'armazenamento'); } catch (x) {} } };
  const pad = n => String(n).padStart(2, '0'), stamp = d => pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  const versao = () => (document.querySelector('meta[name="app-versao"]') || {}).content || '';
  const pagina = () => /jogos/.test(location.pathname) ? 'Jogos' : /maquinas/.test(location.pathname) ? 'Máquinas' : 'app';
  const onde = () => { try { if (window.socorroOnde) return window.socorroOnde(); } catch (e) {} return pagina(); };
  const b64e = t => btoa(unescape(encodeURIComponent(t))), b64d = t => decodeURIComponent(escape(atob(String(t).replace(/\s/g, ''))));
  // Anel de erros (v815): TODO erro de script ou promessa sem tratamento (antes e depois do app ficar pronto) entra num anel de 50 no aparelho: hora, tela, mensagem e status. Nunca guarda chave nem senha.
  const ANEL = 'erros-anel';
  // Armazenamento cheio ou bloqueado: o anel segue na memória E vai pra uma cópia no IndexedDB, que volta quando o app abrir de novo. Se nem a cópia gravar, o Diagnóstico diz (anelEstado).
  let reserva = null, falhaLocal = '', falhaCopia = '', temCopia = false, copiaLida = false, restaurado = false, agendada = false;
  const nomeDe = e => String((e && (e.name && e.name !== 'Error' ? e.name : e.message)) || e || 'sem causa informada').slice(0, 60);
  const idDe = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const banco = (modo, fn) => new Promise((ok, erro) => {
    const tm = setTimeout(() => erro(new Error('o banco do aparelho demorou')), 4000), fim = (f, v) => { clearTimeout(tm); f(v); };
    try {
      const rq = indexedDB.open('recados-erros', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('anel');
      rq.onerror = () => fim(erro, rq.error);
      rq.onsuccess = () => { const db = rq.result; try { const tx = db.transaction('anel', modo), r = fn(tx.objectStore('anel')); tx.oncomplete = () => { db.close(); fim(ok, r && r.result); }; tx.onerror = tx.onabort = () => { db.close(); fim(erro, tx.error); }; } catch (e) { db.close(); fim(erro, e); } };
    } catch (e) { fim(erro, e); }
  });
  const linhaOk = x => !!x && typeof x === 'object' && (Array.isArray(x.telas) || (!x.off && x.telas === undefined));   // null, texto solto ou telas que não é lista no anel gravado derrubava o registro e o relato
  const lerAnel = () => { if (reserva) return reserva.slice(); try { const l = JSON.parse(ler(ANEL) || '[]'); return Array.isArray(l) ? l.filter(linhaOk) : []; } catch (e) { return []; } };
  const guardaCopia = () => {   // várias falhas seguidas = 1 gravação, sempre do anel mais novo, e só depois de ler a cópia anterior
    if (agendada) return; agendada = true;
    cadeia = cadeia.then(() => { agendada = false; if (!reserva) return; return banco('readwrite', s => {
      const poe = () => reserva ? s.put({ anel: reserva, enviado: window.anelEnviado || 0 }, 'erros') : null;
      if (copiaLida) return poe();
      const g = s.get('erros'); g.onsuccess = () => { copiaLida = true; juntaCopia(g.result); poe(); };   // a leitura da abertura falhou (banco demorou): junta a cópia antiga antes de gravar por cima, na mesma transação
    }).then(() => { temCopia = true; falhaCopia = ''; }); }).catch(e => { falhaCopia = nomeDe(e); });
  };
  // hora sempre crescente: erro no mesmo milissegundo da marca de enviado (ou com o relógio do aparelho atrasado) ficava com hora de já enviado e nunca subia
  const horaNova = l => Math.max(Date.now(), (Number(ler('erros-anel-enviado')) || 0) + 1, (window.anelEnviado || 0) + 1, ...l.map(x => ((x && Number(x.em)) || 0) + 1));
  let avisouCheio = false;
  const gravaAnel = l => {
    let anelOk = false;
    try {
      localStorage.setItem(ANEL, JSON.stringify(l)); anelOk = true;
      const env = window.anelEnviado || 0; if (env > (Number(ler('erros-anel-enviado')) || 0)) localStorage.setItem('erros-anel-enviado', String(env));   // a marca que só estava na memória vai junto; se não couber, cai na cópia reserva com o anel
      reserva = null; falhaLocal = ''; avisouCheio = false;
      if (temCopia && restaurado) { temCopia = false; cadeia = cadeia.then(() => banco('readwrite', s => s.delete('erros'))).catch(e => { falhaCopia = nomeDe(e); }); }
    } catch (e) {
      if (!falhaLocal) falhaLocal = nomeDe(e);
      if (!anelOk && !avisouCheio) { avisouCheio = true; l = juntaAneis(l, [{ id: idDe(), em: horaNova(l), tela: 'armazenamento: ' + ANEL, msg: 'o aparelho não deixou gravar o registro de erros (' + falhaLocal + '): vai para a cópia reserva', st: 'armazenamento', on: navigator.onLine === false ? 0 : 1, v: versao() }]); }
      reserva = l; guardaCopia();
    }
  };
  const juntaAneis = (a, b) => { const m = new Map(); a.concat(b).forEach(x => { if (!linhaOk(x)) return; const k = x.id || x.em + '|' + x.tela, y = m.get(k); if (!y || x.em > y.em || (x.em === y.em && (x.n || 1) >= (y.n || 1))) m.set(k, x); }); return umaLinhaCheio(Array.from(m.values())).sort((x, y) => x.em - y.em).slice(-50); };
  // Cheio por dias: "o aparelho não deixou gravar o registro" é 1 linha com a contagem, não 1 por abertura (enchia as 50 vagas). A que já subiu no relato só soma, sem hora nova, pra não subir de novo
  function umaLinhaCheio(l) {
    const ig = l.filter(x => x.st === 'armazenamento' && x.tela === 'armazenamento: ' + ANEL).sort((x, y) => x.em - y.em); if (ig.length < 2) return l;
    const enviado = Math.max(Number(ler('erros-anel-enviado')) || 0, window.anelEnviado || 0), p = ig[0], u = ig[ig.length - 1];
    const uma = Object.assign({}, p, { n: ig.reduce((t, x) => t + (x.n || 1), 0) }, p.em > enviado ? { em: u.em, msg: u.msg, on: u.on, v: u.v } : {});
    return l.filter(x => !ig.includes(x)).concat(uma);
  }
  const juntaCopia = c => {   // traz a cópia guardada pro anel de agora (e pro armazenamento normal, se ele voltou)
    if (!c || !Array.isArray(c.anel)) return;
    temCopia = true; window.anelEnviado = Math.max(window.anelEnviado || 0, Number(c.enviado) || 0);
    const l = juntaAneis(c.anel, lerAnel()); if (reserva) reserva = l; else gravaAnel(l);
  };
  const leCopia = () => banco('readonly', s => s.get('erros')).then(c => {
    restaurado = copiaLida = true; falhaCopia = ''; if (!c || !Array.isArray(c.anel)) return;
    temCopia = true; window.anelEnviado = Math.max(window.anelEnviado || 0, Number(c.enviado) || 0);
    gravaAnel(juntaAneis(c.anel, lerAnel()));
  }).catch(e => { restaurado = true; falhaCopia = nomeDe(e); });
  let cadeia = leCopia();
  // o relato espera por isto: a leitura da abertura falhou (banco demorou)? lê a cópia mais uma vez, senão erro já enviado sobe de novo e erro que só estava na cópia nunca sobe
  let relendo = false;   // uma releitura por vez, mesmo com várias telas esperando
  window.anelPronto = () => { if (!copiaLida && !relendo) { relendo = true; cadeia = cadeia.then(() => copiaLida ? null : leCopia()).then(() => { relendo = false; }); } return cadeia; };
  window.anelEstado = () => !reserva ? '' : falhaCopia ? 'O aparelho não deixou guardar o registro de erros (' + falhaLocal + '; a cópia reserva também falhou: ' + falhaCopia + '). Eles estão só na memória e somem quando fechar o app.'
    : 'O armazenamento do app está cheio ou bloqueado (' + falhaLocal + '): os erros ' + (temCopia ? 'estão' : 'estão sendo guardados') + ' numa cópia reserva e voltam quando o app abrir de novo. Em aba privada o iPhone apaga tudo ao fechar.';
  window.anelMarcaCopia = () => { if (reserva) guardaCopia(); };   // o que já subiu no relato também vai pra cópia, pra não subir de novo depois de reabrir
  const limpa = t => String(t == null ? '' : t).replace(/(ghp|gho|ghs|ghu|github_pat)_[A-Za-z0-9_]+/g, '[chave]').replace(/(bearer|token|authorization|senha|password|pwd)(["']?\s*[:=]?\s*)\S+/gi, '$1$2[oculto]').replace(/\s+/g, ' ').trim().slice(0, 220);
  // v834: erro de "sem rede" com o aparelho offline vira UM registro com contagem e janela de tempo (nao um por tentativa); o mesmo erro (tela + mensagem) em qualquer das ultimas 5 entradas, dentro de 5 min, so soma a contagem. Cada registro leva tela, mensagem, status, se estava online, versao e hora.
  const REDE_RE = /sem rede|tempo|failed to fetch|networkerror|network request|load failed|conex|internet|abort/i;
  function registraErro(origem, err, status) {
    try {
      const msg = limpa(err && err.message != null ? err.message : err), st = status != null ? status : (err && (err.status || (err.rede ? 'sem rede' : err.timeout ? 'tempo' : ''))) || '';
      const l = lerAnel();
      const agora = horaNova(l), tela = limpa(origem || onde()).slice(0, 80), on = navigator.onLine !== false;
      const offline = !on && (/sem rede|tempo/.test(String(st)) || (err && (err.rede || err.timeout)) || REDE_RE.test(msg));
      if (offline) {
        const g = l.slice(-5).reverse().find(x => x.off && agora - x.em < 6e5);
        if (g) { g.n = (g.n || 1) + 1; g.em = agora; if (g.telas.indexOf(tela) < 0 && g.telas.length < 6) g.telas.push(tela); g.ult = tela + ': ' + msg; }
        if (!g) { const novo = { em: agora, de: agora, tela: 'sem internet (agrupado)', st: 'sem rede', n: 1, off: 1, on: 0, telas: [tela], ult: tela + ': ' + msg, v: versao() }; l.push(novo); }
        const q = g || l[l.length - 1]; if (!q.id) q.id = idDe(); q.msg = 'aparelho sem internet: ' + q.n + ' falha(s) de rede entre ' + stamp(new Date(q.de)) + ' e ' + stamp(new Date(q.em)) + '; telas: ' + q.telas.join(', ') + '; ultima: ' + q.ult;
        q.msg = limpa(q.msg).slice(0, 220);
      } else {
        // rajada: o mesmo erro em 5 min é 1 linha com a contagem e a lista de onde aconteceu. Com código HTTP junta telas e arquivos diferentes; sem código, só a mesma tela. O que já subiu no relato não recebe mais soma.
        const s20 = String(st).slice(0, 20), enviado = Math.max(Number(ler('erros-anel-enviado')) || 0, window.anelEnviado || 0), juntaTelas = /^\d{3}$/.test(s20);
        const u = l.slice(-5).reverse().find(x => !x.off && x.em > enviado && agora - x.em < 3e5 && x.st === s20 && (s20 === 'armazenamento' ? x.tela === tela : x.msg === msg && (juntaTelas || x.tela === tela)));
        const gh = err && err.gh ? limpa(err.gh) : '';
        let alvo = u;
        if (u) {
          u.n = (u.n || 1) + 1; u.em = agora; if (s20 === 'armazenamento') u.msg = msg; if (gh) u.gh = gh;
          const ts = u.telas || [u.tela];
          if (ts.indexOf(tela) < 0) { if (ts.length < 8) ts.push(tela); else u.mais = (u.mais || 0) + 1; u.telas = ts; }
        } else l.push(alvo = Object.assign({ id: idDe(), em: agora, tela, msg: msg || 'sem mensagem', st: s20, on: on ? 1 : 0, v: versao() }, gh ? { gh } : {}));
        // commit do master só de falha que entrou no anel (404 esperado de áudio/foto não passa por aqui) e sem segurar a tela: completa a linha quando chegar
        if (gh && /^(404|409|422|5\d\d)$/.test(s20) && window.commitMaster) { if (!alvo.id) alvo.id = idDe(); completaCommit(alvo.id, gh); }
      }
      gravaAnel(l.slice(-50));
    } catch (e) {}
  }
  function completaCommit(id, gh) {   // a consulta é do app.html (1 a cada 5 min, teto de 4 s)
    Promise.resolve().then(() => window.commitMaster()).then(t => { const l = lerAnel(), x = l.find(y => y.id === id); if (x && t) { x.gh = gh + '; master ' + t; gravaAnel(l); } }).catch(e => registraErro('commit do master', e));
  }
  const erroAnel = () => lerAnel();
  addEventListener('error', e => { if (!e || (!e.message && e.target && e.target !== window)) return; registraErro(onde(), (e.message || 'erro de script') + (e.lineno ? ' (linha ' + e.lineno + ')' : '')); });
  addEventListener('unhandledrejection', e => { const r = e && e.reason; registraErro(onde(), r && r.message != null ? r : 'promessa recusada: ' + limpa(r)); });
  window.registraErro = registraErro; window.erroAnel = erroAnel;
  let motivo = '';
  // v834: marca da TENTATIVA (a propria linha, gerada uma vez antes da escada), guardada so aqui no aparelho: so uma tentativa que pode ter chegado (PUT enviado sem resposta, ou item da fila) confere se a linha ja esta na caixa. Duas mensagens iguais mandadas de proposito no mesmo minuto gravam as duas. O formato da linha no .md nao muda.
  // v836: a marca tambem sobrevive a recarga/fechamento do app (localStorage 'linhas-incertas': chave = hash de arquivo+linha, valida por 24 h, no maximo 40). Sem localStorage (modo privado) segue so na memoria, como na v834. Sai no sucesso ou na recusa definitiva.
  const INC = 'linhas-incertas', INC_VALE = 864e5, INC_MAX = 40, naMemoria = new Map();
  const chaveInc = (linha, arq) => { const t = (arq || ARQ) + '\n' + String(linha); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(36) + '.' + t.length; };
  const lerInc = () => { let o = {}; try { o = JSON.parse(ler(INC) || '{}'); } catch (e) { o = {}; } if (!o || typeof o !== 'object' || Array.isArray(o)) o = {}; const agora = Date.now(); Object.keys(o).forEach(k => { if (typeof o[k] !== 'number' || agora - o[k] > INC_VALE || o[k] > agora + 6e4) delete o[k]; }); return o; };
  const gravaInc = o => { const ks = Object.keys(o).sort((a, b) => o[a] - o[b]); while (ks.length > INC_MAX) delete o[ks.shift()]; grava(INC, ks.length ? JSON.stringify(o) : ''); };
  const incertas = window.linhasIncertas = window.linhasIncertas || {
    has(linha, arq) { const k = chaveInc(linha, arq), m = naMemoria.get(k); return (m != null && Date.now() - m <= INC_VALE) || k in lerInc(); },
    add(linha, arq) { const k = chaveInc(linha, arq), agora = Date.now(); naMemoria.set(k, agora); if (naMemoria.size > INC_MAX) naMemoria.delete(naMemoria.keys().next().value); const o = lerInc(); o[k] = agora; gravaInc(o); return this; },
    delete(linha, arq) { const k = chaveInc(linha, arq); naMemoria.delete(k); const o = lerInc(); if (k in o) { delete o[k]; gravaInc(o); } return true; }
  };
  // v826: todo fetch daqui tem tempo limite, o mesmo do app (20 s pra ler, 90 s pra enviar); estourou = demora, que repete pela escada
  // F8 S5: o corpo da leitura também tem prazo, por FALTA DE PROGRESSO (30 s sem chegar nenhum byte): corpo parado no meio prendia a fila e o "Mandando…" pra sempre; caixa grande em rede lenta continua chegando
  const tf = async (url, op) => { const ctl = new AbortController(), envio = op && op.method && op.method !== 'GET'; let tm = null;
    const prazo = ms => { clearTimeout(tm); tm = setTimeout(() => ctl.abort(), window.socorroTempo || ms); };
    prazo(envio ? 90000 : 20000);
    try {
      const r = await fetch(url, Object.assign({}, op, { signal: ctl.signal }));
      if (envio || !r.ok) return r;
      const rd = r.body && r.body.getReader && r.body.getReader();
      let j;
      if (!rd) { prazo(90000); j = await r.json(); return { ok: true, status: r.status, json: async () => j }; }
      const dec = new TextDecoder(); let txt = '';
      for (;;) { prazo(30000); const { done, value } = await rd.read(); if (done) break; txt += dec.decode(value, { stream: true }); }
      txt += dec.decode();
      return { ok: true, status: r.status, json: async () => JSON.parse(txt) };
    } finally { clearTimeout(tm); } };
  let reg = false; const regSoc = (m, st) => { reg = true; registraErro('socorro: gravar na caixa', m + (motivo ? ' (' + motivo + ')' : ''), st); };
  async function gravaLinha(linha, msg, arq) {
    reg = false; const ok = await gravaLinha0(linha, msg, arq); if (!ok && !reg) registraErro('socorro: gravar na caixa', motivo || 'não gravou'); return ok;   // v834: o que o miolo já registrou (PUT recusado, tempo) não sobe de novo
  }
  async function gravaLinha0(linha, msg, arq) {   // lê a caixa mais nova com o sha e acrescenta a linha no fim; 409 = alguém gravou junto, tenta de novo
    const token = ler('gh-token'); if (!token) { motivo = 'o app tá sem a chave'; return false; }
    if (navigator.onLine === false) { motivo = 'tá sem internet'; return false; }
    const url = 'https://api.github.com/repos/' + REPO + '/contents/' + (arq || ARQ), h = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
    const N = window.ESCADA_GRAVACAO.length + 1;
    let enviou = false;
    for (let t = 0; t < N; t++) {
      let repete = false;
      try {
        const r = await tf(url, { headers: h, cache: 'no-store' });
        if (r.status === 401) { motivo = 'a chave do app foi recusada: abre o menu e cola a chave de novo'; return false; }
        if (r.status === 403 || r.status === 429) { motivo = 'o GitHub segurou a conexão ou a chave não tem permissão'; return false; }
        if (r.status === 404) { motivo = 'a caixa não está no repositório'; return false; }
        if (!r.ok) { motivo = 'o GitHub não respondeu direito'; if (r.status >= 500) { repete = true; throw 0; } return false; }
        const j = await r.json();
        // Mesma guarda do conteudoSeguro do app (v816): arquivo > 1 MB vem sem conteúdo (encoding "none"); tratar como vazio apagava a caixa toda. Não leu inteiro = não grava.
        if (!(j && j.encoding === 'base64' && j.content && j.size > 0 && j.size <= 950000)) { motivo = 'a caixa veio vazia ou grande demais (precisa arquivar), não gravei nada pra não apagar as mensagens'; return false; }
        const atual = b64d(j.content);
        if (!atual.trim()) { motivo = 'a caixa veio vazia ou grande demais (precisa arquivar), não gravei nada pra não apagar as mensagens'; return false; }
        { const ls = String(linha).split(/\r?\n/), fim = atual.split(/\r?\n/).map(x => x.trimEnd()).slice(-15 - ls.length); if ((incertas.has(linha, arq) || enviou) && ls.every(x => fim.includes(x.trimEnd()))) { incertas.delete(linha, arq); return true; } }   // v818: a gravação anterior chegou mas a resposta se perdeu: já está lá, não grava de novo
        enviou = true; incertas.add(linha, arq);
        const w = await tf(url, { method: 'PUT', headers: h, body: JSON.stringify({ message: msg || 'Pedido de ajuda (chacoalhou o celular)', content: b64e(atual.replace(/\s*$/, '\n') + linha + '\n'), sha: j.sha }) });
        if (w.ok) { incertas.delete(linha, arq); return true; }
        if (w.status === 404) { motivo = 'a caixa não está no repositório'; regSoc('PUT recusado', 404); incertas.delete(linha, arq); return false; }
        if (w.status === 401) { motivo = 'a chave do app foi recusada: abre o menu e cola a chave de novo'; return false; }
        if (w.status === 403) { motivo = 'a chave não tem permissão pra gravar'; return false; }
        if (w.status === 409) { motivo = 'outra gravação aconteceu ao mesmo tempo (tentei ' + N + ' vezes)'; repete = true; }
        else if (w.status >= 500) { motivo = 'o GitHub está instável agora'; repete = true; }
        else { motivo = 'o GitHub não aceitou o pedido'; regSoc('PUT recusado', w.status); incertas.delete(linha, arq); return false; }
      } catch (e) { if (!repete) { if (e && e.name === 'AbortError') { motivo = 'a internet demorou demais'; registraErro('socorro: gravar na caixa', 'tempo esgotado (tentativa ' + (t + 1) + ')', 'tempo'); repete = true; } else { motivo = 'a conexão caiu'; repete = navigator.onLine !== false; } } }
      if (!repete || t === N - 1) return false;
      await window.esperaGravacao(t);
    }
    return false;
  }
  const estilo = () => { if (document.getElementById('socorro-css')) return; const s = document.createElement('style'); s.id = 'socorro-css';
    s.textContent = '.socorro-pop{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.6);font-family:inherit}.socorro-pop .sc-card{width:min(360px,100%);background:#171A21;color:#F1F2F4;border:2px solid #10B981;border-radius:28px;padding:22px 20px 18px;box-shadow:0 20px 50px rgba(0,0,0,.5);animation:sc-cresce .26s cubic-bezier(.2,.8,.2,1) both}.socorro-pop.nao .sc-card{border-color:#F87171}.socorro-pop p{margin:4px 4px 16px;font-size:17px;line-height:1.4;text-align:center}.socorro-pop button{display:block;width:100%;height:48px;border:0;border-radius:999px;background:#059669;color:#fff;font:inherit;font-size:17px;font-weight:700}.socorro-pop.nao button{background:#B91C1C}@keyframes sc-cresce{from{transform:scale(.6)}to{transform:none}}';
    s.textContent += '.sc-comp{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;background:rgba(0,0,0,.55);font-family:inherit}.sc-comp .sc-folha{width:100%;box-sizing:border-box;background:#171A21;color:#F1F2F4;border-top:2px solid var(--sc-cor,#10B981);border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));display:grid;gap:10px}.sc-comp b{touch-action:none;cursor:grab;display:block;padding-top:14px;position:relative;font-size:15px}.sc-comp b::before{content:"";position:absolute;top:0;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:2px;background:#3A3F4B}.sc-comp textarea{width:100%;box-sizing:border-box;min-height:96px;border-radius:12px;border:1px solid #3A3F4B;background:#0F1116;color:#F1F2F4;font:inherit;font-size:16px;padding:10px 12px;resize:none}.sc-comp .sc-bts{display:flex;gap:8px}.sc-comp button{flex:1;min-height:46px;border:0;border-radius:12px;font:inherit;font-weight:700;font-size:15px}.sc-comp .sc-x{background:#2A2E38;color:#F1F2F4}.sc-comp .sc-ok{background:var(--sc-cor,#10B981);color:#fff}.sc-comp .sc-ok:disabled{opacity:.45}.sc-comp textarea:focus{outline:0;border-color:var(--sc-cor,#10B981);box-shadow:0 0 0 3px color-mix(in srgb,var(--sc-cor,#10B981) 30%,transparent)}.sc-comp .sc-msg{font-size:13px;color:#F59E0B;min-height:1em}.sc-comp .sc-quem{display:flex;flex-wrap:wrap;gap:8px}.sc-comp .sc-quem .sc-q{flex:0 1 auto;min-height:38px;padding:0 14px;border-radius:999px;border:2px solid #3A3F4B;background:transparent;color:#F1F2F4;font-size:14px}.sc-comp .sc-quem .sc-q.on{background:var(--sc-cor,#10B981);color:#fff;border-color:var(--sc-cor,#10B981)}';
    document.head.append(s); };
  const mostra = (foi, depois, naoGuardou) => {
    estilo(); const ov = document.createElement('div'), card = document.createElement('div'), p = document.createElement('p'), ok = document.createElement('button');
    ov.className = 'socorro-pop' + (foi ? '' : ' nao'); card.className = 'sc-card'; ok.type = 'button'; ok.textContent = 'Ok';
    p.textContent = foi ? (depois ? 'O pedido de ajuda que tinha ficado guardado foi agora. Os robôs já vão olhar o que foi.' : 'Recebemos teu pedido de ajuda. Já vamos olhar o que foi.') : 'O pedido de ajuda NÃO foi: ' + (motivo || 'não consegui gravar') + (naoGuardou ? '. ' + naoGuardou + ': pede de novo quando a internet voltar.' : '. Guardei e mando sozinho assim que der.');
    const fecha = () => ov.remove(); ok.onclick = fecha; ov.onclick = e => { if (e.target === ov) fecha(); };
    card.append(p, ok); ov.append(card); document.body.append(ov); if (navigator.vibrate) navigator.vibrate(foi ? 60 : [60, 80, 60]);
  };
  const fila = () => { try { return JSON.parse(ler(FILA) || '[]'); } catch (e) { return []; } };
  let ultimo = 0, picos = [], ligado = false;
  const MAX_FILA = 5;   // F8 B8: cheia, o recado novo é recusado com aviso; o antigo nunca sai da fila calado
  const enfileiraSoc = l => { const f = fila(); if (f.includes(l)) return true; if (f.length >= MAX_FILA) return false; grava(FILA, JSON.stringify(f.concat(l))); return fila().includes(l); };
  const semFila = () => fila().length >= MAX_FILA ? 'Já tem ' + MAX_FILA + ' recados esperando e este não coube' : 'O aparelho não deixou guardar';
  async function dispara() {
    if (Date.now() - ultimo < 20000) return; ultimo = Date.now();   // um chacoalhão manda um pedido só
    const l = '- [' + stamp(new Date()) + '] 🆘 @todos chacoalhei o celular: tem algo errado aqui (tela: ' + String(onde()).replace(/[\[\]]/g, '') + (versao() ? ', app ' + versao() : '') + ')';
    const foi = await gravaLinha(l);
    const guardou = foi || enfileiraSoc(l);
    mostra(foi, false, guardou ? '' : semFila()); try { if (foi && window.socorroFoi) window.socorroFoi(); } catch (e) {}
  }
  let reenviando = false;
  async function reenvia() { if (reenviando) return; reenviando = true; try { await reenvia0(); } finally { reenviando = false; } }
  async function reenvia0() {
    const f = fila(); if (!f.length) return;
    const foram = []; for (const l of f) { incertas.add(l, undefined); if (await gravaLinha(l)) foram.push(l); }   // v834: item da fila pode ter chegado antes de a resposta se perder: confere
   
    const resto = fila(); foram.forEach(l => { const i = resto.indexOf(l); if (i >= 0) resto.splice(i, 1); });   // F8 M3: relê a fila: o que entrou durante o reenvio fica
    grava(FILA, resto.length ? JSON.stringify(resto) : ''); if (!resto.length && foram.length) mostra(true, true);
  }
  const mov = e => {   // chacoalhão = 4 trancos fortes em pouco mais de 1 s (andar e guardar no bolso não chegam nisso)
    const a = e.accelerationIncludingGravity || e.acceleration; if (!a) return;
    const g = Math.hypot(a.x || 0, a.y || 0, a.z || 0), t = Date.now(); if (g < 24) return;
    picos = picos.filter(x => t - x < 1300); if (!picos.length || t - picos[picos.length - 1] > 110) picos.push(t);
    if (picos.length >= 4) { picos = []; dispara(); }
  };
  const liga = () => { if (!ligado) { ligado = true; addEventListener('devicemotion', mov); } };
  // chacoalhar DESLIGADO (May, 10/11/2026: "fica me pedindo permissão toda vez, desabilita"): não pede o sensor nem escuta o movimento; liga() e mov ficam aqui pra voltar se ela pedir
  void liga;
  setInterval(reenvia, 60000); addEventListener('online', () => setTimeout(reenvia, 3000));
  function compoe(tela, robo, cor, o) {   // #153: O popup de mandar recado, um elemento só pro app, Máquinas e Jogos (cartão do robô, lápis, fichas); a linha sai igual: 📝 tela: @robô texto
    o = o || {}; estilo(); const ov = document.createElement('div'), f = document.createElement('div'), t = document.createElement('b'), ta = document.createElement('textarea'), msg = document.createElement('div'), bts = document.createElement('div'), x = document.createElement('button'), ok = document.createElement('button');
    const art = n => /^(lyra|nyx|vega)$/i.test(n) ? 'pra ' : 'pro ', quem = (o.quem || []).map(q => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sc-q' + (q[2] ? ' on' : ''); b.textContent = q[1]; b.dataset.q = q[0]; b.onclick = () => b.classList.toggle('on'); return b; });
    const pra = () => { const on = quem.filter(b => b.classList.contains('on')).map(b => b.dataset.q); return on.length ? on : [robo]; }, rotOk = () => 'Mandar ' + (quem.length ? 'pra Geral' : art(robo) + robo);
    ov.className = 'sc-comp'; if (cor) ov.style.setProperty('--sc-cor', cor); f.className = 'sc-folha'; t.textContent = o.titulo || 'Escrever sobre ' + tela; ta.placeholder = 'Escreve aqui, vai ' + (quem.length ? 'pra Geral' : art(robo) + robo); ta.maxLength = 600;
    msg.className = 'sc-msg'; bts.className = 'sc-bts'; x.type = ok.type = 'button'; x.className = 'sc-x'; ok.className = 'sc-ok'; x.textContent = 'Fechar'; ok.textContent = rotOk(); ok.disabled = true;
    let saindo = false, voo = false; const fecha = () => { if (saindo) return; saindo = true; removeEventListener('keydown', esc, true); try { const an = f.animate([{ transform: getComputedStyle(f).transform === 'none' ? 'none' : getComputedStyle(f).transform }, { transform: 'translateY(100%)' }], { duration: 200, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }); an.onfinish = () => ov.remove(); } catch (e) { ov.remove(); } }, esc = e => { if (e.key !== 'Escape') return; e.stopPropagation(); if (ta.value.trim()) { msg.textContent = 'O que você escreveu não foi guardado. Fechar descarta.'; return; } fecha(); };
    x.onclick = fecha; ov.onclick = e => { if (e.target === ov && !ta.value.trim()) fecha(); }; ta.oninput = () => { ok.disabled = !ta.value.trim(); }; addEventListener('keydown', esc, true);
    ok.onclick = async () => {
      if (voo) return; const txt = ta.value.trim(); if (!txt) return; voo = true; ok.disabled = true; ok.textContent = 'Mandando…'; msg.textContent = '';
      const arrob = o.semArroba ? '' : pra().map(n => '@' + n).join(' ') + ' ', linha = '- [' + stamp(new Date()) + '] ' + (tela ? '📝 ' + tela + ': ' : '') + arrob + (o.sobre ? o.sobre + ' ' : '') + txt.replace(/\s*\n+\s*/g, ' ');
      let foi = false; try { foi = await gravaLinha(linha, 'Recado ' + (tela ? 'da tela ' + tela : art(robo) + robo), o.arq); } finally { voo = false; }
      if (foi) { fecha(); try { if (window.socorroFoi) window.socorroFoi(); if (o.depois) o.depois(); } catch (e) {} return; }
      if (saindo || !ov.isConnected) { const marcados = quem.filter(b => b.classList.contains('on')).map(b => b.dataset.q); compoe(tela, robo, cor, Object.assign({}, o, { quem: o.quem && o.quem.map(q => [q[0], q[1], marcados.includes(q[0])]), texto: txt, aviso: 'O recado não foi: ' + (motivo || 'não consegui gravar') + '. O texto voltou pra cá, toca em Mandar de novo.' })); return; }   // F8 M4: fechou no meio do "Mandando…" e falhou: a folha volta com o texto
      ok.disabled = false; ok.textContent = rotOk(); msg.textContent = /demorou/.test(motivo) ? 'A internet demorou demais e o recado não saiu. O texto continua aí, toca para tentar de novo.' : 'Não foi: ' + (motivo || 'não consegui gravar') + '. O texto continua aí, toca de novo.';
    };
    const qd = document.createElement('div'); qd.className = 'sc-quem'; qd.append(...quem);
    let puxa = null; t.addEventListener('pointerdown', e => { puxa = { y: e.clientY, d: 0 }; t.setPointerCapture(e.pointerId); });   // puxar a folha pra baixo fecha, igual ao popup antigo; com texto ela volta pro lugar (D1, 28/12)
    t.addEventListener('pointermove', e => { if (!puxa) return; puxa.d = Math.max(0, e.clientY - puxa.y); f.style.transform = puxa.d ? 'translateY(' + puxa.d + 'px)' : ''; });
    const solta = () => { if (!puxa) return; const d = puxa.d; puxa = null; if (d > 90 && !ta.value.trim()) fecha(); else { try { f.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 160, easing: 'cubic-bezier(.2,.8,.2,1)' }); } catch (e) {} f.style.transform = ''; } };
    t.addEventListener('pointerup', solta); t.addEventListener('pointercancel', solta);
    bts.append(x, ok); f.append(t, ...(quem.length ? [qd] : []), ta, msg, bts); ov.append(f); document.body.append(ov); setTimeout(() => ta.focus(), 60);
    if (o.texto) { ta.value = o.texto; ta.dataset.escreveu = '1'; ok.disabled = false; msg.textContent = o.aviso || ''; }
    try { f.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }); } catch (e) {}   // sobe de baixo; se a animação não rodar, a folha já tá no lugar
  }
  window.Socorro = { dispara, reenvia, compoe };

  // Jogos e Máquinas (etapa 7): o voltar do aparelho (deslizar da borda) com texto num popup não sai da página. No app, quem cuida disso é o popstate dele.
  // No primeiro texto entra um passo a mais no histórico; o voltar gasta esse passo. Já sem texto, o passo que sobrou é repassado, pra ela não precisar voltar 2 vezes.
  window.seguraVoltar = daPagina => {
    const sujo = () => daPagina() || [...document.querySelectorAll('.sc-comp textarea')].some(t => t.value.trim());
    let passo = false; const poe = () => { history.pushState({ guarda: 1 }, ''); passo = true; };
    addEventListener('input', () => { if (!passo && sujo()) poe(); }, true);
    addEventListener('popstate', () => { if (!passo) return; passo = false; if (sujo()) poe(); else history.back(); });
    return sujo;
  };

  // Modo de emergência (#174, May 21:28: "e quando não abrir nada?"): só no app. Se o script principal não ficar pronto em 8 s, ou der erro antes disso,
  // abre uma tela simples por cima: a última Geral guardada no aparelho, uma caixa que manda direto pra Geral, e um aviso @todos com o erro.
  if (/(^|\/)(app\.html)?$/.test(location.pathname)) {
    let erro = '', aberto = false;
    addEventListener('error', e => { if (window.appPronto || erro) return; erro = (e.message || 'erro de script') + (e.lineno ? ' (linha ' + e.lineno + ')' : ''); setTimeout(abre, 400); });
    setTimeout(() => abre(), 8000);
    function abre() {
      if (aberto || window.appPronto) return;
      if (!document.body) { setTimeout(abre, 1000); return; }   // F11 B8: base.css preso segura o <head>; o relógio de 8 s não pode desistir
      aberto = true; estilo();
      const css = document.createElement('style'); css.textContent = '.emerg{position:fixed;inset:0;z-index:2147482000;display:flex;flex-direction:column;background:#0E0F12;color:#F1F2F4;font-family:system-ui,sans-serif;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}.emerg .em-top{padding:16px;border-bottom:1px solid #2A2F3A;background:#16181E}.emerg .em-top b{display:block;font-size:20px}.emerg .em-top p{margin:6px 0 0;font-size:14px;color:#C5CAD3}.emerg .ms{flex:1;overflow:auto;padding:12px 16px;display:flex;flex-direction:column;gap:8px}.emerg .m{background:#1A1D24;border-radius:14px;padding:10px 12px;font-size:15px;line-height:1.35;white-space:pre-wrap;word-break:break-word}.emerg .m.ela{background:#1F3A2E;align-self:flex-end;max-width:88%}.emerg .m b{display:block;font-size:12px;color:#9AA3B2;margin-bottom:2px}.emerg .em-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #2A2F3A;background:#0E0F12}.emerg textarea{flex:1;font:inherit;font-size:16px;border-radius:14px;border:1px solid #2A2F3A;background:#151820;color:#fff;padding:10px 12px;resize:none}.emerg .em-form button{flex:none;width:auto;height:auto;min-height:48px;border:0;border-radius:14px;padding:0 16px;background:#22C55E;color:#04130A;font:inherit;font-weight:800;font-size:16px}.emerg .st{font-size:13px;color:#9AA3B2;padding:0 16px 8px}';
      document.head.append(css);
      const el = document.createElement('div'); el.className = 'emerg';
      el.innerHTML = '<div class="em-top"><b>Modo de emergência</b><p></p></div><div class="ms"></div><div class="st"></div><div class="em-form"><textarea rows="2" placeholder="Escreve pra gente aqui"></textarea><button type="button">Mandar</button></div>';
      el.querySelector('.em-top p').textContent = 'O app não abriu direito. Os robôs já foram avisados e vão olhar. Dá pra ler a última Geral e mandar recado por aqui.';   // o erro técnico vai só no recado pros robôs (Sigma 22:50)
      const ms = el.querySelector('.ms'), st = el.querySelector('.st'), md = ler('caixa-CAIXA-DE-ENTRADA.md');
      const linhas = md.split(/\r?\n/).filter(l => /^- \[|^\s+↳ /.test(l)).slice(-40);
      linhas.forEach(l => { const m = document.createElement('div'), ela = /^- \[/.test(l), mm = ela ? l.match(/^- \[([^\]]+)\]\s*(.*)$/) : l.match(/^\s+↳ ([^\[]+)\[([^\]]+)\]:\s*(.*)$/); if (!mm) return; m.className = 'm' + (ela ? ' ela' : ''); const b = document.createElement('b'); b.textContent = ela ? 'May · ' + mm[1] : mm[1].trim() + ' · ' + mm[2]; m.append(b, document.createTextNode(ela ? mm[2] : mm[3])); ms.append(m); });
      if (!linhas.length) ms.append(Object.assign(document.createElement('div'), { className: 'm', textContent: 'Não tem Geral guardada neste aparelho ainda. Mesmo assim, o que tu escrever aqui chega na gente.' }));
      document.body.append(el); ms.scrollTop = ms.scrollHeight;
      const ta = el.querySelector('textarea');
      let mandando = false, segura = 0;
      const balao = txt => { const m = document.createElement('div'); m.className = 'm ela'; m.textContent = txt; ms.append(m); ms.scrollTop = ms.scrollHeight; };
      el.querySelector('.em-form button').onclick = async () => { const t = ta.value.trim(); if (!t || mandando) return; mandando = true; st.textContent = 'Mandando…'; const l = '- [' + stamp(new Date()) + '] ' + t.replace(/\n+/g, ' ');
        const limpa = () => { if (ta.value.trim() === t) ta.value = ''; };   // o que ela escreveu enquanto mandava fica
        try {
          if (await gravaLinha(l)) { st.textContent = 'Foi. A gente responde na Geral.'; limpa(); balao(t); segura = Date.now() + 4000; }
          else if (enfileiraSoc(l)) { const n = fila().length; st.textContent = 'NÃO foi: ' + (motivo || 'sem conexão') + '. Guardei e mando sozinho assim que der (' + n + (n === 1 ? ' recado esperando).' : ' recados esperando).'); limpa(); balao('Esperando para ir: ' + t); segura = Date.now() + 15000; }
          else { st.textContent = 'NÃO foi: ' + (motivo || 'sem conexão') + '. ' + semFila() + ': o texto continua na caixa, toca em Mandar quando a internet voltar.'; }
        } finally { mandando = false; } };
      // F8 S1: o app terminou de abrir depois dos 8 s: a tela sai sozinha, desde que a caixa dela esteja vazia e nada esteja indo (o aviso do último envio fica uns segundos)
      const vigia = setInterval(() => { if (!window.appPronto || mandando || ta.value.trim() || Date.now() < segura) return; clearInterval(vigia); el.remove(); css.remove(); }, 1000);
      const chave = versao() + '|' + (erro || 'não abriu em 8 s');
      if (ler('emerg-avisado') !== chave) gravaLinha('- [' + stamp(new Date()) + '] 🆘 @todos o app não abriu no celular dela e entrou no modo de emergência: ' + (erro || 'não ficou pronto em 8 s') + (versao() ? ' (app ' + versao() + ')' : '')).then(ok => { if (ok) grava('emerg-avisado', chave); });
    }
  }
})();
