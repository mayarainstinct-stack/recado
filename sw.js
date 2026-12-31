// Service worker dos Recados: notificação push, abrir sem internet e versão inteira de uma vez. Histórico: docs/HISTORICO-SW.md
// v898 Diagnóstico mostra mais alertas no cartão, conexão nas falhas e histórico de temperatura; v897 Relatos de outras com lista para ir direto a um relato; v896 Relatório do Diagnóstico sem palavra partida no PDF e sem corte em celular estreito; v895 Relatório do Diagnóstico cabe no celular sem partir palavras e datas; v894 Ferramentas do Diagnóstico mostram só o que cada computador sabe fazer e as tabelas não partem palavra; v893 Diagnóstico mostra processador, uso, saúde do disco e eventos do Windows; v892 Máquinas e consoles: textos começam com maiúscula; v891 Catálogo no computador com a foto alta nos cartões e as opções em colunas; v890 Área de toque de 44 px nas caixinhas, números de passo, "+ item", Todos/Falta e Cartões/Lista, sem mudar o desenho; Estúdio mostra a versão sem "v" repetido; v889 Textos do Marca e do setup de música começam com maiúscula; unidade de exame e nome de versão do Estúdio ficam como são; v888 Diagnóstico: menu com ícones (numa linha só no celular), área Relatórios, saúde em anel e, no PC, armazenamento e resumo de alertas na Visão geral; v887 Jogos no PC com mouse: setas nas fileiras e na Parede da Vitória, carta menos larga, Editar e Lançar em coluna; v886 Finanças no layout do modelo (topo verde-escuro, Finanças+ e sino de atrasadas, Suas contas, alvo 3D) e nome do computador no Diagnóstico; v885 Planta: a Copa mostra o nome ao abrir e o hack sai como rack; Diagnóstico avisa sensor de temperatura inválido; v884 Diagnóstico mostra a temperatura da CPU quando o computador mede; textos começam com maiúscula na fonte; v882 Lembrete de conta parcelada volta todo mês até quitar; robô trabalhando calado conta como online; o que ela chamou e não respondeu, não; v881 Sim do lembrete lança o que a conta diz agora, a última parcela leva os centavos e o mesmo lembrete não entra em dobro por dois aparelhos; v880 Lembrete de conta parcelada lança só a parcela, sem passar do que falta; v879 Pagamento que chega com toque na fila continua na tela se esse toque falhar; v878 Parcela recebida no detalhe de quem deve e o Desfazer do Desmarcado não entram em dobro com o lembrete; rota e código de lugar do Google; v877 Quadro: gravação que falha não troca o quadro debaixo do dedo; ícone de Saúde nas contas; conta sem valor não aparece como quitada; pagamento marcado no lembrete e na tela não entra em dobro; mapa abre no Mapas da Apple; v876 Quadro: outra aba abre no topo, a lista não anda com o cartão na mão e o segundo cartão pega logo depois do primeiro; formulário que grava na segunda tentativa tira da tela o aviso da falha; v875 Aviso dos troféus volta ao abrir o crachá, a Avaliação ou a insígnia; afinação de cada guitarra guardada no app, e diz a causa quando não grava; textos de tela começam com maiúscula; Agenda: endereço comprido quebra a linha em vez de sair cortado; Quadro não conta UM DIA nem ROTINA como pendência; identidade do E-controle descreve o selo certo; v874 Planta: nomes inteiros na borda, afastar fecha o cômodo, medidas com 2 casas; Finanças: Te devem com o total geral e sem linha repetida; aba Links com o cartão do tamanho do texto; aviso dos troféus aparece uma vez por tela; v873 Aviso dos troféus: tela nova avisa a falha mesmo com tentativa automática no ar, e o aviso sai ao fechar o crachá ou a Avaliação; v872 Selo do console e PROGRESSO com base escura na ficha do jogo; v871 Menu com arquivo ruim mantém o Menu bom guardado; troféus continuam tentando com o quadro à vista; v870 Troféus voltam sozinhos depois de falha de internet; Menu novo com defeito não derruba o que está na tela; v869 App mais leve: Menu abre na hora, troféus lidos só quando aparecem, Geral e troca de telas sem engasgo; v868 Ficha do jogo: topo numa linha com sigla do console, N64 legível; v867 Acertos de cor, cantos e toques seguidos nas Finanças; app 2026-12-30.894, 30/12/2026.
// Versao deste sw.js = a do app.html (meta app-versao). Subir junto TODA vez: o nome do cache das paginas leva a versao, e e isso que
// faz app.html, base.css e scripts da MESMA versao sairem juntos (v824).
const VERSAO = '2026-12-31.898';
const CACHE_PAGINAS = 'recados-paginas-' + VERSAO;   // so este prefixo e apagado ao ativar; dados, fotos e estaticos (outros nomes) ficam
const PREFIXO_PAGINAS = 'recados-paginas-';
const PAGINAS_BASE = ['./', 'index.html', 'app.html', 'manifest.json', 'jogos.html', 'maquinas.html'];   // jogos e maquinas entram ja na instalacao: abrem sem internet logo depois de uma publicacao
const reg = (onde, err) => console.error('[sw ' + VERSAO + '] ' + onde + ': ' + ((err && err.message) || err));
const versaoDe = html => (html.match(/<meta name="app-versao" content="([^"]+)"/) || [])[1] || '';
const chaveDe = u => u.origin + u.pathname + u.search;   // URL inteira, com o ?v=: base.css?v=823 e base.css?v=824 sao arquivos diferentes
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil((async () => {
  // Pagina e tudo o que ela usa entram juntos, da mesma publicacao; se um dos que ela exige falhar, a instalacao falha e o sw velho (com o cache velho inteiro) segue valendo
  const c = await caches.open(CACHE_PAGINAS), esc = self.registration.scope;
  const pega = async (n, exige) => {
    const u = new URL(n, esc);
    try { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status); const t = (u.pathname.endsWith('app.html') ? await r.clone().text() : ''); await c.put(chaveDe(u), r); return t; }
    catch (err) { reg('guardar ' + n, err); if (exige) throw err; return ''; }
  };
  const html = await pega('app.html', true);
  const vHtml = versaoDe(html); if (vHtml && vHtml !== VERSAO) reg('versao do app.html (' + vHtml + ') difere da do sw', 'subir a VERSAO do sw.js junto');
  const usados = [...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css)(?:\?[^"]*)?)"/gi)].map(x => x[1]);   // base.css?v=, socorro.js?v=, garagem.js?v= exatamente como a pagina pede
  await Promise.all([...PAGINAS_BASE.filter(n => n !== 'app.html').map(n => pega(n, false)), ...usados.map(n => pega(n, true)), pega('arte/trofeus.js?v=' + VERSAO, false)]);   // ja guarda a pagina na instalacao: a 1a abertura sem rede funciona
})()); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  try { await Promise.all((await caches.keys()).filter(k => k.startsWith(PREFIXO_PAGINAS) && k !== CACHE_PAGINAS).map(k => caches.delete(k))); } catch (err) { reg('apagar cache velho', err); }
  await self.clients.claim();
})()));
const CACHE_ESTATICO = 'recados-estatico-v1', MAX_ESTATICO = 300;
const CACHE_VENDOR = 'recados-vendor-v1';   // v829: three.js do repositorio; a pasta leva a versao no nome (vendor/three-0.160.0), entao o conteudo nunca muda: cache primeiro, fora do cache por versao (nao rebaixa 1,4 MB a cada publicacao)
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method === 'GET' && u.origin === self.location.origin && /\/vendor\/[^/]+-\d[^/]*\//.test(u.pathname)) {
    e.respondWith(caches.open(CACHE_VENDOR).then(async c => {
      const salvo = await c.match(e.request); if (salvo) return salvo;
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone()).catch(err => reg('guardar vendor', err));
      return r;
    }).catch(err => { reg('cópia vendor ' + u.pathname, err); return fetch(e.request); }));
    return;
  }
  if (e.request.method === 'GET' && u.origin === self.location.origin && (e.request.mode === 'navigate' || /(\/|\.html|\.js|\.css|manifest\.json)$/i.test(u.pathname)) && !/sw\.js$/i.test(u.pathname)) {
    // Arquivo com ?v= (base.css, socorro.js, garagem.js): a versao esta na URL, entao o conteudo nunca muda; cache primeiro, por URL inteira. A app.html que pediu
    // base.css?v=824 sempre recebe o de 824, nunca o velho nem o novo de outra publicacao; sem copia, vai pra rede e guarda.
    if (/\.(js|css)$/i.test(u.pathname) && /[?&]v=/.test(u.search)) {
      const k = chaveDe(u);
      e.respondWith(caches.open(CACHE_PAGINAS).then(async c => {
        const salvo = await c.match(k); if (salvo) return salvo;
        const r = await fetch(e.request);
        if (r.ok) c.put(k, r.clone()).catch(err => reg('guardar ' + k, err));
        return r;
      }).catch(err => { reg('cópia ' + k, err); return fetch(e.request); }));   // armazenamento com defeito não derruba o app: vai pela rede
      return;
    }
    // A casca (./ e index.html, 3 KB que quase nunca mudam) sai do cache na hora e a rede atualiza por tras: vale na abertura seguinte. A versao do app
    // continua vindo do app.html, que e rede primeiro (D2, 28/12/2026)
    const raiz = new URL(self.registration.scope).pathname, casca = u.pathname === raiz || u.pathname === raiz + 'index.html';
    // Pagina (navegacao, app.html): rede primeiro, a copia guardada vale se a rede falha ou demora mais de 3 s (4G fraco, Sigma 12/11/2026); a rede termina por tras e guarda a nova
    const chave = chaveDe(new URL(u.origin + u.pathname + (/\.(js|css)$/i.test(u.pathname) ? u.search : '')));
    // app.html de OUTRA versao passa pra pagina mas nao entra neste cache: guardada sem o css e os js dela, a proxima abertura sem internet vinha sem visual. A versao nova entra inteira pelo install do sw dela
    // Mesmo ETag da cópia guardada = mesmo arquivo: não lê o 1,85 MB nem regrava (D3, 28/12/2026)
    let veio = null;   // a resposta boa, pro caso de não haver cópia guardada e o armazenamento falhar
    const rede = fetch(e.request).then(async r => {
      if (!r.ok) return r;
      veio = r;
      const c = await caches.open(CACHE_PAGINAS), tag = r.headers.get('etag');
      if (tag) { const tem = await c.match(chave); if (tem && tem.headers.get('etag') === tag) return r; }
      // Não coube no aparelho = a resposta boa da rede vale assim mesmo. Qualquer outra falha (corpo que caiu no meio, com o nome que o Safari der) vai pra cópia guardada
      if (!chave.endsWith('/app.html') || versaoDe(await r.clone().text()) === VERSAO) await c.put(chave, r.clone()).catch(err => { if (!err || err.name !== 'QuotaExceededError') throw err; reg('guardar ' + u.pathname, err); });
      return r;
    });
    e.waitUntil(rede.catch(err => { reg('rede ' + u.pathname, err); }));
    e.respondWith(caches.open(CACHE_PAGINAS).then(c => c.match(chave)).catch(err => { reg('cópia ' + u.pathname, err); return null; }).then(salvo => {
      // sem cópia guardada: armazenamento com defeito não pode impedir a página de abrir; erro de rede continua sendo erro
      if (!salvo) return rede.catch(err => veio && !/^(TypeError|AbortError|NetworkError)$/.test(err && err.name) ? veio : Response.error());
      if (casca) return salvo;
      // v832: resposta nao-ok (404/5xx do Pages no meio de uma publicacao) nunca vale quando ha copia guardada, e nunca entra no cache
      return Promise.race([rede.then(r => r.ok ? r : salvo).catch(() => salvo), new Promise(ok => setTimeout(() => ok(salvo), 3000))]);
    }));
    return;
  }
  if (e.request.method !== 'GET' || u.origin !== self.location.origin || !/\/(avatares|fontes|marca)\/|\.(png|jpe?g|webp|gif|svg|ttf|woff2?)$/i.test(u.pathname)) return;   // só imagem e fonte do próprio site
  e.respondWith(caches.open(CACHE_ESTATICO).then(async c => {
    const salvo = await c.match(e.request);
    if (salvo) return salvo;   // cache-first: a 2ª vez abre na hora, até sem internet
    const r = await fetch(e.request);
    if (r.ok) { c.put(e.request, r.clone()).catch(err => reg('guardar estatico', err)); c.keys().then(ks => Promise.all(ks.slice(0, Math.max(0, ks.length - MAX_ESTATICO)).map(k => c.delete(k)))).catch(err => reg('limpar estatico', err)); }
    return r;
  }).catch(err => { reg('estatico ' + u.pathname, err); return fetch(e.request); }));
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  // avisa as páginas abertas pra buscarem a mensagem nova na hora + mostra a notificação -- as duas
  // dentro do MESMO waitUntil, senão o navegador pode matar o service worker antes do postMessage
  // sair (ele só garante vida pro que está dentro do waitUntil) e o app aberto não busca o recado na hora
  e.waitUntil(Promise.all([
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => cs.forEach(c => c.postMessage('novo'))),
    self.registration.showNotification(d.title || 'Recados', {
      body: d.body || 'Chegou recado novo',
      icon: 'apple-touch-icon.png',
      badge: 'favicon.png',
      tag: 'recados-' + (d.conv || 'geral'),
      data: { conv: d.conv || '', foto: d.foto || '' },
      renotify: true
    })
  ]));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  // Tocou na notificação: abre (ou traz pra frente) a conversa certa (Geral ou Trabalho) já no modo de responder.
  // O pedido vai no endereço (#responder=...), não em postMessage: se a página recarregar no meio, o hash continua lá.
  const conv = (e.notification.data && e.notification.data.conv) || '', foto = (e.notification.data && e.notification.data.foto) || '';
  const lem = (e.notification.data && e.notification.data.lembrete) || '';   // lembrete em popup (09/11/2026): abre o app na janela Sim · Não · Ver
  const abrir = (e.notification.data && e.notification.data.abrir) || '';   // tela pra abrir direto (ex.: reavaliacao, 19/11/2026)
  const url = lem ? './#lembrete=' + encodeURIComponent(lem) : './#responder=' + encodeURIComponent(conv) + (foto ? '&foto=' + encodeURIComponent(foto) : '') + (abrir ? '&abrir=' + encodeURIComponent(abrir) : '');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async cs => {
    for (const c of cs) {
      if (!('focus' in c)) continue;
      try { await c.focus(); } catch (err) {}
      // navigate só vale pra janela controlada por este sw; sem ele (ou se falhar) fica o postMessage de antes
      if ('navigate' in c) { try { if (await c.navigate(url)) return; } catch (err) {} }
      c.postMessage({ responder: conv, foto, hash: url.slice(2) }); return;
    }
    return self.clients.openWindow(url);
  }));
});
