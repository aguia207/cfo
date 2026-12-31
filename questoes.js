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

  Para mudar de parágrafo dentro de um texto, use \n
  Para usar aspas dentro de um texto, use “ ”
*/
var QUESTOES = [
  {
    id: "teste-penal-003",
    materia: "Penal",
    assunto: "Teoria do crime",
    tipo: "CFO",
    texto: "",
    pergunta: "[TESTE] Questão inventada, só para testar o tipo CFO. NÃO exclui a ilicitude do fato:",
    alternativas: ["o estado de necessidade.", "a legítima defesa.", "a embriaguez voluntária.", "o exercício regular de direito."],
    correta: "C",
    comentario: "As causas que excluem a ilicitude estão no art. 23 do Código Penal. A embriaguez voluntária não está entre elas nem exclui a imputabilidade (art. 28, II)."
  },
  {
    id: "teste-penal-004",
    materia: "Penal",
    assunto: "Teoria do crime",
    tipo: "CRS",
    texto: "",
    pergunta: "[TESTE] Questão inventada, só para testar o tipo CRS. Diz-se o crime consumado quando:",
    alternativas: ["o agente inicia os atos preparatórios.", "nele se reúnem todos os elementos de sua definição legal.", "o agente é preso em flagrante.", "a vítima comunica o fato à polícia."],
    correta: "B",
    comentario: "É a definição do art. 14, I, do Código Penal."
  },
  {
    id: "teste-const-001",
    materia: "Constitucional",
    assunto: "Defesa do Estado e segurança pública",
    tipo: "Simulada",
    texto: "",
    pergunta: "[TESTE] Segundo a Constituição Federal, às polícias militares cabem:",
    alternativas: [
      "a apuração de infrações penais, exceto as militares.",
      "a polícia ostensiva e a preservação da ordem pública.",
      "a execução de atividades de defesa civil, com exclusividade.",
      "as funções de polícia judiciária da União."
    ],
    correta: "B",
    comentario: "É o que diz o art. 144, § 5º, da Constituição. A apuração de infrações penais, exceto as militares, cabe às polícias civis (§ 4º). A execução de atividades de defesa civil é atribuição dos corpos de bombeiros militares (§ 5º). As funções de polícia judiciária da União são exclusivas da Polícia Federal (§ 1º, IV)."
  },
  {
    id: "teste-const-002",
    materia: "Constitucional",
    assunto: "Direitos fundamentais e nacionalidade",
    tipo: "Simulada",
    texto: "[TESTE] Analise as afirmativas abaixo, sobre os direitos e garantias fundamentais:\nI. Havendo determinação judicial, é permitido entrar na casa de alguém, sem o consentimento do morador, a qualquer hora do dia ou da noite.\nII. Todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, independentemente de autorização, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente.\nIII. A prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei.",
    pergunta: "Está correto o que se afirma em:",
    alternativas: ["I, apenas.", "I e II, apenas.", "II e III, apenas.", "I, II e III."],
    correta: "C",
    comentario: "I. Errada: por determinação judicial, a entrada só é permitida durante o dia (art. 5º, XI).\nII. Correta: art. 5º, XVI.\nIII. Correta: art. 5º, XLII."
  },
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
  },
  {
    id: "teste-penal-001",
    materia: "Penal",
    assunto: "Crimes contra o patrimônio",
    tipo: "Simulada",
    texto: "[TESTE] Durante a noite, João abordou Pedro em um ponto de ônibus. Com a mão sob a camisa, simulou estar armado e disse que atiraria se Pedro não entregasse o celular. Com medo, Pedro entregou o aparelho, e João fugiu. Preso pouco depois, constatou-se que João não portava arma alguma.",
    pergunta: "Considerando a situação hipotética, João praticou o crime de:",
    alternativas: ["furto simples.", "roubo simples.", "estelionato.", "roubo com aumento de pena pelo emprego de arma de fogo."],
    correta: "B",
    comentario: "A simulação de arma é suficiente para caracterizar a grave ameaça, elemento do roubo (art. 157, caput, do Código Penal). Como não havia arma, não se aplica o aumento de pena pelo seu emprego."
  },
  {
    id: "teste-penal-002",
    materia: "Penal",
    assunto: "Crimes contra a Administração Pública",
    tipo: "Simulada",
    texto: "[TESTE] Marcos é servidor público efetivo e trabalha no setor administrativo de um órgão estadual. Embora não seja o responsável pela guarda dos equipamentos de informática, ele tem livre acesso ao prédio, inclusive fora do horário de expediente, em razão do cargo que ocupa.\nEm uma sexta-feira, após o encerramento das atividades, Marcos retornou à repartição, identificou-se ao vigilante com o crachá funcional e afirmou que precisava concluir um relatório urgente. O vigilante, que o conhecia havia anos, permitiu a entrada sem fazer qualquer registro.\nAproveitando-se dessa facilidade, Marcos dirigiu-se ao almoxarifado, que estava destrancado, e retirou de lá um computador portátil novo, pertencente ao órgão. Colocou o aparelho na mochila, despediu-se do vigilante e foi embora, com a intenção de ficar com o bem para si.\nNa semana seguinte, a servidora responsável pelo almoxarifado notou a falta do equipamento e comunicou o fato à chefia, que instaurou procedimento interno e acionou a polícia. As imagens das câmeras de segurança mostraram Marcos deixando o local com a mochila visivelmente mais cheia do que na chegada.\nAntes do recebimento da denúncia, Marcos, por vontade própria e sem ter sido procurado pela polícia, devolveu o computador em perfeito estado de funcionamento.",
    pergunta: "Com base exclusivamente na situação hipotética narrada e nas disposições do Código Penal, assinale a alternativa correta:",
    alternativas: [
      "Marcos praticou furto simples, pois não tinha a posse do computador em razão do cargo, o que afasta qualquer modalidade de peculato.",
      "Marcos praticou peculato, mas a devolução do bem antes do recebimento da denúncia extingue a punibilidade.",
      "Marcos praticou peculato, e a devolução voluntária do bem antes do recebimento da denúncia permite a redução da pena.",
      "Marcos não praticou crime, pois a devolução do bem em perfeito estado afasta o prejuízo da Administração Pública."
    ],
    correta: "C",
    comentario: "Marcos não tinha a posse do bem, mas valeu-se da facilidade que o cargo lhe proporcionava para subtraí-lo. É o chamado peculato-furto (art. 312, § 1º, do Código Penal).\nA reparação do dano só extingue a punibilidade no peculato culposo, se ocorrer antes da sentença irrecorrível (art. 312, § 3º). Aqui, o crime foi doloso.\nComo não houve violência nem grave ameaça e a devolução foi voluntária e anterior ao recebimento da denúncia, aplica-se o arrependimento posterior, com redução da pena de um a dois terços (art. 16)."
  }
];
