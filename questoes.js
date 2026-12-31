/*
  BANCO DE QUESTÕES
  Cada questão fica entre { } e segue este modelo:

  {
    id: "penal-001",            código único; não mude depois de publicado
    materia: "Penal",           igual ao arquivo temas.js
    assunto: "Teoria do crime", igual ao arquivo temas.js; um só por questão
    tipo: "CFO",                "CFO", "CRS" ou "Simulada", escrito assim
    prova: "CFO 2024",          opcional: aparece no topo da questão
    prioridade: 1,              opcional: só quando a prioridade for da questão, e não do assunto
    texto: "A historinha.",     deixe "" se não houver
    pergunta: "O que a questão pede.",
    alternativas: ["texto da A", "texto da B", "texto da C", "texto da D"],
    correta: "B",
    comentario: "Explicação."
  },

  Figura: imagem: { arquivo: "img/nome.png", largura: 900, altura: 700 } e, no texto,
  um parágrafo só com [imagem] no lugar em que ela aparece.
  Palavra em negrito: *assim*.

  As provas reais ficam na pasta "questoes", um arquivo por prova.

  Para mudar de parágrafo dentro de um texto, use \n
  Para usar aspas dentro de um texto, use “ ”
*/
var QUESTOES = [
  {
    id: "penal-001",
    materia: "Penal",
    assunto: "Teoria do crime",
    tipo: "Simulada",
    texto: "",
    pergunta: "De acordo com o Decreto-Lei nº 2.848/40 – Código Penal, marque a alternativa CORRETA.",
    alternativas: [
      "Mévio, motorista habilidoso, dirigia em alta velocidade e, embora tenha previsto a possibilidade de atropelar alguém, confiou sinceramente em sua perícia para evitar o resultado, que acabou ocorrendo. Nesta hipótese, agiu com dolo eventual, pois previu o resultado e prosseguiu na conduta.",
      "Semprônio iniciou a execução de um crime, que não se consumou por circunstâncias alheias à sua vontade. Nesta hipótese, salvo disposição em contrário, será punido com a mesma pena do crime consumado, pois a intenção foi idêntica à de quem alcança o resultado.",
      "Lívia, com a intenção de provocar a morte de um desafeto, ministrou-lhe substância que supunha ser veneno, mas que era apenas açúcar, inofensivo à vítima. Nesta hipótese, responderá por tentativa de homicídio, com redução de pena, em razão da impropriedade do meio empregado.",
      "Tício, guia de turismo, conduziu um grupo a uma cachoeira e assumiu a responsabilidade de vigiar os banhistas. Ao ver um deles se afogar, podendo socorrê-lo sem risco, nada fez, aceitando a morte, que se consumou. Nesta hipótese, a omissão é penalmente relevante, e Tício responderá pelo resultado."
    ],
    correta: "D",
    comentario: "A. Errada: quem prevê o resultado, mas confia sinceramente que ele não ocorrerá, age com culpa consciente, e não com dolo eventual (art. 18).\nB. Errada: salvo disposição em contrário, a tentativa é punida com a pena do crime consumado, diminuída de um a dois terços (art. 14, parágrafo único).\nC. Errada: a ineficácia absoluta do meio caracteriza crime impossível, e a tentativa não é punida (art. 17).\nD. Correta: Tício assumiu a responsabilidade de impedir o resultado e podia agir, por isso sua omissão é penalmente relevante (art. 13, § 2º, “b”)."
  }
];
