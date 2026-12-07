import type { CourseModule } from './courseData';

export const OSSU_MODULES: CourseModule[] = [
  {
    id: 'ossu-mod-00',
    number: '00',
    shortTitle: 'Guia Inicial & Método',
    title: 'Guia Inicial — Ciência da Computação Autodidata (OSSU / UBL)',
    duration: '12 min',
    timestamp: 'Preparação • SBC & UFRGS',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'Uma formação completa equivalente ao Bacharelado em Ciência da Computação usando materiais abertos e gratuitos em Português do Brasil — com método de estudo, Git/GitHub e grafo de dependências.',
    quote: {
      text: 'Ser autodidata não é sobre aprender sozinho, nem sobre não estar vinculado a uma instituição, mas sobre ser responsável pelo próprio ensino — com disciplina, método e comunidade.',
      author: 'Universidade Brasileira Livre (OSSU Computer Science BR)',
    },
    heroDiagram: {
      src: '/diagrams/ossu/grafo-dependencias.png',
      alt: 'Grafo de dependências entre as 35 disciplinas obrigatórias de Ciência da Computação da UBL / OSSU BR',
      caption: 'Grafo oficial de dependências entre as disciplinas obrigatórias do currículo (Universidade-Livre / OSSU CS BR).',
    },
    sections: [
      {
        title: 'Diretrizes Curriculares e Critérios de Qualidade',
        paragraphs: [
          'O currículo da Universidade Brasileira Livre (UBL), espelhado em ossu/computer-science-br, não é um bootcamp de frameworks de mercado: ele foi projetado para quem deseja domínio profundo dos conceitos fundamentais da Ciência da Computação.',
          'A grade toma como base os Referenciais de Formação para os Cursos de Graduação em Computação da SBC (2017), as Diretrizes Curriculares da UFRGS e grades de universidades públicas brasileiras (USP, UNICAMP, UFABC, UFRN, UNIVESP).',
        ],
        bullets: [
          {
            label: '100% Gratuito para Estudar',
            text: 'Todo curso listado possui aulas abertas gratuitas (playlists no YouTube, cursos abertos ou auditoria no Coursera com opção de ajuda financeira).',
          },
          {
            label: 'Rigor Pedagógico',
            text: 'Cada disciplina conta com sequência didática estruturada e bibliografia recomendada clássica de graduação.',
          },
          {
            label: 'Respeito aos Pré-requisitos',
            text: 'Você pode adaptar a ordem ao seu ritmo, mas respeitar os pré-requisitos do grafo evita bloqueios nas etapas avançadas.',
          },
        ],
      },
      {
        title: 'Antes de Começar: Como Aprender + Git & GitHub',
        paragraphs: [
          'Antes de mergulhar em Circuitos Digitais ou Cálculo, vale dominar como seu cérebro consolida conceitos difíceis e como organizar seus códigos e resumos com controle de versão.',
        ],
        table: {
          headers: ['Categoria', 'Curso Recomendado', 'Foco Principal', 'Plataforma'],
          rows: [
            ['Técnicas de Estudo', 'Aprendendo a aprender', 'Memória, foco, procrastinação (legendado PT-BR)', 'Coursera'],
            ['Técnicas de Estudo', 'Como estudar do jeito certo', 'Gestão de tempo, técnica e revisão ativa', 'YouTube'],
            ['Versionamento', 'Git e Github para Iniciantes', 'Git, commits, branches e GitHub', 'YouTube'],
            ['Versionamento', 'Git e GitHub (Curso em Vídeo)', 'Fluxo prático de portfólio e colaboração', 'Curso em Vídeo'],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Integridade Acadêmica',
          text: 'Hospede seus exercícios e projetos no GitHub para demonstrar evolução, mas publique apenas o que as regras de cada curso permitem — nunca faça plágio.',
        },
      },
    ],
    quiz: {
      id: 'ossu-q0',
      question: 'Qual é o objetivo central do currículo OSSU Computer Science BR / UBL?',
      options: [
        'Ensinar apenas frameworks web da moda para vagas rápidas de curto prazo.',
        'Oferecer uma formação completa e gratuita em fundamentos de Ciência da Computação em PT-BR, baseada nas diretrizes da SBC e UFRGS.',
        'Substituir a leitura de livros e a prática de exercícios apenas por resumos curtos.',
      ],
      correctIndex: 1,
      explanation:
        'O currículo segue os referenciais da SBC e UFRGS com 7 etapas obrigatórias, bibliografias recomendadas e especializações, focado em fundamentos sólidos.',
    },
  },
  {
    id: 'ossu-mod-01',
    number: '01',
    shortTitle: '1ª Etapa — Bases',
    title: '1ª Etapa — Bases de Hardware, Matemática Discreta, Linguagens e Python I',
    duration: '14 min',
    timestamp: 'Etapa 1/7 • 5 disciplinas',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'As cinco disciplinas inaugurais sem pré-requisitos: da lógica booleana em circuitos digitais à programação em Python e geometria vetorial.',
    sections: [
      {
        title: 'Grade Curricular da 1ª Etapa',
        paragraphs: [
          'Nenhuma das cinco matérias da 1ª Etapa exige pré-requisitos formais. Elas podem ser cursadas em paralelo (como um semestre universitário) ou em sequência, abrindo caminho para Cálculo, Álgebra Linear, Estruturas de Dados e Arquitetura de Computadores.',
        ],
        table: {
          headers: ['Disciplina', 'O que Você Aprende', 'Pré-requisitos', 'Desbloqueia'],
          rows: [
            ['Circuitos Digitais', 'Binário, portas lógicas, Karnaugh, flip-flops e registradores', '—', 'Arquitetura de Computadores I'],
            ['Matemática Discreta', 'Lógica, indução, conjuntos, relações, combinatória', '—', 'Estruturas de Dados, Autômatos, Teoria dos Grafos'],
            ['Linguagens de Programação', 'Sintaxe, semântica, escopo, tipos e paradigmas', '—', 'Visão transversal de linguagens'],
            ['Intro à CC com Python I', 'Variáveis, laços, funções, depuração, listas (IME-USP)', '—', 'Python II, Lab POO I, Estruturas de Dados, Métodos Numéricos I'],
            ['Geometria Analítica', 'Vetores, produto escalar/vetorial, retas, planos e cônicas', '—', 'Cálculo I, Álgebra Linear I, Computação Gráfica'],
          ],
        },
      },
      {
        title: 'Bibliografia Fundamental da Etapa',
        paragraphs: [
          'Cada disciplina no repositório oficial traz um catálogo próprio de livros em extras/bibliography/. Os títulos principais desta etapa formam a base clássica de qualquer graduação:',
        ],
        bullets: [
          {
            label: 'Circuitos Digitais',
            text: 'Tocci, Widner & Moss (Sistemas Digitais, 12ª ed.); Tanenbaum (Organização Estruturada de Computadores, 6ª ed.); Floyd (Sistemas Digitais, 9ª ed.).',
          },
          {
            label: 'Matemática Discreta',
            text: 'Graham, Knuth & Patashnik (Matemática Concreta); Judith Gersting (Fundamentos Matemáticos para a CC, 7ª ed.); E. R. Scheinerman (Matemática Discreta).',
          },
          {
            label: 'Introdução à Programação & Linguagens',
            text: 'Allen B. Downey (Pense em Python, 2ª ed.); Van Roy & Haridi (Concepts, Techniques, and Models); Benjamin Pierce (Types and Programming Languages).',
          },
          {
            label: 'Geometria Analítica',
            text: 'Paulo Boulos & Ivan de Camargo (Geometria Analítica: Um Tratamento Vetorial); Caroli, Callioli & Feitosa (Matrizes, Vetores: Geometria Analítica).',
          },
        ],
      },
    ],
    quiz: {
      id: 'ossu-q1',
      question: 'Quais disciplinas da 1ª Etapa são pré-requisitos diretos para Estruturas de Dados na 2ª Etapa?',
      options: [
        'Circuitos Digitais e Geometria Analítica.',
        'Matemática Discreta e Introdução à Ciência da Computação com Python I.',
        'Linguagens de Programação e Circuitos Digitais.',
      ],
      correctIndex: 1,
      explanation:
        'Na grade da OSSU CS BR, Estruturas de Dados exige Matemática Discreta (lógica/indução/conjuntos) e Introdução à CC com Python I.',
    },
  },
  {
    id: 'ossu-mod-02',
    number: '02',
    shortTitle: '2ª Etapa — Cálculo & ED',
    title: '2ª Etapa — Cálculo I, Álgebra Linear I, Estruturas de Dados, Python II e POO',
    duration: '15 min',
    timestamp: 'Etapa 2/7 • 5 disciplinas',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'Consolidando o raciocínio contínuo e matricial ao lado da engenharia de estruturas de dados e orientação a objetos.',
    sections: [
      {
        title: 'Grade Curricular da 2ª Etapa',
        paragraphs: [
          'Com Geometria Analítica concluída, você destrava Cálculo I e Álgebra Linear I. Com Python I e Matemática Discreta, inicia Estruturas de Dados, Python II e Laboratório de POO I.',
        ],
        table: {
          headers: ['Disciplina', 'Tópicos Centrais', 'Pré-requisitos', 'Desbloqueia'],
          rows: [
            ['Cálculo I', 'Limites, derivadas, otimização e integrais iniciais', 'Geometria Analítica', 'Cálculo II, Probabilidade e Estatística, Métodos Numéricos I'],
            ['Álgebra Linear I', 'Sistemas lineares, matrizes, espaços vetoriais, autovalores', 'Geometria Analítica', 'Programação Matemática'],
            ['Estruturas de Dados', 'Listas, pilhas, filas, árvores, hash, heaps e complexidade', 'Matemática Discreta + Python I', 'Algoritmos em Grafos, IA, Compiladores'],
            ['Intro à CC com Python II', 'Matrizes, recursão, ordenação, busca e modularização', 'Intro Python I', 'Arquitetura II, Intro à Eng. de Software'],
            ['Lab. de POO I', 'Classes, encapsulamento, herança, polimorfismo e testes', 'Intro Python I', 'Base para projetos orientados a objetos'],
          ],
        },
      },
      {
        title: 'Por que Álgebra Linear e Estruturas de Dados são o divisor de águas?',
        paragraphs: [
          'Álgebra Linear fornece a linguagem geométrica e matricial por trás de gráficos 3D, otimização linear e redes neurais profundas. Já Estruturas de Dados transforma código funcional em código eficiente — permitindo raciocinar sobre tempo e memória antes de partir para Grafos e Análise de Algoritmos.',
        ],
        bullets: [
          {
            label: 'Leituras de Cálculo & Álgebra Linear',
            text: 'Stewart (Cálculo Vol. 1) e Guidorizzi (Vol. 1); Boldrini et al. (Álgebra Linear), Lipschutz (Schaum) e Serge Lang.',
          },
          {
            label: 'Leituras de Estruturas de Dados & POO',
            text: 'Cormen et al. (CLRS 4ª ed.), Markenzon & Szwarcfiter, Sedgewick & Wayne; Luciano Ramalho (Python Fluente 2ª ed.), Deitel e Robert C. Martin.',
          },
        ],
      },
    ],
    quiz: {
      id: 'ossu-q2',
      question: 'Qual combinação de disciplinas destrava simultaneamente Cálculo I e Álgebra Linear I?',
      options: [
        'Matemática Discreta',
        'Geometria Analítica',
        'Circuitos Digitais',
      ],
      correctIndex: 1,
      explanation:
        'Tanto Cálculo I quanto Álgebra Linear I possuem Geometria Analítica como pré-requisito direto na matriz curricular.',
    },
  },
  {
    id: 'ossu-mod-03',
    number: '03',
    shortTitle: '3ª Etapa — Grafos & Haskell',
    title: '3ª Etapa — Algoritmos em Grafos, Arquitetura I, Estatística, Cálculo II e Haskell',
    duration: '15 min',
    timestamp: 'Etapa 3/7 • 5 disciplinas',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'Mergulho no hardware (ISA/Assembly), modelagem probabilística, algoritmos em grafos e pensamento funcional puro.',
    sections: [
      {
        title: 'Grade Curricular da 3ª Etapa',
        paragraphs: [
          'Aqui você conecta os circuitos lógicos ao processador programável (Arquitetura I), aplica estruturas de dados a redes e dependências (Algoritmos em Grafos), formaliza incertezas (Probabilidade e Estatística) e exercita o paradigma funcional puro com Haskell.',
        ],
        table: {
          headers: ['Disciplina', 'Tópicos Centrais', 'Pré-requisitos', 'Desbloqueia'],
          rows: [
            ['Algoritmos em Grafos', 'BFS, DFS, ordenação topológica, Dijkstra, Bellman-Ford, MST', 'Estruturas de Dados', 'Análise de Algoritmos'],
            ['Arquitetura de Computadores I', 'ISA, Assembly, datapath, controle e ponto flutuante', 'Circuitos Digitais', 'Arquitetura de Computadores II'],
            ['Probabilidade e Estatística', 'Bayes, variáveis aleatórias, distribuições e inferência', 'Cálculo I', 'Inteligência Artificial'],
            ['Cálculo II', 'Integrais avançadas, séries de Taylor e sequências', 'Cálculo I', 'Cálculo III'],
            ['Programação Funcional em Haskell', 'Imutabilidade, alta ordem, tipos algébricos, lazy eval e mônadas', '—', 'Domínio de paradigma funcional'],
          ],
        },
      },
      {
        title: 'Destaques Bibliográficos (Incluindo Obras Abertas)',
        paragraphs: [
          'A bibliografia de Programação Funcional inclui obras clássicas disponíveis legalmente online em versão aberta:',
        ],
        bullets: [
          {
            label: 'Aprender Haskell será um Grande Bem para Você',
            text: 'Miran Lipovača — tradução aberta em PT-BR disponível online em haskell.tailorfontela.com.br.',
          },
          {
            label: 'SICP & Cálculo Lambda',
            text: 'Abelson & Sussman (Structure and Interpretation of Computer Programs, MIT) e Greg Michaelson (Lambda Calculus).',
          },
          {
            label: 'Grafos, Arquitetura e Estatística',
            text: 'Dasgupta/Papadimitriou/Vazirani (Algoritmos); Patterson & Hennessy + Stallings + Tanenbaum; Montgomery & Runger + Morettin & Bussab.',
          },
        ],
      },
    ],
    quiz: {
      id: 'ossu-q3',
      question: 'Qual disciplina da 3ª Etapa é pré-requisito para Inteligência Artificial na 6ª Etapa?',
      options: [
        'Programação Funcional em Haskell',
        'Probabilidade e Estatística (junto com Estruturas de Dados)',
        'Cálculo II',
      ],
      correctIndex: 1,
      explanation:
        'Inteligência Artificial exige Estruturas de Dados (2ª Etapa) e Probabilidade e Estatística (3ª Etapa).',
    },
  },
  {
    id: 'ossu-mod-04',
    number: '04',
    shortTitle: '4ª Etapa — Algoritmos & BD',
    title: '4ª Etapa — Análise de Algoritmos, Métodos Numéricos I, Banco de Dados, Arquitetura II e Prolog',
    duration: '16 min',
    timestamp: 'Etapa 4/7 • 5 disciplinas',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'Rigor assintótico, computação numérica, modelagem relacional ACID, pipeline/cache de CPU e programação lógica.',
    sections: [
      {
        title: 'Grade Curricular da 4ª Etapa',
        paragraphs: [
          'Nesta etapa você consolida as bases de engenharia de dados (Banco de Dados), engenharia de baixo nível (Arquitetura II com pipeline, cache e memória virtual) e teoria algorítmica (Análise de Algoritmos).',
        ],
        table: {
          headers: ['Disciplina', 'Tópicos Centrais', 'Pré-requisitos', 'Desbloqueia'],
          rows: [
            ['Análise de Algoritmos', 'Assintótica, recorrências, PD, gulosos e NP-Completude', 'Algoritmos em Grafos', 'Algoritmos Aproximativos / Probabilísticos'],
            ['Métodos Numéricos I', 'Erros numéricos, zeros de funções, interpolação e integração', 'Intro Python I + Cálculo I', 'Computação científica'],
            ['Banco de Dados', 'Modelo ER, álgebra relacional, SQL, normalização, B-Trees e ACID', '—', 'Base para sistemas e backend'],
            ['Arquitetura de Computadores II', 'Pipeline, predição de desvio, cache, memória virtual e multicore', 'Intro Python II + Arquitetura I', 'Sistemas Operacionais, Computação Quântica'],
            ['Programação Lógica', 'Cláusulas de Horn, unificação, backtracking e Prolog', '—', 'Domínio do paradigma lógico'],
          ],
        },
      },
      {
        title: 'Leituras Recomendadas da 4ª Etapa',
        paragraphs: [
          'Destaques clássicos da literatura adotados nas melhores universidades brasileiras:',
        ],
        bullets: [
          {
            label: 'Banco de Dados',
            text: 'Silberschatz, Korth & Sudarshan (7ª ed.); Elmasri & Navathe (7ª ed.); Raghu Ramakrishnan (3ª ed.).',
          },
          {
            label: 'Análise de Algoritmos',
            text: 'Dasgupta, Papadimitriou & Vazirani (Algoritmos); Cormen et al. (4ª ed.); Jeff Edmonds (Como Pensar Sobre Algoritmos).',
          },
          {
            label: 'Métodos Numéricos & Prolog',
            text: 'Chapra & Canale (7ª ed.); Ruggiero & Lopes; Blackburn, Bos & Striegnitz (Aprenda PROLOG Já!) e Maria do Carmo Nicoletti.',
          },
        ],
      },
    ],
    quiz: {
      id: 'ossu-q4',
      question: 'Quais são os dois pré-requisitos de Arquitetura de Computadores II na 4ª Etapa?',
      options: [
        'Cálculo I e Matemática Discreta.',
        'Introdução à CC com Python II e Arquitetura de Computadores I.',
        'Banco de Dados e Programação Lógica.',
      ],
      correctIndex: 1,
      explanation:
        'Na matriz oficial, Arquitetura de Computadores II exige Introdução à CC com Python II e Arquitetura de Computadores I.',
    },
  },
  {
    id: 'ossu-mod-05',
    number: '05',
    shortTitle: '5ª Etapa — Redes, SO & ES',
    title: '5ª Etapa — Redes, Engenharia de Software, Sistemas Operacionais, Otimização e Computação Gráfica',
    duration: '16 min',
    timestamp: 'Etapa 5/7 • 5 disciplinas',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'O coração dos sistemas modernos: pilha TCP/IP, kernel de sistemas operacionais, engenharia de software, pesquisa operacional e gráficos.',
    sections: [
      {
        title: 'Grade Curricular da 5ª Etapa',
        paragraphs: [
          'Sistemas Operacionais e Redes de Computadores formam a base direta de Sistemas Distribuídos e infraestrutura moderna (inclusive dialogando com as trilhas de System Design desta plataforma).',
        ],
        table: {
          headers: ['Disciplina', 'Tópicos Centrais', 'Pré-requisitos', 'Desbloqueia'],
          rows: [
            ['Redes de Computadores', 'HTTP, DNS, TCP/UDP, IP, roteamento, NAT e enlace', '—', 'Sistemas Distribuídos'],
            ['Intro à Engenharia de Software', 'Requisitos, UML, arquitetura, testes, qualidade e processo', 'Intro Python II', 'Engenharia de sistemas em equipe'],
            ['Sistemas Operacionais', 'Processos, threads, escalonamento, deadlocks, memória virtual e FS', 'Arquitetura II', 'Base de sistemas e containers'],
            ['Programação Matemática', 'Modelagem linear, Simplex, dualidade e otimização inteira', 'Álgebra Linear I', 'Pesquisa Operacional'],
            ['Fundamentos de Comp. Gráfica', 'Transformações homogêneas, projeções, rasterização e iluminação', 'Geometria Analítica', 'Visão Computacional, Processamento de Imagens'],
          ],
        },
      },
      {
        title: 'Leituras Recomendadas da 5ª Etapa',
        paragraphs: [
          'Referências obrigatórias de redes, SO e engenharia de software:',
        ],
        bullets: [
          {
            label: 'Redes & Sistemas Operacionais',
            text: 'Kurose & Ross (Abordagem Top-Down, 8ª ed.) e Tanenbaum (Redes, 6ª ed.); Tanenbaum (Sistemas Operacionais Modernos, 5ª ed.) e Silberschatz (9ª ed.).',
          },
          {
            label: 'Engenharia de Software',
            text: 'Ian Sommerville (10ª ed.), Roger Pressman (9ª ed.) e Wilson de Pádua Filho (Vol. 1 e 2).',
          },
          {
            label: 'Otimização & Gráfica',
            text: 'Hillier & Lieberman (Pesquisa Operacional); Luiz Velho & Jonas Gomes (Fundamentos de Computação Gráfica, IMPA) e Hughes et al.',
          },
        ],
      },
    ],
    quiz: {
      id: 'ossu-q5',
      question: 'Qual disciplina da 5ª Etapa desbloqueia Sistemas Distribuídos na 6ª Etapa?',
      options: [
        'Programação Matemática',
        'Redes de Computadores',
        'Fundamentos de Computação Gráfica',
      ],
      correctIndex: 1,
      explanation:
        'Sistemas Distribuídos (6ª Etapa) tem Redes de Computadores (5ª Etapa) como pré-requisito direto.',
    },
  },
  {
    id: 'ossu-mod-06',
    number: '06',
    shortTitle: '6ª Etapa — IA & Distribuídos',
    title: '6ª Etapa — Linguagens Formais, IA, Sistemas Distribuídos, Teoria dos Grafos e Cálculo III',
    duration: '16 min',
    timestamp: 'Etapa 6/7 • 5 disciplinas',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'Formalização matemática das linguagens, inteligência artificial clássica, computação distribuída, teoria pura de grafos e cálculo multivariável.',
    sections: [
      {
        title: 'Grade Curricular da 6ª Etapa',
        paragraphs: [
          'A 6ª Etapa aprofunda tanto o lado teórico (Autômatos e Teoria dos Grafos) quanto os grandes sistemas contemporâneos (Inteligência Artificial e Sistemas Distribuídos).',
        ],
        table: {
          headers: ['Disciplina', 'Tópicos Centrais', 'Pré-requisitos', 'Desbloqueia'],
          rows: [
            ['Linguagens Formais e Autômatos', 'AFD, AFN, regex, gramáticas livres de contexto e autômatos de pilha', 'Matemática Discreta', 'Teoria da Computação'],
            ['Inteligência Artificial', 'Busca heurística, inferência, aprendizado de máquina clássico', 'Estruturas de Dados + Prob. e Estatística', 'Deep Learning'],
            ['Sistemas Distribuídos', 'Relógios lógicos, consenso, replicação, RPCs e tolerância a falhas', 'Redes de Computadores', 'Arquitetura distribuída'],
            ['Teoria dos Grafos', 'Provas estruturais, conectividade, emparelhamentos, coloração e fluxos', 'Matemática Discreta', 'Compiladores'],
            ['Cálculo III', 'Derivadas parciais, gradiente, Lagrange e integrais múltiplas', 'Cálculo II', 'Computação Quântica'],
          ],
        },
      },
      {
        title: 'Conexão com System Design e Engenharia Moderna',
        paragraphs: [
          'Sistemas Distribuídos (Prof. Emílio Francesquini / UFABC) apresenta os fundamentos acadêmicos por trás de conceitos vistos nas trilhas de System Design: tempo lógico de Lamport, consistência eventual vs forte, Paxos/Raft e replicação.',
        ],
        bullets: [
          {
            label: 'Sistemas Distribuídos & IA',
            text: 'Coulouris et al. (5ª ed.) e Tanenbaum & Van Steen; André Ponce de Leon et al. (IA: Uma Abordagem de ML, 2021), Luger e Coppin.',
          },
          {
            label: 'Autômatos, Grafos & Cálculo III',
            text: 'Paulo Blauth Menezes (6ª ed.); Douglas West, Reinhard Diestel e Bondy & Murty; Guidorizzi (Vol. 3).',
          },
        ],
      },
    ],
    quiz: {
      id: 'ossu-q6',
      question: 'Quais disciplinas da 6ª Etapa preparam diretamente para Teoria da Computação e Deep Learning na 7ª Etapa?',
      options: [
        'Cálculo III e Sistemas Distribuídos.',
        'Linguagens Formais e Autômatos (para Teoria) e Inteligência Artificial (para Deep Learning).',
        'Teoria dos Grafos e Cálculo III.',
      ],
      correctIndex: 1,
      explanation:
        'Linguagens Formais e Autômatos destrava Teoria da Computação, enquanto Inteligência Artificial destrava Deep Learning.',
    },
  },
  {
    id: 'ossu-mod-07',
    number: '07',
    shortTitle: '7ª Etapa — Síntese Final',
    title: '7ª Etapa — Teoria da Computação, Deep Learning, Compiladores, Computação Quântica e Pesquisa',
    duration: '15 min',
    timestamp: 'Etapa 7/7 • 5 disciplinas',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'O fechamento do núcleo obrigatório: os limites do que é computável, construção de compiladores, redes neurais profundas, qubits e metodologia científica.',
    sections: [
      {
        title: 'Grade Curricular da 7ª Etapa',
        paragraphs: [
          'Ao finalizar estas cinco disciplinas você completa as 35 matérias obrigatórias do bacharelado em Ciência da Computação.',
        ],
        table: {
          headers: ['Disciplina', 'Tópicos Centrais', 'Pré-requisitos', 'Referência Clássica'],
          rows: [
            ['Teoria da Computação', 'Máquinas de Turing, decidibilidade, Problema da Parada, P vs NP', 'Linguagens Formais e Autômatos', 'Michael Sipser'],
            ['Deep Learning', 'MLPs, backpropagation, CNNs, RNNs, atenção e regularização', 'Inteligência Artificial', 'Goodfellow, Bengio & Courville'],
            ['Compiladores', 'Léxica, sintática (LL/LR), semântica, código intermediário e otimização', 'Estruturas de Dados + Teoria dos Grafos', 'Livro do Dragão (Aho et al.)'],
            ['Computação Quântica', 'Qubits, superposição, portas unitárias, Grover e Shor', 'Cálculo III + Arquitetura II', 'Nielsen & Chuang'],
            ['Metodologia da Pesquisa', 'Método científico, revisão bibliográfica e redação acadêmica', '—', 'Wazlawick & Volpato'],
          ],
        },
      },
      {
        title: 'Por que Compiladores e Teoria da Computação coroam o curso?',
        paragraphs: [
          'Compiladores reúne praticamente tudo que você aprendeu: autômatos finitos (léxica), gramáticas livres de contexto (parsing), estruturas de dados e grafos (AST, grafo de fluxo de controle, alocação de registradores por coloração) e arquitetura de computadores (geração de código). Já Teoria da Computação responde o que nenhuma máquina pode resolver.',
        ],
      },
    ],
    quiz: {
      id: 'ossu-q7',
      question: 'Qual combinação de pré-requisitos habilita a disciplina de Compiladores na 7ª Etapa?',
      options: [
        'Cálculo III e Arquitetura de Computadores II.',
        'Estruturas de Dados e Teoria dos Grafos.',
        'Banco de Dados e Sistemas Operacionais.',
      ],
      correctIndex: 1,
      explanation:
        'Na grade da OSSU CS BR / UBL, Compiladores lista Estruturas de Dados e Teoria dos Grafos como pré-requisitos.',
    },
  },
  {
    id: 'ossu-mod-08',
    number: '08',
    shortTitle: 'Especializações & Extras',
    title: 'Especializações de Carreira, Eletivas, Cursos Extras e Próximos Passos',
    duration: '12 min',
    timestamp: 'Pós-Núcleo • 8 Trilhas',
    sourceLabel: 'OSSU CS BR • UBL',
    lead: 'Escolha uma especialização aplicada, explore eletivas e ferramentas essenciais e transforme seu aprendizado em portfólio público.',
    sections: [
      {
        title: 'As 8 Especializações da Universidade Brasileira Livre',
        paragraphs: [
          'Após a formação generalista das 7 etapas, a UBL organiza trilhas de especialização prática. Seis delas já possuem grades detalhadas de cursos gratuitos e duas (DBA e Mobile) estão em construção pela comunidade.',
        ],
        table: {
          headers: ['Especialização', 'Status', 'Principais Tópicos / Cursos'],
          rows: [
            ['Computação Gráfica', 'Ativa (9 cursos)', 'Pixar in a Box, Álgebra Linear visual, Julia, Ray Tracing, Processamento de Imagens, C++, OpenGL 3D'],
            ['Embarcados', 'Ativa (14 cursos)', 'Microeletrônica, C moderno, Makefile, Eletrônica, AVR-C, Assembly ATMega328, FreeRTOS, MQTT, LoRaWAN, FPGA'],
            ['Desenvolvimento Web', 'Ativa (12+ cursos)', 'HTML5/CSS3, JS ES6, Debugging, SASS, Node.js/Express, ESLint/Prettier, REST APIs, React, TypeScript'],
            ['Ciência de Dados', 'Ativa (8 cursos)', 'Data Scientist Toolbox, R, Estatística Descritiva/Computacional, Limpeza e Análise Exploratória'],
            ['CyberSecurity', 'Ativa (18 cursos)', 'CS50 Cybersecurity, OWASP, Pentest, Forense, SIEM, SAST/DAST/IAST/RASP, LGPD, Criptografia, Eng. Reversa'],
            ['DevOps', 'Ativa (14 cursos)', 'Linux LPIC-1, Bash, Shell Scripting, DevOps/Cloud Essentials, Vagrant, Docker, Kubernetes, Gitflow, CI/CD'],
            ['Database Administrator (DBA)', 'Em construção', 'Administração de SGBDs, otimização de queries, segurança de dados e Big Data'],
            ['Desenvolvimento Mobile', 'Em construção', 'iOS, Android, aplicativos comerciais e jogos mobile'],
          ],
        },
      },
      {
        title: 'Eletivas, Cursos Extras e Tecnologias Pós-Bacharelado',
        paragraphs: [
          'Além das especializações, o repositório mantém quatro eletivas (Visão Computacional, Processamento de Imagens, Algoritmos Aproximativos e Algoritmos Probabilísticos), cursos extras como "O Semestre que Falta na Sua Faculdade" (missing-semester-pt) e LaTeX, além de recomendações de linguagens modernas para expandir sua visão de engenharia.',
        ],
        bullets: [
          {
            label: 'Cursos Extras (extras/courses.md)',
            text: 'Programação Linear, Desenvolvimento Orientado a Tipos (Haskell), Engenharia Reversa do Zero, Missing Semester PT-BR, LaTeX e Pensamento Crítico.',
          },
          {
            label: 'Linguagens Pós-Currículo',
            text: 'Modelo de Atores (Elixir / Scala), Segurança de Memória sem GC (Rust — borrowing & lifetimes) e Inferência Estática de Tipos (OCaml).',
          },
          {
            label: 'Portfólio no GitHub',
            text: 'Publique soluções de exercícios das bibliografias e projetos práticos das especializações — documentando escolhas, testes e benchmarks.',
          },
        ],
      },
    ],
    quiz: {
      id: 'ossu-q8',
      question: 'Na filosofia da OSSU CS BR / UBL, qual é a melhor forma de comprovar seu domínio após concluir o currículo?',
      options: [
        'Apenas assistir às playlists sem escrever código ou resolver exercícios.',
        'Resolver os exercícios das leituras, construir projetos práticos e publicar seu código e notas no GitHub (respeitando regras antiplágio).',
        'Pagar por todos os certificados possíveis antes de fazer qualquer projeto.',
      ],
      correctIndex: 1,
      explanation:
        'A UBL não emite diplomas: a demonstração real de evolução ocorre via resolução de exercícios, projetos práticos publicados no GitHub e participação técnica na comunidade.',
    },
  },
];
