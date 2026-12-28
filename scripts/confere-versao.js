// Falha (saida 1) se app-versao do app.html, base.css ?v= do app.html, VERSAO do sw.js e versao.txt nao forem a mesma. Roda no pre-commit (.githooks/pre-commit).
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), le = f => fs.readFileSync(path.join(raiz, f), 'utf8');
const app = le('app.html'), sw = le('sw.js');
const a = (app.match(/<meta name="app-versao" content="([^"]+)"/) || [])[1];
const b = (app.match(/base\.css\?v=([0-9.\-]+)/) || [])[1];
const c = (sw.match(/^const VERSAO = '([^']+)'/m) || [])[1];
let d; try { d = le('versao.txt').trim(); } catch (e) { console.error('versao.txt: nao deu pra ler (' + e.message + '). Ele tem que ter o mesmo numero da app-versao.'); process.exit(1); }
console.log('app-versao=' + a + '  base.css ?v=' + b + '  sw.js VERSAO=' + c + '  versao.txt=' + d);
if (!a || a !== b || a !== c || a !== d) { console.error('As quatro versoes tem que ser iguais (app-versao, base.css ?v=, VERSAO do sw.js e versao.txt).'); process.exit(1); }
// socorro.js e garagem.js: mudou em relação ao que está publicado (origin/main) = ?v= novo, senão o sw do iPhone entrega o arquivo velho do cache para a página nova
const { execFileSync } = require('child_process'), doMain = f => execFileSync('git', ['show', 'origin/main:' + f], { cwd: raiz, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'pipe'] });
const nv = (html, f) => (html.match(new RegExp(f.replace('.', '\\.') + '\\?v=(\\d+)')) || [])[1], lf = t => t.replace(/\r\n/g, '\n');
let ruim = false;
const paginas = { 'socorro.js': ['app.html', 'jogos.html', 'maquinas.html'], 'garagem.js': ['app.html'] };
for (const f in paginas) {
  const vs = paginas[f].map(p => nv(le(p), f));
  if (!vs[0] || vs.some(v => v !== vs[0])) { ruim = true; console.error(f + ': o ?v= tem que existir e ser igual em ' + paginas[f].join(', ') + ' (achei ' + vs.join(', ') + ').'); continue; }
  let velho, noAr; try { velho = doMain(f); noAr = nv(doMain('app.html'), f); } catch (e) { console.log(f + ': sem origin/main neste clone, comparacao com o publicado pulada (' + String(e.message).split('\n')[0] + ')'); continue; }
  if (noAr === vs[0] && lf(velho) !== lf(le(f))) { ruim = true; console.error(f + ' mudou e continua com ?v=' + vs[0] + ', o mesmo do origin/main: suba o numero em ' + paginas[f].join(', ') + '.'); }
}
if (ruim) process.exit(1);
