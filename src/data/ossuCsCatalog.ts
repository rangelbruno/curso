export interface OssuBook {
  title: string;
  authors: string;
  year?: string;
  edition?: string;
  isbn?: string;
  onlineUrl?: string;
}

export interface OssuSubject {
  id: string;
  number: string;
  stage: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  title: string;
  area: 'Sistemas & Hardware' | 'Matemática' | 'Algoritmos & Teoria' | 'Engenharia & Software' | 'IA & Ciência';
  videoUrl: string;
  altVideoUrl?: string;
  altVideoLabel?: string;
  prerequisites: string[];
  summary: string;
  topics: string[];
  books: OssuBook[];
}

export interface OssuPrepCourse {
  category: 'Técnicas de Estudo' | 'Git e GitHub';
  title: string;
  url: string;
  contents: string;
  note?: string;
}

export interface OssuSpecializationCourse {
  title: string;
  url: string;
  duration: string;
  dedication: string;
  contents: string;
  note?: string;
}

export interface OssuSpecialization {
  id: string;
  title: string;
  status: 'Ativa' | 'Em construção';
  description: string;
  tags: string[];
  sourceUrl: string;
  courses: OssuSpecializationCourse[];
}

export interface OssuElective {
  stageHint: string;
  title: string;
  url: string;
  prerequisites: string[];
  summary: string;
  books: string[];
}

export interface OssuExtraCourse {
  category: 'Programação' | 'Ferramentas' | 'Especialização Web' | 'Outros';
  title: string;
  url: string;
  duration: string;
  dedication: string;
}

export const OSSU_PREP_COURSES: OssuPrepCourse[] = [
  {
    category: 'Técnicas de Estudo',
    title: 'Aprendendo a aprender',
    url: 'https://pt.coursera.org/learn/aprender',
    contents: 'Memória; Técnicas de estudo; Recursos de estudo.',
    note: 'Disponível com legendas em Português',
  },
  {
    category: 'Técnicas de Estudo',
    title: 'Como estudar do jeito certo',
    url: 'https://www.youtube.com/playlist?list=PL5TJqBvpXQv7Q2lT7L7BrTrh6tgZY872s',
    contents: 'Tempo; Técnica; Discussão.',
  },
  {
    category: 'Git e GitHub',
    title: 'Git e Github para Iniciantes',
    url: 'https://www.youtube.com/playlist?list=PLlAbYrWSYTiPA2iEiQ2PF_A9j__C4hi0A',
    contents: 'Git; GitHub; Controle de versão.',
  },
  {
    category: 'Git e GitHub',
    title: 'Git e GitHub (Curso em Vídeo)',
    url: 'https://www.cursoemvideo.com/curso/curso-de-git-e-github/',
    contents: 'Git; GitHub; Controle de versão.',
  },
];

export const OSSU_SUBJECTS: OssuSubject[] = [
  // 1ª Etapa
  {
    id: 'circuitos-digitais',
    number: '01',
    stage: 1,
    title: 'Circuitos Digitais',
    area: 'Sistemas & Hardware',
    videoUrl: 'https://www.youtube.com/playlist?list=PLXyWBo_coJnMYO9Na3t-oYsc2X4kPJBWf',
    prerequisites: [],
    summary: 'Representação binária, álgebra booleana, portas lógicas, mapas de Karnaugh e circuitos combinacionais e sequenciais.',
    topics: ['Sistemas numéricos', 'Portas lógicas & Karnaugh', 'Somadores & MUX', 'Flip-flops & Registradores'],
    books: [
      { title: 'Sistemas Digitais: Princípios e Aplicações', authors: 'Ronald J. Tocci, Neal S. Widner, Gregory L. Moss', year: '2019', edition: '12ª ed.', isbn: '9788543025018' },
      { title: 'Organização Estruturada de Computadores', authors: 'Andrew S. Tanenbaum', year: '2013', edition: '6ª ed.', isbn: '9788581435398' },
      { title: 'Sistemas Digitais: Fundamentos e Aplicações', authors: 'Thomas L. Floyd', year: '2007', edition: '9ª ed.', isbn: '9788577801077' },
    ],
  },
  {
    id: 'matematica-discreta',
    number: '02',
    stage: 1,
    title: 'Matemática Discreta',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=KGoSTh1sgyM&list=PL6mfjjCaO1WrEJ0JKRyXO3QjaPkJaSvAS',
    prerequisites: [],
    summary: 'Lógica proposicional e de predicados, técnicas de demonstração, indução, conjuntos, relações, funções e combinatória.',
    topics: ['Lógica formal', 'Indução matemática', 'Conjuntos & Relações', 'Combinatória'],
    books: [
      { title: 'Matemática Concreta: Fundamentos Para Ciência da Computação', authors: 'Graham, Knuth, Patashnik', year: '1995', edition: '2ª ed.', isbn: '9788521610403' },
      { title: 'Fundamentos Matemáticos para a Ciência da Computação', authors: 'Judith L. Gersting', year: '2016', edition: '7ª ed.', isbn: '9788521632597' },
      { title: 'Matemática Discreta: Uma Introdução', authors: 'E. R. Scheinerman', year: '2016', edition: '3ª ed.', isbn: '9788522125340' },
    ],
  },
  {
    id: 'linguagens-de-programacao',
    number: '03',
    stage: 1,
    title: 'Linguagens de Programação',
    area: 'Algoritmos & Teoria',
    videoUrl: 'https://www.youtube.com/watch?v=xfDdxqbkiSQ&list=PLnzT8EWpmbka4KukGR184tifzqcuq_ZDv',
    prerequisites: [],
    summary: 'Fundamentos conceituais das linguagens: sintaxe, semântica, escopo, sistemas de tipos, vinculação e paradigmas.',
    topics: ['Sintaxe & Semântica', 'Escopo & Vinculação', 'Sistemas de tipos', 'Paradigmas'],
    books: [
      { title: 'Concepts, Techniques, and Models of Computer Programming', authors: 'Peter Van Roy & Seif Haridi', year: '2004', edition: '2ª ed.', isbn: '9780262220699' },
      { title: 'Types and Programming Languages', authors: 'Benjamin Pierce', year: '2009', edition: '3ª ed.', isbn: '9780123745149' },
      { title: 'Programming Language Pragmatics', authors: 'Michael L. Scott', year: '2015', edition: '4ª ed.', isbn: '9780124104099' },
    ],
  },
  {
    id: 'intro-python-1',
    number: '04',
    stage: 1,
    title: 'Introdução à Ciência da Computação com Python I',
    area: 'Engenharia & Software',
    videoUrl: 'https://youtube.com/playlist?list=PLcoJJSvnDgcKpOi_UeneTNTIVOigRQwcn',
    altVideoUrl: 'https://www.coursera.org/learn/ciencia-computacao-python-conceitos',
    altVideoLabel: 'Coursera (IME-USP)',
    prerequisites: [],
    summary: 'Primeiros passos na programação e pensamento computacional com Python (IME-USP): condicionais, laços, funções e listas.',
    topics: ['Algoritmos básicos', 'Condicionais & Repetição', 'Funções & Depuração', 'Listas'],
    books: [
      { title: 'Pense em Python: Pense como um Cientista da Computação', authors: 'Allen B. Downey', year: '2016', edition: '2ª ed.', isbn: '9788575225080' },
      { title: 'Fundamentos da Programação de Computadores', authors: 'Ascencio & Campos', year: '2012', edition: '3ª ed.', isbn: '9788564574168' },
      { title: 'Introdução a Estruturas de Dados: com técnicas em C', authors: 'Celes, Cerqueira & Rangel', year: '2016', edition: '2ª ed.', isbn: '9788535283457' },
    ],
  },
  {
    id: 'geometria-analitica',
    number: '05',
    stage: 1,
    title: 'Geometria Analítica',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=ijkDjQT7UPM&list=PL82Svt6JAgOH3M6TCELx8oegTVCriUg3L',
    prerequisites: [],
    summary: 'Vetores no plano e no espaço, produto escalar/vetorial/misto, equações de retas, planos e cônicas.',
    topics: ['Vetores R² e R³', 'Produtos escalar e vetorial', 'Retas e Planos', 'Cônicas'],
    books: [
      { title: 'Geometria Analítica: Um Tratamento Vetorial', authors: 'Paulo Boulos & Ivan de Camargo', year: '2004', edition: '3ª ed.', isbn: '9788587918918' },
      { title: 'Matrizes, Vetores: Geometria Analítica', authors: 'Caroli, Callioli & Feitosa', year: '1984', edition: '17ª ed.', isbn: '9788521304067' },
    ],
  },

  // 2ª Etapa
  {
    id: 'calculo-1',
    number: '06',
    stage: 2,
    title: 'Cálculo I',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=WgHUHPlJETs&list=PLAudUnJeNg4tr-aiNyYCXE46L3qEZ2Nzx',
    prerequisites: ['geometria-analitica'],
    summary: 'Limites, continuidade, derivadas, taxas relacionadas, otimização de funções e introdução às integrais.',
    topics: ['Limites & Continuidade', 'Derivadas', 'Otimização', 'Integrais definidas'],
    books: [
      { title: 'Cálculo: Volume I', authors: 'James Stewart', year: '2021', edition: '9ª ed.', isbn: '9786555584011' },
      { title: 'Um Curso de Cálculo — Vol. 1', authors: 'Hamilton Guidorizzi', year: '2018', edition: '6ª ed.', isbn: '9788521635437' },
      { title: 'Cálculo com Geometria Analítica', authors: 'Earl Swokowski', year: '1988', edition: '2ª ed.', isbn: '9780074504116' },
    ],
  },
  {
    id: 'algebra-linear-1',
    number: '07',
    stage: 2,
    title: 'Álgebra Linear I',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/playlist?list=PLIEzh1OveCVczEZAjhVIVd7Qs-X8ILgnI',
    prerequisites: ['geometria-analitica'],
    summary: 'Sistemas lineares, matrizes, determinantes, espaços vetoriais, transformações lineares, autovalores e autovetores.',
    topics: ['Espaços vetoriais', 'Transformações lineares', 'Autovalores & Autovetores', 'Diagonalização'],
    books: [
      { title: 'Álgebra Linear', authors: 'José Luiz Boldrini et al.', year: '1984', edition: '3ª ed.', isbn: '9788529402024' },
      { title: 'Álgebra Linear', authors: 'Lipschutz & Lipson', year: '2011', edition: '4ª ed.', isbn: '9788577808335' },
      { title: 'Álgebra Linear', authors: 'Serge Lang', year: '2003', edition: '1ª ed.', isbn: '9788573932539' },
    ],
  },
  {
    id: 'estruturas-de-dados',
    number: '08',
    stage: 2,
    title: 'Estruturas de Dados',
    area: 'Algoritmos & Teoria',
    videoUrl: 'https://www.youtube.com/watch?v=0hT3EKGhbpI&list=PLndfcZyvAqbofQl2kLLdeWWjCcPlOPnrW',
    prerequisites: ['matematica-discreta', 'intro-python-1'],
    summary: 'Listas ligadas, pilhas, filas, árvores binárias e balanceadas, tabelas de dispersão (hash), filas de prioridade e heaps.',
    topics: ['Listas, Pilhas & Filas', 'Árvores & AVL/RB', 'Tabelas Hash', 'Heaps'],
    books: [
      { title: 'Algoritmos — Teoria e Prática', authors: 'Cormen, Leiserson, Rivest, Stein', year: '2024', edition: '4ª ed.', isbn: '9788595159907' },
      { title: 'Estruturas de Dados e Seus Algoritmos', authors: 'Markenzon & Szwarcfiter', year: '2010', edition: '3ª ed.', isbn: '9788521617501' },
      { title: 'Algorithms', authors: 'R. Sedgewick & K. Wayne', year: '2011', edition: '4ª ed.', isbn: '9780321573513' },
    ],
  },
  {
    id: 'intro-python-2',
    number: '09',
    stage: 2,
    title: 'Introdução à Ciência da Computação com Python II',
    area: 'Engenharia & Software',
    videoUrl: 'https://youtube.com/playlist?list=PLcoJJSvnDgcKpOi_UeneTNTIVOigRQwcn',
    altVideoUrl: 'https://www.coursera.org/learn/ciencia-computacao-python-conceitos-2',
    altVideoLabel: 'Coursera (IME-USP)',
    prerequisites: ['intro-python-1'],
    summary: 'Matrizes, manipulação de strings, recursão, algoritmos clássicos de busca e ordenação e introdução à complexidade.',
    topics: ['Matrizes & Arquivos', 'Recursão', 'Busca binária', 'Ordenação (Merge, Insertion)'],
    books: [
      { title: 'Python Fluente: Programação Clara, Concisa e Eficaz', authors: 'Luciano Ramalho', year: '2023', edition: '2ª ed.', isbn: '9781492056355' },
      { title: 'Introduction to Computation and Programming Using Python', authors: 'John V. Guttag', year: '2021', edition: '3ª ed.', isbn: '9780262542364' },
      { title: 'POO com Java: Uma Introdução Prática Usando o BlueJ', authors: 'Michael Kölling', year: '2008', edition: '4ª ed.', isbn: '9788576051879' },
    ],
  },
  {
    id: 'lab-poo-1',
    number: '10',
    stage: 2,
    title: 'Laboratório de Programação Orientada a Objetos I',
    area: 'Engenharia & Software',
    videoUrl: 'https://www.youtube.com/playlist?list=PLTeQ2u81sjqfsFNWrUCIoqJZBSJrai8M7',
    altVideoUrl: 'https://pt.coursera.org/learn/lab-poo-parte-1',
    altVideoLabel: 'Coursera (IME-USP)',
    prerequisites: ['intro-python-1'],
    summary: 'Modelagem orientada a objetos, classes, encapsulamento, herança, polimorfismo e testes unitários na prática.',
    topics: ['Classes & Objetos', 'Encapsulamento', 'Herança & Polimorfismo', 'Testes automatizados'],
    books: [
      { title: 'Java: Como Programar', authors: 'Paul Deitel & Harvey Deitel', year: '2016', edition: '10ª ed.', isbn: '9788543004792' },
      { title: 'Princípios, Padrões e Práticas Ágeis em C#', authors: 'Robert C. Martin', year: '2011', edition: '1ª ed.', isbn: '9788577808410' },
    ],
  },

  // 3ª Etapa
  {
    id: 'algoritmos-em-grafos',
    number: '11',
    stage: 3,
    title: 'Algoritmos em Grafos',
    area: 'Algoritmos & Teoria',
    videoUrl: 'https://www.youtube.com/watch?v=fjOiu6CD5pc&list=PLrPn-zKAOzUzKdPqFNF52g-i9p1f-vmsk',
    prerequisites: ['estruturas-de-dados'],
    summary: 'Representação de grafos, BFS, DFS, ordenação topológica, caminhos mínimos (Dijkstra, Bellman-Ford) e árvores geradoras mínimas.',
    topics: ['BFS & DFS', 'Ordenação Topológica', 'Dijkstra & Bellman-Ford', 'Kruskal & Prim'],
    books: [
      { title: 'Algoritmos — Teoria e Prática', authors: 'Cormen et al.', year: '2024', edition: '4ª ed.', isbn: '9788595159907' },
      { title: 'Algoritmos', authors: 'Dasgupta, Papadimitriou, Vazirani', year: '2010', edition: '1ª ed.', isbn: '9788577260324' },
      { title: 'Grafos: Conceitos, Algoritmos e Aplicações', authors: 'E. Goldbarg & M. Goldbarg', year: '2012', edition: '1ª ed.', isbn: '9788535257168' },
    ],
  },
  {
    id: 'arquitetura-1',
    number: '12',
    stage: 3,
    title: 'Arquitetura de Computadores I',
    area: 'Sistemas & Hardware',
    videoUrl: 'https://www.youtube.com/playlist?list=PLEUHFTHcrJmswfeq7QEHskgkT6HER3gK6',
    prerequisites: ['circuitos-digitais'],
    summary: 'Conjunto de instruções (ISA), linguagem Assembly, datapath, unidade de controle e aritmética computacional.',
    topics: ['Arquitetura ISA', 'Assembly', 'Datapath & Controle', 'Ponto flutuante'],
    books: [
      { title: 'Arquitetura e Organização de Computadores', authors: 'William Stallings', year: '2024', edition: '11ª ed.', isbn: '9788582606360' },
      { title: 'Organização e Projeto de Computadores: Interface Hardware/Software', authors: 'Patterson & Hennessy', year: '2017', edition: '5ª ed.', isbn: '9788535287936' },
      { title: 'Organização Estruturada de Computadores', authors: 'Andrew S. Tanenbaum', year: '2013', edition: '6ª ed.', isbn: '9788581435398' },
    ],
  },
  {
    id: 'probabilidade-estatistica',
    number: '13',
    stage: 3,
    title: 'Probabilidade e Estatística',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=snXf8YT7L3U&list=PLrOyM49ctTx8HWnxWRBtKrfcuf7ew_3nm',
    prerequisites: ['calculo-1'],
    summary: 'Probabilidade condicional, Teorema de Bayes, variáveis aleatórias, distribuições discretas/contínuas e inferência.',
    topics: ['Bayes & Condicional', 'Variáveis aleatórias', 'Normal, Binomial, Poisson', 'Inferência estatística'],
    books: [
      { title: 'Estatística Aplicada e Probabilidade para Engenheiros', authors: 'Montgomery & Runger', year: '2021', edition: '7ª ed.', isbn: '9788521637332' },
      { title: 'Estatística Básica', authors: 'Morettin & Bussab', year: '2024', edition: '10ª ed.', isbn: '9786587958491' },
      { title: 'Introdução à Estatística', authors: 'Mario F. Triola', year: '2017', edition: '12ª ed.', isbn: '9788521633747' },
    ],
  },
  {
    id: 'calculo-2',
    number: '14',
    stage: 3,
    title: 'Cálculo II',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=lQdzRBRL9Tw&list=PLAudUnJeNg4sd0TEJ9EG6hr-3d3jqrddN',
    prerequisites: ['calculo-1'],
    summary: 'Técnicas de integração, integrais impróprias, sequências, séries numéricas e séries de potências (Taylor).',
    topics: ['Técnicas de integração', 'Integrais impróprias', 'Sequências & Séries', 'Série de Taylor'],
    books: [
      { title: 'Cálculo: Volume II', authors: 'James Stewart', year: '2022', edition: '9ª ed.', isbn: '9786555584028' },
      { title: 'Um Curso de Cálculo — Vol. 2', authors: 'Hamilton Guidorizzi', year: '2018', edition: '6ª ed.', isbn: '9788521635444' },
    ],
  },
  {
    id: 'programacao-funcional-haskell',
    number: '15',
    stage: 3,
    title: 'Programação Funcional em Haskell',
    area: 'Algoritmos & Teoria',
    videoUrl: 'https://www.youtube.com/watch?v=eTisiy5FB7k&list=PLYItvall0TqJ25sVTLcMhxsE0Hci58mpQ&index=1',
    prerequisites: [],
    summary: 'Funções puras, imutabilidade, avaliação preguiçosa, tipos algébricos, pattern matching, functors e mônadas.',
    topics: ['Imutabilidade & Pureza', 'Alta ordem & Currying', 'Tipos Algébricos', 'Functors & Mônadas'],
    books: [
      { title: 'Aprender Haskell será um Grande Bem para Você', authors: 'Miran Lipovača', year: '2011', edition: '1ª ed.', isbn: '9781593272838', onlineUrl: 'https://haskell.tailorfontela.com.br' },
      { title: 'An Introduction to Functional Programming Through Lambda Calculus', authors: 'Greg Michaelson', year: '2011', edition: '9ª ed.', isbn: '9780486478838', onlineUrl: 'https://www.macs.hw.ac.uk/~greg/books/gjm.lambook88.pdf' },
      { title: 'Structure and Interpretation of Computer Programs', authors: 'Abelson & Sussman', year: '1996', edition: '2ª ed.', isbn: '9780262510875', onlineUrl: 'https://web.mit.edu/6.001/6.037/sicp.pdf' },
    ],
  },

  // 4ª Etapa
  {
    id: 'analise-de-algoritmos',
    number: '16',
    stage: 4,
    title: 'Análise de Algoritmos',
    area: 'Algoritmos & Teoria',
    videoUrl: 'https://www.youtube.com/watch?v=_HBTCUNPxOg&list=PLncEdvQ20-mgGanwuFczm-4IwIdIcIiha',
    prerequisites: ['algoritmos-em-grafos'],
    summary: 'Análise assintótica rigorosa, recorrências, divisão e conquista, programação dinâmica, algoritmos gulosos e NP-completude.',
    topics: ['Notação O/Ω/Θ', 'Teorema Mestre', 'Programação Dinâmica', 'Gulosos & NP-Completo'],
    books: [
      { title: 'Algoritmos', authors: 'Dasgupta, Papadimitriou, Vazirani', year: '2010', edition: '1ª ed.', isbn: '9788577260324' },
      { title: 'Algoritmos — Teoria e Prática', authors: 'Cormen et al.', year: '2024', edition: '4ª ed.', isbn: '9788595159907' },
      { title: 'Como Pensar Sobre Algoritmos', authors: 'Jeff Edmonds', year: '2010', edition: '1ª ed.', isbn: '9788521617310' },
    ],
  },
  {
    id: 'metodos-numericos-1',
    number: '17',
    stage: 4,
    title: 'Métodos Numéricos I',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=a6nNQ6qKgiY&list=PLI9WiBCz67cPTTRER4CrsN0wpRN-NmjGA',
    prerequisites: ['intro-python-1', 'calculo-1'],
    summary: 'Aritmética de ponto flutuante, raízes de equações, sistemas lineares numéricos, interpolação e quadratura.',
    topics: ['Erros numéricos', 'Newton-Raphson & Bisseção', 'Fatoração LU', 'Interpolação & Ajuste'],
    books: [
      { title: 'Métodos Numéricos para Engenharia', authors: 'Chapra & Canale', year: '2016', edition: '7ª ed.', isbn: '9788580555684' },
      { title: 'Cálculo Numérico', authors: 'Sperandio, Mendes & Monken', year: '2014', edition: '2ª ed.', isbn: '9788543006536' },
      { title: 'Cálculo Numérico: Aspectos Teóricos e Computacionais', authors: 'Ruggiero & Lopes', year: '2000', edition: '2ª ed.', isbn: '9788534602044' },
    ],
  },
  {
    id: 'banco-de-dados',
    number: '18',
    stage: 4,
    title: 'Banco de Dados',
    area: 'Engenharia & Software',
    videoUrl: 'https://www.youtube.com/watch?v=pmAxIs5U1KI&list=PLxI8Can9yAHeHQr2McJ01e-ANyh3K0Lfq',
    prerequisites: [],
    summary: 'Modelagem Entidade-Relacionamento, álgebra relacional, SQL completo, formas normais, índices B-Tree e transações ACID.',
    topics: ['Modelo ER & Relacional', 'SQL & Álgebra Relacional', 'Normalização (1FN–BCNF)', 'Transações & B-Trees'],
    books: [
      { title: 'Sistema de Banco de Dados', authors: 'Silberschatz, Korth, Sudarshan', year: '2020', edition: '7ª ed.', isbn: '9788595157330' },
      { title: 'Sistemas de Banco de Dados', authors: 'Elmasri & Navathe', year: '2019', edition: '7ª ed.', isbn: '9788543025001' },
      { title: 'Sistemas de Gerenciamento de Bancos de Dados', authors: 'Raghu Ramakrishnan', year: '2008', edition: '3ª ed.', isbn: '9788577260270' },
    ],
  },
  {
    id: 'arquitetura-2',
    number: '19',
    stage: 4,
    title: 'Arquitetura de Computadores II',
    area: 'Sistemas & Hardware',
    videoUrl: 'https://www.youtube.com/playlist?list=PLEUHFTHcrJmsqKX-GDD-hBvkF8h2_BfKJ',
    prerequisites: ['intro-python-2', 'arquitetura-1'],
    summary: 'Pipeline de instruções, hazards, predição de desvios, memória cache, memória virtual e paralelismo em hardware.',
    topics: ['Pipeline & Hazards', 'Memória Cache', 'Memória Virtual & TLB', 'Multicore & SIMD'],
    books: [
      { title: 'Arquitetura e Organização de Computadores', authors: 'William Stallings', year: '2024', edition: '11ª ed.', isbn: '9788582606360' },
      { title: 'Organização e Projeto de Computadores', authors: 'Patterson & Hennessy', year: '2017', edition: '5ª ed.', isbn: '9788535287936' },
      { title: 'Organização Estruturada de Computadores', authors: 'Andrew S. Tanenbaum', year: '2013', edition: '6ª ed.', isbn: '9788581435398' },
    ],
  },
  {
    id: 'programacao-logica',
    number: '20',
    stage: 4,
    title: 'Programação Lógica',
    area: 'Algoritmos & Teoria',
    videoUrl: 'https://youtube.com/playlist?list=PLZ-Bk6jzsb-OScKa7vhpcQXoU2uxYGaFx',
    prerequisites: [],
    summary: 'Programação declarativa em Prolog baseada em lógica de primeira ordem, fatos, regras, unificação e backtracking.',
    topics: ['Cláusulas de Horn', 'Unificação', 'Backtracking & Cut', 'Prolog na prática'],
    books: [
      { title: 'Aprenda PROLOG Já!', authors: 'Blackburn, Bos & Striegnitz', year: '2014', edition: '1ª ed.', isbn: '9781848901551' },
      { title: 'A Cartilha PROLOG', authors: 'Maria do Carmo Nicoletti', year: '2021', edition: '1ª ed.', isbn: '9788576000112' },
    ],
  },

  // 5ª Etapa
  {
    id: 'redes-de-computadores',
    number: '21',
    stage: 5,
    title: 'Redes de Computadores',
    area: 'Sistemas & Hardware',
    videoUrl: 'https://www.youtube.com/playlist?list=PLvHXLbw-JSPfKp65psX5C9tyNLHHC4uoR',
    prerequisites: [],
    summary: 'Arquitetura em camadas da Internet, protocolos de aplicação (HTTP, DNS), TCP/UDP, roteamento IP e camada de enlace.',
    topics: ['Pilha TCP/IP', 'DNS & HTTP', 'TCP & Controle de Congestionamento', 'Roteamento IP & NAT'],
    books: [
      { title: 'Redes de Computadores e a Internet: Uma Abordagem Top-Down', authors: 'Kurose & Ross', year: '2021', edition: '8ª ed.', isbn: '9788582605585' },
      { title: 'Redes de Computadores', authors: 'Andrew S. Tanenbaum', year: '2021', edition: '6ª ed.', isbn: '9788582605608' },
    ],
  },
  {
    id: 'engenharia-de-software',
    number: '22',
    stage: 5,
    title: 'Introdução à Engenharia de Software',
    area: 'Engenharia & Software',
    videoUrl: 'https://www.youtube.com/watch?v=h_hEI1Kfm2U&list=PLhBaeEzs3d7lsn_Mq2n3R4_api16Wkp1Q',
    prerequisites: ['intro-python-2'],
    summary: 'Processos de software, engenharia de requisitos, UML, arquitetura, padrões de projeto, testes e manutenção evolutiva.',
    topics: ['Requisitos & UML', 'Arquitetura & Padrões', 'Verificação & Testes', 'Processos Ágeis'],
    books: [
      { title: 'Engenharia de Software', authors: 'Ian Sommerville', year: '2019', edition: '10ª ed.', isbn: '9788543024974' },
      { title: 'Engenharia de Software: Uma Abordagem Profissional', authors: 'Roger S. Pressman', year: '2021', edition: '9ª ed.', isbn: '9786558040101' },
      { title: 'Engenharia de Software — Produtos Vol. 1 e 2', authors: 'Wilson de Pádua Filho', year: '2019', edition: '4ª ed.', isbn: '9788521636687' },
    ],
  },
  {
    id: 'sistemas-operacionais',
    number: '23',
    stage: 5,
    title: 'Sistemas Operacionais',
    area: 'Sistemas & Hardware',
    videoUrl: 'https://www.youtube.com/watch?v=EGn8fOf7zE0&list=PLSmh8AKk_aUn9HxFs5FnjQupdQnV56MXV',
    prerequisites: ['arquitetura-2'],
    summary: 'Processos, threads, escalonamento de CPU, sincronização, deadlocks, gerenciamento de memória e sistemas de arquivos.',
    topics: ['Processos & Threads', 'Escalonamento', 'Semáforos & Deadlocks', 'Paginação & Arquivos'],
    books: [
      { title: 'Sistemas Operacionais Modernos', authors: 'Andrew S. Tanenbaum', year: '2024', edition: '5ª ed.', isbn: '9788582606162' },
      { title: 'Fundamentos de Sistemas Operacionais', authors: 'Abraham Silberschatz', year: '2015', edition: '9ª ed.', isbn: '9788521629399' },
      { title: 'Arquitetura de Sistemas Operacionais (com SOSIM)', authors: 'Machado & Maia', year: '2013', edition: '5ª ed.', isbn: '9788521622109' },
    ],
  },
  {
    id: 'programacao-matematica',
    number: '24',
    stage: 5,
    title: 'Programação Matemática',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=8rrgnFCL9LM&list=PL2peXovwG2kuqXC6sECjFSiG-MT1yXMQ-',
    prerequisites: ['algebra-linear-1'],
    summary: 'Otimização linear, formulação de modelos, método Simplex, dualidade, análise de sensibilidade e programação inteira.',
    topics: ['Modelagem linear', 'Método Simplex', 'Dualidade', 'Programação inteira'],
    books: [
      { title: 'Introdução à Pesquisa Operacional', authors: 'Hillier & Lieberman', year: '2013', edition: '9ª ed.', isbn: '9788580551181' },
      { title: 'Pesquisa Operacional', authors: 'Arenales, Armentano, Morabito, Yanasse', year: '2007', edition: '1ª ed.', isbn: '9788535214543' },
      { title: 'Otimização Combinatória e Programação Linear', authors: 'M. C. Goldbarg & H. P. L. Luna', year: '2005', edition: '2ª ed.', isbn: '9788535215205' },
    ],
  },
  {
    id: 'fundamentos-computacao-grafica',
    number: '25',
    stage: 5,
    title: 'Fundamentos de Computação Gráfica',
    area: 'IA & Ciência',
    videoUrl: 'https://www.youtube.com/watch?v=AVSAesOiKYY&list=PLE51fUFkeIwLXwe4rvG4EMgw7zgjP-tDx',
    prerequisites: ['geometria-analitica'],
    summary: 'Pipeline gráfico 2D/3D, coordenadas homogêneas, projeções, rasterização, modelos de iluminação e texturas.',
    topics: ['Coordenadas homogêneas', 'Projeção perspectiva', 'Rasterização', 'Iluminação & Shaders'],
    books: [
      { title: 'Fundamentos de Computação Gráfica', authors: 'Luiz Velho & Jonas Gomes', year: '2015', edition: '1ª ed.', isbn: '9788524402005' },
      { title: 'Computer Graphics: Principles and Practice', authors: 'Hughes, Van Dam et al.', year: '2013', edition: '3ª ed.', isbn: '9780321399526' },
    ],
  },

  // 6ª Etapa
  {
    id: 'linguagens-formais-automatos',
    number: '26',
    stage: 6,
    title: 'Linguagens Formais e Autômatos',
    area: 'Algoritmos & Teoria',
    videoUrl: 'https://www.youtube.com/watch?v=4zMwOozUt9U&list=PLncEdvQ20-mhD_qMeLHtLnA3XDT1Fr_k4',
    prerequisites: ['matematica-discreta'],
    summary: 'Hierarquia de Chomsky, linguagens regulares (AFD/AFN/regex), linguagens livres de contexto e autômatos de pilha.',
    topics: ['AFD & AFN', 'Expressões Regulares', 'Gramáticas Livres de Contexto', 'Autômatos de Pilha'],
    books: [
      { title: 'Linguagens Formais e Autômatos', authors: 'Paulo Blauth Menezes', year: '2010', edition: '6ª ed.', isbn: '9788577807659' },
      { title: 'Linguagens Formais: Teorias e Conceitos', authors: 'Ramos, Neto & Vega', year: '2023', edition: '1ª ed.', isbn: '9786555067163' },
      { title: 'Linguagens Formais: Exercícios e Soluções', authors: 'Marcus Ramos', year: '2021', edition: '1ª ed.', isbn: '9786586057591' },
    ],
  },
  {
    id: 'inteligencia-artificial',
    number: '27',
    stage: 6,
    title: 'Inteligência Artificial',
    area: 'IA & Ciência',
    videoUrl: 'https://www.youtube.com/watch?v=-T3zDFxngf4&list=PLeejGOroKw_txh7j7S3etF5eudI2WvMx0',
    prerequisites: ['estruturas-de-dados', 'probabilidade-estatistica'],
    summary: 'Agentes inteligentes, busca informada (A*), jogos adversariais, representação probabilística e aprendizado de máquina.',
    topics: ['Busca heurística & A*', 'Jogos & Minimax', 'Raciocínio probabilístico', 'Machine Learning clássico'],
    books: [
      { title: 'Inteligência Artificial — Uma Abordagem de Aprendizado de Máquina', authors: 'André Carlos Ponce de Leon Ferreira et al.', year: '2021', edition: '2ª ed.', isbn: '9788521637349' },
      { title: 'Inteligência Artificial', authors: 'George F. Luger', year: '2015', edition: '2ª ed.', isbn: '9788581435503' },
      { title: 'Inteligência Artificial', authors: 'Ben Coppin', year: '2010', edition: '1ª ed.', isbn: '9788521617297' },
    ],
  },
  {
    id: 'sistemas-distribuidos',
    number: '28',
    stage: 6,
    title: 'Sistemas Distribuídos',
    area: 'Sistemas & Hardware',
    videoUrl: 'https://www.youtube.com/watch?v=TEEy5f46h_Q&list=PLP0bYj2MTFcuXa4-EbBKhvehr-rkxpeR8&index=1',
    prerequisites: ['redes-de-computadores'],
    summary: 'Relógios lógicos de Lamport, eleição de líder, consenso (Paxos/Raft), replicação, consistência e tolerância a falhas.',
    topics: ['Tempo lógico & Lamport', 'Consenso (Paxos/Raft)', 'Replicação & Consistência', 'Tolerância a falhas'],
    books: [
      { title: 'Sistemas Distribuídos: Conceitos e Projeto', authors: 'Coulouris, Dollimore, Kindberg, Blair', year: '2013', edition: '5ª ed.' },
      { title: 'Sistemas Distribuídos: Princípios e Paradigmas', authors: 'Tanenbaum & Van Steen', year: '2007', edition: '2ª ed.', isbn: '9788576051428' },
    ],
  },
  {
    id: 'teoria-dos-grafos',
    number: '29',
    stage: 6,
    title: 'Teoria dos Grafos',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=kfHqZLYHfHU&list=PLndfcZyvAqbr2MLCOLEvBNX6FgD8UNWfX',
    prerequisites: ['matematica-discreta'],
    summary: 'Teoria estrutural e demonstrativa de grafos: conectividade, emparelhamentos, coloração, planaridade e fluxos em redes.',
    topics: ['Árvores & Conectividade', 'Emparelhamentos', 'Coloração & Planaridade', 'Teorema de Fluxo Máximo'],
    books: [
      { title: 'Introduction to Graph Theory', authors: 'Douglas B. West', year: '2000', edition: '2ª ed.', isbn: '9780130144003' },
      { title: 'Graph Theory', authors: 'Reinhard Diestel', year: '2025', edition: '6ª ed.', isbn: '9783662701065' },
      { title: 'Graph Theory', authors: 'Adrian Bondy & U. S. R. Murty', year: '2008', edition: '1ª ed.', isbn: '9781846289699' },
    ],
  },
  {
    id: 'calculo-3',
    number: '30',
    stage: 6,
    title: 'Cálculo III',
    area: 'Matemática',
    videoUrl: 'https://www.youtube.com/watch?v=8mBTfk7s63s&list=PLAudUnJeNg4ugGUJo52dtgFZ_tCm1Ds5W',
    prerequisites: ['calculo-2'],
    summary: 'Funções de várias variáveis, derivadas parciais, gradiente, otimização com restrições (Lagrange) e integrais múltiplas.',
    topics: ['Derivadas parciais', 'Vetor gradiente', 'Multiplicadores de Lagrange', 'Integrais múltiplas'],
    books: [
      { title: 'Um Curso de Cálculo — Vol. 3', authors: 'Hamilton Guidorizzi', year: '2022', edition: '6ª ed.', isbn: '9788521635451' },
      { title: 'Cálculo III', authors: 'Carvalho, Nunes & Zani', year: '2001' },
    ],
  },

  // 7ª Etapa
  {
    id: 'teoria-da-computacao',
    number: '31',
    stage: 7,
    title: 'Teoria da Computação',
    area: 'Algoritmos & Teoria',
    videoUrl: 'https://www.youtube.com/watch?v=dWRxL30aoes&list=PLYLYA7XrlskNgCeSpJf9PQHHb8Z4WpRm4',
    prerequisites: ['linguagens-formais-automatos'],
    summary: 'Máquinas de Turing, decidibilidade, Problema da Parada, redutibilidade e complexidade computacional (P, NP, NP-Completo).',
    topics: ['Máquinas de Turing', 'Decidibilidade', 'Redutibilidade', 'Classes P e NP'],
    books: [
      { title: 'Introdução à Teoria da Computação', authors: 'Michael Sipser', year: '2005', edition: '2ª ed.' },
      { title: 'Introduction to the Theory of Computation', authors: 'Michael Sipser', year: '2012', edition: '3ª ed.' },
      { title: 'Computability, Complexity, and Languages', authors: 'Davis, Sigal & Weyuker', year: '1994', edition: '2ª ed.' },
      { title: 'Introduction to Languages and the Theory of Computation', authors: 'John Martin', year: '2010', edition: '4ª ed.' },
    ],
  },
  {
    id: 'deep-learning',
    number: '32',
    stage: 7,
    title: 'Deep Learning',
    area: 'IA & Ciência',
    videoUrl: 'https://www.youtube.com/watch?v=0VD_2t6EdS4&list=PL9At2PVRU0ZqVArhU9QMyI3jSe113_m2-',
    prerequisites: ['inteligencia-artificial'],
    summary: 'Redes neurais profundas, backpropagation, regularização, CNNs, arquiteturas recorrentes e atenção.',
    topics: ['Backpropagation', 'CNNs', 'RNNs & LSTMs', 'Regularização & Atenção'],
    books: [
      { title: 'Deep Learning', authors: 'Goodfellow, Bengio & Courville', year: '2016' },
      { title: 'Learning From Data', authors: 'Yaser Abu-Mostafa', year: '2012' },
      { title: 'Neural Networks and Learning Machines', authors: 'Simon Haykin', year: '2008', edition: '3ª ed.' },
      { title: 'Redes Neurais Artificiais — Teoria e Aplicações', authors: 'Braga, Carvalho & Ludemir', year: '2007', edition: '2ª ed.' },
    ],
  },
  {
    id: 'compiladores',
    number: '33',
    stage: 7,
    title: 'Compiladores',
    area: 'Sistemas & Hardware',
    videoUrl: 'https://youtube.com/playlist?list=PLX6Nyaq0ebfhI396WlWN6WlBm-tp7vDtV',
    prerequisites: ['estruturas-de-dados', 'teoria-dos-grafos'],
    summary: 'Análise léxica, parsing LL/LR, análise semântica, geração de código intermediário, otimização e geração de código alvo.',
    topics: ['Analisador Léxico', 'Parsing LL / LR', 'Análise Semântica', 'Otimização & Geração de Código'],
    books: [
      { title: 'Compiladores: Princípios, Técnicas e Ferramentas (Livro do Dragão)', authors: 'Aho, Lam, Sethi, Ullman', year: '2007', edition: '2ª ed.', isbn: '9788588639249' },
    ],
  },
  {
    id: 'computacao-quantica',
    number: '34',
    stage: 7,
    title: 'Computação Quântica',
    area: 'IA & Ciência',
    videoUrl: 'https://youtube.com/playlist?list=PLUFcRbu9t-v4peHdmDy4rtG3EnbZNS86R',
    prerequisites: ['calculo-3', 'arquitetura-2'],
    summary: 'Qubits, superposição, emaranhamento, portas quânticas unitárias e algoritmos quânticos fundamentais (Grover, Shor).',
    topics: ['Qubits & Esfera de Bloch', 'Portas Quânticas', 'Emaranhamento', 'Algoritmos de Grover e Shor'],
    books: [
      { title: 'Computação Quântica e Informação Quântica', authors: 'Michael A. Nielsen & Isaac L. Chuang', year: '2003', isbn: '853630554' },
      { title: 'Introdução à Mecânica Quântica', authors: 'Adriana Steklain', year: '2020' },
      { title: 'Aplicações da Física Quântica: do Transistor à Nanotecnologia', authors: 'Valadares, Alves & Chaves', year: '2005', isbn: '8588325322' },
    ],
  },
  {
    id: 'metodologia-da-pesquisa',
    number: '35',
    stage: 7,
    title: 'Metodologia da Pesquisa',
    area: 'Engenharia & Software',
    videoUrl: 'https://youtube.com/playlist?list=PLclUQno6PMpQO0-XrDwWsPzRzEvjwp1__',
    prerequisites: [],
    summary: 'Método científico aplicado à Computação, revisão sistemática, desenho experimental e redação científica para TCC e artigos.',
    topics: ['Método científico', 'Revisão bibliográfica', 'Experimentação', 'Redação científica'],
    books: [
      { title: 'Metodologia de Pesquisa para Ciência da Computação', authors: 'Raul Sidnei Wazlawick' },
      { title: 'Bases Teóricas para Redação Científica', authors: 'Gilson Volpato' },
    ],
  },
];

export const OSSU_ELECTIVES: OssuElective[] = [
  {
    stageHint: 'Etapa 6 (Eletiva)',
    title: 'Visão Computacional',
    url: 'https://www.youtube.com/playlist?list=PLmDIGfkfgKy1SBjXA0kBk4DAhIaN1vQOS',
    prerequisites: ['fundamentos-computacao-grafica'],
    summary: 'Geometria 3D a partir de imagens, reconstrução, detecção de características e modelos visuais.',
    books: [
      'An Invitation to 3D Vision — Yi Ma, Stefano Soatto et al.',
      'Multiple View Geometry in Computer Vision — Hartley & Zisserman',
      'Programming Computer Vision with Python — Jan Erik Solem',
    ],
  },
  {
    stageHint: 'Etapa 6 (Eletiva)',
    title: 'Processamento de Imagens',
    url: 'https://www.youtube.com/watch?v=Bd0PCypQ44s&list=PLo4jXE-LdDTRaFa39TdNN3FgPAKkcuHvj&index=1',
    prerequisites: ['calculo-2', 'algebra-linear-1', 'analise-de-algoritmos', 'fundamentos-computacao-grafica'],
    summary: 'Imagem digital, quantização, filtragem espacial/frequencial, dithering, warping e aplicações.',
    books: [
      'Image Processing for Computer Graphics — J. Gomes & L. Velho',
      'Computer Vision: Algorithms and Applications — Richard Szeliski',
      'Deep Learning — Goodfellow, Bengio & Courville',
    ],
  },
  {
    stageHint: 'Etapa 5 (Eletiva)',
    title: 'Algoritmos Aproximativos',
    url: 'https://www.youtube.com/watch?v=Owm_idXvw2I&list=PL6mfjjCaO1Wq3sLEGtMWCOAN6n9xIBOu8',
    prerequisites: ['analise-de-algoritmos'],
    summary: 'Definições, algoritmos aproximativos determinísticos, aleatórios e complexidade para problemas NP-difíceis.',
    books: [
      'Approximation Algorithms — Vijay V. Vazirani',
      'Approximation Algorithms for NP-hard Problems — Dorit Hochbaum',
      'The Design of Approximation Algorithms — Williamson & Shmoys',
    ],
  },
  {
    stageHint: 'Etapa 5 (Eletiva)',
    title: 'Algoritmos Probabilísticos',
    url: 'https://www.youtube.com/watch?v=-8BsuBl4vOE&list=PL6mfjjCaO1WpMf4T3AUVzzqkRIhmEemTB',
    prerequisites: ['analise-de-algoritmos'],
    summary: 'Análise probabilística, desigualdades de grandes desvios, martingais, Cadeias de Markov e método de Monte Carlo.',
    books: [
      'Probability and Computing — Mitzenmacher & Upfal',
      'Randomized Algorithms — Motwani & Raghavan',
      'Probability Models for Computer Science — Sheldon Ross',
    ],
  },
];

export const OSSU_SPECIALIZATIONS: OssuSpecialization[] = [
  {
    id: 'computacao-grafica',
    title: 'Computação Gráfica',
    status: 'Ativa',
    description: 'Geração de imagens, renderização, animação 3D, jogos, processamento de imagens e OpenGL com C++.',
    tags: ['softwares gráficos', 'aplicações 3D', 'games', 'fotorrealismo', 'simuladores'],
    sourceUrl: 'https://github.com/Universidade-Livre/ciencia-da-computacao/blob/main/specializations/computer_graphics.md',
    courses: [
      { title: 'Pixar in a Box', url: 'https://pt.khanacademy.org/partner-content/pixar-latam', duration: '2 semanas', dedication: '3 h/sem', contents: 'Renderização; Animação; Curvas; 3D' },
      { title: 'Essence of Linear Algebra', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab', duration: '2 semanas', dedication: '4 h/sem', contents: 'Vetores; Matrizes; Tensores; Transformações', note: 'Áudio em inglês com legendas PT-BR' },
      { title: 'Programação em Julia', url: 'https://www.youtube.com/playlist?list=PL5TJqBvpXQv4TO4Y_JZExBCBzNXDLYUCj', duration: 'Livre', dedication: 'Livre', contents: 'Algoritmos; Julia; Álgebra Linear' },
      { title: 'Tópicos de Computação Gráfica', url: 'https://www.youtube.com/playlist?list=PL5TJqBvpXQv5zNlgvgH2HGuhZHpnkT3oo', duration: 'Livre', dedication: 'Livre', contents: 'Ray Tracing; Reflexos; Reconstrução de Imagens' },
      { title: 'Conceitos Básicos de Computação Gráfica', url: 'https://www.youtube.com/playlist?list=PLo4jXE-LdDTRGoEarRQXBIalJkjSP-aGA', duration: '4 semanas', dedication: '8 h/sem', contents: 'Objetos gráficos; Modelagem geométrica' },
      { title: 'Processamento de Imagens', url: 'https://www.youtube.com/playlist?list=PLo4jXE-LdDTRaFa39TdNN3FgPAKkcuHvj', duration: '4 semanas', dedication: '8 h/sem', contents: 'Imagem digital; Quantização; Dithering; Warping' },
      { title: 'Processamento de Imagens em Python', url: 'https://www.youtube.com/playlist?list=PL5TJqBvpXQv54i_HWjd7s70vbP4Is7sK_', duration: 'Livre', dedication: 'Livre', contents: 'Redimensionamento; Efeitos; Detecção' },
      { title: 'Programação em C++', url: 'https://www.youtube.com/playlist?list=PLIUc9-A-aPpqrzY3YuWDUOyQLOBCb5lck', duration: '3 semanas', dedication: '4 h/sem', contents: 'OOP; Smart Pointers; Biblioteca padrão' },
      { title: 'OpenGL C++ — Gráficos 3D', url: 'https://www.youtube.com/playlist?list=PLVRDPs83ZhmcXYuktF3r2hfyoabg_EVPO', duration: '3 semanas', dedication: '3 h/sem', contents: 'OpenGL; C++; Iluminação; Câmera; Modelagem 3D' },
    ],
  },
  {
    id: 'embarcados',
    title: 'Sistemas Embarcados',
    status: 'Ativa',
    description: 'Sistemas microprocessados dedicados, eletrônica, C moderno, AVR, RTOS, IoT (MQTT/LoRaWAN) e FPGAs.',
    tags: ['IoT', 'controles industriais', 'wearables', 'automobilismo', 'FPGA'],
    sourceUrl: 'https://github.com/Universidade-Livre/ciencia-da-computacao/blob/main/specializations/embedded_systems.md',
    courses: [
      { title: 'Microeletrônica (UNIVESP)', url: 'https://integra.univesp.br/courses/2344', duration: '7 semanas', dedication: '4 h/sem', contents: 'Física; Fotolitografia; CMOS' },
      { title: 'Curso de C moderno', url: 'https://www.youtube.com/playlist?list=PLIfZMtpPYFP5qaS2RFQxcNVkmJLGQwyKE', duration: '4 semanas', dedication: '3 h/sem', contents: 'C; GDB; Tooling; Unix' },
      { title: 'Curso de Makefile', url: 'https://www.youtube.com/playlist?list=PLLCFxfe9wkl-tCZvSCbzQGcNv9nSN5ZAP', duration: '4 semanas', dedication: '3 h/sem', contents: 'Make; Makefile' },
      { title: 'Conceitos de Eletrônica', url: 'https://www.youtube.com/playlist?list=PLfdR3_dt2rbcv2CmrbeT8wu50Yga0fjE8', duration: '4 semanas', dedication: '3 h/sem', contents: 'Sinais; Circuitos; Energia; Polaridade' },
      { title: 'Eletrônica Embarcada (UNIVESP)', url: 'https://integra.univesp.br/courses/2710', duration: '7 semanas', dedication: '4 h/sem', contents: 'Veículos; GNSS; Instrumentação' },
      { title: 'Eletrônica para Iniciantes', url: 'https://www.youtube.com/playlist?list=PLZ8dBTV2_5HQpKzBt3nJex3Mbk7hmhFHl', duration: '5 semanas', dedication: '8 h/sem', contents: 'Esquemáticos; Portas Lógicas; Carga' },
      { title: 'Curso de AVR-C', url: 'https://www.youtube.com/playlist?list=PLMdNWywlSE5QPsEeT_cXisUT366NS3U8R', duration: '2 semanas', dedication: '4 h/sem', contents: 'C para Microcontroladores; Bit-a-bit; Datasheets' },
      { title: 'Curso de AVR Periféricos', url: 'https://www.youtube.com/playlist?list=PLMdNWywlSE5TtOxRm6frvH_om1NOyj33H', duration: '2 semanas', dedication: '3 h/sem', contents: 'Displays; Timers; Conversores; Comunicação' },
      { title: 'Assembly para ATMega328', url: 'https://www.youtube.com/watch?v=JEE9RvwEDuo&list=PLw-GnG0Kv5F7UM9y-FUmw7sI5sjdbaSpe', duration: '2 semanas', dedication: '2 h/sem', contents: 'ASM; IO; Portas; Endereços' },
      { title: 'Curso de C++', url: 'https://www.youtube.com/playlist?list=PLIUc9-A-aPpqrzY3YuWDUOyQLOBCb5lck', duration: '3 semanas', dedication: '4 h/sem', contents: 'OOP; Smart Pointers; STL' },
      { title: 'Curso de FreeRTOS', url: 'https://www.youtube.com/playlist?list=PLU15eSNTfwrnlzgvMmb1NK7l0qNo8UMKr', duration: '2 semanas', dedication: '2 h/sem', contents: 'Filas; Tasks; Timers; Async' },
      { title: 'Curso de MQTT', url: 'https://www.youtube.com/watch?v=WqHIFSYMHy0', duration: '2 semanas', dedication: '2 h/sem', contents: 'Broker; Publisher; QoS; Mensagens' },
      { title: 'Curso de LoRaWan', url: 'https://www.youtube.com/watch?v=iPGXyeHv5JQ&list=PLU15eSNTfwrnd1I835eFA124rd4CVGq3e', duration: '1 semana', dedication: '3 h/sem', contents: 'Protocolo; Camadas; ADR; AU915' },
      { title: 'Curso de FPGA', url: 'https://www.youtube.com/playlist?list=PLZ8dBTV2_5HS79fVexGTtCMDUp7kjnumS', duration: '4 semanas', dedication: '4 h/sem', contents: 'VHDL; Verilog; ASIC' },
    ],
  },
  {
    id: 'desenvolvimento-web',
    title: 'Desenvolvimento Web',
    status: 'Ativa',
    description: 'Construção ponta a ponta de aplicações web: HTML5/CSS3, JavaScript ES6, Node.js/Express, REST APIs, React e TypeScript.',
    tags: ['servidor', 'layout web', 'APIs REST', 'TypeScript', 'React'],
    sourceUrl: 'https://github.com/Universidade-Livre/ciencia-da-computacao/blob/main/specializations/web_development.md',
    courses: [
      { title: 'HTML e CSS, Parte I', url: 'https://www.cursoemvideo.com/curso/html5-css3-modulo1/', duration: '5 semanas', dedication: '8 h/sem', contents: 'Tags; Hierarquias; Semântica' },
      { title: 'HTML e CSS, Parte II', url: 'https://www.cursoemvideo.com/curso/curso-html5-e-css3-modulo-2-de-5-40-horas/', duration: '5 semanas', dedication: '8 h/sem', contents: 'Elementos; IDs; Variáveis' },
      { title: 'JavaScript Básico', url: 'https://www.cursoemvideo.com/curso/javascript/', duration: '5 semanas', dedication: '8 h/sem', contents: 'Sintaxe; DOM; Funções' },
      { title: 'Curso de JavaScript ES6', url: 'https://www.youtube.com/playlist?list=PLWhiA_CuQkbCX9nHuk4rolDYxlLUwXpNI', duration: '4 semanas', dedication: '2 h/sem', contents: 'Módulos; Async/Await; Promises' },
      { title: 'Debuggando JavaScript', url: 'https://www.youtube.com/playlist?list=PLg2lQYZDBwORqALpRkVPXEdgOloQz8sux', duration: '30 min', dedication: 'Pontual', contents: 'Logs; DevTools' },
      { title: 'Curso de SASS', url: 'https://www.youtube.com/watch?v=XwPSWKnZIg4&list=PL97KElaimHeGRtfkksKwxg6IGVZi_cR7J', duration: '2 semanas', dedication: '2 h/sem', contents: 'Pré-processamento CSS; Mixin' },
      { title: 'Node.js (Express)', url: 'https://www.youtube.com/playlist?list=PLJ_KhUnlXUPtbtLwaxxUxHqvcNQndmI4B', duration: '4 semanas', dedication: '4 h/sem', contents: 'Middlewares; Sequelize; MVC' },
      { title: 'ESLint + Prettier + editorconfig', url: 'https://www.youtube.com/watch?v=9UJYaAt7v2o', duration: '30 min', dedication: 'Pontual', contents: 'Padronização; Linters' },
      { title: 'Curso Básico REST APIs', url: 'https://www.youtube.com/playlist?list=PL3B-OV5dZTqbaLi1f2UmXEWbcx9WyYaTX', duration: '4 semanas', dedication: '4 h/sem', contents: 'Verbos, Status e Modelagem REST' },
      { title: 'Curso de React', url: 'https://www.youtube.com/playlist?list=PLx4x_zx8csUh752BVDGZkxYpY9lS40fyC', duration: '4 semanas', dedication: '4 h/sem', contents: 'Componentes; Estado; Hooks; Navegação' },
      { title: 'Mini-curso de TypeScript', url: 'https://www.youtube.com/playlist?list=PLlAbYrWSYTiPanrzauGa7vMuve7_vnXG_', duration: '2 semanas', dedication: '2 h/sem', contents: 'Tipos; Compilador; Generics' },
      { title: 'Node (Express) com TypeScript', url: 'https://www.youtube.com/playlist?list=PLn3kOoc0oI2cQDdUEQxj75sxgRH53DmSc', duration: '2 semanas', dedication: '2 h/sem', contents: 'Rotas; JWT; Tipagem no backend' },
    ],
  },
  {
    id: 'ciencia-de-dados',
    title: 'Ciência de Dados',
    status: 'Ativa',
    description: 'Extração de conhecimento, estatística descritiva e computacional, limpeza, visualização e pesquisa reprodutível.',
    tags: ['análise de dados', 'visualização', 'machine learning', 'estatística', 'R'],
    sourceUrl: 'https://github.com/Universidade-Livre/ciencia-da-computacao/blob/main/specializations/data_science.md',
    courses: [
      { title: "The Data Scientist's Toolbox", url: 'https://www.coursera.org/learn/data-scientists-tools?specialization=data-science-foundations-r', duration: '4 semanas', dedication: '4 h/sem', contents: 'Git; RMarkdown; Básico de R', note: 'Áudio em inglês com legendas PT-BR' },
      { title: 'Análise de Dados em Linguagem R', url: 'https://www.escolavirtual.gov.br/curso/325', duration: '5 semanas', dedication: '4 h/sem', contents: 'R; RStudio; ML; Análise de Dados' },
      { title: 'Estatística Descritiva Básica', url: 'https://www.youtube.com/playlist?list=PLw9ZE443YE45QSRr576gk6ZfhbWVjiIbr', duration: '1 semana', dedication: '2 h total', contents: 'Variância; Desvio; Gráficos' },
      { title: 'Essence of Linear Algebra', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab', duration: '2 semanas', dedication: '4 h/sem', contents: 'Vetores; Matrizes; Transformações', note: 'Áudio em inglês com legendas PT-BR' },
      { title: 'Getting and Cleaning Data', url: 'https://www.coursera.org/learn/data-cleaning?specialization=data-science-foundations-r', duration: '4 semanas', dedication: '8 h/sem', contents: 'Limpeza de dados; Regex; APIs', note: 'Áudio em inglês com legendas PT-BR' },
      { title: 'Exploratory Data Analysis', url: 'https://www.coursera.org/learn/exploratory-data-analysis?specialization=data-science-foundations-r', duration: '4 semanas', dedication: '15 h/sem', contents: 'Plotagem e padrões de dados', note: 'Áudio em inglês com legendas PT-BR' },
      { title: 'Reproducible Research', url: 'https://www.coursera.org/learn/reproducible-research?specialization=data-science-foundations-r', duration: '4 semanas', dedication: '2 h/sem', contents: 'Organização de pesquisa', note: 'Áudio em inglês com legendas PT-BR' },
      { title: 'Estatística Computacional', url: 'https://www.youtube.com/playlist?list=PLUUx2DlFul6LjL3K9AZT2nTlyZ4o38tE7', duration: '5 semanas', dedication: '4 h/sem', contents: 'Monte Carlo; Jackknife; AIC e BIC' },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'CyberSecurity',
    status: 'Ativa',
    description: 'Segurança da informação ofensiva e defensiva: criptografia, pentest, AppSec (SAST/DAST/IAST/RASP), SIEM, forense e LGPD.',
    tags: ['segurança', 'pentest', 'criptografia', 'LGPD', 'OWASP'],
    sourceUrl: 'https://github.com/Universidade-Livre/ciencia-da-computacao/blob/main/specializations/cybersecurity.md',
    courses: [
      { title: 'Introdução a CiberSegurança (CS50)', url: 'https://www.edx.org/learn/cybersecurity/harvard-university-cs50-s-introduction-to-cybersecurity', duration: '6 semanas', dedication: '3 h/sem', contents: 'Segurança; Introdução', note: 'Material em inglês' },
      { title: 'Cybersecurity (Eu Capacito)', url: 'https://www.eucapacito.com.br/curso-ec/cybersecurity', duration: '6 semanas', dedication: '3 h/sem', contents: 'Fundamentos de segurança' },
      { title: 'Introdução ao Hacking e Pentest', url: 'https://solyd.com.br/treinamentos/introducao-ao-hacking-e-pentest-2/', duration: '4 semanas', dedication: '2 h/sem', contents: 'Pentest; Vulnerabilidades' },
      { title: 'Introdução à LGPD (EV.G)', url: 'https://www.escolavirtual.gov.br/curso/603', duration: '2 semanas', dedication: '7 h/sem', contents: 'Lei Geral de Proteção de Dados' },
      { title: 'Criptografia Parte 1 & 2', url: 'https://www.youtube.com/watch?v=CcU5Kc_FN_4', duration: '2 semanas', dedication: '2 h/sem', contents: 'Criptografia simétrica e assimétrica' },
      { title: 'Curso de Engenharia Reversa Online', url: 'https://hackaflag.com.br/academy.html', duration: '6 semanas', dedication: '2 h/sem', contents: 'Engenharia reversa introdutória' },
      { title: 'Curso Python para Pentesters', url: 'https://www.youtube.com/watch?v=KsUTiurSGJM&list=PLY-Tw02f5SDIP3CRtcaenRQc8Yz52m6XZ', duration: '12 semanas', dedication: '3 h/sem', contents: 'Python; Redes; Segurança ofensiva' },
      { title: 'SAST, DAST, IAST & RASP (AppSec)', url: 'https://www.microfocus.com/pt-br/what-is/sast', duration: '4 semanas', dedication: '2 h/sem', contents: 'Análise estática, dinâmica e proteção em runtime' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps',
    status: 'Ativa',
    description: 'Cultura DevOps, Linux, Shell Scripting, Cloud, containers (Docker), orquestração (Kubernetes), Gitflow e CI/CD.',
    tags: ['linux', 'docker', 'kubernetes', 'CI/CD', 'cloud'],
    sourceUrl: 'https://github.com/Universidade-Livre/ciencia-da-computacao/blob/main/specializations/devops.md',
    courses: [
      { title: 'Curso de Linux (LPIC-1)', url: 'https://www.youtube.com/playlist?list=PLucm8g_ezqNp92MmkF9p_cj4yhT-fCTl7', duration: '6 semanas', dedication: '2 h/sem', contents: 'Base LPIC-1 Linux' },
      { title: 'Linux Essentials (4Linux)', url: 'https://4linux.com.br/cursos/treinamento/linux-essentials/', duration: '12 semanas', dedication: '2 h/sem', contents: 'GNU/Linux Essentials' },
      { title: 'Curso Básico de Bash & Shell Scripting', url: 'https://www.youtube.com/playlist?list=PLucm8g_ezqNrYgjXC8_CgbvHbvI7dDfhs', duration: '6 semanas', dedication: '2 h/sem', contents: 'Bash; Automação em shell' },
      { title: 'DevOps & Cloud Essentials (4Linux)', url: 'https://4linux.com.br/cursos/treinamento/devops-essentials/', duration: '12 semanas', dedication: '2 h/sem', contents: 'Cultura DevOps, Cloud, IaaS/PaaS/SaaS' },
      { title: 'Descomplicando o Docker + Compose', url: 'https://www.youtube.com/playlist?list=PLf-O3X2-mxDn1VpyU2q3fuI6YYeIWp5rR', duration: '4 semanas', dedication: '2 h/sem', contents: 'Containers; Compose; Swarm' },
      { title: 'Introdução ao Kubernetes', url: 'https://www.youtube.com/playlist?list=PLXzx948cNtr8XI5JBemHT9OWuYSPNUtXs', duration: '2 semanas', dedication: '2 h/sem', contents: 'Pods, Services e Orquestração' },
      { title: 'Intensivo Gitflow & Desbravando CI/CD', url: 'https://www.youtube.com/playlist?list=PL7ScB28KYHhGTTHA2PFe0DmHmt3qU4YgM', duration: '3 semanas', dedication: '2 h/sem', contents: 'Gitflow; Pipelines de CI/CD' },
    ],
  },
  {
    id: 'dba',
    title: 'Database Administrator (DBA)',
    status: 'Em construção',
    description: 'Administração de bancos de dados, organização de tabelas, otimização de queries, segurança e Big Data.',
    tags: ['administração de BD', 'otimização de queries', 'segurança de dados', 'big data'],
    sourceUrl: 'https://github.com/Universidade-Livre/ciencia-da-computacao/blob/main/specializations/database_administration.md',
    courses: [],
  },
  {
    id: 'mobile',
    title: 'Desenvolvimento Mobile',
    status: 'Em construção',
    description: 'Aplicativos para smartphones e tablets, ecossistemas iOS & Android e jogos mobile.',
    tags: ['iOS & Android', 'apps comerciais', 'jogos mobile'],
    sourceUrl: 'https://github.com/Universidade-Livre/ciencia-da-computacao/blob/main/specializations/mobile_development.md',
    courses: [],
  },
];

export const OSSU_EXTRA_COURSES: OssuExtraCourse[] = [
  { category: 'Programação', title: 'Programação Linear', url: 'https://www.youtube.com/channel/UCYe-qV12CP64BewDy2-BY5A/playlists', duration: '3 semanas', dedication: '8 h/sem' },
  { category: 'Programação', title: 'Desenvolvimento Orientado a Tipos', url: 'https://www.youtube.com/playlist?list=PLYItvall0TqKaY6qObQMlZ45Bo94xq9Ym', duration: '3 semanas', dedication: '8 h/sem' },
  { category: 'Programação', title: 'Engenharia Reversa do Zero', url: 'https://www.youtube.com/watch?v=IkUfXfnnKH4&list=PLIfZMtpPYFP6zLKlnyAeWY1I85VpyshAA', duration: 'Livre', dedication: 'Livre' },
  { category: 'Ferramentas', title: 'O semestre que falta na sua faculdade em CC (PT-BR)', url: 'https://missing-semester-pt.github.io/', duration: '2 semanas', dedication: '12 h/sem' },
  { category: 'Ferramentas', title: 'Introdução ao LaTeX', url: 'https://www.youtube.com/playlist?list=PLa_2246N48_p9ndUHlO255uvKtSR8mshE', duration: '1 semana', dedication: '3 h/sem' },
  { category: 'Ferramentas', title: 'LaTeX para Iniciantes', url: 'https://www.youtube.com/playlist?list=PLF6ZF9NW0Wmq0cgsPVX_mEhB0Kk81qAeF', duration: '2 semanas', dedication: '9 h/sem' },
  { category: 'Especialização Web', title: 'Curso de Vue.js 3', url: 'https://www.youtube.com/playlist?list=PLnDvRpP8BnezDglaAvtWgQXzsOmXUuRHL', duration: 'Livre', dedication: 'Livre' },
  { category: 'Outros', title: 'Pensamento Crítico, Lógica e Argumentação', url: 'https://www.coursera.org/learn/pensamento-critico-argumentacao', duration: '2 semanas', dedication: '12 h/sem' },
];

export const OSSU_EXTRA_BOOKS: { title: string; url: string }[] = [
  { title: 'Entendendo Algoritmos — Aditya Bhargava', url: 'https://www.amazon.com.br/Entendendo-Algoritmos-Ilustrado-Programadores-Curiosos/dp/8575225634' },
  { title: 'Algoritmos: Teoria e Prática — Cormen et al.', url: 'https://www.amazon.com.br/Algoritmos-Teoria-Pr%C3%A1tica-Thomas-Cormen/dp/8535236996/' },
  { title: 'Utilizando UML e Padrões — Craig Larman', url: 'https://www.amazon.com.br/Utilizando-UML-Padr%C3%B5es-Introdu%C3%A7%C3%A3o-Desenvolvimento-ebook/dp/B016V9PZXA' },
  { title: 'Código Limpo — Robert C. Martin', url: 'https://www.amazon.com.br/C%C3%B3digo-limpo-Robert-C-Martin/dp/8576082675' },
  { title: 'O Codificador Limpo — Robert C. Martin', url: 'https://www.amazon.com.br/dp/8576086476' },
  { title: 'Engenharia de Software: Uma Abordagem Profissional — Pressman', url: 'https://www.amazon.com.br/Engenharia-Software-Uma-Abordagem-Profissional/dp/8580555337' },
  { title: 'Redes de Computadores e a Internet — Kurose & Ross', url: 'https://www.amazon.com.br/Redes-computadores-Internet-James-Kurose/dp/8582605587' },
  { title: 'Introdução à Ciência da Computação — Ricardo Fedeli', url: 'https://www.amazon.com.br/Introdu%C3%A7%C3%A3o-ci%C3%AAncia-computa%C3%A7%C3%A3o-Ricardo-Fedeli/dp/8522108455' },
  { title: 'Matemática Discreta e Suas Aplicações — Kenneth Rosen', url: 'https://www.amazon.com.br/Matem%C3%A1tica-Discreta-Aplica%C3%A7%C3%B5es-Kenneth-Rosen/dp/8577260364' },
  { title: 'Introdução à Programação com Python — Nilo Ney', url: 'https://www.amazon.com.br/Introdu%C3%A7%C3%A3o-Programa%C3%A7%C3%A3o-com-Python-Algoritmos/dp/8575227181' },
  { title: 'Pense em Python — Allen B. Downey', url: 'https://www.amazon.com.br/Pense-Python-Como-Cientista-Computa%C3%A7%C3%A3o/dp/8575225081' },
  { title: 'Artificial Intelligence: A Modern Approach — Russell & Norvig', url: 'https://www.amazon.com.br/Artificial-Intelligence-Approach-Stuart-Russell/dp/0134610997' },
  { title: 'Data Science para Negócios — Provost & Fawcett', url: 'https://www.amazon.com.br/Data-Science-para-neg%C3%B3cios-Fawcett/dp/8576089726' },
  { title: 'Grafos: Teoria, Modelos, Algoritmos — Boaventura Netto', url: 'https://www.amazon.com.br/Grafos-Paulo-Oswaldo-Boaventura-Netto/dp/8521206801' },
  { title: 'Problemas Clássicos de Ciência da Computação com Python — David Kopec', url: 'https://www.amazon.com.br/Problemas-Cl%C3%A1ssicos-Ci%C3%AAncia-Computa%C3%A7%C3%A3o-Python/dp/8575228056' },
];
