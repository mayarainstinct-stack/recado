// Falha (saida 1) se app-versao do app.html, base.css ?v= do app.html e VERSAO do sw.js nao forem a mesma. Roda no pre-commit (.githooks/pre-commit).
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..'), le = f => fs.readFileSync(path.join(raiz, f), 'utf8');
const app = le('app.html'), sw = le('sw.js');
const a = (app.match(/<meta name="app-versao" content="([^"]+)"/) || [])[1];
const b = (app.match(/base\.css\?v=([0-9.\-]+)/) || [])[1];
const c = (sw.match(/^const VERSAO = '([^']+)'/m) || [])[1];
console.log('app-versao=' + a + '  base.css ?v=' + b + '  sw.js VERSAO=' + c);
if (!a || a !== b || a !== c) { console.error('As tres versoes tem que ser iguais (app-versao, base.css ?v= e VERSAO do sw.js).'); process.exit(1); }
