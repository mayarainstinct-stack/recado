// v864 Registro de erros: só a marca de enviado não caber não gera relato a mais; linha estragada no registro não derruba mais o relato; app 2026-12-28.864, 28/12/2026.
// v863 Revisão geral: valor com centavos em Finanças, gravações que falhavam caladas, formulários que perdiam o texto, Viagens e Obra na virada do ano, avisos com a causa e 'Abrir de novo'; app 2026-12-28.863, 28/12/2026.
// v862 Mídia em linha solta na Geral aparece com play ('Sem nome'); som que o iPhone recusa não vira erro de tela; 'Baixar assim mesmo' na fila cheia; registro de erros; app 2026-12-28.862, 28/12/2026.
// v861 Salvar do vídeo não morre se o iPhone não responder; teto de memória nos vídeos em HD; avisos do Compartilhar; app 2026-12-24.861, 24/12/2026.
// v860 Compartilhar de áudio e arquivo manda um arquivo só (sem título junto; toque duplo não baixa cópia), May; app 2026-12-24.860, 24/12/2026.
// v859 Baixar em HD: um por vez com fila (Na fila, Cancelar); fechar o Compartilhar não segura mais a atualização; troféu 'Até Postar' (Lyra, robô da semana 18-24/12); app 2026-12-24.859, 24/12/2026.
// v858 Vídeo: visualiza na versão leve e baixa em HD com barra, % e MB (Geral e Estúdio); app 2026-12-23.858, 23/12/2026.
// v857 Geral: foto, video, audio e arquivo de robo na linha '- [hora] Robo: ...' aparecem com play/miniatura (antes saiam como texto); app 2026-12-23.857, 23/12/2026.
// v857 Registro de erros: falha de armazenamento (chave e tamanho), uso por chave no Diagnostico, cópia reserva quando o aparelho não deixa gravar, resposta do GitHub no erro; app 2026-12-23.857, 23/12/2026.
// v856 Troféu 'Tela do Dia' (Lyra, robô da semana 11-18/12): desenho da opção c (celular com sol e barra cheia) que a May escolheu; app 2026-12-21.856, 21/12/2026.
// v855 Geral: balao do envio que falhou ou ainda esta saindo tem o mesmo cabecalho (foto + nome) e o separador do dia dele (antes caia embaixo do dia anterior sem foto); 'tentar de novo' nao quebra mais deixando 'novo.' sozinho; app 2026-12-18.855, 18/12/2026.
// v854 Geral: o selo do topo diz a causa real e se atualiza quando o envio da certo; balao da falha com frase inteira (causa + o que fazer) e balao ja diz 'tentando de novo' durante as tentativas; app 2026-12-18.855, 18/12/2026.
// v851 Obra: abas numa linha so que desliza com o dedo (a regra de 600 px quebrava em grade 3x2 e engolia a rolagem) e aba nova Polly (casa/polly-renders.json: titulo, foto, Salvar foto, Copiar prompt); so exibicao; app-versao, base.css ?v= e VERSAO do sw.js em 851
// v850 Estudio de criacao: a grade de thumbnails usa quase a largura toda (6 px de cada lado no iPhone, vao de 4 px); so exibicao; app-versao, base.css ?v= e VERSAO do sw.js em 850
// v836 Mensagem enviada com a resposta perdida (4G fraco) nao duplica mais nem se o app fechar ou recarregar no meio: a marca de tentativa incerta agora fica guardada no aparelho por 24 h (e some no sucesso ou na recusa), e o reenvio confere se a linha ja esta na caixa antes de gravar de novo; duas mensagens iguais mandadas de proposito continuam gravando as duas; versao 2026-12-15.839
// v835 Leitura que falha ou vem vazia nao apaga mais nenhuma tela: todo arquivo de dados (menu, casa, contas, saude, config, catalogo, marca, reels) cai na ultima copia boa com o selo da hora e a causa real vai para o registro de erros (404 de arquivo novo nao faz ruido); leitura atrasada de tela que ja saiu nao pinta selo na tela nova
// v834 Relato de erros sem ruido: falha de "sem rede" com o aparelho offline vira um registro so (contagem + janela de tempo + telas), o mesmo erro repetido em ate 5 min soma a contagem, cada registro diz se estava online e a versao; duas mensagens iguais mandadas de proposito no mesmo minuto gravam as duas (so a tentativa que pode ter chegado confere se ja gravou); socorro.js?v=13; app-versao, base.css ?v= e VERSAO do sw.js em 834
// v832 Abrir o app no meio de uma publicacao do GitHub Pages (404/503) nao mostra mais a pagina de erro: com copia guardada, resposta nao-ok da rede e ignorada e nunca entra no cache; leitura vazia de arquivo que tinha conteudo nao apaga a lista nem marca dado fresco, vai pro anel de erros e mantem o selo de dado velho.
// v831 Mensagem de erro com a causa real (chave, sem internet, demora, GitHub instavel) nos envios, foto, consulta e notificacoes; fila da consulta nao descarta audio calado; gravaJson nao regrava conteudo igual.
// v830 Gravacao que nao pode duplicar nem perder o que foi digitado: Maquinas so fecha o formulario depois de confirmar a gravacao (falhou = texto fica, mensagem com a causa e Tentar de novo; escada e tempo limite do socorro.js; 401/403/404 nao repetem; resposta perdida nao duplica) e o app (diario da obra, pedido novo, narracao, pedido e contato de projeto) passa a dar id unico a entrada nova antes da escada, a muda so insere se o id ainda nao existe; app-versao e base.css 2026-12-14.830
// v829 Scripts de fora com trava de integridade: three.js (3D) agora vem do proprio repositorio (vendor/three-0.160.0, conferido contra o registry do npm) e o Leaflet do mapa tem integrity; se nao carregar, aparece mensagem clara em vez de tela em branco e o motivo vai pro anel de erros; vendor guardado no aparelho (recados-vendor-v1) e nao se apaga a cada versao; app-versao e base.css ?v= em 829
// v828 Foto, video e arquivo escolhidos ficam guardados no aparelho (mesmo IndexedDB do audio) antes do upload: se o iPhone fechar o app, voltam como baloes e sobem sozinhos pela fila, 1 vez cada, sem duplicar arquivo nem linha (nome fixo e conferencia no repositorio); video que nao cabe no aparelho avisa em vez de falhar calado.
// v827 Mandar outra mensagem nao trava mais enquanto um video ou foto grande sobe: fila unica de envio (cada mensagem vira balao "na fila", sai na ordem em que foi escrita, grava 1 vez so); falha de uma nao para as seguintes e aparece no balao dela; pode trocar de conversa com envio em andamento sem desenhar na errada; versao 2026-12-14.827
// v826 Anotar e pedido de ajuda nao ficam mais em "Mandando..." para sempre: toda chamada do socorro.js tem tempo limite (20 s ler, 90 s enviar, o mesmo do app), demora repete pela escada unica e, se nao der, diz "A internet demorou demais e o recado nao saiu"; toque duplo durante o envio nao dispara de novo; reenvio da fila nao se sobrepoe; PUT recusado (404/422) vai para o anel de erros; app-versao, base.css ?v= e VERSAO do sw.js em 826
// v825 Gravacao que bate em outra ao mesmo tempo (409) nao desiste em 3,6 s: escada unica de esperas (0,6 / 1,2 / 2,5 / 5 / 8 s com um pouco de aleatorio, definida em socorro.js e usada por envio, gravaLinha, gravaJson, gravaFixa, mandaPraLyra, excluir e pelo pedido de ajuda), relendo o arquivo antes de cada tentativa; so 409, 5xx, rede e demora repetem, chave recusada (401/403), arquivo ausente (404) e pedido recusado (422) param com mensagem propria; nenhuma mensagem mostra codigo de erro; scripts/confere-versao.js + .githooks/pre-commit; app-versao, base.css ?v= e VERSAO do sw.js em 825
// v824 Visual quebrado logo apos publicar ou no 4G lento: cache das paginas por versao (recados-paginas-<versao>) e pela URL inteira com o ?v= (app.html, base.css, socorro.js e garagem.js da mesma publicacao saem juntos; arquivo com ?v= e cache primeiro), instalacao guarda tudo junto e falha inteira se faltar parte, ao ativar apaga os caches de paginas de versoes antigas (dados, fotos e estaticos ficam); app-versao e base.css ?v= em 824; VERSAO do sw.js sobe junto
// v823 Selo "Sem conexao: mostrando a versao de HH:MM" quando a conversa ou a tela vem da copia guardada por falha de rede (some sozinho com o dado fresco); tirada das Configuracoes a secao Trabalho e Horarios (acabou o modo Trabalho); app-versao e base.css ?v= em 823
// v822 Arquivo de dados sem a lista esperada (campo ausente, null ou objeto no lugar de lista) nao deixa mais a tela branca: Treino/Viagens, Musica, Quadro, Planta, Marcas, Midia, Exames, Catalogo e Menu abrem com lista vazia, aviso "Este arquivo veio incompleto" na tela e registro no anel de erros; app-versao e base.css ?v= em 822
// v821 Trabalho acabou como conversa: o app abre sempre na Geral (sem troca por horario, sem botao Trabalho); menu-trabalho.json vira a pasta "Trabalho" do Menu, montada na hora; lapis, Ver e lembretes que iam pra caixas/trabalho.md gravam na Geral com @Lyra; caixas/trabalho.md fica no repo sem ser escrito; app-versao e base.css ?v= em 821
// v820 Trabalho: treino.json sem a lista de treinos (viagens) nao derruba mais o carregamento (forEach de undefined); o caso vai pro anel de erros; app-versao e base.css ?v= em 820
// v819 Lembretes: o lembrete so some depois da resposta gravada (antes sumia e a gravacao falhando fazia ele voltar); falhou = continua na tela com o motivo; um toque por vez; resumo do lote tambem espera; app-versao e base.css ?v= em 819; socorro.js ?v=10 (inalterado)
// v818 Envio: gravaLinha (app e socorro.js) e mandaPraLyra conferem se a linha ja esta no arquivo antes de acrescentar (resposta perdida no 4G fraco nao duplica); app-versao e base.css ?v= em 818; socorro.js ?v=10
// v817 Recado: a fila do app fechando grava no mesmo formato do envio normal (funcao unica linhasDoRecado, \n escrito), Descartar e envio que deu certo apagam o recado da fila, junta_fila.py aceita os dois formatos; app-versao e base.css ?v= em 817
// v816 Geral: gravaLinha (app e socorro.js) e gravaFixa so gravam se a leitura veio inteira (mesma guarda conteudoSeguro: arquivo > 1 MB vem sem conteudo e apagava a caixa); falha diz o motivo e entra no anel; socorro.js ?v=9; app-versao e base.css ?v= em 816
// v815 Erros: anel permanente de erros (50, no aparelho, sem chave nem senha); tela que nao abre mostra o motivo e Abrir de novo; gravaJson, gravaLinha, mandaPraLyra e socorro.js registram falha; app-versao e base.css ?v= em 815
// v814 Exames (#433, tela do dia): abas Hormonios e Sangue ganham no alto a lista "Ultimo resultado de cada um" (nome, valor, data e selo dentro/acima/abaixo, linha de 52 px que leva ao grafico); aviso em letra menor pra o 1o exame subir na tela; so leitura, mesmos numeros e mesmo saude/exames.json; app-versao e base.css ?v= em 814
// v813 Obra (#433, tela do dia): aba Imagens ganha grupos (campo grupos no JSON): Piscina versao atual em destaque primeiro, Referencias e Versoes antigas recolhidas por data, abrem com toque e so carregam as imagens ao abrir; grupo generico, sem nome fixo; app-versao e base.css ?v= em 813
// v812 Financas, aba Contas (#433, tela do dia): resumo do mes antes dos filtros (quanto falta pagar, quanto ja foi com barra de progresso e as atrasadas com atalho); so leitura, mesmos valores e mesmo financas.json; app-versao e base.css ?v= em 812
// v811 Casa (#565): botoes com palavra na Planta (+ Comodo, + Movel, + Item, fora da area que rola, com formulario validado e motivo do erro de gravacao) e no Catalogo (+ Item no fim da lista e da categoria); app-versao e base.css ?v= em 811
// v810 Agenda: o botao + Novo compromisso deixa de flutuar (cobria o fim do calendario) e fica no fim da lista, com espaco embaixo; Tarefas e Obra conferidas rolando ate o fim; app-versao e base.css ?v= em 810
// v809 Tarefas, Agenda e Obra (#564): o + redondo sem palavra do canto saiu; entra o botao com rotulo junto da lista (+ Novo compromisso na Agenda, + Novo cartao na Obra, + Novo pedido com dono e prioridade na Tarefas, sem duplicar o campo de pedido rapido), no mesmo desenho do + Musica; app-versao e base.css ?v= em 809
// v808 Maquinas: foto que nao carrega mostra o motivo numa faixa (sem internet, chave do GitHub vencida ou sem permissao, limite de consultas com a hora que libera, GitHub fora) e sai do cache pra tentar de novo; erro ao abrir a colecao com a mesma causa; app-versao e base.css ?v= em 808
// v807 Obra (#433, tela do dia): Diario vira cartoes por dia (o mais novo abre sozinho, os outros recolhidos com data, titulo, chip e resumo do que tem dentro), horas dos itens em pilulas na linha do tempo, rotulos com contagem; mesmo arquivo, nada perdido; app-versao e base.css ?v= em 807
// v806 Marca (documentos): Identidade visual, Estrategia, README e demais textos de cada marca abrem em cartoes (capa com logo e atalhos, secoes recolhiveis, cores viram amostras que copiam o hex, avisos e regras em destaque, cada arte no seu cartao) em vez de texto corrido; mesmo arquivo, nada perdido; app-versao e base.css ?v= em 806
// v805 Estudio de criacao: deslizar de lado (ou setas) no video aberto troca pro proximo/anterior da aba atual, com "3 de 12" no topo, mudo/som mantido e o novo ja tocando (#573); #547 o Menu ja usa a mesma claquete do cartao do Estudio (nada a mudar no desenho)
// v804 Revisao #365 (#562 a #572): Catalogo e demais telas mostram a mensagem de falha na tela (estava transparente) com a causa real (sem internet, arquivo ausente, GitHub fora) e Jogos tambem; cartaz Midnight cabe na tela; areas de toque de 44 px (feito e lapis da Agenda, lapis do diario da Obra, pontos da Garagem); degrade na borda dos chips da Musica; mao e efeito de toque nos polaroides, comodos, fotos da Obra e veiculo; lembrete de pagamento com X; rotulo dos cartoes de Tarefas com 11 px; app-versao e base.css ?v= em 804
// v803 Viagens (#350) e Saude (#162): cartoes de BH, Capitolio 1 e 2, Rio e Sao Thome com o lugar de verdade (Igreja de Sao Jose, Canions de Furnas, Pao de Acucar, Igreja de Pedra) e 2 detalhes de Capitolio no mesmo traco; o-que-levar le o item da lista de O que levar ({{saude/o-que-levar:id}}), sem texto repetido; app-versao e base.css ?v= em 803
// v802 Agenda da semana e Contas do mes (#318 5/5): Agenda da semana = planner de mesa (calendario vira folha com espiral, cada dia uma folha com margem vermelha, hora na margem e linha de caderno, impedimentos em post-it), Contas do mes (aba Contas das Financas) = carne picotado (cada conta um canhoto com vencimento em destaque, linha picotada com tesoura, valor grande, cor pelo estado); mesmo dado, mesmo toque; app-versao e base.css ?v= em 802
// v801 Grupos (#318 4/5): Casa = planta clicavel (comodos com parede e porta no azul da Planta), Midia = estante de capas (prateleiras de madeira, capa em pe com lombada), Saude = prontuario (abas de pasta, ficha numerada, uma linha por pasta com o subtitulo); mesmo dado, mesma ordem, mesmo toque; app-versao e base.css ?v= em 801
// v800 Trabalho (#318 3/5): cada tela com visual proprio pelo assunto, sem mudar dado: Checklist = semaforos (poste de 3 luzes + cor por urgencia), Banco de horas = extrato (saldo grande, lancamentos com pontilhado, dias com data/descricao/valor), Rotina = linha de horarios (trilho com relogio por grupo e horas em destaque), Projetos = quadro de cartoes (faixas pedem atencao e em ordem), Diagnostico = painel de instrumentos (2 mostradores, visor, uma leitura por projeto); app-versao e base.css ?v= em 800
// v799 Saude (#162): frases repetidas entre telas viram uma so (campo frases + marcador {{tela:id}}, lido pelo app; plano e preparo sao os donos; depois-consulta, plano-pior e dicas leem deles); sem abrir, o trecho sai e a 1a aba avisa; app-versao e base.css ?v= em 799
// v798 Planta: tudo se encaixa (parede do comodo em L por fora como a dos retangulos, muro do fundo desenhado, parede cortada na divisa de 6,00); dados: faixa direita 2,85, parede dupla 0,30 entre as faixas, piscina, banheiro do quarto e ducha 5 cm menores, vao atras da piscina vira corredor, quintal fechando em 0,15/5,90/24,85; app-versao e base.css ?v= em 798
// v797 Saude (#162): Depois da consulta le os exames de O plano por referencia (ref plano:<id>) em vez de ter copia; plano sem abrir mostra aviso e o resto da tela segue; app-versao e base.css ?v= em 797
// v796 Estudio (#501): botao Salvar video em HD so aparece quando o reel tem video.hd (link compartilhado do Dropbox ou Drive, convertido para download direto); sem video.hd nada muda; app-versao e base.css ?v= em 796
// v795 Planta (#451 fases 2 a 5): cadeia de cotas externa com regra de colisao, grade ciano em 2 niveis, barra de escala, carimbo PLANTA BAIXA na barra de cima, aba Legenda, botoes DETALHE 84x44 com nome, cartoes de 2 colunas em Comodos e Coisas, cartao de m2 do comodo e traco novo de cama, sofa, mesa em U, guarda-roupa e carro; app-versao e base.css ?v= em 795
// v794 Treino (#455 fase 3): carga e repeticoes por serie no modo treino (preenchidas com a ultima vez, gravadas no historico do treino.json), recordes com selo, aba Evolucao com graficos, recordes e conquistas; app-versao e base.css ?v= em 794
// v793 Diagnostico (#469): aberto pela Maquinas fica no tema escuro desde o 1o quadro e o body nao cai no modo Trabalho quando a conversa termina de carregar por baixo; app-versao e base.css ?v= em 793
// v792 Diagnostico Pro (#470 fase 8, 2o reteste): selo, contador do topo, saude e frases do PDF dependem da hora da MEDICAO, nunca da hora da coleta continua (medicao velha + coleta recente = Desatualizado, saude desconta a medicao velha, PDF nunca escreve Ultima medicao com a hora da coleta); so sem medicao vale a hora da coleta e o selo diz Coleta
// v791 Diagnostico Pro (#470 fase 8, correcoes do teste independente): PC sem medicao nunca conta nem aparece como Medicao em dia (contador, selo da tela, selo e frases do PDF individual e coluna Situacao da capa; o PDF sem medicao diz que nao ha medicao para avaliar e recomenda ligar/verificar a medicao); volume sem letra vira Unidade sem letra e dado ruim de um PC nao derruba a tela; campo numerico com valor de outro tipo vira Indisponivel com motivo e fica fora da conta da saude; Gerar relatorio nas Ferramentas aparece para todo PC; 0 vezes vira nenhuma vez, Situacao da capa sem hifenizar e titulo de bloco junto do conteudo
// v790 Diagnostico Pro (#470 ressalvas da fase 7): "Com alertas" da Visao geral conta os PCs com alerta critico ou atencao da mesma fonte da area Alertas; Melhor no Comparativo nunca vai para PC com valor amarelo, vermelho ou alerta; a hora de cada cabecalho diz se vem da medicao ou da coleta continua (tambem no PDF)
// v789 Diagnostico Pro (#470 fase 8): relatorios em PDF, individual (Diagnostico e Ferramentas de cada PC) e geral (Visao geral), A4 retrato em fundo claro, pelo mesmo caminho do PDF da Agenda (#diag-print, Salvar como PDF); cada relatorio traz identificacao, hardware, estado atual, problemas, historico recente e recomendacoes com a hora da coleta de cada bloco, o que nao tem dado sai Indisponivel com o motivo, e o nome sugerido do arquivo leva a data DD-MM-AAAA
// v788 Diagnostico Pro (#470 fase 7): areas Alertas (critico/atencao/normal: espaco em disco, memoria, CPU, sem comunicacao, desligamento inesperado, falha de driver, erros recorrentes e temperatura, so do que foi medido; o resto Indisponivel com o motivo; cada alerta diz o que, qual PC, quando e o que fazer) e Configuracoes (nome, apelido, cor, quais PCs entram de 3 a 6 e limites de alerta em casa/diagnostico/config.json, com validacao e conferencia antes de gravar); Visao geral liga os alertas recentes a fonte nova
// v787 Diagnostico Pro (#470 fase 6, correcoes do Sigma): consulta dos pedidos so dos que andam (60 s, 3 min depois de 10 min executando) e nunca relê o que ja terminou; pedido ativo antigo continua na lista e desliga o botao; lista de pedidos 404 com chave sem acesso avisa; ferramentas de programas Indisponiveis quando a lista de programas nao foi liberada no PC; limites de UAC e de execucao iguais aos do coletor; confirmacao some ao sair da area; frase de Atualizar aponta para Ferramentas
// v786 Diagnostico Pro (#470 fase 6): area Ferramentas por PC (so os com coletor atualizado; sem coletor = Indisponivel neste computador com o motivo): diagnostico completo, conectividade (velocidade so se marcar), processos, servicos, programas do inicio do Windows, eventos criticos, drivers (so lista), integridade do sistema e armazenamento (administrador, UAC aberto no PC); reparo do Windows e correcao de disco pedem confirmacao; o toque grava o pedido em casa/diagnostico/fila/<PC>/ e a lista mostra na fila (com hora estimada), executando, concluido (tabela, data e hora), falhou, expirou e nao autorizado, com motivo em portugues; falha de leitura ou gravacao no GitHub diz a causa sem culpar o PC; relatorio e instalar driver Indisponiveis com motivo
// v785 Diagnostico Pro (#470 fase 5): area Historico com filtros 24 horas, 7 dias, 30 dias e personalizado, um PC ou todos (cor fixa), graficos de CPU, RAM, espaco livre, falhas de hardware e desligamentos (temperatura e travamentos Indisponiveis com motivo), data e valor ao tocar ou passar o mouse, lacunas sem linha inventada; 24 h da coleta de 5 minutos; erro de leitura com causa por PC e copia guardada; Comparativo: resumo so com o que diferencia e cabecalho inteiro em tela baixa
// v784 Diagnostico Pro (#470 fase 4): area Comparativo com 2 a 6 PCs lado a lado (chips com a cor de cada PC), tabela compacta com a 1a coluna fixa e barras, melhor resultado e quem precisa de atencao em destaque (menor uso e melhor), estabilidade e disponibilidade com a conta ao toque, temperatura e processador Indisponivel com motivo, data da medicao nos PCs desatualizados
// v783 Diagnostico Pro (#470 fase 3): se TODOS os arquivos devolverem 404 e ja houver copia guardada, mostra a copia de cada arquivo com o aviso da causa (chave sem acesso ao repositorio) em vez de dizer que o PC nao enviou medicao
// v782 Diagnostico Pro (#470 fase 3): tocar no cartao do PC (Visao geral e Computadores) abre o Diagnostico daquele PC com seletor de PCs (cor fixa) e 5 blocos (Desempenho, Temperaturas, Armazenamento, Hardware, Falhas), cada um com a data da medicao; o que nao e medido diz Indisponivel e o motivo (temperatura, GPU, disco, processador, placa-mae, frequencia, saude do disco, eventos do Windows); falhas com data, gravidade e possivel solucao por tipo
// v781 Diagnostico Pro (#470 fase 2, correcoes do Sigma): erro de leitura (sem internet, chave, GitHub fora) mostra a copia guardada com aviso da causa e nunca culpa o PC, abre na hora com a ultima copia e atualiza depois, so le os arquivos que existem (15 leituras), cadastrados vem do cadastro, abas cabem em 320 px, sem jargao de fase
// v780 Diagnostico Pro (#470 fase 2): Visao geral com cartao por PC (cor fixa, saude explicavel com a conta ao toque, selo em dia/desatualizado/sem medicao/falha na coleta, data da ultima medicao), Computadores, Conexao, 8 areas (abas no celular, lateral no PC) e tema-diag so nessa tela; Diagnostico, Comparativo, Historico, Ferramentas e Configuracoes dizem em que fase chegam
// v779 Maquinas (#450): acessorio com texto longo cabe inteiro no hexagono em 12 px (hexagonos maiores, 2 por fileira), selo do PC2 na grade com a mesma ressalva do Diagnostico (Tudo bem, mas...), selo do PC5 em 1 linha, Ler tudo com hover visivel
// v778 Maquinas (#450 fases 1/2/4/5): Colecao Slim em cartao recolhido com Ler tudo, Alertas com PC5 (texto cru do estado) e A descobrir, Fotos em 2 colunas, A descobrir com botao maior, fonte minima 12 px e titulos 24/16/12
// v777 Maquinas (#450): estado do PC deixa de ficar verde com cartao vermelho ou medicao antiga, Alertas e Diagnostico geral usam a data medida de cada PC, uma linha por PC
// v776 Maquinas (#450 secoes 2/4/5): resumo da colecao (Computadores, Consoles, Diagnostico geral, Alertas) com numero grande e barra, Numeros em cartoes com % e barra, contador em Insignias/Acessorios/Fotos e galeria que se ajusta ao total, Diagnostico dos PCs em cartoes com alerta verde/amarelo/vermelho (estado, desligamentos, erros de hardware, disco, RAM, data da medicao)
// v775 Treino (#455): estado do modo treino e do ritmo na memoria da tela (armazenamento cheio/bloqueado nao trava), observacao por exercicio, descanso em cima, Seguir mais 5 min ja comeca, rolagem ate o detalhe do dia no calendario (09/12/2026)
// v774 Treino (#455): modo treino (um exercicio por vez, serie e descanso com cronometro), "Hoje vamos no seu ritmo" (versao reduzida, meta de 5 min) e calendario do mes na aba Treino; so com dados que ja existem (09/12/2026)
// v773 Jogos: capas dos cartoes (Jogando, GBA...) voltam (#285): loading=lazy saia das imagens cujo src o observer ja poe, porque o clip-path inicial (img[src]:not(.ok)) as deixava sem area visivel e o navegador nunca as carregava (09/12/2026)
// v772 Jogos: ficha no PC sem buraco (#345): cada bloco vira unidade e as 2 colunas se repartem pela altura medida (refaz ao carregar imagem/fonte, redimensionar ou abrir/fechar bloco); sem faixa vazia entre o progresso e o conteudo (09/12/2026)
// v771 Avaliação da semana: scroll liso (#530): alinha as semanas só ao trocar (não a cada frame), cartões fora da tela não pintam, sombra mais leve (09/12/2026)
// v770 Treino: legenda do post no fim da ficha (Copiar e Editar, grava no menu/treino.json campo legenda da lista) (May 08/12 18:22)
// v769 Apagar com o nome do item nos 4 formularios que ainda diziam Apagar item (lista, grupos, checklist, saude) (#471); app-versao sobe junto (a v768 nao tinha subido a marca)
// v768 Envio: balao de falha mostra o motivo (sem internet, GitHub demorou, etc.) tambem apos reabrir o app, e o proximo envio que der certo grava as falhas em _geral/recados/FALHAS-DE-ENVIO.md
// v767 Planta (#451 fase 1): traco com peso certo (parede 0,15 m, movel 1 px, cota 0,6 px), texto e cota em tamanho fixo de tela em qualquer zoom (--u), comodo aberto com contorno ciano fino sem brilho grosso, nome do comodo vira 1 linha, 2 linhas ou numero conforme cabe (numero tambem na lista), cota so no comodo aberto, Apagar com o nome da coisa
// v766 Maquinas (#450 fase 3): cartoes da grade com selo de estado (diagnostico manda, senao o texto dela, nunca verde sem diagnostico), barra de zerados sobre jogos, nome maior, robo maior e brilho discreto na cor da maquina
// v765 Treino reformulado (#455): ficha do dia em cartoes (placar, frase gentil, exercicio com nome e series em destaque, mais area de toque), Apagar com o nome do exercicio, Estatistica em blocos curtos
// v764 Musica refeita (#434, #361, #443): abas na ordem de uso (Tocar, Setup, Cuidar, Musicas, Ideias, Resumo), foto grande de cada equipamento (recorte ou convite pra adicionar), cabecalho em uma linha, Apagar com o nome, corrige "+ undefined" no Resumo
// v763 Financas como planilha limpa (#435): uma folha por lista com valor alinhado a direita (2 casas), situacao dita uma vez, total no fim; Receber e Inicio sem dado repetido; Mais em lista (#467 fase 1)
// v762 Formularios: Apagar diz o que apaga em todos (Apagar item, pedido, contato...) (#471); texto visivel com maiuscula na fonte: subtitulos do menu, Falta/De hoje ate/prazos, data por extenso (dataExtenso), placeholder e title na rede (#369)
// v761 Parede: insignia do Cruis'n USA (escudo com estrelas e listras, sem texto); nenhum zerado cai mais na gota
// v760 Parede: Cruis'n USA no lugar do Exotica (ela nunca jogou o Exotica); mapa: Ver no mapa das viagens e regex do Apple Maps (#464)
// v759 Mapa: todo link de mapa abre no Google Maps (o do Apple Maps vindo dos dados vira busca ou rota a pe do Google)
// v758 Parede: insignia do Ultimate MK3 vira o dragao do MK (sem texto, reconhecivel)
// v757 Parede: insignia do A Way Out sem letras (silhueta dos dois personagens da arte oficial)
// v756 Parede: chip do console so com texto (sem icone)
// v755 Parede: console em uma palavra, blur atras da capa, insignias proprias (A Way Out, Bomberman 64)
// v754 Parede: insignia do MK vira o dragao do MK1; Sky 2023; Sword 2023/2024
// v753 Parede: corrige aba Zerados que nao abria (datas antes de usar)
// v750 Parede: irmao varia entre Banana, Willian e meu irmao
// v749 Parede: irmao como Banana; Sword foi ate depois do fim
// v748 Parede: frases dos 22 zerados que faltavam (escolhidas pela lembranca dela)
// v747 Parede: serie na ordem em que ela jogou (Ruby antes do Diamond)
// v746 Parede: Pokemon Sword 2019/2020
// v745 Parede: frase do Pokemon X
// v744 Parede: Pokemon X 2018/2019
// v743 Parede: datas dos destaques Zerados (MK11 02/07/2025, Miles 07/08/2025, A Way Out 06/10/2026)
// v734 Parede: anos pela linha do tempo dela (SNES 2003 a 2008, PS2 2008/2009)
// v733 Parede: Killer Instinct com a frase dela e 2004 a 2006
// v732 Parede: carta com data, com quem e frase de story; deck da mais antiga pra mais nova (390x844 sem rolar)
// v731 Estudio: video arquivado nao conta; projeto com 1 video ativo abre direto nele (fechar volta pra capa)
// v729 popup do robo vivo: "Deixa" (principal) a direita, mao direita
// v728 popup do robo vivo: o destaque (verde) e o "Deixa", "Reiniciar mesmo assim" fica discreto
// v727 app-versao acompanha o codigo (a v726 nao subiu a marca: iPhone podia seguir com a pagina velha); aviso antigo do botao reiniciar manda avisar na Geral
// v726 reiniciar robo: o app espera o resultado do PC (15 s, ate 3 min) e, se o robo esta vivo, pergunta "Reiniciar mesmo assim?"
// v724 trofeus desenhados: Compasso (metronomo, robo da semana 27/11-04/12) e Sempre no Ar (antena, 19-27/11)
// v723 audio: balao na largura toda, tempo sem quebrar, play 44 px, velocidade embaixo da linha (Sigma 16:50)
// v722 linha do tempo do audio com alvo de 44 px pro dedo (Sigma 16:47)
// v721 audio numa linha so: play, linha do tempo e Compartilhar a direita (May 03/12, LAYOUT-PADRAO)
// v720 Compartilhar: arquivo baixado antes do toque (share e a 1a coisa do clique no iPhone) e botao em pilula (Sigma 16:31)
// v719 botao Compartilhar visivel em todo audio (cartao de musica e 🎤), May 03/12 16:10
// v718 cartao de arquivo: se o iPhone recusar o compartilhar (erro que nao e cancelar), baixa o arquivo (Sigma 16:09)
// v717 cartao de arquivo (📎) abre a folha de compartilhar do iPhone com nome e tipo certos (May 03/12 15:58: audio pro WhatsApp)
// v716 #560 Limpar videos na linha do Novo projeto, a direita, com os MB embaixo (May 08:30); chave estranha nao derruba a conta
// v715 #560 Limpar videos sempre a vista: sem video mostra 'Videos baixados: 0 MB' (May 08:22 nao to vendo)
// v714 #560 volta do Sigma: botao e pilula de Limpar videos entram e saem deslizando pela direita; 'os salvos em HD'
// v713 #560 Estudio: botao Limpar videos baixados apaga do celular as copias dos videos (o Estudio fica) (May 03/12 07:33)
// v712 Musica e producao: versao com data e hora; a mais nova vem pela hora tambem (May 02/12 22:05)
// v711 Musica e producao: so a versao mais nova (pela data) a mostra, as outras em Versoes antigas (N) (May 02/12 21:16)
// v709 #558 Estudio: telas de dentro herdam o tema do painel (rlTema), rosa #D6245F (AA), botao Novo projeto visivel
// v708 #557 Estudio: marca NOVO = o que ela ainda nao abriu (vistos no reels-may.json, capa apaga ao entrar, item ao abrir)
// v707 #553 Estudio: as 3 abas dividem a largura toda (Sigma 13:49)
// v706 #553 Estudio: sem a aba Enviar (bruto vai sempre pelo Drive, May 01/12 11:25)
// v705 Estudio: dia do cabecalho do video = dia da versao; "2 antigas" sem quebrar
// v704 Estudio: hora junto da versao em toda tela do video (card, lista do projeto, linha da versao, antigas)
// v703 Estudio: projetos com varios videos (Lion Man, War Pigs...), do menor pro maior, c/ versoes antigas
// v702 #552 Postado: numeros Postados e Este mes; Postei contornado ate aprovar (Sigma 23:30)
// v701 #552 Estudio de criacao: abas Editando e Postado no lugar de Reels e Stories, etiqueta Reel/Story no card e botao Postei (May 30/11 22:49)
// v700 Menu: cartao do Estudio de criacao em rosa e amarelo, igual ao de dentro
// v698 online dos robos pela hora da ultima resposta na Geral (May 27/11)
// v696 #529 Jogos: progresso estimado mostra o numero dela (sem dezena); estimado 0 = sem numero (jogos.html pctN)
// v695 #526 Estudio: video em partes mostra 1/2, 2/2 numa pilula embaixo do v5; capa do 1 com o titulo
// v694 #525 insignias: cada uma com icone so dela (41 novos do Lucide, ISC), estrela so em 4; saude/calendario/mapa ganharam desenho
// v693 #524 aviso do Menu do Trabalho com altura pelo texto e margem da grade
// v692 #524 Menu do Trabalho: sem menu lido, aviso em vez do Catalogo da casa
// v691 #522 Menu (Geral e Trabalho): sem a palavra Atalhos em cima dos cartoes (May 26/11 22:23)
// v690 #520 Estudio: sem o lapis de ajuste na capa (May 26/11 20:54); hora/dia fica no canto de cima direito
// v689 #520 Estudio: hora/dia da versao no lugar do lapis (canto de cima direito); o selo desce pra baixo dela (May 26/11 20:48)
// v688 #520 Estudio: hora/dia da versao no lado direito da capa, embaixo do lapis (May 26/11 20:41)
// v687 #520 Estudio de criacao: selo da versao na capa ganha a hora (versao de hoje) ou o dia (outro dia) numa 2a pilula (May 26/11 20:05)
// v686 Estudio de criacao: icone de claqueta no lugar da caixa do Dropbox (May 26/11)
// v685 Estudio de criacao: + Novo projeto centralizado, 32 px dos dois lados
// v682 #495 VOLTA do Sigma: 1 bloco por frase (bolinha, tomada, tempo); sem o microfone do player no Estudio
// v681 #495 Estudio, aba Narracoes: narracao final no topo, texto pintado pela cor da tomada de onde veio cada frase
// v680 #436 Geral: resposta com data propria vai pela hora dela; trava abaixo do pai so pra resposta sem data
// v679 #501 Salvar video em HD baixa a qualidade cheia do Dropbox (video.hd); player segue no arquivo leve
// v678 #498 seria-bom: linhas da Geral e volta do Dropbox dizem Estudio de criacao
// v677 #498 Estudio: abas Reels, Stories e Recursos (tipo no reels.json), grade com respiro
// v676 #498 Estudio de criacao (nome vem do menu.json)
// v675 #492 cartao do projeto sem video: rotulo cabe (sem icone)
// v674 #492 Estudio de Reels: projeto novo pelo app, narracao e legenda antes do video
// v673 #491 iPhone: com video tocando ou em tela cheia a Geral espera pra redesenhar (nao mexe no video)
// v672 #490 projeto do Estudio de Reels em abas (Video, Legenda, Trilha, Narracoes)
// v671 video da Geral nao fecha quando chega mensagem (mesmo elemento volta no redesenho, igual ao audio)
// v670 #488 Estudio de Reels: sons linha por linha, linha do tempo tocando, selo c/ hora
// v669 #487 Descartar da tomada como botao cinza pequeno (44 px), sem sublinhado
// v668 #450 insignias: icone + nome curto na colmeia, toque abre o texto e o campo Nome curto
// v667 #487 narracao: Descartar discreto em cada tomada (2 toques)
// v666 #487 narracao: ate 3 tomadas inteiras (nenhuma apagada), manda 1 a 3 juntas pro Hermes
// v665 #487 Estudio de Reels: gravar narracao c/ o video passando (mudo; ouvir so c/ fone), vai pro Hermes pela fila do audio
// v664 #482 Estudio de Reels: video guardado no aparelho; app nao recarrega com o Estudio aberto
// v660 #482 Estudio de Reels: so a trilha mais nova a mostra, as outras no Historico (N) fechado
// v659 #482 Estudio de Reels: em cima sem rolar o video, Salvar video em HD e a legenda c/ Copiar
// v658 #484 Estudio de Reels: secao Legenda (Copiar, Editar, Aprovar) em cada projeto
// v657 #483 popup: video em pe ocupa a altura livre do cartao (Sigma 20:25)
// v656 #483 player no formato do video: Geral, Estudio de Reels e popup (vertical em pe, horizontal deitado, sem tarja)
// v655 Estudio de Reels: botao Baixar em cada trilha (compartilha o arquivo no iPhone pra salvar ou mandar pro Suno)
// v654 video e audio tocam com o iPhone no silencioso (audioSession playback no play, ambient ao parar)
// v653 #482 Estudio de Reels: perfil tipo Instagram, video final e trilhas c/ Aprovar / Pedir ajuste
// v652 #449 fase 8: copia e exportar no Painel da Musica (baixar copia, voltar no tempo c/ Desfazer, planilha csv, fila offline por item)
// v637 #449 5c series: episodios e etapas c/ ordem, proxima no cartao, ideias da serie, series na aba Ideias
// v636 #449 5b audio na ideia: gravar ou anexar, ouvir e apagar
// v632 #449 4b categorias do Setup com filtro, onde fica e estado
// v629 #449 1b Fiz hoje sai descendo com o painel Luz aberto e volta ao fechar
// v628 #449 1b luz do pedestal: cor e forca
// v627 #449 3c linha do toque: N sessoes de meta
// v626 #449 3c historico: resumo, 8 semanas em barras, semanas com meta
// v625 #467 Inicio conta a parcela e mostra Adiantou
// v624 #467 historico pela data do pagamento
// v623 #449 3b afinador: aviso de microfone negado visivel
// v621 #449 fase 3b metronomo afinador repertorio exercicios
// v620 #467 Apagar forte no formulario
// v619 #467 4b grupo em bloco, Mes e ano
// v618 #467 fase 4b metas
// v617 #449 fase 3a: Tocar com sub-abas Cronometro e Historico, meta configuravel, cronometro pelo relogio, 5 perguntas no fim
// v616 #467 nota do historico 1 vez
// v615 #467 fase 4a dividas
// v614 #449 serie: campo Nova tarefa escuro como o do formulario. v613 #449 JWA 2c-2: formulario da musica em 2 abas (genero, instrumentos, letra, obs, serie), series com tarefas de caixinha, anexos na musica
// v605 #467 fase 3 Receber: herói azul, cartões do mês, parcelas automáticas no detalhe (Hermes 25/11)
// v604 #468 detalhe da semanal e a cada N dias mostra a regra (Hermes 25/11)
// v603 #468 detalhe da conta no tema claro, botões de 44 px, Apagar com confirmação (Hermes 25/11)
// v602 #450 detalhe: 1 voltar e 1 lapis no topo, foto 40% c/ nome por cima
// v600 (25/11/2026): #450 detalhe fase A (foto no topo, linhas, estado, manutencoes, Editar, 4 numeros) + Comparar c/ cor do codigo e fonte normal + religa vermelho.
// v599 (25/11/2026): #469 Diagnostico aberto pela Maquinas fica no tema de la (sem modo-trab), ate o ultimo nivel.
// v598 #467 Inicio vencida sem pagamento em vermelho
// v597 #467 vencida sem pagamento = Atrasada
// v596 (25/11/2026): #450 cartoes de PC voltam pra arte antiga (May 10:33); junta a v595 do Hermes (#467 Contas).
// v595: #467 fase 2 Contas no modelo (abas, cartao com icone e selo)
// v594 (25/11/2026): #450 fase 2: titulo grande e cartao de PC com a foto real em cima (capa no maquinas.json), nome, modelo e estado.
// v593 (25/11/2026): #450 popup Acessorios com 1a letra maiuscula (Sigma 10:16).
// v592 (25/11/2026): #467 Financas fase 1: barra de baixo c/ 5 abas (Inicio, Contas, Receber, Metas, Mais), deslizar de lado, Inicio no modelo dela.
// v591 (25/11/2026): #450 fase 1 refeita: foto do setup viva a esquerda, numeros empilhados a direita, 4 atalhos (Visao Geral, Consoles, Maquinas, Acessorios) e popup de Acessorios.
// v590 (25/11/2026): #448 faixa do Desfazer: o button global (46 px redondo) espremia o Desfazer pra fora da faixa; agora cabe, largura pelo texto, sobe de baixo.
// v589 (25/11/2026): #450 fase 1 Maquinas: cartao Coleção atual (3 numeros, Jogados e Em andamento, alerta de inativas) c/ a foto do setup atras; colecao_slim_lista vira a fonte.
// v588: Hermes #454 edicao: Salvar preso no rodape, Plataforma e Emulador viram seletor, seta de voltar
// v587 (25/11/2026): #462 popup da colecao Slim vira lista (1 linha por console, PS5 c/ chegada em destaque, No PC); ? c/ contraste e 44 px.
// v586 (25/11/2026): #462 Maquinas: texto da colecao Slim sai do topo e abre no ? de Consoles, popup do tema de Maquinas.
// v585 (25/11/2026): S.L. foto do Sandro encostada na barra de cima, sem margem em cima (lados iguais).
// v584 (25/11/2026): #449 vizinhas levemente viradas pro centro (15 e 25 graus), cabeca do baixo mais fina, cartao do bloqueado c/ 1 linha, campo Ja tenho no lapis do setup.
// v583 (25/11/2026): #449 fileira na ordem do quarto (campo ordem), palco 300 px c/ a selecionada em 85%, baixo azul bloqueado em silhueta, vao -8, guitarra deitada c/ corpo a esquerda.
// v582 (25/11/2026): #454 entrega c: História com estado vazio grande e ADICIONAR ANOTAÇÃO; diário (texto, data, editar, apagar com confirmação = apagado com data + desfazer) no edicoes-jogos.json; Editar vira formulário de celular (capa, nome, plataforma, emulador, progresso, status, última vez, onde parei, informações) com SALVAR ALTERAÇÕES e cor do console; letra dos cards no tamanho do modelo; chip só PS1.
// v581 (25/11/2026): mapa do iPhone (May 08:47): links de mapa abrem o Mapas da Apple; mapinha embutido não abre o Google.
// v580 (25/11/2026): #454 volta do Sigma 08:33 contra o modelo da May: 4 abas inteiras (extras no botão ⋯), cabeçalho compacto em Jogo/Onde jogo/História, selo PS1 no topo, Onde parei e Linha do tempo separados com "Horário não anotado", CD grande que abre capa e detalhes, Onde jogar saiu, borda fina e luz só no card principal, série com 2 cards, seta com contraste 3:1.
// v578 (25/11/2026): #454 ficha de jogo nova, entrega b: Resumo só Onde parei, linha do tempo com marcadores (sem "Hora não anotada") e Detalhes; Jogo com série em cards com capa (4 e Ver todos), Ficha técnica e Sobre (Wikipédia CC BY-SA 4.0); Onde jogo com Onde jogar, Arquivo digital e Mídia física (CD desenhado); sai o selo repetido do cabeçalho.
// v577 (25/11/2026): #449 foto da May 08:24 + volta do Sigma 08:24: Vitrine vira fileira juntinha (a da frente acesa e maior, as outras mais escuras), palco 190 px pra o Fiz hoje não cobrir os cuidados, nada cortado embaixo, sem o aviso de movimento reduzido.
// v576 (25/11/2026): #449 pedido da May 07:57: sem giro; o instrumento da frente da Vitrine fica de frente e 1,6x maior, só balança pros lados (pausar e velocidade valem pro balanço); setas no alto do palco, sem cortar instrumento.
// v575 (25/11/2026): #454 ficha de jogo nova, entrega a: voltar e fechar no cabeçalho, barra de progresso na cor do console, linha JOGAR + favorito + menu, botão do JOGAR com texto pelo maior contraste, sem botão flutuante.
// v574 (25/11/2026): #449 "gire o vetor": o instrumento da frente da Vitrine gira inteiro no eixo (costas = desenho escurecido), pausar e velocidade valem pro giro; 2D gira por scaleX.
// v573 (25/11/2026): #437 volta do Sigma: carteirinha em tela cheia com X embaixo à direita e 2 bolinhas dizendo que tem verso.
// v572 (25/11/2026): #445 volta do Sigma: tesoura da foto menor (32 px, toque de 40 px) no canto de baixo, sem encostar no X do cartão.
// v571 (25/11/2026): #458 E-controle e S.L.: foco dos campos c/ contorno no destaque, placeholder na cor do rótulo, placar a 12 px.
// v570 (25/11/2026): #457 formulário do E-controle e da S.L. nas cores do projeto (S.L. azul c/ botão amarelo e texto escuro; E-controle verde c/ destaque branco).
// v569 (25/11/2026): Projetinhos fase 2 (#456): no E-controle e na S.L., pedido com Estado, Prioridade, Prazo e Quem (2 por linha), feitoEm automático, placar de 5 com Atrasadas; Próxima ação, Anotação rápida e aba Diário em menu/projetos/<id>.json com Apagados/Restaurar.
// v568 (25/11/2026): Projetinhos fase 1: Como está agora do E-controle e da S.L. com Ler tudo / Mostrar menos (abre deslizando a altura, com teto pra o Resumo não rolar).
// v567 (25/11/2026): Projetinhos fase 1 (volta do Sigma): placar do E-controle e da S.L. só com Pendentes e Feitas (Andamento, Aguardando e Atrasadas voltam na fase 2).
// v566 (25/11/2026): Projetinhos fase 1: apagar pedido, contato e texto guarda em apagados[] com a posição (desfazer volta no mesmo lugar) em todos os projetos; no E-controle e na S.L., Apagados (N) com Restaurar, aba Sobre e Resumo sem rolar com placar e botões em 1 linha.
// v565 (25/11/2026): Estúdio JWA fase 1: nome no Fiz hoje fixo alinhado à esquerda nas 2 linhas.
// v564 (25/11/2026): Estúdio JWA fase 1: nome longo no Fiz hoje fixo quebra em 2 linhas; mais de 3 cuidados na Vitrine mostram pontinhos e +N no lugar do quadro cortado.
// v563 (25/11/2026): Estúdio JWA fase 1 (3ª volta do Sigma): Fiz hoje fixo só na Vitrine (e pausa o giro), Cuidados com o recorte de cada instrumento, quadros da Vitrine sem texto cortado e sem os Fiz hoje de dentro, troca do cartão recortada numa janela.
// v562 (25/11/2026): Estúdio JWA fase 1 (2ª volta do Sigma): giro para com o dedo no cartão ou formulário aberto, cartão de altura fixa que troca deslizando, folga em cima do instrumento, Fiz hoje fixo embaixo à direita, botões do giro com o estado.
// v561 (25/11/2026): Estúdio JWA fase 1 (volta do Sigma): giro do anel com pausar e 3 velocidades gravados no musica.json, cuidado personalizado (lança, edita, apaga com desfazer), tipo, descrição e fotos do instrumento no cartão, Vinil e Case com 1 acento e contraste 4,5:1.
// v560 (25/11/2026): Estúdio JWA fase 1: a aba Cuidar da Música ganha Vitrine (anel de instrumentos com 4 pedestais, plano B em 2D), Cuidados e Histórico; alerta de cuidado chegando (7 dias).
// v559 (25/11/2026): vários vídeos de uma vez na conversa: fila um por vez, cartão parado com nome e estado, recusado fica vermelho até tirar (#445). Falta teste no iPhone.
// v558 (24/11/2026): Carteirinha vira atalho na tela inicial e na Saúde, abre direto o cartão em tela cheia (#437).
// v557 (24/11/2026): chamada de longe diz "em alguns minutos" (a sequência espera 3 a 8 min), Sigma #442.
// v556 (24/11/2026): chamada de longe (3 toques no cartão) também pro Sigma e o Hermes no PC1; o pedido leva o nome do robô (#442).
// v555 (24/11/2026): foto em tela cheia ganha o botão 100% (cada pixel da imagem num pixel da tela, rola com o dedo; Ajustar volta), #440. Volta o Ver cores do 3D (v553) e o cache do modelo por sha (v554), que o espelho das 13:45 tinha tirado.
// v553 (24/11/2026): Jogando A2 sai do menu e vira o projeto do canal todo em Projetinhos; botão de projeto abre tela do app (controles e animações, vídeos, marca).
// v552 (24/11/2026): Mídia virou Jogando A2 (controles, animações, vídeos e marca); ícones com a cara da marca no Jogando A2 e nos Jogos.
// v551 (24/11/2026): Financeiro numa tela só (fonte única contas/financas.json, sem planilha), com cara de app no celular; ícone de carteira; barra de cima com o ícone do Menu em todas as telas.
// v550 (23/11/2026): Finanças com cara de planilha de novo (May 23:43): faixa verde do Excel, abas de planilha, tabela com cabeçalho parado, linhas zebradas, valor à direita com 2 casas, total do mês no rodapé e totais gerais na barra de baixo; sem o cabeçalho do cupom e sem o valor repetido na linha (#435). Dados e funções iguais.
// v549 (23/11/2026): Agenda verde-água fofinha de volta (May 23:40): página branca, calendário verde-água/azul-claro de cantos bem redondos e compromissos no visual de 08/11; o bloco de hoje e as próximas folhas (#347) ficam, só que verde-água e arredondados. Só visual: nada de informação nem função saiu.
// v548 (23/11/2026): Conversa em ordem de data e hora: a "↳" do robô que fica embaixo do recado antigo no arquivo agora aparece depois das mensagens mais novas dela (hora igual = ordem do arquivo; sem hora fica no lugar); solta da conversa, mostra a citação do recado-pai (May 23:3x).
// v546 (23/11/2026): Cartão Modelo 3D mostra a prévia sozinho: quando entra na tela, um renderer só (fora da tela) tira o retrato 3/4, um modelo por vez, e guarda no aparelho; vale na conversa e na Mídia (May 22:39).
// v545 (23/11/2026): Máquinas sem o bloco grande de cima ("Minha coleção" + totais): a grade de consoles e PCs abre direto (May 22:29: "só tá atrapalhando").
// v544 (23/11/2026): Modelo 3D na conversa: linha com "🧊 caminho.stl" (ou .3mf, relativo ao Inst) vira cartão; tocar abre o visualizador (girar, pinça/roda, 2 dedos arrasta, Camadas, Centralizar). Mídia aceita item com arq .stl/.3mf (mesmo cartão). three.js só baixa na 1ª abertura.
// v543 (23/11/2026): Garagem > Diário: data comprida (ex.: "02 a 06/11/2026 (dia a confirmar)") quebra linha e não passa por cima da nota nem do lápis (#412).
// v542 (23/11/2026): Mídia ganha Marca: logos, cores (toca e copia o hex) e arquivos de cada marca num lugar (#53); texto aberto dentro da Mídia fica legível no papel do cinema.
// v541 (23/11/2026): Tarefas ganha Ideias soltas no final do Planejado: lista sem data e sem dono, lida de menu/ideias-soltas.json (#356).
// v540 (23/11/2026): Agenda: cartão de consulta mostra a hora do compromisso quando o rótulo não tem hora (Sigma #429; cardio 25/11, laser 27/11, anestesista 30/11).
// v539 (20/11/2026): Finanças vira cupom fiscal e Agenda vira folhinha de parede (May, ❓ de 20/11 13:03, #347); feriado nacional não abre o Trabalho sozinho (#410).
// v538 (20/11/2026): Garagem: parede, chão, colunas, sombra e carro giram em volta do mesmo ponto com a mesma perspectiva (o carro não descola do fundo) e o giro não esmaece mais (Sigma #399).
// v537 (20/11/2026): Casa > planta: abas Coisas, Tomadas, Medidas e Sobre sempre numa linha; textos das coisas falam com você, sem anotação de robô (Sigma #12).
// v536 (20/11/2026): Saúde: cartão que já passou fica cheio e o "Já passou" vira etiqueta rosa-escuro no rosa-claro, nunca branco no branco (Sigma #373)
// v535 (20/11/2026): Todo bloco de texto visível começa com maiúscula (rede no app inteiro, sem mexer no meio da frase, link ou unidade); Jogos: Só os que joguei e Ordem; Viagens: Foi e Sem data do Hermes (Sigma #369 #407).
// v534 (20/11/2026): Finanças: Saldo final negativo vira cartão vermelho com o valor em branco (Sigma #376).
// v533 (20/11/2026): Jogos: Onde parei sem registro mostra o último relato com o dia; relato sem hora diz Hora não anotada; falas começam com maiúscula; no PC os painéis são repartidos pela altura de verdade (Sobre o jogo já aberto), o mais alto na coluna mais curta (Sigma #279 #345).
// v532 (20/11/2026): Jogos com o fundo neon do launcher (Jogando no neon v5, Zerados na Parede neon dourada), em pé no celular e deitado no PC; véu um pouco mais claro pro neon aparecer (Hermes #285).
// v531 (20/11/2026): Saúde > Consultas vira lista lida da Agenda (tipo consulta), abas Próximas e Já passaram; cada uma abre a pasta dela (campo pasta) ou o cartão do compromisso (Sigma #303).
// v530 (20/11/2026): Saúde em 3 abas (Consultas, Cirurgia, Pra você) no lugar de 17 pastas roladas; pasta de grupo com abas usa o ícone de traço dela (Pós-cirurgia sem o ícone colorido do Menu) (Sigma #373).
// v529 (20/11/2026): Jogos no PC: ficha sem coluna morta (Detalhes embaixo do progresso, painéis vão pra coluna mais curta, História vazia some no PC); O que eu falei saiu porque as falas estão na linha do tempo do Onde parei (Sigma #345).
// v528 (19/11/2026): Jogos: Onde parei ganhou a linha do tempo (cada fala com data e hora, a mais nova em cima, cartões de altura fixa que rolam por dentro); o Onde parei editado no app entra na linha (#279).
// v527 (19/11/2026): Reiniciar robô pergunta no popup do app, sem confirm() nativo (Sigma #375).
// v526 (19/11/2026): Opções dos formulários com maiúscula (Briefing); abas da Saúde em 2 linhas sem corte; cartão dos Relatos ocupa a tela; telefone não quebra no meio (Sigma #397).
// v525 (19/11/2026): Formulário herda a tela que abriu: cor de destaque dela (Saúde rosa, Artes magenta, Viagens marrom, Música vermelha), claro nas telas claras (Saúde, Agenda, Viagens) e escuro na Música (Sigma #396).
// v524 (19/11/2026): Projetinhos: a tela do projeto garante o fundo e o texto na cor dela e não herda o tema claro de quem abriu (Sigma #395).
// v523 (19/11/2026): Máquinas: insígnias e acessórios em colmeia (hexágonos na cor da máquina), toque abre o texto inteiro (May 22:33).
// v522 (19/11/2026): Viagens: a viagem que já foi também mostra a imagem dentro, em cima do álbum de fotos (May 22:31).
// v521 (19/11/2026): Finanças: cartão pago sem a pílula Pago e sem repetir o valor; Falta receber, Falta pagar e Saldo final em cima, Sobra do mês embaixo (Sigma #376).
// v520 (19/11/2026): Frase começa com maiúscula no app inteiro: subtítulo de tela, cartão e azulejo passam pelo maiusc; data do Checklist e capa do Treino; subs do menu.json na fonte (Sigma #369).
// v519 (19/11/2026): Pauta de caderno presa à linha do texto no Checklist, no Diário da Obra e nos Relatos; corações dos Relatos fora do título (Sigma #368).
// v518 (19/11/2026): Garagem: vista e estado numa fileira só (a câmera gira a cada toque), o olhinho no canto do palco (Sigma #371).
// v517 (19/11/2026): Tarefas: o post-it mostra o título e 2 linhas, o resto abre no toque; botão de mandar pedido com ícone de enviar (Sigma #372).
// v516 (19/11/2026): Treino: o treino de hoje vem primeiro com o selo Hoje; as regras numa dobra fechada; capa mais baixa (Sigma #374).
// v515 (19/11/2026): Garagem: o veículo vira junto com o fundo (mesma face de caixa).
// v514 (19/11/2026): Garagem: botão Juntos / Só linhas (fundo branco) / Só formas; contornos pretos.
// v513 (19/11/2026): Onde ficar: o Airbnb preferido da May vem primeiro, com selo "Meu preferido".
// v512 (19/11/2026): Garagem: o fundo vira em 3D como a face de uma caixa ao trocar de lado (antes rodava 360 por nome de animação repetido).
// v511 (19/11/2026): Viagens com 2 imagens: a do card e outra cena no detalhe (arte_detalhe).
// v510 (19/11/2026): chave vencida mostra o campo da chave nova na cara, por cima de tudo (sem precisar dos 3 pontinhos).
// v509 (19/11/2026): Garagem: o mesmo lugar de todos os lados (cantos com as paredes vizinhas na posição certa; de cima, as 4 paredes em volta).
// v508 (19/11/2026): Garagem: cada lado um fundo (direito = fundo da oficina, esquerdo = porta e estrada, frente = prateleira, trás = bancada e janela, cima = chão).
// v507 (19/11/2026): Avaliação da semana: arrastar de lado é do app (igual ao conserto do slide da Garagem, v446); tremido vertical não trava mais.
// v506 (19/11/2026): deslizar entre semanas sempre troca a semana inteira (nunca para no meio); o ajuste inicial não briga com o dedo.
// v505 (19/11/2026): Avaliação da semana: ao trocar de semana o mesmo robô fica no mesmo lugar da tela; abre certinho na semana mais nova.
// v504 (19/11/2026): desenho do troféu Constância da Semana (taça com 7 marcas) e o Escudo vira Protetor (sem nome de pessoa).
// v503 (19/11/2026): Reavaliação com a semana passada à ESQUERDA da atual (abre na mais nova, desliza pra direita pra ver as anteriores); troféu vira "Robô da semana" e lê robo_da_semana.
// v502 (19/11/2026): Onde ficar mostra as datas cotadas (01 a 08, 15 ou 22/01) e o preço vira pill verde com letra escura.
// v501 (push pode abrir uma tela direto: a avaliação da semana; app .501, 19/11/2026).
// v500 (Viagens, Onde ficar: preço de 1, 2 e 3 semanas em cada cartão; app .500, 19/11/2026).
// v499 (Viagens: Onde ficar com foto, preço e link do anúncio, e Lugares com ligar e mapa; app .499, 19/11/2026).
// v498 (Parede da Vitoria: ao entrar, todas as capas carregam na ordem das cartas, 3 por vez; app .498, 18/11/2026).
// v497 (Cartao do robo: tocar na foto chama igual o MSN, ele chacoalha, cresce e fica vermelho; 3 toques ou mais mandam o religar-robo do PC dele; app .497, 18/11/2026).
// v496 (Saúde se arruma sozinha: pasta com data mais próxima em cima, as que já passaram no fim; Obra: slide de fotos não troca mais a aba; app .496, 18/11/2026).
// v495 (regex com \b de volta: 5 backspaces quebravam icone de git, roi, ia e a troca de tema pjm-t-; app .495, 18/11/2026).
// v494 (Trabalho em escala menor no celular: menu de 3 colunas, cartoes e fontes compactos; Diagnostico do Trabalho so com projetos de trabalho; app .494, 18/11/2026).
// v493 (Trabalho: Projetos e Diagnostico em menu de icones com detalhes; Diagnostico abre na hora; Agenda, Checklist, Rotina e Menu com a cara do sistema; app .493, 18/11/2026).
// v492 (Trabalho com a cara do sistema da empresa: Banco de horas e Ferias lendo banco-de-horas.json, cartoes de numero, abas sublinhadas; app .492, 18/11/2026).
// v491 (Diagnostico: capa de carregamento no lugar da tela branca do Trabalho ao abrir pela Maquinas; app .491, 18/11/2026).
// v490 (Revisao do menu Trabalho: botoes do topo 44 px, titulo em 2 linhas, Agenda com hoje em anel e lista do dia inteira; app .490, 18/11/2026).
// v489 (Botao Reiniciar na forca tambem no PC5, notebook da Lyra; app .489, 18/11/2026).
// v488 (Cartao do robo: botao Reiniciar na forca grava comando-<PC>.txt; app .488, 18/11/2026).
// v487 (Autocuidado: pagina unica rolando, sem abas, e sobrancelha de 15 em 15 dias com proxima hoje; app .487, 18/11/2026).
// v486 (Garagem: pendente mostra as fotos do estrago, tocar abre grande; app .486, 18/11/2026).
// v485 (Jogos: subtitulo do topo em 1 linha embaixo do titulo, J2 com margem de 16 px; app .485, 18/11/2026).
// v484 (Azul: pagina lisa no cinza da capa e barra de cima no mesmo cinza; app .484, 18/11/2026).
// v483 (Jogos: cada fileira abre no primeiro jogo, nao no fim; app .483, 18/11/2026).
// v482 (Azul: pagina, listras e card no cinza da capa #CBCDD4; abas e botoes vazados #D9DBE1; texto #1E2A55; app .482, 18/11/2026).
// v481 (Projetos nao fica em branco com dado fora do formato; Banco de horas com toque de 44 px; app .481, 18/11/2026).
// v480 (Azul: pagina no cinza do fundo da capa, capa com borda suave que encaixa; app .480, 18/11/2026).
// v479 (Azul: card da lista volta pro marinho, com o A branco; app .479, 18/11/2026).
// v478 (Azul: card da lista cinza e azul igual a pagina; icone da barra so o A com a seta, sem quadro; app .478, 18/11/2026).
// v477 (Azul: faixa listrada termina num degrade curto; app .477, 18/11/2026).
// v476 (Azul: listras so atras da capa, fundo liso no miolo; app .476, 18/11/2026).
// v475 (Azul: volta o fundo cinza; aba escolhida e botoes no azul da marca, sem verde; app .475, 18/11/2026).
// v474 (Azul: pagina azul-marinho escura do site, capa branca e verde do WhatsApp; app .474, 18/11/2026).
// v473 (projetos: nota com botoes de mandar, copiar e abrir; Lava Jato com a aba escolhida amarela da marca; app .473, 18/11/2026).
// v472 (S.L.: titulos em selo azul, abas brancas com a escolhida azul; app .472, 18/11/2026).
// v471 (projetos: logo horizontal na largura toda; LZN com o Midnight grande; Lava Jato todo azul no estilo do banner; app .471, 18/11/2026).
// v470 (LZN: logo do Midnight maior; projeto com 6 abas em 2 linhas de 3; app .470, 18/11/2026).
// v469 (S.L.: subtitulo azul-escuro no laranja; app .469, 18/11/2026).
// v468 (projetos de tema escuro: botoes da barra escuros no tema; LZN sem os pontinhos do fundo; app .468, 18/11/2026).
// v467 (projetos: topo sem o quadro de fundo, so a logo; app .467, 18/11/2026).
// v466 (recado de robo gravado como linha da May, "Orfeu (PC1): ...", vira balao do robo e nao "Voce"; app .466, 18/11/2026).
// v465 (LZN Tickets: logo de verdade do Midnight no cartao de cima; app .465, 18/11/2026).
// v464 (projetos: icone da barra com o fundo do projeto tambem no modo Trabalho; app .464, 18/11/2026).
// v463 (projetos: icone da barra no tema de cada projeto, nome curto, abas iguais numa linha com a escolhida branca no fundo colorido, botoes do mesmo tamanho, cartao de cima com a mesma altura e moldura, caixa do pedido no tema claro, sem o atalho repetido de pedidos abertos; app .463, 18/11/2026).
// v462 (projetos: trocar de aba não mexe no cartão de cima, caixa do A fazer arredondada e sem puxador; app .462, 18/11/2026).
// v461 (projetos: um lápis só, Editar e o botão principal embaixo à direita, subtítulo sem palavra sozinha; app .461, 18/11/2026).
// v460 (formulários: Guardar à direita no polegar, Apagar do outro lado; Música > Setup sem os campos de robô (desenho, pintura, certeza) e sem o selo Provável, título Editar · Aparelho; Obra: aba escolhida branca no laranja; voltas do Sigma 21:37 a 21:42; Orfeu)
// v459 (Obra no celular: as 6 abas em 2 linhas de 3, nenhuma fora da tela; Sigma #370; Orfeu)
// v458 (campo de foto com botão do app "Escolher foto/Trocar foto"; imagens entram assentando no lugar, sem fade; Desmarcar tudo e Apagar projeto sem confirm(), com desfazer; Sigma #375 e volta da Música; Orfeu)
// v457 (Música > Setup: campo Foto do aparelho, a foto entra no lugar do desenho e abre grande; Configurações > Treino avisa se o fim for antes do começo; Orfeu)
// v456 (Configurações > Treino: hora que o treino começa e termina, a mesma do abrir sozinho, gravando no menu/treino.json; May 21:03; Orfeu)
// v455 (Agenda: legenda de cores de volta no celular, só com os assuntos do mês; May 21:22; Orfeu)
// v454 (Agenda: o que vence em até 2 dias sobe pro topo dos Próximos, Hoje e Amanhã com maiúscula; Projetinhos: projeto com logo sem o cartão repetido, artes soltas sem quadro; Casa: aba selecionada branca no ciano; voltas do Sigma e May 21:17; Orfeu)
// v453 (Agenda no celular: dia com compromisso vira pontinho, só o hoje fica cheio; feito sai dos Próximos; ícone do cabeçalho; volta do Sigma e May 21:16; Orfeu)
// v452 (Casa: planta menor e a lista dos cômodos inteira sem rolar, respiro em cima dos chips, chip sem número; volta do Sigma 21:14; Orfeu)
// v451 (Projetinhos: aba Imagens pra projeto mostrar logo, panfleto e banners, toca e abre grande; Lava Jato do Biel com a logo sem fundo; Orfeu, May 17/11 21:02)
// v450 (Agenda: legenda de cores só no calendário de parede do PC e só do mês na tela; no celular saiu, era cor sem nada; Orfeu, May 17/11 21:00)
// v449 (Casa, Obra, Tarefas e Garagem: o corpo não rola, só a lista de dentro, como a Agenda; no iPhone a lista encolhia e sobrava vazio embaixo; Orfeu, May 17/11 20:54)
// v448 (Garagem: em Meta e Comparar aparece o que muda do agora pra meta, com o estado de cada peça; Orfeu, May 17/11 20:27)
// v447 (Projetinhos: Pokémon ACT com a cara do site dele, logo, fundo noturno, Orbitron e as cores Ametista, Citrino e Turmalina; Orfeu, May 17/11 20:24)
// v446 (Garagem: antes e depois não trava mais no iPhone; tremido vertical no meio do arraste não vira rolagem; Orfeu, May 17/11 19:58)
// v445 (conserto da v444: a área de toque invisível do lápis cobria o cartão inteiro e ninguém marcava nada no Autocuidado e nas listas; Orfeu, May 17/11 19:56)
// v444 (revisão das telas da Lyra: Viagem por dentro no padrão das placas, espaçamento e área de toque globais, Tarefas e Máquinas sem encavalar, textos de erro no padrão; publicado pelo Orfeu com o ok da May 17/11 19:44)
// v443 (Finanças: Sobra negativa do mês em vermelho também no celular; #341 Lyra)
// v442 (toda tela do Menu com o quadrado do ícone no topo, Treino, Música, Agenda da semana e Banco de horas inclusive; #348 Lyra)
// v441 (Projetos e Treino: abas ficam no topo ao rolar a lista; Lyra)
// v440 (Maquinas: PC0 = BenQ do Sigma, PC5 = notebook da Lyra, rosa; Lyra)
// v439 (Mapa: casa vista de cima como a da May, eternite cinza; nomes ao lado do próprio pin)
// v438 (Mapa: casa quadrada de laje como a da May, nada encostando nela)
// v437 (Viagens: aba Mapa do Brasil por estados com pins das viagens, ordem com data / sem data / já foi, lançar e editar viagem no app; #351)
// v436 (Viagens: Cachoeira do Morro Vermelho 20/11 e nenhuma pessoinha solta nos cartões)
// v435 (Menu: icone proprio do Projetinhos, pasta com estrela; Lyra)
// v434 (barra de cima: subtítulo inteiro em até 2 linhas, mesma altura em toda tela, conteúdo no meio, contraste 4,5; #344)
// v433 (Viagens: desenhos novos, sem bonequinhos soltos, chapéu de bruxa na Polly, sem as abas Agora e Um dia; #243 #256-#260)
// v432 (Projetinhos: E-controle sem o texto embaixo da logo; May 12:46)
// v431 (Projetinhos: WhatsApp do cliente, mandar o link, baixar APK, contatos do Promoter, versoes, contagem pro evento; Lyra)
// v430 (Projetinhos: abas Resumo/Pedidos/Vendas/Textos/Onde mudar, campo de pedido sempre aberto, contador de vendas do Promoter; Lyra)
// v429 (Projetinhos: icone proprio de cada projeto, logos do mesmo tamanho, House Bridge com logo; Lyra)
// v428 (Projetinhos: cada projeto com a cara dele inteira, logo, fonte e fundo; Midnight com planeta e orbita; Lyra)
// v427 (barra de cima com respiro: 20 px nas laterais, 14 px entre os itens; May 16/11 10:29)
// v426 (Projetos: textos prontos com Copiar no Promoter; Lyra)
// v425 (Projetos: os projetinhos da May num lugar so, cada um nas cores dele, tudo editavel; Lyra, Sigma 10:05)
// v424 (Jogos mais leve no celular: fileiras fora da tela sem layout, rolagem da ficha no quadro seguinte, desfoque fora do fio principal; #44)
// v423 (Menu da Geral no PC: os 15 atalhos em 5 x 3 ocupando a tela; #337)
// v422 (Autocuidado: os itens da semana voltam desmarcados todo domingo; #335)
// v421 (Garagem no PC: os 3 veículos lado a lado, odômetro gira nos 3, antes/depois sempre Frente primeiro; #334)
// v420 (Música no PC: Ideias embaixo das Músicas, 3 colunas cheias; Confirmado em verde; Sigma 15/11 14:18 e 15:01)
// v419 (app no PC: base web, Agenda de parede, Checklist, Finanças, Garagem, Obra e Máquinas feitas pra web, Ctrl+K; ícone de traço por assunto na Agenda; #240 #328)
// v418 (app no PC, telas do Hermes: Viagens, Música, Artes, Treino, Mídia e ficha do Jogos feitas pra web; #240 #332)
// v417 (Jogos: a ficha voltou a abrir, o .415 tirou o #envio e a ficha ainda pintava ele; conserto urgente)
// v416 (Diagnóstico: abas sempre no mesmo lugar, anel claro com vermelho só no aperto, 1 janela de tempo, aba Conexão; #3 #5 #37)
// v415 (#291 Portfólio revista, #325 cortar foto, #153 popup único de recado, #320 bolinha da Agenda, #319 menu respeita apagado, #326 Garagem em pares, #321 Música com onda do áudio, #145 mais quadros do vídeo; fonte Kaushan Script OFL)
// v414 (Jogos: capa com o fundo desfocado dela, consoles em ordem alfabética, fechar no canto de cima à direita; #283 #288 #313)
// v413 (#291 Portfólio da Artes estilo Revista, por tipo de peça)
// v177 (tarefas: lampada no topo; app .412, 14/11/2026). v176 (foto guarda a hora em que foi tirada no nome; app .411, 14/11/2026). v175 (popup: pergunta comeca com maiuscula; app .410, 14/11/2026). v174 (garagem: observacoes soltas que viram item de manutencao; app .409, 14/11/2026). v173 (midia: lapis no canto da moldura; app .408, 14/11/2026). v172 (toda imagem sem outra acao abre no zoom; foto do album abre direto; fechar do zoom em cima a direita; app .407, 14/11/2026). v171 (diagnostico: grafico internet de cada PC; app .406, 14/11/2026). v170 (midia: imagens separadas por tipo; app .405, 14/11/2026). v169 (botoes de texto sem a largura do botao redondo: abas da musica, proxima etapa da saude, chips com respiro; app .404, 14/11/2026). v168 (diagnostico: so grafico, 30 dias com seta de tendencia, comparar em barras, feito no toque; app .403, 14/11/2026). v167 (diagnostico: cada disco com a barra dele, 1 numero so com virgula; app .402, 14/11/2026). v166 (diagnostico: aba Dias com 7 dias lado a lado por medida; maquinas: cartao do diagnostico no estilo dos PCs; app .401, 14/11/2026). v165 (midia: lado a lado so 2 em pe, a sozinha ocupa a linha; app .400, 14/11/2026). v164 (midia: deitada do par na largura toda, cartao na altura dele; app .399, 14/11/2026). v163 (midia: foto em pe nunca sozinha, a ultima deitada vai do lado; app .398, 14/11/2026). v162 (sem o volta onde tava; artes: linha CMY so ao rolar; midia: borda interna marrom; app .397, 14/11/2026). v161 (artes: emenda das tintas sem degrau; app .396, 14/11/2026). v160 (artes: sem o risco CMY na base da barra; midia: sombra interna marrom; app .395, 14/11/2026). v159 (midia: borda marrom colada na foto, sem sobra marrom dentro; app .394, 14/11/2026). v158 (midia: moldura branca colada na foto c/ sombra por fora e por dentro, foto em pe 2 por linha; app .393, 14/11/2026). v157 (diagnostico: medicao que chega troca so o cartao do PC, sem voltar pro Comparar; app .392, 14/11/2026). v156 (midia: foto com moldura de fotografia antiga, lapis no canto; app .391, 14/11/2026). v155 (musica: botao + Musica com o texto dentro da caixa; app .390, 14/11/2026). v154 (musica: buracos maiores e vinheta preta; app .389, 14/11/2026). v153 (cartao: a ultima insignia ganha acende e apaga; app .388, 14/11/2026). v152 (poderes do cartao em colmeia, 1 desenho por poder; icone de Financas com grade e celula cheia; app .387, 14/11/2026). v151 (icone de Financas: planilha com o F na celula marcada; app .386, 14/11/2026). v150 (avaliacao na ordem dos numeros dos crachas; poderes com 1 desenho por poder na previa; app .385, 14/11/2026). v149 (avaliacao: trofeu sem os pontinhos brancos, atributo que mudou mostra so o +1/-1; app .384, 14/11/2026). v148 (avaliacao: feitos do trofeu centralizados; poderes com 4 estilos guardados, desligados ate a May escolher; app .383, 14/11/2026). v147 (avaliacao: insignias da semana centralizadas; app .382, 14/11/2026). v146 (avaliacao: insignia na cor do cartao do robo; app .381, 14/11/2026). v145 (avaliacao: sem o tracinho entre as insignias; app .380, 14/11/2026). v144 (avaliacao: galho embaixo da insignia, feitos sem marcador; cartao com as 3 insignias mais novas pela data; foto com apagado some do album; app .379, 14/11/2026). v143 (musica pela conversa: mp3, m4a, wav, aac, ogg e flac sobem inteiros em recados-arquivos com player no cartao; app .378, 14/11/2026). v142 (Trabalho: anel do limite fica cinza na tela mesmo sem leitura, porta dos 2 toques pra Geral; app .377, 14/11/2026). v141 (Jogos e Maquinas com a mesma flecha de voltar do app; app .376, 13/11/2026). v140 (setinha de voltar centralizada e igual em todas as telas, Jogos e Maquinas inclusive; app .375, 13/11/2026). v139 (Avaliacao: robo do trofeu maior e sem a bolinha em volta; app .374, 13/11/2026). v138 (Tarefas sem a aba Semana, abas com margem; app .373, 13/11/2026). v137 (icone do Financas virou um F; app .372, 13/11/2026). v136 (Viagens: BH so com a May, Capitolio sem a escadinha solta, desenhos de Capitolio e Rio nos cartoes, topo branco escondido; app .371, 13/11/2026). // v135 (Polly de chapéu de bruxa no cartão de São Thomé; app .370, 13/11/2026). // v134 (toda tela com abas troca com o dedo pro lado e a aba entra deslizando; app .369, 13/11/2026). // v133 (Musica: aba Tocar 2x por semana, Telecaster e branca com respingos no desenho; app .367, 13/11/2026). // v132 (avaliacao: cards ja abertos; app .366, 13/11/2026). // v131 (avaliacao: robo e escudo centralizados no trofeu; app .365, 13/11/2026). // v130 (avaliacao: rotulo do trofeu em cima, comemorando; app .364, 13/11/2026). // v129 (avaliacao: robo do mes numa linha, comemorando; app .363, 13/11/2026). // v128 (avaliacao: bom brilha claro, +N por atributo, campo resumo; app .362, 13/11/2026). // v127 (avaliacao: emocao numa linha, +N legivel; app .360, 13/11/2026). // v126 (avaliacao: cards fechados que abrem no toque, nome unico, motivo legivel; app .359, 13/11/2026). // v125 (avaliacao: insignias grandes com detalhe, trofeu sem votos e com destaque; app .358, 13/11/2026). // v124 (trofeu: feitos em lista do reavaliacao.json, foto sem expressao; app .357, 13/11/2026). // v123 (trofeu da semana com os feitos; app .356, 13/11/2026). // v122 (avaliacao da semana: botao nos Dados do grupo, cartoes do cracha, barras de 10, medalhas; app .355, 13/11/2026). // v121 (reavaliacao: card geral dos trofeus em cima, emocao de cada robo, nivel contando; app .354, 13/11/2026). // v120 (reavaliacao le insignias_semana e trofeus_semana; app .352, 13/11/2026). // v119 (Saude: subtitulo le o numero editado, #223; app .350, 13/11/2026). // v118 (reavaliacao da semana no toque do topo da Geral, #226; app .349, 13/11/2026). // v117 (Saude #223: numeros e tabelas editaveis; app .346, 13/11/2026). // v116 (Artes: fundo preto em cima e branco embaixo, sem elastico de rolagem; app .345, 13/11/2026). // v115 (planta: numero do comodo pequeno no meio dele; app .344, 13/11/2026). // v114 (grade de fotos: foto inteira e toque abre o zoom; app .342, 13/11/2026). // v113 (lembrete com foto e lote de fotos em grade; app .341, 13/11/2026). // v112 (Saude: aba selecionada rosa tambem no modo Trabalho; app .340, 13/11/2026). // v111 (Saude #223: listas e passos marcaveis e editaveis, edicao em saude/visual/edicoes; app .339, 13/11/2026). // v110 (Preparo e pos: uma etapa por aba, Sigma #223; app .338, 13/11/2026). // v109 (Saude #224: faixa de desfazer some se a gravacao falha; Consulta lanca e apaga pergunta, salvar sem mexer nao regrava a hora; app .337, 13/11/2026). // v108 (video da conversa sobe inteiro em recados-videos, quadros de extra; app .336, 13/11/2026). // v107 (Musica: aba Cuidar com desenho de cada instrumento; app .335, 13/11/2026). // v106 (Musica: aba Cuidar, manutencao dos instrumentos; app .333, 13/11/2026). // v105 (Musica: azulejo com o fone JWA e grade; Artes branca embaixo; app .332, 13/11/2026). // v104 (Artes: escorrido nao passa da largura da tela; app .331, 13/11/2026). // v103 (Artes: escorrido de tinta em vetor, logo da Contraste no topo, respiro na barra; app .329, 13/11/2026). // v102 (Musica: cartao Hoje 15 minutos; app .325, 13/11/2026). // v101 (pergunta do lembrete com campo pra digitar; app .323, 13/11/2026). // v100 (Musica nova do Estudio JWA: grava ideia, mesa de etapas, setup e ideias; app .320, 13/11/2026). // v99 (Financas: pagamento com data futura diz Vai pagar em; app .318, 13/11/2026). // v95 (Exames: aba Unicos editavel; app .311, 12/11/2026). // v94 (tela velha sai pro lado enquanto a nova entra; foto ampliada sai inteira por baixo; app .310, 12/11/2026). // v93 (tema da Musica com 4 variantes, liga pelo menu.json; app .309, 12/11/2026). // v92 (Exames: perguntas editaveis; app .308, 12/11/2026). // v91 (video vira quadros por cena, sem repetir A-B-A, pega tela curta; app .307, 12/11/2026). // v90 (Obra comprado com hora e valor; exame sem resultado na lista; Pos-cirurgia na cor rosa; app .306, 12/11/2026). // v89 (fechar painel desce, trocar de tela anda pro lado, foto ampliada desce ao fechar; app .305, 12/11/2026). // v88 (validacao do formulario em campo proprio "valida", "padrao" volta a ser so valor inicial; data que nao existe recusada; app .304, 12/11/2026). v87 (Jogos: brilho de carregando so na capa que esta carregando, nao nas 173 longe da tela; lista Jogando de 283 para 100 ms por quadro com CPU 4x; app .303, 12/11/2026). v86 (CSS do app em base.css, guardado pro modo sem internet junto do app.html; app .302, 12/11/2026). v85 (Tarefas: aba Semana com o cartao de cada robo, da reavaliacao; app .301, 12/11/2026). v84 (pergunta do lembretes.json espera o teclado fechar e nao fecha no toque de fora; app .300, 12/11/2026). v83 (Obra: marcar comprado e editar/apagar anotacao do Diario; app .299, 12/11/2026). v82 (Exames lanca, edita e apaga resultado; app .298, 12/11/2026). v81 (Pos-cirurgia lanca, edita e apaga item; app .297, 12/11/2026). v80 (formulario valida campo com padrao: data da Garagem; app .296, 12/11/2026). v79 (treino feito no JSON; telas voltam como estavam se a gravacao falhar; app .295, 12/11/2026). v78 (volta onde estava se reabrir em menos de 1 min; nome do zip em 3 linhas na bandeja; app .294, 12/11/2026). v77 (app abre a copia guardada se a rede demorar mais de 3 s, 4G fraco; app .293, 12/11/2026). v76 (zip e pdf pela conversa: 📎 sobe em recados-arquivos/ e vira cartao que baixa; app .292, 12/11/2026). v75 (botao simples Abrir carteirinha; icones da Saude sem repetir; app .291, 11/11/2026). v74 (carteirinha abre direto o cartao da frente em tela cheia, sem dados; app .290, 11/11/2026). v73 (Consulta: carteirinha = cartao de verdade em tamanho grande, roteiro por momento com Ligar agora na consulta, tudo em rosa; app .289, 11/11/2026). v72 (Anotar do Orfeu: cor do tema e letra pelo contraste; app .288, 11/11/2026). v71 (mapa da Consulta = Google Maps dentro do app, rota a pé da rodoviária e número exato; app .287, 11/11/2026). v69 (Consulta numa coisa so: perguntas dentro, carteirinha em popup, mapa dentro do app, sem anotacoes; app .285, 11/11/2026). v68 (Trabalho sem faixa escura embaixo com o iPhone no modo escuro; app .284, 11/11/2026). v67 (brilho e sombra da insignia na Parede da Vitoria inteiros, sem corte; app .283, 11/11/2026). v66 (correcoes de tela: fundo ate o fim sob a barra do gesto, colunas no celular, Manutencao da Garagem sem texto espremido, 3 ultimos icones do Menu com desenho proprio; app .282, 11/11/2026). v65 (ordem do dia na pasta Consulta, Na mao com copiar, exame completo em tabelas, icone de impressora no lugar do PDF; app .281, 11/11/2026). v64 (pasta Consulta na Saude: ligar, ir a pe, perguntas com perguntada, anotacoes por audio e exame em numeros; app .280, 11/11/2026). v63 (popup da passagem menor que a tela, sem rolar: abas e data na mesma linha, 3 caixas, QR limitado pela altura, volta com toque para trocar de QR, PDF em icone; app .278, 11/11/2026). v61 (Saude > Transporte em abas: passagens de hoje com popup rosa, QR original, deslizar ida/volta; app .277, 11/11/2026). v60 (Unimed com botoes de ligar e resposta nas perguntas; app .276, 11/11/2026). v59 (Perguntas pro medico: escrever a resposta no app, salva no item, editavel; Unimed com botoes de ligar no topo; app .276, 11/11/2026). v58 (Pasta cinza: bloco Viagem de hoje no topo do Resumo com as passagens e os exames; app .275, 11/11/2026). v57 (Agenda do Trabalho: ticket a direita, sem cliente tirado do texto, reloginho na hora, agora em minusculo, atrasada embaixo; app .274, 11/11/2026). v56 (Agenda do Trabalho com o cartao novo da agenda da empresa (info em cima, horarios embaixo, EXECUTANDO com bolinha, ticket e cliente a direita, nomes completos); Agenda da Geral igual a do Trabalho; app .273, 11/11/2026). v55 (Agenda do Trabalho: icone de PDF, sem bloco de data, impedimentos em botao largo; app .272, 11/11/2026). v54 (Agenda do Trabalho: caixa da folga com o que foi feito, quantidade no dia, dia passado rolado ate o fim, ticket em negrito, nomes curtos, cliente no topo, calendario fixo, impedimentos em 3 blocos; app .271, 11/11/2026). v53 (Agenda do Trabalho: pesquisa, atrasada piscando, tudo que e clicavel com cara de botao; app .270, 11/11/2026). v52 (Agenda da Geral com o acabamento dos itens da agenda da empresa, mesma disposicao; Agenda do Trabalho com calendario do mes inteiro; app .269, 11/11/2026). v51 (Agenda do Trabalho com o calendario do mes inteiro igual ao da Agenda pessoal; tocar no dia mostra so o dele; app .268, 11/11/2026). v50 (Agenda do Trabalho: calendario com hoje selecionado e dias de folga marcados, rolagem ate a hora atual, visual da agenda da empresa; Agenda pessoal sem o relatorio dos robos, app .267, 11/11/2026). v49 (Pasta cinza: aba Todas as imagens com as fotos recortadas, icone PDF em cada documento e botao para baixar a pasta inteira, app .266, 11/11/2026). v48 (Pasta cinza mostra os 3 laudos como imagem: abre em tela cheia, desliza e salva, funciona sem internet depois da 1a vez, app .265, 11/11/2026). v47 (anel da semana aparece com 0 e enche animado; agenda do trabalho com contadores e botao de impedimentos, app .264, 10/11/2026). v46 (abas numa linha e troca com o dedo, nada retraido na Saude, busca na Pasta cinza, Autocuidado zera por dia/semana, app .263, 10/11/2026). v45 (Relatos em slides, Dicas em cartoes que viram, Preparo em trilha, app .262, 10/11/2026). v44 (Saude so em rosa: estilos de destaque por pasta, icone do topo branco, app .261, 10/11/2026). v43 (Saude em telas visuais: abas, cartoes, linha do tempo, cor e desenho proprios por pasta, Pasta cinza em cinza, app .260, 10/11/2026). v42 (texto dos .md formatado: tabela, link, italico, lista numerada; lista marcavel sem quebrar em colunas, app .259, 10/11/2026). v41 (tela Exames visual: cartoes, barras e abas, app .258, 10/11/2026). v40 (folgas na config: dia sem Trabalho, app .257, 10/11/2026). v39 (resposta embaixo da pergunta, app .256, 10/11/2026). v38 (renova a copia sem internet a cada 15 min, app .255, 10/11/2026). v37 (sem internet tambem Agenda, Checklist e Planos, app .254, 10/11/2026). v36 (medio mais leve, app .253, 10/11/2026). v35 (contas da viagem, app .252, 10/11/2026). v34 (app abre sem internet com a ultima versao guardada, app .251, 10/11/2026). v33 (deslize da borda volta 1 tela so, app .251, 10/11/2026). v32 (filtros no submenu: na ordem, faltando, A-Z, app .250, 10/11/2026). v31 (pastas dos grupos arrastaveis, app .249, 10/11/2026). v30 (submenu antes das listas com 4 grupos ou mais, app .248, 10/11/2026). v29 (acao na tela antes do envio, volta se falhar, app .247, 10/11/2026). v28 (agenda no layout do PDF com Exportar, cor por assunto na agenda pessoal, app .246, 09/11/2026). v27 (treino por dia da semana, app .245, 09/11/2026). v26 (Mural da academia, treino unico, editor em Maquinas, Garagem, Casa, Obra, Midia, Musica e Atelie, microfone iPhone, app .244, 09/11/2026). v25 (esqueleto de carregamento, Projetos refeito, Rotina editavel, fila de lembretes pelo lembretes.json, app .243, 09/11/2026). v24 (Saude em JSON editavel, Agenda le agenda.json, toque duplo, feito no JSON, app .242, 09/11/2026). v23 (Financas editavel, Configuracoes em abas, popup de pergunta, app .241, 09/11/2026). v22 (editor unico, Configuracoes, Planos, Artes e Musica, app .240, 09/11/2026). v21 (Garagem: rolagem vertical lisa, slider so na alca, app .239, 09/11/2026). v20 (voltar só na barra de cima, planta inteira, app .238, 09/11/2026). v19 (Garagem: vetor no elevador, aba Manutenção e + de lançamentos, app .236, 09/11/2026). v18 (Garagem: 3 fases, slider, Tunar e Diário, app .235, 09/11/2026). v17 (lembrete em fila, app .234, 09/11/2026). // v16 (lembrete em popup, 09/11/2026). v15 (app .224: Menu do trabalho, 09/11/2026). v14 (cache das imagens estáticas: avatares, ícones, fontes e marca ficam no celular depois da 1ª vez, até 300 arquivos; app.html e dados continuam sem cache). v13 (tocar na notificação navega a janela pra ./#responder=... em vez de postMessage: o hash sobrevive ao reload). v12..v3 no histórico do git. Service worker dos Recados: só serve pra notificação push (iPhone com a página na tela de início, iOS 16.4+). 
// Versao deste sw.js = a do app.html (meta app-versao). Subir junto TODA vez: o nome do cache das paginas leva a versao, e e isso que
// faz app.html, base.css e scripts da MESMA versao sairem juntos (v824).
const VERSAO = '2026-12-28.864';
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
  await Promise.all([...PAGINAS_BASE.filter(n => n !== 'app.html').map(n => pega(n, false)), ...usados.map(n => pega(n, true))]);   // ja guarda a pagina na instalacao: a 1a abertura sem rede funciona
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
    }));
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
      }));
      return;
    }
    // A casca (./ e index.html, 3 KB que quase nunca mudam) sai do cache na hora e a rede atualiza por tras: vale na abertura seguinte. A versao do app
    // continua vindo do app.html, que e rede primeiro (D2, 28/12/2026)
    const raiz = new URL(self.registration.scope).pathname, casca = u.pathname === raiz || u.pathname === raiz + 'index.html';
    // Pagina (navegacao, app.html): rede primeiro, a copia guardada vale se a rede falha ou demora mais de 3 s (4G fraco, Sigma 12/11/2026); a rede termina por tras e guarda a nova
    const chave = chaveDe(new URL(u.origin + u.pathname + (/\.(js|css)$/i.test(u.pathname) ? u.search : '')));
    // app.html de OUTRA versao passa pra pagina mas nao entra neste cache: guardada sem o css e os js dela, a proxima abertura sem internet vinha sem visual. A versao nova entra inteira pelo install do sw dela
    // Mesmo ETag da cópia guardada = mesmo arquivo: não lê o 1,85 MB nem regrava (D3, 28/12/2026)
    const rede = fetch(e.request).then(async r => {
      if (!r.ok) return r;
      const c = await caches.open(CACHE_PAGINAS), tag = r.headers.get('etag');
      if (tag) { const tem = await c.match(chave); if (tem && tem.headers.get('etag') === tag) return r; }
      if (!chave.endsWith('/app.html') || versaoDe(await r.clone().text()) === VERSAO) await c.put(chave, r.clone());
      return r;
    });
    e.waitUntil(rede.catch(err => { reg('rede ' + u.pathname, err); }));
    e.respondWith(caches.open(CACHE_PAGINAS).then(c => c.match(chave)).then(salvo => {
      if (!salvo) return rede.catch(() => Response.error());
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
    if (r.ok) { c.put(e.request, r.clone()).catch(err => reg('guardar estatico', err)); c.keys().then(ks => { if (ks.length > MAX_ESTATICO) ks.slice(0, ks.length - MAX_ESTATICO).forEach(k => c.delete(k)); }); }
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
      c.postMessage({ responder: conv, foto }); return;
    }
    return self.clients.openWindow(url);
  }));
});
