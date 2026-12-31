/* Escrito em JavaScript antigo (ES5) de propósito, para o navegador do Kindle. */
(function () {
  "use strict";

  var app = document.getElementById("app");
  var topo = document.getElementById("topo");
  var area = document.getElementById("area");
  var miolo = document.getElementById("miolo");
  var rodape = document.getElementById("rodape");
  var LETRAS = "ABCDEFGH";
  var FONTES = [20, 22, 24, 27, 31];
  var CHAVE = "cfo-estudos";

  // Se algo falhar no Kindle, o erro aparece na tela em vez de a página ficar muda.
  window.onerror = function (msg, arq, lin) {
    miolo.innerHTML = "";
    miolo.appendChild(el("div", "aviso", "Erro: " + msg + " (linha " + lin + ")"));
  };

  /* ---------- Progresso salvo no aparelho ---------- */
  var salvou = true;
  var dados = { resolvidas: {}, posicao: {}, fonte: 1 };

  function carregar() {
    try {
      var lido = JSON.parse(localStorage.getItem(CHAVE) || "{}");
      if (lido.resolvidas) dados.resolvidas = lido.resolvidas;
      if (lido.posicao) dados.posicao = lido.posicao;
      if (FONTES[lido.fonte]) dados.fonte = lido.fonte;
    } catch (e) { /* começa do zero */ }
    salvar();
  }

  function salvar() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(dados));
      salvou = true;
    } catch (e) { salvou = false; }
  }

  /* ---------- Ajudantes de tela ---------- */
  function el(tag, classe, texto) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto !== undefined) n.appendChild(document.createTextNode(texto));
    return n;
  }

  function botao(texto, classe, acao) {
    var b = el("button", classe, texto);
    b.type = "button";
    b.onclick = acao;
    return b;
  }

  function linha(itens) {
    var l = el("div", "linha");
    for (var i = 0; i < itens.length; i++) {
      var c = el("div", itens[i].classe || "");
      if (itens[i].no) c.appendChild(itens[i].no);
      l.appendChild(c);
    }
    return l;
  }

  function limpar() {
    topo.innerHTML = "";
    rodape.innerHTML = "";
    miolo.innerHTML = "";
    miolo.className = "";
    miolo.style.fontSize = "";
    area.className = "";
    area.scrollTop = 0;
  }

  function ajustarTela() {
    var pc = window.innerWidth > 700;
    app.className = pc ? "pc" : "";
    app.style.width = pc ? "600px" : "";
    app.style.height = (pc ? Math.min(720, window.innerHeight - 20) : window.innerHeight) + "px";
  }

  // Dá à área central exatamente o espaço que sobra e devolve a altura útil.
  function ajustarArea() {
    var h = app.clientHeight - topo.offsetHeight - rodape.offsetHeight;
    area.style.height = h + "px";
    return h - 24;
  }

  function menu(titulo, detalhe, acao, classe) {
    var b = botao(titulo, "menu " + (classe || ""), acao);
    if (detalhe) b.appendChild(el("small", "", detalhe));
    miolo.appendChild(b);
  }

  function topoSimples(voltar, titulo) {
    topo.appendChild(linha([
      { classe: "medio", no: botao("Voltar", "", voltar) },
      { classe: "titulo", no: document.createTextNode(titulo) },
      { classe: "medio" }
    ]));
  }

  function fimMenu() {
    ajustarArea();
    area.className = "rolar"; // só rola se a lista for maior que a tela
  }

  /* ---------- Banco de questões ---------- */
  // Um "escopo" é o que ela escolheu estudar: uma matéria inteira ou um assunto dela.
  var questoesDe = {};   // chave do escopo -> lista de questões
  var problemas = [];

  // Dentro do assunto, pode ser também só um tipo de questão (CFO, CRS ou Simulada).
  var TIPOS = [["", "Todas"], ["CFO", "CFO"], ["CRS", "CRS"], ["Simulada", "Simuladas"]];
  var tipoEscolhido = "";

  function escopo(materia, assunto, tipo) {
    return {
      materia: materia, assunto: assunto || "", tipo: tipo || "",
      chave: materia + (assunto ? " | " + assunto : "") + (tipo ? " | " + tipo : "")
    };
  }

  function tipoValido(t) {
    for (var i = 1; i < TIPOS.length; i++) if (TIPOS[i][0] === t) return true;
    return false;
  }

  function lista(e) { return questoesDe[e.chave] || []; }

  function organizar() {
    var vistos = {}, i, k;
    for (i = 0; i < MATERIAS.length; i++) {
      var m = MATERIAS[i];
      questoesDe[escopo(m.nome).chave] = [];
      for (k = 0; k < m.assuntos.length; k++) questoesDe[escopo(m.nome, m.assuntos[k][0]).chave] = [];
    }
    for (i = 0; i < QUESTOES.length; i++) {
      var q = QUESTOES[i];
      var ok = q && q.id && q.pergunta && q.alternativas && q.alternativas.length &&
        typeof q.correta === "string" && q.correta.length === 1 &&
        LETRAS.indexOf(q.correta) >= 0 && LETRAS.indexOf(q.correta) < q.alternativas.length &&
        tipoValido(q.tipo) && q.assunto && questoesDe[escopo(q.materia, q.assunto).chave] && !vistos["_" + q.id];
      if (!ok) { problemas.push((q && q.id) || "nº " + (i + 1)); continue; }
      vistos["_" + q.id] = true;
      questoesDe[escopo(q.materia).chave].push(q);
      questoesDe[escopo(q.materia, q.assunto).chave].push(q);
      var porTipo = escopo(q.materia, q.assunto, q.tipo).chave;
      if (!questoesDe[porTipo]) questoesDe[porTipo] = [];
      questoesDe[porTipo].push(q);
    }
  }

  function contarResolvidas(e) {
    var n = 0, l = lista(e);
    for (var i = 0; i < l.length; i++) if (dados.resolvidas[l[i].id]) n++;
    return n;
  }

  /* ---------- Telas de menu ---------- */
  var telaAtual;
  var paginaLista = {}; // em que página da lista de assuntos ela estava, por matéria

  function ir(tela) { telaAtual = tela; tela(); }

  function telaInicio() {
    limpar();
    miolo.appendChild(el("h1", "", "Estudos CFO"));
    if (!salvou) miolo.appendChild(el("div", "aviso", "Atenção: este navegador não está salvando o progresso."));
    if (problemas.length) miolo.appendChild(el("div", "aviso", "Questões com erro de preenchimento, que não serão mostradas: " + problemas.join(", ")));
    menu("Questões", "Resolver por matéria e assunto", function () { ir(telaMaterias); });
    menu("Flashcards", "Em breve", null, "apagado");
    menu("Resumos", "Em breve", null, "apagado");
    fimMenu();
  }

  // Linha de lista: nome à esquerda, contagem à direita.
  function item(e, nome, prioridade, acao) {
    var total = lista(e).length;
    var b = botao("", "item" + (total ? "" : " apagado"), total ? acao : null);
    b.appendChild(el("span", "conta", total ? contarResolvidas(e) + "/" + total : "\u2013"));
    var n = el("span", "nome", nome);
    if (prioridade) n.appendChild(el("span", "prio", "P" + prioridade));
    b.appendChild(n);
    return b;
  }

  function telaMaterias() {
    limpar();
    topoSimples(function () { ir(telaInicio); }, "Questões");
    function por(nome) {
      miolo.appendChild(item(escopo(nome), nome, 0, function () { abrir(escopo(nome)); }));
    }
    for (var i = 0; i < MATERIAS.length; i++) por(MATERIAS[i].nome);
    fimMenu();
  }

  function abrir(e) { ir(function () { if (e.assunto) telaAssunto(e); else telaMateria(e); }); }

  function telaMateria(e) {
    limpar();
    topoSimples(function () { ir(telaMaterias); }, e.materia);
    var total = lista(e).length, feitas = contarResolvidas(e), blocos = [], i, assuntos;

    if (retomar(e)) blocos.push({ no: botao("Continuar de onde parou", "item preto", function () { sessao = retomar(e); mostrar(); }) });
    var dupla = [];
    if (feitas < total) dupla.push({ no: botao("Ainda não resolvidas", "", function () { comecar(e, "faltam"); }) });
    dupla.push({ no: botao("Todas", "", function () { comecar(e, "todas"); }) });
    var l = linha(dupla);
    l.className = "linha dupla";
    blocos.push({ no: l });
    blocos.push({ no: el("h3", "", "Assuntos") });

    function por(a) {
      var ea = escopo(e.materia, a[0]);
      blocos.push({ no: item(ea, a[0], a[2], function () { abrirAssunto(ea); }) });
    }
    for (i = 0; i < MATERIAS.length; i++) if (MATERIAS[i].nome === e.materia) assuntos = MATERIAS[i].assuntos;
    for (i = 0; i < assuntos.length; i++) por(assuntos[i]);

    mostrarLista(blocos, e);
  }

  // Divide a lista em páginas quando ela não cabe na tela.
  function mostrarLista(blocos, e) {
    var paginas = paginar(blocos, ajustarArea()), p = 0, i;
    if (paginas.length > 1) {
      rodape.appendChild(linha([{ no: botao("...", "", null) }]));
      paginas = paginar(blocos, ajustarArea());
      p = Math.min(paginaLista[e.chave] || 0, paginas.length - 1);
      rodape.innerHTML = "";
      rodape.appendChild(linha([
        { no: botao("\u2039 Anterior", p > 0 ? "" : "apagado", p > 0 ? function () { mudar(p - 1); } : null) },
        { classe: "titulo", no: document.createTextNode((p + 1) + " de " + paginas.length) },
        { no: botao("Mais \u203A", p < paginas.length - 1 ? "" : "apagado", p < paginas.length - 1 ? function () { mudar(p + 1); } : null) }
      ]));
    }
    function mudar(n) { paginaLista[e.chave] = n; telaMateria(e); }
    for (i = 0; i < paginas[p].length; i++) miolo.appendChild(paginas[p][i]);
  }

  // Mantém o tipo escolhido ao trocar de assunto, se houver questões dele.
  function abrirAssunto(e) {
    var t = escopo(e.materia, e.assunto, tipoEscolhido);
    abrir(lista(t).length ? t : e);
  }

  function abasTipo(e) {
    var itens = [];
    function por(t) {
      var et = escopo(e.materia, e.assunto, t[0]), total = lista(et).length, atual = t[0] === e.tipo;
      var b = botao(t[1], atual ? "preto" : (total ? "" : "apagado"), total && !atual ? function () {
        tipoEscolhido = t[0];
        abrir(et);
      } : null);
      b.appendChild(el("small", "", total ? contarResolvidas(et) + "/" + total : "\u2013"));
      itens.push({ no: b });
    }
    for (var i = 0; i < TIPOS.length; i++) por(TIPOS[i]);
    var l = linha(itens);
    l.className = "linha dupla tipos";
    return l;
  }

  function telaAssunto(e) {
    limpar();
    topoSimples(function () { abrir(escopo(e.materia)); }, e.materia);
    var total = lista(e).length, feitas = contarResolvidas(e);
    miolo.appendChild(el("h2", "", e.assunto));
    miolo.appendChild(abasTipo(e));
    if (retomar(e)) menu("Continuar", "De onde parou", function () { sessao = retomar(e); mostrar(); }, "preto");
    if (feitas < total) menu("Ainda não resolvidas", (total - feitas) + " de " + total + " questões", function () { comecar(e, "faltam"); });
    menu("Começar do início", "Todas, inclusive as já resolvidas", function () { comecar(e, "todas"); });
    if (feitas) menu("Zerar", "Desmarcar as resolvidas" + (e.tipo ? " deste tipo" : " deste assunto"), function () { ir(function () { telaZerar(e); }); });
    fimMenu();
  }

  function nomeEscopo(e) {
    var n = e.assunto || e.materia;
    for (var i = 1; i < TIPOS.length; i++) if (TIPOS[i][0] === e.tipo) n += " (" + TIPOS[i][1] + ")";
    return n;
  }

  function telaZerar(e) {
    limpar();
    topoSimples(function () { abrir(e); }, "Zerar");
    miolo.appendChild(el("p", "texto", "Desmarcar todas as questões resolvidas de " + nomeEscopo(e) + "?"));
    menu("Não, voltar", "", function () { abrir(e); });
    menu("Sim, zerar", "", function () {
      var l = lista(e);
      for (var i = 0; i < l.length; i++) { delete dados.resolvidas[l[i].id]; delete respostas[l[i].id]; }
      delete dados.posicao[e.chave];
      salvar();
      abrir(e);
    });
    fimMenu();
  }

  function telaFim() {
    var e = sessao.escopo;
    limpar();
    topoSimples(function () { abrir(e); }, e.materia);
    miolo.appendChild(el("h2", "", "Fim da lista"));
    miolo.appendChild(el("p", "texto", nomeEscopo(e) + ": " + contarResolvidas(e) + " de " + lista(e).length + " questões resolvidas."));
    if (e.assunto) menu("Voltar ao assunto", "", function () { abrir(e); });
    if (e.assunto) menu("Escolher outro assunto", "", function () { abrir(escopo(e.materia)); });
    menu("Escolher outra matéria", "", function () { ir(telaMaterias); });
    fimMenu();
  }

  /* ---------- Sessão de questões ---------- */
  var sessao = null;   // { escopo, modo, lista, i, pag, resultado }
  var respostas = {};  // respostas dadas desde que o site foi aberto
  var escolha = null;  // alternativa marcada, ainda não confirmada

  function montarLista(e, modo, manterId) {
    var l = lista(e), r = [];
    for (var i = 0; i < l.length; i++) {
      if (modo === "todas" || !dados.resolvidas[l[i].id] || l[i].id === manterId) r.push(l[i]);
    }
    return r;
  }

  function comecar(e, modo) {
    var l = montarLista(e, modo);
    for (var i = 0; i < l.length; i++) delete respostas[l[i].id];
    sessao = { escopo: e, modo: modo, lista: l, i: 0, pag: 0, resultado: false };
    guardarPosicao(false);
    mostrar();
  }

  // Refaz a sessão a partir da posição salva; devolve null se não houver o que continuar.
  function retomar(e) {
    var p = dados.posicao[e.chave];
    if (!p) return null;
    var l = montarLista(e, p.modo, p.id);
    for (var i = 0; i < l.length; i++) {
      if (l[i].id === p.id) {
        if (p.respondida) i++;
        if (i >= l.length) return null;
        return { escopo: e, modo: p.modo, lista: l, i: i, pag: 0, resultado: false };
      }
    }
    return null;
  }

  function guardarPosicao(respondida) {
    dados.posicao[sessao.escopo.chave] = { id: sessao.lista[sessao.i].id, modo: sessao.modo, respondida: respondida };
    salvar();
  }

  function mostrar() { escolha = null; paginasProntas = null; ir(telaQuestao); }

  function irQuestao(i) {
    if (i >= sessao.lista.length) { ir(telaFim); return; }
    sessao.i = i;
    sessao.pag = 0;
    sessao.resultado = false;
    guardarPosicao(false);
    mostrar();
  }

  function irPagina(p) { sessao.pag = p; telaQuestao(); }

  function responder() {
    if (!escolha) return;
    var q = sessao.lista[sessao.i];
    respostas[q.id] = escolha;
    dados.resolvidas[q.id] = 1;
    guardarPosicao(true);
    verResultado(true);
  }

  function verResultado(sim) {
    sessao.resultado = sim;
    irPagina(0);
  }

  function mudarFonte(d) {
    if (!FONTES[dados.fonte + d]) return;
    dados.fonte += d;
    salvar();
    irPagina(0);
  }

  /* ---------- Divisão do texto em páginas ---------- */
  // blocos: { texto, criar } podem ser cortados entre páginas; { no } (figuras, resultado) não.
  function paginar(blocos, altura) {
    var paginas = [], atual = [];
    miolo.innerHTML = "";

    function cabe() { return miolo.offsetHeight <= altura; }
    function por(no) { miolo.appendChild(no); atual.push(no); }
    function tirar(no) { miolo.removeChild(no); atual.pop(); }
    function virar() { paginas.push(atual); atual = []; miolo.innerHTML = ""; }

    for (var b = 0; b < blocos.length; b++) {
      var bloco = blocos[b];
      if (bloco.no) {
        por(bloco.no);
        if (!cabe() && atual.length > 1) { tirar(bloco.no); virar(); por(bloco.no); }
        continue;
      }
      var palavras = bloco.texto.split(" ");
      while (palavras.length) {
        var p = bloco.criar();
        escrever(p.alvo, palavras);
        por(p.no);
        if (cabe()) break;
        // Alternativa: melhor passar inteira para a página seguinte do que cortar.
        if (bloco.inteiro && atual.length > 1) { tirar(p.no); virar(); continue; }
        var min = 0, max = palavras.length - 1;
        while (min < max) {
          var meio = Math.ceil((min + max) / 2);
          escrever(p.alvo, palavras.slice(0, meio));
          if (cabe()) min = meio; else max = meio - 1;
        }
        // Não deixa só um pedacinho do parágrafo no pé da página.
        if (min < 8 && atual.length > 1) { tirar(p.no); virar(); continue; }
        if (min < 1) min = 1;
        escrever(p.alvo, palavras.slice(0, min));
        palavras = palavras.slice(min);
        virar();
      }
    }
    if (atual.length) paginas.push(atual);
    miolo.innerHTML = "";
    return paginas;
  }

  // Uma palavra entre asteriscos (*assim*) aparece em negrito.
  function escrever(alvo, palavras) {
    var partes = palavras.join(" ").split("*");
    alvo.innerHTML = "";
    for (var i = 0; i < partes.length; i++) {
      if (partes[i]) alvo.appendChild(i % 2 ? el("b", "", partes[i]) : document.createTextNode(partes[i]));
    }
  }

  // Figura já com tamanho definido, para a conta das páginas não depender de ela ter carregado.
  function blocoImagem(im, altura) {
    var larg = Math.min(area.clientWidth - 20, im.largura), alt = larg * im.altura / im.largura;
    if (alt > altura - 10) { larg = larg * (altura - 10) / alt; alt = altura - 10; }
    var n = el("img", "figura");
    n.src = im.arquivo;
    n.alt = "Figura da questão";
    n.style.width = Math.floor(larg) + "px";
    n.style.height = Math.floor(alt) + "px";
    return { no: n };
  }

  function blocoTexto(t, classe) {
    return { texto: t, criar: function () { var p = el("p", classe || ""); return { no: p, alvo: p }; } };
  }

  function paragrafos(texto, classe) {
    var partes = (texto || "").split("\n"), r = [];
    for (var i = 0; i < partes.length; i++) {
      var t = partes[i].replace(/\s+/g, " ").replace(/^ | $/g, "");
      if (t) r.push(blocoTexto(t, classe));
    }
    return r;
  }

  var paginasProntas = null; // páginas da questão aberta, para não refazer a conta a cada toque

  function blocoAlternativa(q, k) {
    var letra = LETRAS.charAt(k), dada = respostas[q.id];
    function criar() {
      var a = el("div", "alt" + ((dada || escolha) === letra ? " marcada" : ""));
      a.letra = letra;
      var caixa = el("div", "letra");
      caixa.appendChild(el("span", "", letra));
      a.appendChild(caixa);
      var corpo = el("div"), alvo = el("span");
      corpo.appendChild(alvo);
      if (dada && letra === q.correta) corpo.appendChild(el("span", "nota", "RESPOSTA CORRETA"));
      else if (dada === letra) corpo.appendChild(el("span", "nota", "SUA RESPOSTA"));
      a.appendChild(corpo);
      if (!dada) a.onclick = function () { marcar(letra); };
      return { no: a, alvo: alvo };
    }
    return { texto: q.alternativas[k], criar: criar, inteiro: true };
  }

  function marcar(letra) {
    escolha = letra;
    var pags = paginasProntas.paginas;
    for (var i = 0; i < pags.length; i++) {
      for (var j = 0; j < pags[i].length; j++) {
        if (pags[i][j].letra) pags[i][j].className = "alt" + (pags[i][j].letra === letra ? " marcada" : "");
      }
    }
    var r = document.getElementById("responder");
    if (r) { r.className = "preto"; r.firstChild.nodeValue = "Responder " + letra; }
  }

  function blocoVeredito(q) {
    var certo = respostas[q.id] === q.correta;
    var v = el("div", "veredito" + (certo ? "" : " errado"));
    var t = el("b");
    t.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3.5"><path d="' +
      (certo ? "M2 11l6 6L18 3" : "M3 3l14 14M17 3L3 17") + '"/></svg>' + (certo ? "CERTO!" : "ERRADO");
    v.appendChild(t);
    v.appendChild(document.createTextNode(certo ? "Resposta: " + q.correta
      : "Você marcou " + respostas[q.id] + ". A correta é " + q.correta + "."));
    return { no: v };
  }

  /* ---------- Tela da questão e do resultado ---------- */
  function telaQuestao() {
    var s = sessao, q = s.lista[s.i], k;
    limpar();
    miolo.className = "leitura";
    miolo.style.fontSize = FONTES[dados.fonte] + "px";

    // Título sempre com duas linhas, para a altura do topo não mudar depois da medição.
    var titulo = el("div"), numero = el("div", "", "Questão " + (s.i + 1) + " de " + s.lista.length);
    titulo.appendChild(el("div", "corta", s.escopo.materia + " \u00B7 " + (q.prova || q.tipo)));
    titulo.appendChild(numero);
    topo.appendChild(linha([
      { classe: "medio", no: botao("Sair", "", function () { abrir(s.escopo); }) },
      { classe: "titulo", no: titulo },
      { classe: "estreito", no: botao("A\u2212", FONTES[dados.fonte - 1] ? "" : "apagado", function () { mudarFonte(-1); }) },
      { classe: "estreito", no: botao("A+", FONTES[dados.fonte + 1] ? "" : "apagado", function () { mudarFonte(1); }) }
    ]));
    // Reserva a altura do rodapé antes de medir o texto.
    rodape.appendChild(linha([{ no: botao("...", "", null) }]));

    var altura = ajustarArea();
    var chave = [q.id, s.resultado, respostas[q.id], dados.fonte, altura, area.clientWidth].join("|");
    if (!paginasProntas || paginasProntas.chave !== chave) {
      paginasProntas = montarPaginas(q, s.resultado, altura);
      paginasProntas.chave = chave;
    }
    var paginas = paginasProntas.paginas, inicioAlt = paginasProntas.inicioAlt;

    if (s.pag >= paginas.length) s.pag = paginas.length - 1;
    for (k = 0; k < paginas[s.pag].length; k++) miolo.appendChild(paginas[s.pag][k]);
    // Reserva: uma única alternativa maior que a tela inteira ainda pode ser lida rolando.
    if (miolo.offsetHeight > area.clientHeight - 24) area.className = "rolar";

    if (paginas.length > 1) numero.firstChild.nodeValue += " \u00B7 pág. " + (s.pag + 1) + "/" + paginas.length;
    montarRodape(q, paginas.length, inicioAlt);
  }

  function montarPaginas(q, resultado, altura) {
    var k;
    if (resultado) {
      var blocos = [blocoVeredito(q)].concat(paragrafos(q.comentario));
      if (q.assunto) blocos = blocos.concat(paragrafos("Assunto: " + q.assunto));
      return { paginas: paginar(blocos, altura), inicioAlt: 0 };
    }
    var caso = paragrafos(q.texto), alts = paragrafos(q.pergunta, "pergunta");
    for (k = 0; k < caso.length; k++) if (caso[k].texto === "[imagem]") caso[k] = blocoImagem(q.imagem, altura);
    for (k = 0; k < q.alternativas.length; k++) alts.push(blocoAlternativa(q, k));
    var paginas = paginar(caso.concat(alts), altura);
    // Caso curto: se já cabe alternativa na primeira página, segue tudo junto.
    var temAlt = false;
    for (k = 0; k < paginas[0].length; k++) if (paginas[0][k].letra) temAlt = true;
    if (temAlt || !caso.length) return { paginas: paginas, inicioAlt: 0 };
    // Não coube em uma página: o caso vem primeiro, e as alternativas começam em página nova.
    var pCaso = paginar(caso, altura);
    return { paginas: pCaso.concat(paginar(alts, altura)), inicioAlt: pCaso.length };
  }

  function montarRodape(q, total, inicioAlt) {
    var s = sessao, itens = [], ultima = s.pag === total - 1;
    function por(texto, classe, acao, id) {
      var b = botao(texto, classe, acao);
      if (id) b.id = id;
      itens.push({ no: b });
    }
    function avancar() { irPagina(s.pag + 1); }
    function proxima() { irQuestao(s.i + 1); }

    if (s.pag > 0) por(!s.resultado && inicioAlt && s.pag === inicioAlt ? "\u2039 Caso" : "\u2039 Voltar", "", function () { irPagina(s.pag - 1); });
    else if (s.resultado) por("Rever questão", "", function () { verResultado(false); });
    else if (s.i > 0) por("\u2039 Anterior", "", function () { irQuestao(s.i - 1); });

    if (s.resultado) {
      if (!ultima) por("Continuar \u203A", "", avancar);
      por("Próxima \u203A", "preto", proxima);
    } else if (s.pag < inicioAlt) {
      // Texto longo: atalho para quem já leu.
      if (s.pag < inicioAlt - 1 && inicioAlt > 2) por("Alternativas \u00BB", "", function () { irPagina(inicioAlt); });
      por(s.pag === inicioAlt - 1 ? "Alternativas \u203A" : "Continuar \u203A", "preto", avancar);
    } else {
      if (!ultima) por("Continuar \u203A", "", avancar);
      else if (!respostas[q.id]) por("Pular \u203A", "", proxima);
      if (respostas[q.id]) por("Ver resposta", "preto", function () { verResultado(true); });
      else por("Responder" + (escolha ? " " + escolha : ""), escolha ? "preto" : "apagado", responder, "responder");
    }
    rodape.innerHTML = "";
    rodape.appendChild(linha(itens));
  }

  /* ---------- Início ---------- */
  carregar();
  organizar();
  ajustarTela();
  ir(telaInicio);

  var espera;
  window.onresize = function () {
    clearTimeout(espera);
    espera = setTimeout(function () { ajustarTela(); telaAtual(); }, 200);
  };
})();
