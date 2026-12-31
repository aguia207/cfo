/*
  MATÉRIAS E ASSUNTOS, na ordem em que aparecem no site.
  Cada assunto: ["Nome", "código do edital", prioridade (1, 2 ou 3; sem número = normal)]

  A matéria e o assunto de cada questão precisam estar escritos exatamente como aqui.

  Em Administrativo, a prioridade 3 de "Serviços públicos e PPP", "Intervenção na propriedade"
  e "Responsabilidade civil do Estado" vale só para a parte nova. Por isso ela é marcada
  na questão (prioridade: 3), e não aqui. O mesmo vale para vicaricídio (prioridade: 1).
*/
var MATERIAS = [
  { nome: "Português", assuntos: [
    ["Interpretação de texto", "1.1, 1.6, 1.8, 1.10"],
    ["Tipos e gêneros textuais", "1.7"],
    ["Coesão e coerência", "1.9"],
    ["Ortografia e acentuação", "1.2"],
    ["Classes e formação de palavras", "1.3"],
    ["Sintaxe e pontuação", "1.4"],
    ["Sentido das palavras e figuras", "1.5"],
    ["Redação", "1.11"]
  ] },
  { nome: "Inglês", assuntos: [
    ["Interpretação de texto", "2.1"],
    ["Vocabulário", "2.2"],
    ["Gramática no texto", "2.3"]
  ] },
  { nome: "Raciocínio Lógico", assuntos: [
    ["Proposições, negação e equivalência", "3.1, 3.3"],
    ["Argumentos e silogismos", "3.2"],
    ["Verdades e mentiras, associação e casa dos pombos", "3.4", 2],
    ["Conjuntos", "3.5"],
    ["Regra de três, porcentagem e equações", "3.6, 3.7"],
    ["Sequências, PA e PG", "3.8"],
    ["Contagem e probabilidade", "3.9"],
    ["Áreas, volumes e raciocínio espacial", "3.10, 3.11"],
    ["Gráficos, média e mediana", "3.12, 3.13"]
  ] },
  { nome: "Constitucional", assuntos: [
    ["Teoria da Constituição e eficácia das normas", "4.1 a 4.3", 2],
    ["Poder constituinte e emendas", "4.4"],
    ["Controle de constitucionalidade", "4.5"],
    ["Direitos fundamentais e nacionalidade", "4.6.1, 4.6.2, 4.6.4"],
    ["Remédios constitucionais", "4.6.3"],
    ["Organização do Estado", "4.7", 2],
    ["Legislativo, Executivo e Judiciário", "4.8.1, 4.8.3 a 4.8.5"],
    ["Processo legislativo", "4.8.2"],
    ["Defesa do Estado e segurança pública", "4.9"],
    ["Constituição de Minas Gerais", "4.11"]
  ] },
  { nome: "Penal", assuntos: [
    ["Princípios e aplicação da lei penal", "5.1 a 5.3"],
    ["Teoria do crime", "5.4 a 5.6, 5.8"],
    ["Erro", "5.7"],
    ["Concurso de pessoas", "5.9"],
    ["Penas, concurso de crimes e punibilidade", "5.10 a 5.13"],
    ["Crimes contra a pessoa", "5.14"],
    ["Crimes contra o patrimônio", "5.15", 1],
    ["Dignidade sexual e incolumidade pública", "5.16, 5.17"],
    ["Crimes contra a fé pública", "5.18", 2],
    ["Crimes contra a Administração Pública", "5.19", 1]
  ] },
  { nome: "Processo Penal", assuntos: [
    ["Princípios e juiz das garantias", "6.1, 6.2", 2],
    ["Inquérito policial", "6.3"],
    ["ANPP e ação penal", "6.4, 6.5"],
    ["Competência, sujeitos e nulidades", "6.6, 6.7, 6.13", 2],
    ["Prisões, cautelares e habeas corpus", "6.8, 6.9, 6.14"],
    ["Provas", "6.10, 6.12"],
    ["Cadeia de custódia", "6.11", 1]
  ] },
  { nome: "Administrativo", assuntos: [
    ["Princípios e organização administrativa", "7.1 a 7.4"],
    ["Agentes públicos", "7.5"],
    ["Poderes administrativos", "7.6"],
    ["Atos administrativos", "7.7"],
    ["Serviços públicos e PPP", "7.8"],
    ["Intervenção na propriedade", "7.9"],
    ["Controle da Administração", "7.10"],
    ["Responsabilidade civil do Estado", "7.11"],
    ["Improbidade", "7.12", 1],
    ["Licitações e contratos", "7.15"],
    ["Acesso à informação em MG", "7.16", 1],
    ["LGPD", "7.14", 2],
    ["Parcerias com OSCs", "7.13"]
  ] },
  { nome: "Civil e Processo Civil", assuntos: [
    ["Pessoas naturais e jurídicas", "8.1, 8.2"],
    ["Bens", "8.3"],
    ["Negócio jurídico e atos ilícitos", "8.4.1 a 8.4.4"],
    ["Prescrição e decadência", "8.4.5"],
    ["Posse, propriedade e vizinhança", "8.5, 8.6"],
    ["Responsabilidade civil", "8.7"],
    ["Processo Civil", "8.8 a 8.12.3"],
    ["LINDB", "8.12.4"]
  ] },
  { nome: "Legislação e Direitos Humanos", assuntos: [
    ["Direitos Humanos: Declaração e Convenção", "9.1, 9.2"],
    ["Maria da Penha", "9.10", 1],
    ["Crimes hediondos", "9.4", 2],
    ["ECA", "9.3", 2],
    ["Escuta especializada", "9.12", 3],
    ["Drogas", "9.11"],
    ["Abuso de autoridade", "9.13"],
    ["Tortura", "9.6"],
    ["Desarmamento", "9.9"],
    ["Crimes ambientais", "9.7"],
    ["Juizados Especiais", "9.5"],
    ["Estatuto da Pessoa Idosa", "9.8"]
  ] }
];
