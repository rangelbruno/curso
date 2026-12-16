import type { CourseModule } from './courseData';

/*
 * Trilha 9 — Introdução a Large Language Models (PT-BR).
 * Baseada no curso oficial do Google Skills:
 * "Introduction to Large Language Models" (paths/118/course_templates/539),
 * parte da trilha Beginner: Introduction to Generative AI.
 * Texto didático próprio em Português do Brasil, com analogias, diagramas e laboratório.
 */

const FONTE = 'Google Skills · Course 539';

export interface LLMGlossaryItem {
  term: string;
  english: string;
  category: 'fundamentos' | 'prompting' | 'ajuste' | 'google-cloud';
  definition: string;
  moduleId: string;
}

export interface LLMStrategyOption {
  id: 'prompt-design' | 'prompt-tuning' | 'fine-tuning';
  name: string;
  subtitle: string;
  weightsChanged: string;
  dataNeeded: string;
  computeCost: string;
  iterationSpeed: string;
  bestFor: string;
  tradeoff: string;
}

export interface LLMPromptTask {
  id: string;
  title: string;
  category: string;
  instruction: string;
  inputSample: string;
  zeroShotPrompt: string;
  oneShotPrompt: string;
  fewShotPrompt: string;
  outputs: {
    zeroShotLowTemp: string;
    zeroShotHighTemp: string;
    oneShotLowTemp: string;
    fewShotLowTemp: string;
    fewShotHighTemp: string;
  };
  tip: string;
}

export const GOOGLE_LLM_MODULES: CourseModule[] = [
  {
    id: 'llm-01',
    number: '01',
    shortTitle: 'O que são LLMs',
    title: 'O que são Large Language Models (LLMs)',
    duration: '8 min',
    timestamp: 'Unidade 1 · Fundamentos',
    sourceLabel: FONTE,
    lead: 'Large Language Models são modelos de aprendizado profundo pré-treinados em volumes massivos de texto para resolver problemas gerais de linguagem — e depois adaptados para tarefas específicas.',
    quote: {
      text: 'Large Language Models são modelos de linguagem grandes e de propósito geral que podem ser pré-treinados e, depois, ajustados para finalidades específicas.',
      author: 'Definição central do curso Introduction to Large Language Models (Google Skills)',
    },
    diagram: 'llm-hierarchy',
    sections: [
      {
        title: 'Onde os LLMs moram no mapa da Inteligência Artificial',
        paragraphs: [
          'Antes de mexer com prompts ou ferramentas na nuvem, vale situar os LLMs dentro do guarda-chuva maior da IA. Inteligência Artificial é a disciplina ampla de criar sistemas capazes de realizar tarefas associadas à inteligência humana. Dentro dela está o Machine Learning (aprendizado de máquina a partir de dados); dentro do ML está o Deep Learning (redes neurais profundas com múltiplas camadas); e dentro do Deep Learning surge a IA Generativa, focada em gerar conteúdo novo — texto, imagem, áudio ou código.',
          'Os Large Language Models (LLMs) são uma família central dentro da IA Generativa: redes neurais profundas — em sua grande maioria baseadas na arquitetura Transformer — treinadas para compreender padrões estatísticos e semânticos da linguagem e prever o próximo token (pedaço de palavra) em uma sequência.',
        ],
        bullets: [
          {
            label: 'IA → Machine Learning',
            text: 'Sistemas que aprendem regras a partir de exemplos, em vez de depender apenas de condicionais programadas à mão.',
          },
          {
            label: 'Deep Learning → IA Generativa',
            text: 'Redes neurais profundas que não apenas classificam ou preveem números, mas sintetizam textos, resumos, traduções e código.',
          },
          {
            label: 'LLMs',
            text: 'Modelos de IA Generativa especializados em sequências linguísticas (e hoje também multimodais, combinando texto, código, imagens e áudio).',
          },
        ],
      },
      {
        title: 'O que significam "Large" e "General-Purpose"',
        paragraphs: [
          'No curso da Google, a definição de LLM destaca duas palavras-chave: "Large" (grande) e "General-Purpose" (propósito geral). Entender esses dois eixos explica por que esses modelos mudaram a forma de construir software.',
        ],
        table: {
          headers: ['Dimensão', 'O que significa na prática', 'Impacto'],
          rows: [
            [
              'Large (escala de dados)',
              'Treinamento sobre conjuntos de dados na casa de petabytes (livros, artigos, sites, código).',
              'O modelo absorve gramática, fatos gerais, estilos e relações semânticas amplas.',
            ],
            [
              'Large (escala de parâmetros)',
              'Bilhões ou trilhões de pesos (parâmetros ajustáveis) na rede neural.',
              'Capacidade de representar nuances complexas e raciocinar em múltiplos passos.',
            ],
            [
              'General-Purpose (propósito geral)',
              'Um único modelo base resolve problemas comuns de linguagem sem ser reescrito do zero.',
              'Classificação, resumo, tradução e Q&A saem do mesmo núcleo compartilhado.',
            ],
          ],
        },
      },
      {
        title: 'A analogia do cachorro: base geral vs. trabalho especializado',
        paragraphs: [
          'Uma analogia clássica apresentada no curso ajuda a fixar por que ninguém treina um LLM do zero para cada aplicativo: imagine treinar um cachorro. Todo cão de companhia aprende primeiro comandos básicos e universais — "senta", "fica", "vem", "deita". Esse repertório geral serve para quase qualquer casa.',
          'Quando você precisa de um cão-guia, de um cão farejador ou de um cão policial, você não começa do zero esquecendo os comandos básicos; você pega um cão já bem treinado na base e aplica um treinamento especializado. Com LLMs é igual: a fase de pré-treino ensina a "linguagem universal", e a especialização (por prompt ou ajuste) adapta o modelo para medicina, direito, atendimento ou engenharia.',
        ],
        callout: {
          tone: 'ok',
          title: 'Por que isso importa para o seu produto',
          text: 'Você não precisa de milhões de reais em GPUs para usar LLMs. A parte cara (o pré-treino em petabytes) já foi feita pelos provedores de modelos fundacionais.',
        },
      },
    ],
    quiz: {
      id: 'llm-q1',
      question:
        'Na definição apresentada no curso da Google, o que significa dizer que um LLM é "Large" e "General-Purpose"?',
      options: [
        'Que ele só funciona em servidores privados e executa apenas uma tarefa fixa por vez.',
        'Que ele foi treinado em escala massiva de dados e parâmetros para resolver diversos problemas comuns de linguagem a partir de uma mesma base.',
        'Que ele substitui qualquer banco de dados relacional por armazenar respostas prontas em cache.',
      ],
      correctIndex: 1,
      explanation:
        '"Large" refere-se tanto ao volume gigantesco de dados (petabytes) quanto ao número de parâmetros; "General-Purpose" significa que a mesma base resolve tarefas comuns de linguagem (resumo, classificação, Q&A, geração).',
    },
  },
  {
    id: 'llm-02',
    number: '02',
    shortTitle: 'Pré-treino e Fine-tuning',
    title: 'Ciclo de Vida: Pré-treinamento e Fine-tuning',
    duration: '8 min',
    timestamp: 'Unidade 2 · Arquitetura e Treino',
    sourceLabel: FONTE,
    lead: 'Um LLM nasce em duas grandes fases: primeiro aprende a estrutura geral do mundo e da linguagem no pré-treino; depois pode ser especializado com dados menores e curados no fine-tuning.',
    quote: {
      text: 'Primeiro pré-treinamos um modelo grande para propósitos gerais; depois fazemos o ajuste fino (fine-tuning) para domínios específicos com conjuntos de dados bem menores.',
      author: 'Síntese da arquitetura de treinamento — Google Skills',
    },
    diagram: 'llm-lifecycle',
    sections: [
      {
        title: 'Fase 1: Pré-treinamento (o modelo fundacional)',
        paragraphs: [
          'Durante o pré-treinamento, o modelo é exposto a um corpus gigantesco de textos não rotulados (aprendizado auto-supervisionado). A tarefa central é simples na formulação e poderosa na escala: dada uma janela de texto anterior, prever qual token vem em seguida (ou preencher trechos mascarados).',
          'Ao repetir essa previsão trilhões de vezes sobre textos variados — literatura, documentação técnica, fóruns, código-fonte e artigos científicos —, a rede neural desenvolve representações internas de sintaxe, semântica, lógica e conhecimento factual. O resultado dessa etapa é o chamado modelo base (ou foundation model).',
        ],
      },
      {
        title: 'Fase 2: Fine-tuning (especialização de domínio)',
        paragraphs: [
          'Um modelo base sabe completar frases muito bem, mas nem sempre segue o formato, o tom ou o vocabulário exato de uma empresa. É aí que entra o fine-tuning: pegar o modelo pré-treinado e continuar treinando-o em um conjunto de dados supervisionado, bem menor e específico para o problema.',
          'Enquanto o pré-treino exige petabytes de dados e semanas em clusters enormes de TPUs/GPUs, o fine-tuning usa milhares (ou dezenas de milhares) de exemplos curados — como pares de perguntas e respostas de suporte médico, contratos jurídicos ou diretrizes de atendimento ao cliente.',
        ],
        table: {
          headers: ['Etapa', 'Objetivo', 'Dados típicos', 'Custo computacional'],
          rows: [
            [
              'Pré-treinamento',
              'Aprender linguagem, contexto amplo e raciocínio geral',
              'Petabytes de texto e código não rotulados',
              'Altíssimo (feito por laboratórios de IA)',
            ],
            [
              'Fine-tuning tradicional',
              'Especializar tom, domínio ou tarefa específica',
              'Milhares de exemplos rotulados do domínio',
              'Médio a alto (exige GPU/TPU e versionamento)',
            ],
            [
              'Ajuste leve / Prompting',
              'Adaptar comportamento com custo mínimo ou zero de treino',
              'De zero exemplos até algumas centenas',
              'Baixíssimo (sem duplicar o modelo inteiro)',
            ],
          ],
        },
      },
      {
        title: 'Além do texto humano: PaLM, Gemini e modelos de proteínas',
        paragraphs: [
          'O curso da Google cita o PaLM (Pathways Language Model) como marco importante dessa geração de modelos — treinado com a arquitetura Pathways para escalar com eficiência em TPUs e realizar raciocínio complexo, aritmética em múltiplos passos e geração de código. Na evolução da plataforma, essa linha deu origem à família Gemini, multimodal desde a concepção.',
          'Um ponto fascinante destacado no módulo é que a lógica de "linguagem" dos LLMs não se limita a português ou inglês. Pesquisadores aplicam a mesma ideia em modelos de linguagem de proteínas (Protein Language Models): sequências de aminoácidos funcionam como "frases", permitindo prever estruturas tridimensionais e propriedades biológicas a partir de um modelo pré-treinado.',
        ],
        callout: {
          tone: 'warn',
          title: 'Regra prática antes de partir para fine-tuning',
          text: 'Não comece treinando pesos. Teste primeiro um modelo fundacional moderno com bons prompts e exemplos (few-shot) ou RAG. Só faça fine-tuning quando precisar de estilo muito específico, formato rígido recorrente ou redução de latência/custo em modelo menor.',
        },
      },
    ],
    quiz: {
      id: 'llm-q2',
      question:
        'Qual é a principal diferença entre pré-treinamento e fine-tuning em um Large Language Model?',
      options: [
        'O pré-treinamento usa poucos exemplos rotulados do cliente; o fine-tuning usa petabytes de texto da internet.',
        'O pré-treinamento cria a base geral em escala massiva de dados; o fine-tuning especializa essa base em um conjunto menor e focado no domínio.',
        'O fine-tuning apaga completamente os pesos anteriores e reinicia a rede neural do zero.',
      ],
      correctIndex: 1,
      explanation:
        'O pré-treinamento constrói o conhecimento amplo sobre linguagem em escala massiva; o fine-tuning aproveita essa base pronta e a especializa com um conjunto menor de dados do domínio.',
    },
  },
  {
    id: 'llm-03',
    number: '03',
    shortTitle: 'Casos de Uso Práticos',
    title: 'Casos de Uso: Um Único Modelo, Muitas Tarefas',
    duration: '7 min',
    timestamp: 'Unidade 3 · Aplicações',
    sourceLabel: FONTE,
    lead: 'No Machine Learning clássico, cada tarefa exigia coletar dados, treinar e manter um modelo separado. Com LLMs, o mesmo modelo atende múltiplos casos de uso mudando apenas a instrução.',
    quote: {
      text: 'Em vez de construir um modelo diferente para cada tarefa de NLP, um único LLM pré-treinado pode classificar, resumir, responder perguntas e gerar texto.',
      author: 'Princípio de unificação de tarefas — Google Skills',
    },
    diagram: 'llm-use-cases',
    sections: [
      {
        title: 'Os 5 casos de uso essenciais apresentados no curso',
        paragraphs: [
          'Antes da onda dos LLMs, um time de dados precisava manter pipelines separados: um classificador para triagem de chamados, outro modelo para análise de sentimento, um extrator de entidades e um sistema específico de resumo. O curso destaca como um único LLM cobre essas frentes com muito menos atrito:',
        ],
        bullets: [
          {
            label: '1. Classificação de texto e Análise de Sentimento',
            text: 'Rotular avaliações de clientes como positivas, neutras ou negativas, ou encaminhar tickets para Financeiro, Suporte Técnico ou Logística.',
          },
          {
            label: '2. Perguntas e Respostas (Q&A)',
            text: 'Responder dúvidas de usuários com base em manuais, políticas internas ou bases de conhecimento (especialmente poderoso quando combinado com busca/RAG).',
          },
          {
            label: '3. Sumarização de documentos',
            text: 'Condensar atas de reunião, contratos, artigos acadêmicos ou relatórios longos em tópicos executivos acionáveis.',
          },
          {
            label: '4. Geração de conteúdo e Tradução',
            text: 'Redigir rascunhos de e-mails, descrições de produtos, materiais didáticos e traduções contextualizadas entre idiomas.',
          },
          {
            label: '5. Geração e explicação de código',
            text: 'Escrever consultas SQL, scripts Python/TypeScript, testes unitários e explicar mensagens de erro para acelerar o desenvolvimento.',
          },
        ],
      },
      {
        title: 'Exemplo prático: varejo e atendimento em PT-BR',
        paragraphs: [
          'Imagine uma loja de eletrônicos no Brasil recebendo milhares de comentários por semana. Usando o mesmo endpoint de LLM, o sistema pode: (a) classificar o sentimento de cada avaliação, (b) extrair qual peça apresentou defeito em formato JSON, (c) gerar um resumo semanal para o time de produto e (d) rascunhar respostas cordiais para o time de atendimento revisar.',
          'O ganho não está só na qualidade do texto, mas na velocidade de prototipação: em minutos no Vertex AI Studio você valida se a ideia funciona antes de investir meses em engenharia de treinamento.',
        ],
      },
      {
        title: 'Limites que você precisa conhecer desde o dia 1',
        paragraphs: [
          'Ser generalista não significa ser infalível. Todo projeto sério com LLMs precisa lidar com três limitações estruturais: alucinações (o modelo gera afirmações fluentes, porém falsas, quando não sabe a resposta), conhecimento congelado na data de corte do treinamento (resolvido com busca externa/RAG) e sensibilidade à forma como a pergunta é feita.',
        ],
        callout: {
          tone: 'danger',
          title: 'Alucinação não é bug pontual — é estatística',
          text: 'Como o LLM prevê o próximo token mais provável, ele pode soar extremamente confiante mesmo inventando um número de lei ou um método inexistente. Em fluxos críticos, ancore o modelo em documentos reais e adicione verificação humana ou automática.',
        },
      },
    ],
    quiz: {
      id: 'llm-q3',
      question:
        'Qual é uma das principais vantagens operacionais de usar um LLM em comparação com modelos clássicos de ML para tarefas de linguagem?',
      options: [
        'O LLM elimina completamente a necessidade de avaliar ou revisar respostas em produção.',
        'Um único modelo generalista consegue executar múltiplas tarefas (classificação, resumo, Q&A, geração) apenas variando o prompt.',
        'O LLM não consome memória ou poder computacional durante a inferência.',
      ],
      correctIndex: 1,
      explanation:
        'A grande mudança de paradigma é substituir vários modelos especialistas isolados por um único modelo base versátil, guiado por instruções e exemplos para cada caso de uso.',
    },
  },
  {
    id: 'llm-04',
    number: '04',
    shortTitle: 'Prompt Design e Parâmetros',
    title: 'Prompt Design: Zero-Shot, Few-Shot e Parâmetros de Decodificação',
    duration: '9 min',
    timestamp: 'Unidade 4 · Engenharia de Prompt',
    sourceLabel: FONTE,
    lead: 'Antes de treinar qualquer parâmetro, a forma como você escreve o prompt e ajusta temperatura, Top-P e Top-K já transforma radicalmente a precisão e a estabilidade das respostas.',
    quote: {
      text: 'Prompt design é o processo de criar um prompt claro para obter a resposta desejada do modelo; já o prompt tuning ajusta o modelo em si para a tarefa.',
      author: 'Distinção fundamental — Curso Google Skills',
    },
    diagram: 'llm-prompting',
    sections: [
      {
        title: 'Prompt Design vs. Prompt Tuning: não confunda os termos',
        paragraphs: [
          'No dia a dia do mercado, muita gente usa "prompt tuning" como sinônimo de "ir melhorando o texto do prompt na mão". O curso da Google faz uma distinção técnica muito importante entre os dois conceitos:',
          'Prompt Design (ou Prompt Engineering) é a arte de redigir instruções claras, dar contexto e incluir exemplos dentro do texto enviado ao modelo — sem alterar nenhum peso interno. Já Prompt Tuning (que veremos em detalhes no Módulo 05) é uma técnica de aprendizado de máquina eficiente em parâmetros para adaptar o modelo a uma tarefa.',
        ],
      },
      {
        title: 'Zero-Shot, One-Shot e Few-Shot Prompting',
        paragraphs: [
          'Uma das formas mais diretas de melhorar a consistência de um LLM no Prompt Design é controlar quantos exemplos você inclui dentro do próprio prompt (aprendizado em contexto / in-context learning):',
        ],
        table: {
          headers: ['Técnica', 'O que vai no prompt', 'Quando usar'],
          rows: [
            [
              'Zero-Shot',
              'Apenas a instrução e a entrada nova (0 exemplos).',
              'Tarefas diretas e bem conhecidas: resumir texto, traduzir, perguntas simples.',
            ],
            [
              'One-Shot',
              'Instrução + 1 exemplo completo de entrada e saída esperada.',
              'Quando você quer fixar um tom, estrutura ou formato específico sem gastar muitos tokens.',
            ],
            [
              'Few-Shot',
              'Instrução + 2 a 5 exemplos variados de entrada → saída.',
              'Classificação ambígua, extração em JSON estrito ou padrões proprietários da empresa.',
            ],
          ],
        },
      },
      {
        title: 'Controlando a geração: Temperature, Top-K, Top-P e Tokens',
        paragraphs: [
          'Quando um LLM gera texto, ele calcula probabilidades para todos os próximos tokens possíveis do vocabulário. Os parâmetros de amostragem decidem o quão conservador ou criativo o modelo será ao escolher o próximo token:',
        ],
        bullets: [
          {
            label: 'Temperature (0.0 a 1.0+)',
            text: 'Controla o grau de aleatoriedade. Temperatura baixa (0.0–0.2) concentra a escolha nos tokens mais prováveis — ideal para extração, código e Q&A factual. Temperatura alta (0.7–1.0) abre espaço para respostas variadas e criativas.',
          },
          {
            label: 'Top-K',
            text: 'Limita a escolha apenas aos K tokens mais prováveis naquele passo (ex.: Top-K = 40). Com K = 1, o modelo sempre escolhe o token número 1 (decodificação gulosa).',
          },
          {
            label: 'Top-P (Nucleus Sampling)',
            text: 'Seleciona o menor conjunto de tokens cuja soma de probabilidades atinge P (ex.: 0.85 ou 0.95). Adapta automaticamente quantos candidatos entram na disputa.',
          },
          {
            label: 'Max Output Tokens',
            text: 'Define o teto máximo de tokens que a resposta pode gerar, ajudando a controlar latência, tamanho da saída e custo.',
          },
        ],
        callout: {
          tone: 'ok',
          title: 'Combo vencedor para tarefas corporativas',
          text: 'Para classificação, extração em JSON ou respostas de suporte, comece com Temperature baixa (0.1 ou 0.2), poucos exemplos bem escolhidos (Few-Shot) e delimitadores claros separando instrução dos dados de entrada.',
        },
      },
    ],
    quiz: {
      id: 'llm-q4',
      question:
        'Você precisa extrair campos em JSON de notas fiscais com o máximo de consistência e o mínimo de variação criativa. Qual configuração inicial faz mais sentido?',
      options: [
        'Temperature alta (0.95) e prompt Zero-Shot sem especificar o esquema de saída.',
        'Temperature baixa (ex.: 0.0 a 0.2) combinada com exemplos Few-Shot mostrando o JSON exato esperado.',
        'Aumentar max_output_tokens para o máximo possível para o modelo improvisar campos extras.',
      ],
      correctIndex: 1,
      explanation:
        'Temperatura baixa torna a escolha de tokens mais determinística, e exemplos Few-Shot demonstram exatamente a estrutura de chaves e tipos que você espera no JSON.',
    },
  },
  {
    id: 'llm-05',
    number: '05',
    shortTitle: 'Prompt Tuning e PETM',
    title: 'Prompt Tuning e Métodos Eficientes em Parâmetros (PETM)',
    duration: '8 min',
    timestamp: 'Unidade 5 · Tuning Avançado',
    sourceLabel: FONTE,
    lead: 'Se o Prompt Design já não basta e o Fine-tuning completo é caro demais para manter dezenas de versões gigantes, o Prompt Tuning e os métodos PETM resolvem o impasse congelando o modelo base.',
    quote: {
      text: 'Prompt tuning é um método eficiente em parâmetros para adaptar um modelo de linguagem grande a novas tarefas sem precisar retreinar todos os seus pesos.',
      author: 'Conceito-chave de PETM — Google Skills',
    },
    diagram: 'llm-tuning',
    sections: [
      {
        title: 'O gargalo do Fine-tuning tradicional em escala',
        paragraphs: [
          'Imagine que sua empresa usa um LLM de 50 bilhões de parâmetros e precisa adaptá-lo para 10 tarefas distintas: triagem jurídica, suporte fiscal, análise de currículo, resumo médico e assim por diante.',
          'Se você fizer fine-tuning completo tradicional para cada tarefa, acabará com 10 cópias independentes de um modelo gigante para treinar, armazenar e servir em GPUs dedicadas. O custo de memória, armazenamento e operação explode rapidamente.',
        ],
      },
      {
        title: 'Como funciona o Prompt Tuning ("Soft Prompts")',
        paragraphs: [
          'Para resolver esse gargalo, o curso apresenta o Prompt Tuning como parte dos Métodos de Ajuste Eficientes em Parâmetros — chamados pela Google de PETM (Parameter-Efficient Tuning Methods, frequentemente chamados na literatura de PEFT).',
          'Em vez de atualizar os bilhões de pesos da rede inteira, o Prompt Tuning mantém todos os parâmetros do LLM pré-treinado completamente congelados. Ele anexa um pequeno prefixo treinável — um conjunto de vetores contínuos chamados de "soft prompts" ou "tokens virtuais" — antes da entrada do usuário e otimiza apenas esses poucos milhares de números usando seus dados rotulados.',
          'Como o modelo base continua intacto, você pode hospedar um único LLM na memória e apenas trocar o pequeno arquivo de soft prompt (de alguns kilobytes ou megabytes) dependendo da tarefa requisitada!',
        ],
        bullets: [
          {
            label: 'Pesos do modelo base congelados',
            text: 'Preserva o conhecimento geral aprendido no pré-treino e evita o "esquecimento catastrófico".',
          },
          {
            label: 'Tokens virtuais treináveis',
            text: 'Diferente de um prompt em texto escrito por humanos, o soft prompt é ajustado por gradiente descendente diretamente no espaço de embeddings.',
          },
          {
            label: 'Outros métodos PETM/PEFT (ex.: LoRA)',
            text: 'Técnicas irmãs como LoRA (Low-Rank Adaptation) inserem pequenas matrizes adaptadoras de baixo posto dentro das camadas de atenção, alcançando ótimo equilíbrio entre custo e precisão.',
          },
        ],
      },
      {
        title: 'Comparativo: qual abordagem escolher?',
        paragraphs: [
          'Na prática de engenharia, as três técnicas formam uma escada progressiva de complexidade. Suba o degrau apenas quando o degrau anterior não atingir a qualidade ou o custo necessários:',
        ],
        table: {
          headers: ['Abordagem', 'O que muda', 'Volume de dados', 'Custo & Manutenção'],
          rows: [
            [
              'Prompt Design (Zero/Few-Shot)',
              'Nada no modelo; apenas o texto de entrada e parâmetros.',
              '0 a 10 exemplos no prompt',
              'Mínimo; iteração instantânea',
            ],
            [
              'Prompt Tuning / PETM (LoRA)',
              'Pequenos vetores ou adaptadores (< 1% dos parâmetros); base congelada.',
              'Centenas a poucos milhares de exemplos',
              'Baixo/médio; um modelo base serve várias tarefas',
            ],
            [
              'Fine-Tuning Completo',
              'Todos (ou quase todos) os bilhões de pesos são atualizados.',
              'Dezenas de milhares de exemplos curados',
              'Alto; gera uma nova cópia pesada do modelo',
            ],
          ],
        },
      },
    ],
    quiz: {
      id: 'llm-q5',
      question:
        'No contexto técnico do curso da Google (PETM), como o Prompt Tuning adapta um LLM para uma nova tarefa?',
      options: [
        'Reescrevendo manualmente os comentários do código-fonte do modelo sem usar dados de treino.',
        'Mantendo os pesos do modelo base congelados e treinando apenas um pequeno conjunto de parâmetros adicionais (soft prompts / tokens virtuais).',
        'Duplicando o modelo inteiro e retreinando 100% dos bilhões de parâmetros a cada novo cliente.',
      ],
      correctIndex: 1,
      explanation:
        'Prompt Tuning é um método eficiente em parâmetros (PETM/PEFT): o modelo base permanece congelado e apenas um pequeno prefixo contínuo (soft prompt) é treinado para especializar a tarefa.',
    },
  },
  {
    id: 'llm-06',
    number: '06',
    shortTitle: 'Google Cloud e Vertex AI',
    title: 'Ferramentas do Google Cloud: Vertex AI Studio, Model Garden e Gemini',
    duration: '8 min',
    timestamp: 'Unidade 6 · Ecossistema Google',
    sourceLabel: FONTE,
    lead: 'Para tirar ideias de IA Generativa do papel e levá-las à produção, o curso apresenta a plataforma Vertex AI — hoje unificada em torno da família Gemini e do programa Gemini Agent Ready (GEAR).',
    quote: {
      text: 'O Google Cloud está unificando suas experiências de IA sob o Gemini, permitindo prototipar no Vertex AI Studio, escolher modelos no Model Garden e escalar via APIs.',
      author: 'Visão do ecossistema — Google Skills (Trilha 118)',
    },
    diagram: 'llm-vertex',
    sections: [
      {
        title: 'Do antigo Generative AI Studio ao Vertex AI Studio',
        paragraphs: [
          'Quando o curso "Introduction to Large Language Models" foi lançado originalmente, ele destacava o Generative AI Studio e os modelos PaLM (como text-bison). Como o próprio aviso atual da página do Google Skills informa, o Google Cloud está unificando suas experiências de IA sob a marca Gemini — e o ambiente evoluiu para o Vertex AI Studio.',
          'Independentemente da troca de nome, o papel da ferramenta é o mesmo e continua central: oferecer uma bancada visual dentro do Google Cloud onde você testa prompts (Zero-Shot, Few-Shot, chat estruturado), ajusta temperatura/Top-P, compara respostas entre modelos e aciona trabalhos de tuning sem precisar montar infraestrutura na mão.',
        ],
      },
      {
        title: 'Model Garden: um catálogo único para escolher o motor certo',
        paragraphs: [
          'Nem todo problema precisa do maior e mais caro modelo do mundo. Dentro da Vertex AI, o Model Garden funciona como um catálogo curado onde times de engenharia descobrem, testam, ajustam e implantam diferentes famílias de modelos em um só lugar:',
        ],
        bullets: [
          {
            label: 'Modelos próprios do Google (Gemini / histórico PaLM)',
            text: 'Família Gemini (Pro, Flash) para raciocínio multimodal, contexto longo e baixa latência, sucedendo a geração PaLM apresentada nas primeiras versões do curso.',
          },
          {
            label: 'Modelos abertos (Open Models)',
            text: 'Modelos como Gemma (da própria Google) e Llama, que podem ser implantados em endpoints dedicados quando há requisitos específicos de controle ou custo.',
          },
          {
            label: 'Modelos de parceiros e especializados',
            text: 'Opções de terceiros e modelos voltados a visão, embeddings e tarefas específicas integrados à governança e segurança do Google Cloud.',
          },
        ],
      },
      {
        title: 'Do protótipo à produção com IA Responsável e GEAR',
        paragraphs: [
          'Depois de validar um prompt no Vertex AI Studio, a própria interface gera o código pronto em Python (Vertex AI SDK / Google GenAI SDK), REST ou Node.js para integrar ao seu backend. É a ponte direta entre experimento e aplicação real.',
          'Por fim, o curso conecta essa jornada técnica ao próximo passo da Trilha 118 (Introduction to Generative AI) e ao programa Gemini Agent Ready (GEAR): construir aplicações e agentes com IA Responsável — configurando filtros de segurança, protegendo dados sensíveis, monitorando alucinações e mantendo humanos na revisão de decisões críticas.',
        ],
        table: {
          headers: ['Ferramenta / Conceito', 'Papel no fluxo de engenharia', 'Quando você usa'],
          rows: [
            [
              'Vertex AI Studio',
              'Playground visual para prompts, parâmetros e testes rápidos.',
              'Na fase de descoberta e validação de casos de uso.',
            ],
            [
              'Model Garden',
              'Catálogo centralizado de modelos Google, abertos e de parceiros.',
              'Para comparar custo, latência e escolher o modelo ideal.',
            ],
            [
              'Vertex AI Tuning / Pipelines',
              'Infraestrutura gerenciada para Prompt Tuning, LoRA e avaliação.',
              'Quando prompts puros não bastam e há dados curados.',
            ],
            [
              'SDK / APIs + IA Responsável',
              'Integração no app com filtros de segurança, logs e governança.',
              'Ao publicar a aplicação ou agente em produção.',
            ],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Próximo passo na plataforma',
          text: 'Abra o Laboratório de Prompts & Ajuste no menu lateral para testar Zero-Shot vs Few-Shot, variar Temperature/Top-P na prática e simular a escolha entre Prompt Design, Prompt Tuning e Fine-Tuning.',
        },
      },
    ],
    quiz: {
      id: 'llm-q6',
      question:
        'Qual é o papel principal do Vertex AI Studio e do Model Garden no ecossistema do Google Cloud?',
      options: [
        'Substituir o navegador do usuário final e impedir o uso de APIs externas.',
        'O Vertex AI Studio permite prototipar e ajustar prompts/modelos rapidamente, enquanto o Model Garden centraliza a descoberta e implantação de modelos do Google, abertos e de parceiros.',
        'Servir exclusivamente como repositório de imagens estáticas para websites.',
      ],
      correctIndex: 1,
      explanation:
        'Vertex AI Studio é a bancada de experimentação e ajuste; Model Garden é o catálogo unificado para explorar, customizar e implantar diferentes modelos fundacionais.',
    },
  },
];

export const LLM_GLOSSARY: LLMGlossaryItem[] = [
  {
    term: 'Large Language Model (LLM)',
    english: 'Modelo de Linguagem Grande',
    category: 'fundamentos',
    definition:
      'Modelo de Deep Learning pré-treinado em volumes massivos de texto e código (bilhões/trilhões de parâmetros) capaz de resolver diversas tarefas de linguagem.',
    moduleId: 'llm-01',
  },
  {
    term: 'Pré-treinamento',
    english: 'Pre-training',
    category: 'fundamentos',
    definition:
      'Primeira etapa do treino, auto-supervisionada em petabytes de dados, que ensina gramática, fatos e raciocínio ao modelo base.',
    moduleId: 'llm-02',
  },
  {
    term: 'Fine-tuning',
    english: 'Ajuste Fino',
    category: 'ajuste',
    definition:
      'Treinamento adicional supervisionado sobre um modelo pré-treinado usando um conjunto menor e específico de dados para especializá-lo em um domínio.',
    moduleId: 'llm-02',
  },
  {
    term: 'PaLM & Gemini',
    english: 'Pathways Language Model / Gemini',
    category: 'google-cloud',
    definition:
      'PaLM foi o modelo fundacional da Google baseado na arquitetura Pathways destacado nas primeiras versões do curso; Gemini é a família multimodal atual que unifica o ecossistema.',
    moduleId: 'llm-02',
  },
  {
    term: 'Prompt Design',
    english: 'Engenharia / Design de Prompt',
    category: 'prompting',
    definition:
      'Prática de estruturar instruções, contexto e exemplos no texto enviado ao LLM para obter a resposta desejada sem modificar os pesos do modelo.',
    moduleId: 'llm-04',
  },
  {
    term: 'Zero-Shot / One-Shot / Few-Shot',
    english: 'Aprendizado em Contexto',
    category: 'prompting',
    definition:
      'Inclusão de 0, 1 ou vários exemplos de entrada e saída dentro do próprio prompt para ensinar ao modelo o padrão e o formato esperados.',
    moduleId: 'llm-04',
  },
  {
    term: 'Temperature',
    english: 'Temperatura',
    category: 'prompting',
    definition:
      'Parâmetro de decodificação que controla a aleatoriedade da resposta: valores próximos de 0 geram saídas mais determinísticas; valores próximos de 1 aumentam a criatividade.',
    moduleId: 'llm-04',
  },
  {
    term: 'Top-K e Top-P',
    english: 'Amostragem de Tokens',
    category: 'prompting',
    definition:
      'Filtros de amostragem que restringem os candidatos ao próximo token: Top-K limita aos K mais prováveis; Top-P limita ao menor grupo cuja soma de probabilidades atinge P.',
    moduleId: 'llm-04',
  },
  {
    term: 'Prompt Tuning',
    english: 'Soft Prompts',
    category: 'ajuste',
    definition:
      'Método eficiente em parâmetros (PETM) que congela o LLM base e treina apenas um pequeno prefixo contínuo de vetores (tokens virtuais) para adaptar o modelo a uma tarefa.',
    moduleId: 'llm-05',
  },
  {
    term: 'PETM / PEFT',
    english: 'Parameter-Efficient Tuning Methods',
    category: 'ajuste',
    definition:
      'Família de técnicas (como Prompt Tuning e LoRA) que adaptam grandes modelos treinando menos de 1% dos parâmetros, economizando GPU e armazenamento.',
    moduleId: 'llm-05',
  },
  {
    term: 'Vertex AI Studio',
    english: 'Evolução do Generative AI Studio',
    category: 'google-cloud',
    definition:
      'Ambiente visual do Google Cloud para prototipar prompts, ajustar parâmetros de inferência, comparar respostas e exportar código para produção.',
    moduleId: 'llm-06',
  },
  {
    term: 'Model Garden',
    english: 'Jardim de Modelos (Vertex AI)',
    category: 'google-cloud',
    definition:
      'Catálogo unificado no Google Cloud para descobrir, testar, customizar e implantar modelos do Google (Gemini), modelos abertos (Gemma, Llama) e parceiros.',
    moduleId: 'llm-06',
  },
];

export const LLM_STRATEGIES: LLMStrategyOption[] = [
  {
    id: 'prompt-design',
    name: 'Prompt Design (Zero / Few-Shot)',
    subtitle: 'Ajuste no texto e nos parâmetros',
    weightsChanged: '0% (nenhum peso alterado)',
    dataNeeded: '0 a 10 exemplos no contexto',
    computeCost: 'Zero custo de treino (apenas inferência)',
    iterationSpeed: 'Segundos — edite o prompt e rode',
    bestFor: 'Prototipagem rápida, sumarização, Q&A com RAG, extração e classificação com regras claras.',
    tradeoff: 'Consome tokens de contexto se precisar de muitos exemplos; não ensina jargão ultra-denso.',
  },
  {
    id: 'prompt-tuning',
    name: 'Prompt Tuning / PETM (LoRA)',
    subtitle: 'Base congelada + pequeno adaptador treinável',
    weightsChanged: '0,01% a 1% dos parâmetros',
    dataNeeded: '200 a 5.000 exemplos rotulados',
    computeCost: 'Baixo — um modelo base atende dezenas de tarefas',
    iterationSpeed: 'Minutos a poucas horas de job gerenciado',
    bestFor: 'Padronizar formato/tom corporativo, classificação de domínio específico e economia de tokens em produção.',
    tradeoff: 'Exige curadoria de dataset de treino/validação e ciclo de avaliação antes do deploy.',
  },
  {
    id: 'fine-tuning',
    name: 'Fine-Tuning Completo',
    subtitle: 'Atualização ampla dos pesos da rede',
    weightsChanged: 'Até 100% dos parâmetros',
    dataNeeded: '10.000+ exemplos de alta qualidade',
    computeCost: 'Alto — treino longo e cópia completa para servir',
    iterationSpeed: 'Horas a dias + custo contínuo de hospedagem',
    bestFor: 'Domínios altamente especializados (linguagem científica, código proprietário extenso) ou destilação para modelo pequeno.',
    tradeoff: 'Risco de overfitting e perda de capacidade geral se o dataset não for bem balanceado.',
  },
];

export const LLM_PROMPT_TASKS: LLMPromptTask[] = [
  {
    id: 'sentimento',
    title: 'Classificação de Sentimento (E-commerce)',
    category: 'Classificação',
    instruction: 'Classifique a avaliação do cliente e identifique o tema principal.',
    inputSample:
      '"O fone tem um som excelente e a bateria dura bastante, mas a entrega atrasou 5 dias e ninguém respondeu no chat."',
    zeroShotPrompt:
      'Classifique o sentimento da avaliação abaixo e diga qual foi o problema.\n\nAvaliação: "O fone tem um som excelente e a bateria dura bastante, mas a entrega atrasou 5 dias e ninguém respondeu no chat."',
    oneShotPrompt:
      'Classifique o sentimento e o tema principal seguindo o formato do exemplo.\n\nExemplo:\nAvaliação: "Produto chegou rápido, porém veio com risco na tela."\nSaída: Misto | Qualidade\n\nAvaliação: "O fone tem um som excelente e a bateria dura bastante, mas a entrega atrasou 5 dias e ninguém respondeu no chat."\nSaída:',
    fewShotPrompt:
      'Classifique a avaliação seguindo exatamente o padrão JSON dos exemplos.\n\nAvaliação: "Entrega rápida e embalagem impecável."\nSaída: {"sentimento":"positivo","temas":["logistica","qualidade"]}\n\nAvaliação: "Som baixo e microfone falhando na primeira semana."\nSaída: {"sentimento":"negativo","temas":["qualidade"]}\n\nAvaliação: "Produto ótimo, mas demorou 10 dias para postar."\nSaída: {"sentimento":"misto","temas":["qualidade","logistica"]}\n\nAvaliação: "O fone tem um som excelente e a bateria dura bastante, mas a entrega atrasou 5 dias e ninguém respondeu no chat."\nSaída:',
    outputs: {
      zeroShotLowTemp:
        'O sentimento da avaliação é misto (positivo em relação à qualidade do som e bateria do fone, mas negativo quanto ao atraso de 5 dias na entrega e à falta de resposta no atendimento).',
      zeroShotHighTemp:
        'Sentimento predominantemente frustrado, apesar dos elogios iniciais ao áudio! O cliente parece chateado principalmente pela demora logística e silêncio no suporte.',
      oneShotLowTemp: 'Misto | Logística e Atendimento',
      fewShotLowTemp: '{"sentimento":"misto","temas":["qualidade","logistica","atendimento"]}',
      fewShotHighTemp:
        '{"sentimento":"misto","temas":["audio_bateria","atraso_entrega","suporte_ausente"]}',
    },
    tip: 'Observe como em Zero-Shot a saída vem em prosa livre (difícil de parsear em código). Com Few-Shot + Temperature baixa (0.0–0.2), o JSON respeita o esquema exato.',
  },
  {
    id: 'resumo',
    title: 'Sumarização Executiva de Ata',
    category: 'Sumarização',
    instruction: 'Transforme anotações de reunião em um resumo objetivo de decisões e pendências.',
    inputSample:
      '"Discutimos a migração do banco na sexta às 23h. A Ana confirmou o backup completo antes da janela. O Carlos alertou que o serviço de notas fiscais precisa ficar em manutenção por 20 min. Ficou combinado testar o rollback em homologação na quarta."',
    zeroShotPrompt:
      'Resuma a anotação de reunião abaixo em tópicos curtos:\n\n"Discutimos a migração do banco na sexta às 23h. A Ana confirmou o backup completo antes da janela. O Carlos alertou que o serviço de notas fiscais precisa ficar em manutenção por 20 min. Ficou combinado testar o rollback em homologação na quarta."',
    oneShotPrompt:
      'Resuma seguindo o modelo.\n\nExemplo:\nNota: "Lançamos o app na terça. João revisará os logs."\nResumo:\n- Evento: Lançamento do app (terça)\n- Ação: João revisa logs\n\nNota: "Discutimos a migração do banco na sexta às 23h. A Ana confirmou o backup completo antes da janela. O Carlos alertou que o serviço de notas fiscais precisa ficar em manutenção por 20 min. Ficou combinado testar o rollback em homologação na quarta."\nResumo:',
    fewShotPrompt:
      'Extraia Evento, Risco e Próximas Ações no padrão abaixo.\n\nNota: "Atualização de API no domingo 02h. Risco de 5 min offline. Bia valida webhook."\nSaída:\n• Janela: Domingo, 02h (API)\n• Impacto: 5 min offline\n• Ações: Bia valida webhook\n\nNota: "Troca de certificado TLS amanhã. Sem indisponibilidade prevista. Leo acompanha métricas."\nSaída:\n• Janela: Amanhã (Certificado TLS)\n• Impacto: Sem indisponibilidade\n• Ações: Leo acompanha métricas\n\nNota: "Discutimos a migração do banco na sexta às 23h. A Ana confirmou o backup completo antes da janela. O Carlos alertou que o serviço de notas fiscais precisa ficar em manutenção por 20 min. Ficou combinado testar o rollback em homologação na quarta."\nSaída:',
    outputs: {
      zeroShotLowTemp:
        '• Migração do banco agendada para sexta-feira às 23h.\n• Ana responsável pelo backup completo antes da janela.\n• Serviço de notas fiscais ficará 20 minutos em manutenção.\n• Teste de rollback em homologação marcado para quarta-feira.',
      zeroShotHighTemp:
        'Aqui estão os pontos principais da conversa: a equipe planeja migrar o banco na noite de sexta (23h), garantindo segurança com backup prévio da Ana e ensaio de rollback na quarta. Vale avisar os usuários sobre os 20 minutos de pausa nas notas fiscais!',
      oneShotLowTemp:
        '- Evento: Migração do banco (sexta, 23h; notas fiscais paradas 20 min)\n- Ação: Ana faz backup prévio; equipe testa rollback em homologação na quarta',
      fewShotLowTemp:
        '• Janela: Sexta, 23h (Migração do banco)\n• Impacto: 20 min em manutenção (serviço de notas fiscais)\n• Ações: Ana confirma backup prévio; testar rollback em homologação na quarta',
      fewShotHighTemp:
        '• Janela: Sexta à noite, 23h (Migração do BD)\n• Impacto: ~20 min de pausa no emissor de notas\n• Ações: Backup com a Ana + ensaio de rollback na quarta em homologação',
    },
    tip: 'Em sumarização, One-Shot ou Few-Shot impõe exatamente quais colunas ou marcadores você quer ver no relatório diário do time.',
  },
  {
    id: 'extracao',
    title: 'Extração Estruturada de Chamado (Q&A / Dados)',
    category: 'Extração',
    instruction: 'Converta um relato informal de suporte em um registro estruturado.',
    inputSample:
      '"Oi, sou a Mariana da Loja Sul (CNPJ 12.345.678/0001-90). Desde ontem à tarde o PDV 03 não imprime o cupom fiscal e aparece erro E-402."',
    zeroShotPrompt:
      'Extraia cliente, equipamento e código de erro do relato:\n\n"Oi, sou a Mariana da Loja Sul (CNPJ 12.345.678/0001-90). Desde ontem à tarde o PDV 03 não imprime o cupom fiscal e aparece erro E-402."',
    oneShotPrompt:
      'Extraia os campos conforme o exemplo.\n\nRelato: "Sou o Pedro da Matriz. O leitor de código parou com erro L-10."\nCampos: cliente=Matriz | contato=Pedro | ativo=leitor de código | erro=L-10\n\nRelato: "Oi, sou a Mariana da Loja Sul (CNPJ 12.345.678/0001-90). Desde ontem à tarde o PDV 03 não imprime o cupom fiscal e aparece erro E-402."\nCampos:',
    fewShotPrompt:
      'Converta o relato em campos normalizados (use "N/I" se não informado).\n\nRelato: "Pedro da Matriz: leitor parou com erro L-10."\nSaída: empresa="Matriz" | contato="Pedro" | dispositivo="leitor" | codigo="L-10"\n\nRelato: "Aqui é o Lucas. A impressora térmica travou sem código na tela."\nSaída: empresa="N/I" | contato="Lucas" | dispositivo="impressora térmica" | codigo="N/I"\n\nRelato: "Oi, sou a Mariana da Loja Sul (CNPJ 12.345.678/0001-90). Desde ontem à tarde o PDV 03 não imprime o cupom fiscal e aparece erro E-402."\nSaída:',
    outputs: {
      zeroShotLowTemp: 'Cliente: Mariana (Loja Sul)\nEquipamento: PDV 03\nErro: E-402',
      zeroShotHighTemp:
        'Claro! O chamado foi aberto pela Mariana representando a Loja Sul (CNPJ 12.345.678/0001-90), relatando falha de impressão no PDV 03 com código E-402.',
      oneShotLowTemp: 'cliente=Loja Sul | contato=Mariana | ativo=PDV 03 | erro=E-402',
      fewShotLowTemp: 'empresa="Loja Sul" | contato="Mariana" | dispositivo="PDV 03" | codigo="E-402"',
      fewShotHighTemp:
        'empresa="Loja Sul (12.345.678/0001-90)" | contato="Mariana" | dispositivo="PDV 03" | codigo="E-402"',
    },
    tip: 'Note como um exemplo negativo ou com dado ausente ("N/I") no Few-Shot ensina o modelo a não inventar campos quando uma informação não aparece no relato!',
  },
];
