import type { CourseModule } from './courseData';

/*
 * Trilha 10 — Playbook de Habilidades em IA (PT-BR).
 * Baseada no guia oficial do Google Cloud:
 * "The AI skills playbook — Your guide to building an AI-ready workforce."
 * Texto didático próprio em Português do Brasil, com dados de pesquisa citados na fonte,
 * diagramas SVG, laboratório interativo de prontidão e catálogo completo dos 10 cursos.
 */

const FONTE = 'Google Cloud · AI Skills Playbook';

export interface PlaybookCourse {
  id: string;
  stepNumber: '01' | '02' | '03' | '04' | '05';
  stepTitle: string;
  title: string;
  topics: string[];
  description: string;
  outcome: string;
  audience: 'Liderança' | 'Negócios & Workspace' | 'Segurança & Governança' | 'Builders & Devs' | 'Dados & Analytics';
  format: string;
  url: string;
}

export interface PlaybookBenchmark {
  stat: string;
  label: string;
  source: string;
  step: string;
  implication: string;
}

export interface PlaybookChecklistItem {
  id: string;
  step: '01' | '02' | '03' | '04' | '05';
  keyword: string;
  title: string;
  description: string;
}

export const AI_SKILLS_BENCHMARKS: PlaybookBenchmark[] = [
  {
    stat: '82%',
    label: 'dos tomadores de decisão concordam que recursos técnicos de aprendizagem ajudam a organização a ficar à frente em IA',
    source: 'Google/Ipsos, Cloud Learning Services Market Pulse (Sep–Nov 2024, n=902)',
    step: 'Visão Geral',
    implication: 'Capacitação em IA não é despesa acessória de RH: é alavanca direta de vantagem competitiva.',
  },
  {
    stat: '48%',
    label: 'dos colaboradores apontam treinamento como fator nº 1 para adoção de IA generativa, mas quase metade relata suporte moderado ou baixo',
    source: 'McKinsey (2025), Superagency in the workplace',
    step: 'Passo 01 · Baseline',
    implication: 'Sem diagnóstico de lacunas e patrocínio real, ferramentas de IA compradas ficam subutilizadas.',
  },
  {
    stat: '75%',
    label: 'dos profissionais práticos preferem aprendizado hands-on (mão na massa) quando o tema é IA',
    source: 'Google/Ipsos, Market Pulse (n=902 profissionais; n=417 interessados em IA)',
    step: 'Passo 02 · Fluxo de Trabalho',
    implication: 'Palestras abstratas não geram hábito; é preciso treinar dentro das ferramentas do dia a dia.',
  },
  {
    stat: '72%',
    label: 'dos profissionais têm interesse em recursos preparados por especialistas da indústria para aprender IA',
    source: 'Google/Ipsos, Market Pulse (n=457 interessados / n=902)',
    step: 'Passo 03 · Confiança',
    implication: 'Curadoria confiável e princípios claros de IA Responsável dão segurança para experimentar.',
  },
  {
    stat: '66%',
    label: 'dos profissionais recorrem a plataformas sociais como o YouTube para aprender sobre nuvem e IA',
    source: 'Google/Ipsos, Market Pulse (n=902 profissionais; n=1.350 estudantes)',
    step: 'Passo 04 · Flexibilidade',
    implication: 'O programa corporativo precisa incluir microaulas de ~10 min e formatos sob demanda, além de prática.',
  },
  {
    stat: '88%',
    label: 'dos líderes concordam que uma certificação relevante faz o candidato se destacar',
    source: 'Google/Ipsos, Market Pulse (n=902 tomadores de decisão)',
    step: 'Passo 05 · Marcos',
    implication: 'Badges, certificações e reconhecimento visível mantêm o engajamento contínuo da equipe.',
  },
];

export const AI_SKILLS_COURSES: PlaybookCourse[] = [
  {
    id: 'course-01-assess',
    stepNumber: '01',
    stepTitle: 'Estabelecer linha de base',
    title: 'Unleash Team Potential: Assess Learning Needs Using Gen AI',
    topics: ['Data insights', 'Avaliação educacional', 'Processamento de linguagem natural', 'Prática baseada em evidências'],
    description:
      'Orientação prática para usar IA generativa na avaliação de competências, apoio ao desenvolvimento de carreira e fechamento de lacunas de habilidades.',
    outcome: 'Course completion badge',
    audience: 'Liderança',
    format: 'Curso guiado',
    url: 'https://www.cloudskillsboost.google/course_templates/1178',
  },
  {
    id: 'course-01-intro-genai',
    stepNumber: '01',
    stepTitle: 'Estabelecer linha de base',
    title: 'Introduction to Gen AI (Trilha)',
    topics: ['IA Generativa', 'Large Language Models', 'IA Responsável', 'Prompt tuning'],
    description:
      'Série introdutória que explora conceitos centrais de IA generativa, aplicações reais de LLMs, técnicas de ajuste de prompt e princípios de IA responsável.',
    outcome: '5x course completion badges',
    audience: 'Liderança',
    format: 'Trilha de 5 cursos',
    url: 'https://www.cloudskillsboost.google/paths/118',
  },
  {
    id: 'course-02-workspace',
    stepNumber: '02',
    stepTitle: 'IA onde o time trabalha',
    title: 'Introduction to Gemini for Google Workspace',
    topics: ['IA Generativa', 'Gemini no Google Workspace', 'Produtividade em e-mails e relatórios'],
    description:
      'Explora os recursos do Gemini integrados ao Gmail, Docs, Sheets e Slides para acelerar tarefas cotidianas e entregar ganhos rápidos.',
    outcome: 'Course completion badge',
    audience: 'Negócios & Workspace',
    format: 'Curso prático',
    url: 'https://www.cloudskillsboost.google/paths/249/course_templates/888',
  },
  {
    id: 'course-02-notebooklm',
    stepNumber: '02',
    stepTitle: 'IA onde o time trabalha',
    title: 'AI Boost Bites: NotebookLM for Competitive Edge',
    topics: ['Extração de insights com NotebookLM', 'Síntese de fontes públicas e internas'],
    description:
      'Demonstra como usar o NotebookLM para reunir e analisar informações públicas, cruzar com documentos internos e extrair inteligência competitiva.',
    outcome: 'Course completion badge',
    audience: 'Negócios & Workspace',
    format: 'Microlearning (vídeo)',
    url: 'https://www.cloudskillsboost.google/paths/2480/course_templates/1352',
  },
  {
    id: 'course-03-responsible',
    stepNumber: '03',
    stepTitle: 'Framework de confiança',
    title: 'Introduction to Responsible AI',
    topics: ['Pensamento estratégico', 'Governança corporativa', 'Segurança de IA', 'Responsabilidade ética'],
    description:
      'Microlearning introdutório que explica o que é IA Responsável, por que ela importa para o negócio e como o Google a implementa em seus produtos.',
    outcome: 'Course completion badge',
    audience: 'Segurança & Governança',
    format: 'Microlearning',
    url: 'https://www.cloudskillsboost.google/course_templates/554',
  },
  {
    id: 'course-03-security',
    stepNumber: '03',
    stepTitle: 'Framework de confiança',
    title: 'Introduction to Security in the World of AI',
    topics: ['Segurança de IA', 'Framework de IA segura', 'Proteção de dados sensíveis', 'Conformidade'],
    description:
      'Capacita líderes de segurança e proteção de dados a identificar riscos específicos de IA, proteger dados sensíveis e construir infraestrutura resiliente.',
    outcome: 'Course completion badge',
    audience: 'Segurança & Governança',
    format: 'Curso estratégico',
    url: 'https://www.cloudskillsboost.google/course_templates/1146',
  },
  {
    id: 'course-04-boost-bites',
    stepNumber: '04',
    stepTitle: 'Aprendizado flexível',
    title: 'AI Boost Bites: Your Edge in the AI-Powered World',
    topics: ['Aplicação no dia a dia', 'Casos de uso', 'Gemini, Workspace, NotebookLM e AI Studio'],
    description:
      'Sessões de 10 minutos mostrando como especialistas do Google usam ferramentas de IA na criação de conteúdo, inteligência de mercado e desafios reais.',
    outcome: 'Domínio prático dos recursos de IA do Google',
    audience: 'Negócios & Workspace',
    format: 'Pílulas de 10 min',
    url: 'https://www.cloudskillsboost.google/paths/2480',
  },
  {
    id: 'course-04-aistudio',
    stepNumber: '04',
    stepTitle: 'Aprendizado flexível',
    title: 'Develop AI-Powered Prototypes in Google AI Studio',
    topics: ['Prompting', 'IA multimodal (imagem e vídeo)', 'Prototipagem', 'Uso de chaves de API'],
    description:
      'Ensina a escrever prompts eficazes, usar recursos multimodais, prototipar aplicações funcionais a partir de templates e implantar soluções via API.',
    outcome: 'Course completion badge',
    audience: 'Builders & Devs',
    format: 'Hands-on lab',
    url: 'https://www.cloudskillsboost.google/course_templates/1426',
  },
  {
    id: 'course-05-leader',
    stepNumber: '05',
    stepTitle: 'Celebrar marcos',
    title: 'Generative AI Leader',
    topics: ['Integração de sistemas', 'Gestão de dados', 'Google Cloud', 'DevOps', 'Melhoria contínua'],
    description:
      'Coleção curada sob demanda que leva o aluno da visão geral de IA generativa até a liderança de transformação organizacional com Google Cloud.',
    outcome: '5x course completion badges + preparo para certificação',
    audience: 'Liderança',
    format: 'Trilha de certificação',
    url: 'https://www.cloudskillsboost.google/paths/1951',
  },
  {
    id: 'course-05-analytics',
    stepNumber: '05',
    stepTitle: 'Celebrar marcos',
    title: 'Google Data Analytics Certificate',
    topics: ['Tipos e estruturas de dados', 'Análise e visualização', 'Data storytelling', 'Programação R', 'IA'],
    description:
      'Programa fundacional flexível para analisar e visualizar dados, aplicar IA para agilizar fluxos analíticos e apoiar decisões organizacionais.',
    outcome: 'Certificado profissional',
    audience: 'Dados & Analytics',
    format: 'Certificado completo',
    url: 'https://grow.google/certificates/data-analytics/',
  },
];

export const AI_SKILLS_CHECKLIST: PlaybookChecklistItem[] = [
  {
    id: 'rem-buyin',
    step: '01',
    keyword: 'Buy-in',
    title: 'Garantir patrocínio executivo',
    description: 'Alinhar a liderança ao propósito de negócio antes de distribuir licenças ou cursos.',
  },
  {
    id: 'rem-impact',
    step: '01',
    keyword: 'Impact',
    title: 'Definir objetivos e resultados-chave mensuráveis',
    description: 'Estabelecer métricas claras (ex.: horas economizadas, tempo de resolução, qualidade).',
  },
  {
    id: 'rem-pilot',
    step: '02',
    keyword: 'Pilot',
    title: 'Escolher pilotos ligados a objetivos de longo prazo',
    description: 'Começar por fluxos reais que entreguem vitórias rápidas sem virar projeto isolado.',
  },
  {
    id: 'rem-guide',
    step: '02',
    keyword: 'Guide',
    title: 'Fornecer guias de boas práticas',
    description: 'Publicar playbooks internos e exemplos de prompts por área para acelerar a adoção.',
  },
  {
    id: 'rem-data',
    step: '03',
    keyword: 'Data',
    title: 'Garantir dados seguros e acessíveis às equipes certas',
    description: 'Evitar tanto vazamento de dados sensíveis quanto bloqueios excessivos que impedem o uso.',
  },
  {
    id: 'rem-resp',
    step: '03',
    keyword: 'Responsibility',
    title: 'Definir diretrizes claras de governança desde o início',
    description: 'Dar confiança para experimentar com regras transparentes de uso, revisão e ética.',
  },
  {
    id: 'rem-handson',
    step: '04',
    keyword: 'Hands-on',
    title: 'Priorizar experiências práticas',
    description: 'Fazer o tempo de estudo valer a pena com laboratórios reais e casos do trabalho diário.',
  },
  {
    id: 'rem-bitesized',
    step: '04',
    keyword: 'Bite-sized',
    title: 'Oferecer cursos curtos e diretos ao ponto',
    description: 'Disponibilizar pílulas de ~10 minutos que explicam conceitos rapidamente entre tarefas.',
  },
  {
    id: 'rem-recognition',
    step: '05',
    keyword: 'Recognition',
    title: 'Reconhecer e recompensar quem desenvolve novas habilidades',
    description: 'Transformar marcos de aprendizado em conquistas de carreira e visibilidade interna.',
  },
  {
    id: 'rem-play',
    step: '05',
    keyword: 'Play',
    title: 'Tornar o aprendizado divertido com gamificação e rankings',
    description: 'Usar skill badges, desafios entre equipes e leaderboards para sustentar o ritmo.',
  },
];

export const AI_SKILLS_MODULES: CourseModule[] = [
  {
    id: 'ais-01',
    number: '01',
    shortTitle: 'Estratégia e Panorama',
    title: 'Capacitação em IA como Estratégia Central de Negócio',
    duration: '8 min',
    timestamp: 'Páginas 1–4 · Visão Geral',
    sourceLabel: FONTE,
    lead: 'Para líderes de negócio hoje, capacitar equipes em IA deixou de ser apenas uma iniciativa de treinamento — tornou-se uma estratégia central para inovar, automatizar tarefas repetitivas e trabalhar lado a lado com a inteligência artificial.',
    quote: {
      text: 'A nuvem e a tecnologia evoluem rápido demais… A vida útil de uma tecnologia é de três anos, então você precisa estar sempre atualizado e aprender coisas novas.',
      author: 'Cientista de dados (Reino Unido), indústria com 1.000–4.999 pessoas — Google/Ipsos Market Pulse',
    },
    diagram: 'ais-roadmap',
    sections: [
      {
        title: 'Por que boas intenções não constroem habilidades',
        paragraphs: [
          'O playbook do Google Cloud começa com uma constatação direta: à medida que a IA avança, o desafio das empresas não é apenas "se adaptar", mas descobrir novas formas de os colaboradores inovarem, eliminarem trabalho repetitivo e atuarem em parceria com agentes e modelos.',
          'Segundo a pesquisa Google/Ipsos Cloud Learning Services Market Pulse (set.–nov. 2024, com 902 tomadores de decisão em 9 países, incluindo o Brasil), 82% dos líderes concordam que recursos técnicos de aprendizagem ajudam a organização a se manter à frente em IA. Além disso, como lembra o depoimento citado no guia, o ciclo de renovação tecnológica gira em torno de três anos: quem para de aprender fica obsoleto no mesmo ciclo de um contrato de software.',
        ],
        table: {
          headers: ['Abordagem reativa (comum)', 'Abordagem estratégica (Playbook)'],
          rows: [
            ['Comprar licenças de IA e esperar adoção espontânea', 'Mapear linha de base e priorizar papéis críticos'],
            ['Treinamento genérico, isolado do fluxo de trabalho', 'Inserir IA nas ferramentas usadas todos os dias'],
            ['Proibir uso por medo de vazamentos ou falta de regras', 'Criar framework de confiança e governança clara'],
            ['Apenas cursos longos e teóricos', 'Combinar pílulas de 10 min, prática hands-on e badges'],
          ],
        },
      },
      {
        title: 'Os 5 passos do Playbook de Habilidades em IA',
        paragraphs: [
          'Boas intenções não criam competência — uma estratégia clara cria. O guia organiza a jornada de transformação em cinco passos sequenciais e complementares:',
        ],
        bullets: [
          {
            label: 'Passo 01 · Establish your AI baseline',
            text: 'Descobrir onde a equipe está hoje antes de investir, conectando ambição de IA às metas do negócio e definindo métricas de sucesso.',
          },
          {
            label: 'Passo 02 · Put AI where your team already works',
            text: 'Levar a IA para e-mails, documentos, atendimento e IDEs para gerar vitórias rápidas sem obrigar o time a mudar de hábito à força.',
          },
          {
            label: 'Passo 03 · Build a framework for trust',
            text: 'Estabelecer diretrizes de IA Responsável e segurança de dados para que as equipes tenham confiança para experimentar.',
          },
          {
            label: 'Passo 04 · Offer flexible learning',
            text: 'Respeitar ritmos diferentes: sessões dedicadas, pílulas de 10 minutos entre tarefas e laboratórios hands-on.',
          },
          {
            label: 'Passo 05 · Celebrate every learning milestone',
            text: 'Validar competências com badges, certificações, reconhecimento interno e gamificação.',
          },
        ],
        callout: {
          tone: 'ok',
          title: 'Ideia-chave deste módulo',
          text: 'O sucesso de um programa de IA se mede por adoção real e impacto no trabalho diário — não por quantas pessoas assistiram a uma palestra inaugural.',
        },
      },
    ],
    quiz: {
      id: 'ais-q1',
      question:
        'De acordo com o playbook do Google Cloud e a pesquisa Google/Ipsos citada no início do guia, por que a capacitação contínua em IA é tratada como estratégia de negócio?',
      options: [
        'Porque 82% dos tomadores de decisão concordam que recursos técnicos de aprendizagem mantêm a organização à frente, diante de um ciclo tecnológico de cerca de três anos.',
        'Porque basta distribuir assinaturas de IA para que 100% dos colaboradores automatizem seus processos sozinhos.',
        'Porque o treinamento deve substituir todas as políticas de segurança e governança da empresa.',
      ],
      correctIndex: 0,
      explanation:
        'O playbook destaca que 82% dos tomadores de decisão reconhecem o papel dos recursos técnicos de aprendizagem para liderar em IA e cita a "vida útil" de três anos das tecnologias, exigindo estratégia contínua.',
    },
  },
  {
    id: 'ais-02',
    number: '02',
    shortTitle: 'Passo 01: Linha de Base',
    title: 'Passo 01 — Estabeleça sua Linha de Base em IA',
    duration: '8 min',
    timestamp: 'Páginas 5–6 · Passo 01',
    sourceLabel: FONTE,
    lead: 'Antes de sair contratando cursos ou definindo trilhas para toda a empresa, mapeie onde sua equipe está hoje para investir nas habilidades certas para as pessoas certas.',
    quote: {
      text: '48% dos colaboradores classificam o treinamento como o fator mais importante para a adoção de IA generativa, mas quase metade sente receber suporte moderado ou insuficiente.',
      author: 'McKinsey (2025), Superagency in the workplace — citado no AI Skills Playbook',
    },
    diagram: 'ais-baseline',
    sections: [
      {
        title: 'A pesquisa diagnóstica em 4 perguntas essenciais',
        paragraphs: [
          'O dado da McKinsey expõe um descompasso clássico: quem está na linha de frente sabe que precisa de treinamento para adotar IA generativa (48% o colocam em 1º lugar), mas metade sente que a empresa entrega apoio insuficiente ou genérico.',
          'Para fechar essa lacuna com precisão, o playbook recomenda aplicar uma pesquisa interna simples com colaboradores e lideranças para responder a quatro perguntas fundamentais:',
        ],
        bullets: [
          {
            label: '1. Ambição e alinhamento estratégico',
            text: 'Quais são nossas ambições com IA e como elas se conectam diretamente às metas de negócio (receita, margem, qualidade, velocidade)?',
          },
          {
            label: '2. Priorização de equipes e papéis',
            text: 'Quais áreas ou funções são prioridade nº 1 para capacitação (ex.: suporte ao cliente, engenharia, vendas, finanças)?',
          },
          {
            label: '3. Métricas de sucesso',
            text: 'Quais indicadores vão provar que o investimento funcionou — por exemplo, ganho de produtividade, horas economizadas ou redução de retrabalho?',
          },
          {
            label: '4. Políticas e gestão de mudança',
            text: 'Já temos políticas estabelecidas e comunicação clara para conduzir a gestão de mudança (change management)?',
          },
        ],
      },
      {
        title: 'Lembretes do Passo 01 e cursos recomendados',
        paragraphs: [
          'Dois pilares não podem faltar ao montar sua linha de base: Buy-in (garantir apoio executivo explícito para as iniciativas de IA) e Impact (definir sucesso com objetivos claros e resultados-chave mensuráveis — OKRs).',
        ],
        table: {
          headers: ['Curso no Google Skills', 'Foco e tópicos', 'Resultado esperado'],
          rows: [
            [
              'Unleash Team Potential: Assess Learning Needs Using Gen AI',
              'Insights de dados, avaliação educacional, NLP e prática baseada em evidências para diagnosticar lacunas do time.',
              'Badge de conclusão do curso',
            ],
            [
              'Introduction to Gen AI (Trilha)',
              'Conceitos centrais de IA generativa, LLMs, aplicações reais, ajuste de prompts e princípios de IA responsável.',
              '5 badges de conclusão (nível introdutório)',
            ],
          ],
        },
        callout: {
          tone: 'warn',
          title: 'Armadilha comum ao criar a linha de base',
          text: 'Não trate toda a empresa como um bloco homogêneo. Um analista de suporte, um advogado e um desenvolvedor têm dores e níveis de maturidade distintos — a pesquisa inicial serve justamente para segmentar a jornada.',
        },
      },
    ],
    quiz: {
      id: 'ais-q2',
      question:
        'Qual é o objetivo principal de estabelecer uma linha de base (Passo 01) por meio de uma pesquisa interna antes de lançar os treinamentos?',
      options: [
        'Criar um ranking punitivo dos colaboradores com menor conhecimento técnico.',
        'Alinhar ambições de IA às metas de negócio, priorizar papéis críticos, definir métricas de impacto e verificar a prontidão de gestão de mudança.',
        'Substituir o patrocínio executivo por autoaprendizado informal.',
      ],
      correctIndex: 1,
      explanation:
        'O Passo 01 usa quatro perguntas diagnósticas para conectar IA a metas de negócio, priorizar áreas, definir métricas (como tempo economizado) e alinhar gestão de mudança com buy-in executivo.',
    },
  },
  {
    id: 'ais-03',
    number: '03',
    shortTitle: 'Passo 02: IA no Fluxo',
    title: 'Passo 02 — Leve a IA para Onde o Time Já Trabalha',
    duration: '8 min',
    timestamp: 'Páginas 7–9 · Passo 02',
    sourceLabel: FONTE,
    lead: 'O jeito mais rápido de acelerar a adoção é incorporar a IA às ferramentas que as pessoas já abrem todos os dias — reduzindo atrito e entregando vitórias rápidas.',
    quote: {
      text: 'O desafio com treinamentos é entender a relevância para as minhas atividades diárias… a questão é se ele se alinha ao que procuro e se eu realmente vou usar.',
      author: 'Profissional de segurança (França), empresa de infraestrutura com >10.000 funcionários',
    },
    diagram: 'ais-workflow',
    sections: [
      {
        title: 'Relevância imediata e preferência por prática hands-on (75%)',
        paragraphs: [
          'Entre o Passo 01 e o Passo 02, o playbook traz um alerta de quem recebe o treinamento: se o colaborador não enxergar conexão direta com sua rotina diária, ele não vai aplicar o que aprendeu.',
          'É por isso que 75% dos profissionais práticos afirmam preferir aprendizado mão na massa (hands-on) quando o assunto é IA. Quando a IA mora dentro do editor de textos, do e-mail, do sistema de chamados ou da IDE, o aprendizado acontece resolvendo problemas reais do expediente.',
        ],
        table: {
          headers: ['Perfil da equipe', 'Onde a IA entra no fluxo diário', 'Vitória rápida (Quick Win)'],
          rows: [
            ['Equipes administrativas e escritório', 'Gemini no e-mail, documentos e apresentações', 'Rascunhar e-mails, atas e relatórios executivos'],
            ['Times de suporte e atendimento', 'Agentes de IA integrados ao atendimento', 'Resolver dúvidas recorrentes e resumir histórico com mais rapidez'],
            ['Desenvolvedores e engenharia', 'Assistente de IA direto na IDE', 'Escrever código boilerplate, explicar módulos e depurar falhas'],
          ],
        },
      },
      {
        title: 'Pilotos estratégicos, guias práticos e cursos do Passo 02',
        paragraphs: [
          'O playbook destaca dois cuidados práticos nesta etapa: Pilot (identificar projetos-piloto que sustentem os objetivos de longo prazo da empresa, evitando "provas de conceito" sem dono) e Guide (fornecer guias de boas práticas e bibliotecas de prompts para acelerar a curva de adoção).',
        ],
        bullets: [
          {
            label: 'Introduction to Gemini for Google Workspace',
            text: 'Mostra na prática os recursos do Gemini integrados ao Workspace para elevar produtividade e eficiência em tarefas diárias.',
          },
          {
            label: 'AI Boost Bites: NotebookLM for Competitive Edge',
            text: 'Ensina a usar o NotebookLM para cruzar informações públicas com documentos internos da empresa e extrair insights competitivos.',
          },
        ],
        callout: {
          tone: 'ok',
          title: 'Regra do menor atrito',
          text: 'Cada aba extra ou login novo que o usuário precisa abrir derruba a adoção. Comece pelas superfícies onde o trabalho já acontece.',
        },
      },
    ],
    quiz: {
      id: 'ais-q3',
      question:
        'Segundo o Passo 02 do playbook, qual combinação acelera mais a adoção inicial de IA pelas equipes?',
      options: [
        'Exigir que todas as áreas criem modelos próprios do zero antes de usar ferramentas prontas.',
        'Integrar a IA às ferramentas do cotidiano (Workspace, agentes de suporte, IDE), apoiar com pilotos alinhados ao longo prazo e guias práticos.',
        'Bloquear o uso prático até que todos concluam um curso teórico de 40 horas.',
      ],
      correctIndex: 1,
      explanation:
        'Com 75% dos profissionais preferindo prática hands-on, colocar a IA nas ferramentas de uso diário, junto a pilotos bem escolhidos e guias de boas práticas, gera vitórias rápidas e relevância imediata.',
    },
  },
  {
    id: 'ais-04',
    number: '04',
    shortTitle: 'Passo 03: Confiança',
    title: 'Passo 03 — Construa um Framework de Confiança',
    duration: '8 min',
    timestamp: 'Páginas 10–12 · Passo 03',
    sourceLabel: FONTE,
    lead: 'Para inovar em alta velocidade, as equipes precisam de segurança psicológica e técnica para experimentar sem medo de infringir normas ou expor dados.',
    quote: {
      text: 'Queremos uma experiência personalizada vinda de pessoas que são especialistas na área, com visão clara e foco em inovação.',
      author: 'VP de desenvolvimento de negócios (EUA), serviços financeiros com >10.000 funcionários',
    },
    diagram: 'ais-trust',
    sections: [
      {
        title: 'Por que governança libera velocidade (e não o contrário)',
        paragraphs: [
          'Quando uma organização não define regras claras para o uso de IA, dois extremos acontecem: ou as pessoas usam ferramentas públicas às escondidas ("shadow AI") colando dados confidenciais, ou ficam paralisadas por receio de cometer infrações.',
          'Um framework sólido de IA Responsável constrói confiança mútua entre liderança e equipes e permite extrair muito mais valor das ferramentas. Além disso, 72% dos profissionais relatam interesse em recursos de capacitação fornecidos por especialistas reconhecidos da indústria.',
        ],
        bullets: [
          {
            label: 'Inovação ousada que resolve problemas reais',
            text: 'Pilar dos Princípios de IA do Google: aplicar IA onde há benefício claro e mensurável para pessoas e negócios.',
          },
          {
            label: 'Desenvolver e implantar com responsabilidade',
            text: 'Avaliar riscos, vieses, privacidade, segurança e supervisão humana antes e durante a operação.',
          },
          {
            label: 'Ferramentas que beneficiam a todos',
            text: 'Garantir acesso justo, transparência e utilidade ampla sem criar barreiras excludentes.',
          },
        ],
      },
      {
        title: 'Dados acessíveis e seguros + cursos recomendados',
        paragraphs: [
          'Os dois lembretes centrais do Passo 03 equilibram proteção e habilitação: Data (garantir que os dados estejam seguros e acessíveis às equipes certas) e Responsibility (estabelecer diretrizes claras de governança desde o primeiro dia).',
        ],
        table: {
          headers: ['Curso no Google Skills', 'Tópicos centrais', 'Público-alvo principal'],
          rows: [
            [
              'Introduction to Responsible AI',
              'Pensamento estratégico, governança corporativa, segurança de IA e responsabilidade ética aplicada aos produtos.',
              'Toda a organização e lideranças',
            ],
            [
              'Introduction to Security in the World of AI',
              'Identificação e mitigação de riscos específicos de IA, proteção de dados sensíveis, conformidade e infraestrutura resiliente.',
              'Segurança da informação, proteção de dados e arquitetura',
            ],
          ],
        },
        callout: {
          tone: 'warn',
          title: 'Confiança não é um PDF esquecido na intranet',
          text: 'Transforme os princípios de IA Responsável em regras práticas e fáceis de consultar: o que pode ser enviado ao modelo, como revisar saídas críticas e quem aprova novos casos de uso.',
        },
      },
    ],
    quiz: {
      id: 'ais-q4',
      question:
        'Qual é o papel de um framework de IA Responsável e segurança (Passo 03) na estratégia de capacitação?',
      options: [
        'Impedir que as equipes testem qualquer ferramenta de IA generativa durante o primeiro ano.',
        'Dar clareza de governança e proteção de dados para que os times tenham confiança para experimentar e inovar com segurança.',
        'Transferir toda a responsabilidade legal de uso de dados para cada funcionário individualmente.',
      ],
      correctIndex: 1,
      explanation:
        'O playbook mostra que governança clara e dados seguros (com acesso adequado) dão confiança às equipes para experimentar com segurança e acelerar o uso produtivo da IA.',
    },
  },
  {
    id: 'ais-05',
    number: '05',
    shortTitle: 'Passo 04: Ensino Flexível',
    title: 'Passo 04 — Ofereça Aprendizado Flexível e Mão na Massa',
    duration: '8 min',
    timestamp: 'Páginas 13–14 · Passo 04',
    sourceLabel: FONTE,
    lead: 'As pessoas não apenas trabalham de jeitos diferentes — elas também aprendem em ritmos e formatos distintos. Seu programa de IA precisa acompanhar essa realidade.',
    quote: {
      text: 'Alguns preferem uma sessão dedicada; outros aprendem melhor em pílulas de 10 minutos entre tarefas, e muitos precisam de prática hands-on para consolidar um conceito.',
      author: 'Passo 04 — Offer flexible learning (The AI skills playbook)',
    },
    diagram: 'ais-learning',
    sections: [
      {
        title: 'Por que 66% recorrem a formatos ágeis e sociais',
        paragraphs: [
          'A pesquisa Google/Ipsos mostra que 66% dos profissionais buscam plataformas sociais como o YouTube para aprender sobre nuvem e IA. O motivo não é falta de seriedade — é busca por clareza, exemplos visuais diretos e ritmo compatível com a agenda real de trabalho.',
          'Se a única oferta da empresa for um curso monolítico de várias horas com slides densos, a taxa de conclusão despenca. O Passo 04 combina dois formatos complementares: microlearning rápido ("bite-sized") e laboratórios práticos ("hands-on").',
        ],
        table: {
          headers: ['Formato de aprendizado', 'Quando funciona melhor', 'Exemplo no Playbook'],
          rows: [
            [
              'Bite-sized (pílulas de ~10 min)',
              'Entre reuniões, para conhecer casos de uso reais e destravar ideias rápidas.',
              'AI Boost Bites: Your Edge in the AI-Powered World',
            ],
            [
              'Hands-on (prototipagem guiada)',
              'Para fixar conceitos construindo prompts, fluxos multimodais e apps com API.',
              'Develop AI-Powered Prototypes in Google AI Studio',
            ],
            [
              'Sessões dedicadas / trilhas',
              'Para aprofundamento estruturado por papel ou preparação para certificações.',
              'Trilhas completas sob demanda no Google Skills',
            ],
          ],
        },
      },
      {
        title: 'Os cursos do Passo 04 na prática',
        paragraphs: [
          'Lembre-se dos dois princípios desta etapa: Hands-on (fazer o tempo investido valer a pena com experiências práticas) e Bite-sized (oferecer cursos curtos que explicam conceitos com rapidez e clareza).',
        ],
        bullets: [
          {
            label: 'AI Boost Bites: Your Edge in the AI-Powered World',
            text: 'Sessões de 10 minutos com especialistas do Google usando Gemini, Gemini for Workspace, NotebookLM e AI Studio para criação de conteúdo, inteligência de mercado e problemas de negócio.',
          },
          {
            label: 'Develop AI-Powered Prototypes in Google AI Studio',
            text: 'Curso prático cobrindo engenharia de prompt, análise multimodal de imagem e vídeo, prototipagem a partir de templates e uso de chaves de API para implantar soluções personalizadas.',
          },
        ],
        callout: {
          tone: 'ok',
          title: 'Cadência sugerida para times ocupados',
          text: 'Reserve um bloco quinzenal de 30 a 45 minutos para prática em equipe ("AI Jam") e distribua uma pílula de 10 minutos por semana com aplicação direta na rotina.',
        },
      },
    ],
    quiz: {
      id: 'ais-q5',
      question:
        'O que o dado de 66% dos profissionais buscando plataformas como o YouTube para aprender nuvem sinaliza para quem estrutura um programa interno de IA?',
      options: [
        'Que treinamentos corporativos devem ser proibidos em favor de vídeos aleatórios sem curadoria.',
        'Que os profissionais valorizam conteúdos curtos, visuais, diretos ao ponto (bite-sized) combinados com prática hands-on flexível.',
        'Que apenas engenheiros de software precisam de treinamento em IA.',
      ],
      correctIndex: 1,
      explanation:
        'O Passo 04 mostra que 66% procuram aprendizado ágil e acessível; combinar pílulas de 10 minutos (bite-sized) com laboratórios práticos (hands-on) respeita diferentes estilos e agendas.',
    },
  },
  {
    id: 'ais-06',
    number: '06',
    shortTitle: 'Passo 05: Marcos e Badges',
    title: 'Passo 05 — Celebre Cada Marco de Aprendizado',
    duration: '8 min',
    timestamp: 'Páginas 15–18 · Passo 05',
    sourceLabel: FONTE,
    lead: 'O reconhecimento formal transforma um momento de estudo em conquista de carreira — validando novas habilidades, motivando pessoas e dando confiança aos líderes.',
    quote: {
      text: 'Skill badges funcionam como um ótimo incentivo, como subir de nível em um videogame, e incentivam as pessoas a continuar aprendendo e conquistando mais.',
      author: 'Profissional de TI (EUA), empresa de educação com 100–199 funcionários',
    },
    diagram: 'ais-milestones',
    sections: [
      {
        title: 'Por que credenciais e gamificação sustentam o hábito',
        paragraphs: [
          'Iniciar um programa de IA é relativamente fácil; manter o fôlego após os três primeiros meses exige reconhecimento. Segundo a pesquisa Google/Ipsos, 88% dos líderes concordam que uma certificação relevante faz um candidato se destacar.',
          'O playbook destaca que credenciais, skill badges e certificados cumprem três funções simultâneas: comprovam habilidades adquiridas na prática, motivam o profissional a avançar para o próximo nível e dão segurança aos gestores na hora de montar squads para projetos estratégicos de IA.',
        ],
        bullets: [
          {
            label: 'Recognition · Reconheça e recompense',
            text: 'Celebre publicamente quem conclui trilhas e aplica IA em projetos reais; vincule aprendizados a planos de carreira e visibilidade interna.',
          },
          {
            label: 'Play · Gamificação e leaderboards',
            text: 'Use skill badges, metas coletivas por equipe e rankings saudáveis para tornar a jornada envolvente.',
          },
        ],
      },
      {
        title: 'Trilhas avançadas, certificações e fechamento do Playbook',
        paragraphs: [
          'Para consolidar o Passo 05, o guia recomenda duas formações de maior profundidade no ecossistema Google — uma voltada a líderes de transformação em IA generativa e outra focada em alfabetização e análise de dados com IA:',
        ],
        table: {
          headers: ['Formação recomendada', 'Tópicos cobertos', 'Credencial obtida'],
          rows: [
            [
              'Generative AI Leader',
              'Integração de sistemas, gestão de dados, serviços Google Cloud, ingestão/análise, DevOps e melhoria contínua.',
              '5 badges de conclusão + preparo para certificação',
            ],
            [
              'Google Data Analytics Certificate',
              'Estruturas de dados, resolução de problemas, análise e visualização, data storytelling, R e uso de IA em analytics.',
              'Certificado profissional (Grow with Google)',
            ],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Próximo passo prático no Laboratório',
          text: 'Acesse o Laboratório de Estratégia & Plano de Adoção desta trilha para simular o diagnóstico de linha de base da sua equipe, explorar os 10 cursos com links oficiais no Google Skills e acompanhar o checklist dos 5 passos.',
        },
      },
    ],
    quiz: {
      id: 'ais-q6',
      question:
        'Qual é o impacto combinado de skill badges, certificações e gamificação no Passo 05 do playbook?',
      options: [
        'Substituem completamente a necessidade de projetos-piloto e governança.',
        'Validam competências (valorizadas por 88% dos líderes), reconhecem a evolução na carreira e incentivam a continuidade do aprendizado.',
        'Servem apenas para processos seletivos externos, sem efeito na motivação interna.',
      ],
      correctIndex: 1,
      explanation:
        'Reconhecimento formal e gamificação (skill badges e leaderboards) transformam aprendizado em conquista de carreira, mantêm a motivação contínua e ajudam líderes a identificar talentos prontos para projetos de IA.',
    },
  },
];
