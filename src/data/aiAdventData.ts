import type { CourseModule } from './courseData';

export type AIAdventVisualKind =
  | 'ai-rag'
  | 'ai-inference'
  | 'ai-embeddings'
  | 'ai-context'
  | 'ai-tokens'
  | 'ai-search'
  | 'ai-mcp'
  | 'ai-models'
  | 'ai-tool-calling';

export interface AIAdventWindowMeta {
  moduleId: string;
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  short: string;
  color: string;
  takeaway: string;
  visual: AIAdventVisualKind;
  shape: 'arch' | 'round' | 'rect';
  decor: 'garland' | 'wreath' | 'balcony' | 'pediment' | 'awning' | 'sill' | 'none';
  cover: 'curtain-left' | 'none' | 'shutters-cracked' | 'blind-half' | 'curtains-tied' | 'curtain-right';
  interior: 'desk' | 'hanging' | 'floating';
}

export const AI_ADVENT_WINDOWS: AIAdventWindowMeta[] = [
  {
    moduleId: 'ai-mod-01',
    slug: 'rag',
    number: '01',
    title: 'RAG',
    eyebrow: 'Busca + geração',
    short: 'Como a IA encontra os fatos certos antes de responder.',
    color: '#ed7457',
    takeaway: 'Pesquise primeiro. Fale depois.',
    visual: 'ai-rag',
    shape: 'arch',
    decor: 'garland',
    cover: 'curtain-left',
    interior: 'desk',
  },
  {
    moduleId: 'ai-mod-02',
    slug: 'inferencia',
    number: '02',
    title: 'Inferência',
    eyebrow: 'O momento de fazer sentido',
    short: 'O que acontece quando um modelo treinado encontra sua pergunta.',
    color: '#e0ad42',
    takeaway: 'Treinamento é o ensaio. Inferência é a apresentação.',
    visual: 'ai-inference',
    shape: 'round',
    decor: 'wreath',
    cover: 'none',
    interior: 'hanging',
  },
  {
    moduleId: 'ai-mod-03',
    slug: 'embeddings',
    number: '03',
    title: 'Embeddings',
    eyebrow: 'Significado com coordenadas',
    short: 'Como palavras viram pontos em um mapa de significado.',
    color: '#4c9b91',
    takeaway: 'O significado pode ter um endereço.',
    visual: 'ai-embeddings',
    shape: 'arch',
    decor: 'balcony',
    cover: 'shutters-cracked',
    interior: 'floating',
  },
  {
    moduleId: 'ai-mod-04',
    slug: 'janela-de-contexto',
    number: '04',
    title: 'Janela de Contexto',
    eyebrow: 'A mesa de trabalho do modelo',
    short: 'A quantidade de conversa que uma IA consegue segurar de uma vez.',
    color: '#8a74b9',
    takeaway: 'Mais espaço na mesa significa mais informação visível.',
    visual: 'ai-context',
    shape: 'rect',
    decor: 'pediment',
    cover: 'blind-half',
    interior: 'desk',
  },
  {
    moduleId: 'ai-mod-05',
    slug: 'tokens',
    number: '05',
    title: 'Tokens',
    eyebrow: 'Os pequenos blocos de construção',
    short: 'Por que a IA conta pedaços de palavras em vez de frases inteiras.',
    color: '#e4839d',
    takeaway: 'Peças pequenas permitem que a linguagem continue flexível.',
    visual: 'ai-tokens',
    shape: 'arch',
    decor: 'garland',
    cover: 'curtains-tied',
    interior: 'floating',
  },
  {
    moduleId: 'ai-mod-06',
    slug: 'busca-semantica',
    number: '06',
    title: 'Busca Semântica',
    eyebrow: 'Buscar pelo que você quer dizer',
    short: 'Encontrar o resultado certo mesmo quando as palavras não coincidem.',
    color: '#5c84b8',
    takeaway: 'Uma boa busca escuta a pergunta por trás das palavras.',
    visual: 'ai-search',
    shape: 'rect',
    decor: 'none',
    cover: 'shutters-cracked',
    interior: 'desk',
  },
  {
    moduleId: 'ai-mod-07',
    slug: 'mcp',
    number: '07',
    title: 'MCP',
    eyebrow: 'Uma tomada comum para IA',
    short: 'Um jeito padronizado de conectar a IA às ferramentas ao redor dela.',
    color: '#3b9b83',
    takeaway: 'Uma tomada comum, muitas conexões úteis.',
    visual: 'ai-mcp',
    shape: 'rect',
    decor: 'sill',
    cover: 'curtain-right',
    interior: 'hanging',
  },
  {
    moduleId: 'ai-mod-08',
    slug: 'modelos',
    number: '08',
    title: 'Modelos',
    eyebrow: 'Diferentes tipos de mentes',
    short: 'Por que não existe uma única "melhor" IA para todo trabalho.',
    color: '#c76a5d',
    takeaway: 'Escolha para o momento, não pelo hype.',
    visual: 'ai-models',
    shape: 'rect',
    decor: 'awning',
    cover: 'blind-half',
    interior: 'floating',
  },
  {
    moduleId: 'ai-mod-09',
    slug: 'tool-calling',
    number: '09',
    title: 'Tool Calling',
    eyebrow: 'Quando a IA dá um passo',
    short: 'Como uma IA pede para outro programa executar algo útil.',
    color: '#bb8c39',
    takeaway: 'O modelo decide qual ajuda pedir.',
    visual: 'ai-tool-calling',
    shape: 'rect',
    decor: 'sill',
    cover: 'curtains-tied',
    interior: 'desk',
  },
];

export const AI_ADVENT_MODULES: CourseModule[] = [
  {
    id: 'ai-mod-01',
    number: '01',
    shortTitle: 'RAG (Busca + Geração)',
    title: 'Janela 01 — RAG: Como a IA Encontra Fatos Antes de Responder',
    duration: '5 min',
    timestamp: 'Janela 01/09 • Busca + Geração',
    sourceLabel: 'Calendário da IA',
    lead: 'Geração Aumentada por Recuperação (RAG) permite que uma IA consulte documentos confiáveis, traga os melhores trechos para o prompt e responda com base em evidências reais.',
    quote: {
      text: 'Pesquise primeiro. Fale depois.',
      author: 'Princípio central do RAG',
    },
    diagram: 'ai-rag',
    sections: [
      {
        title: 'Em português claro & Analogia: Dar uma cola confiável para o modelo',
        paragraphs: [
          'Um modelo aprende padrões amplos e conhecimento geral a partir de grandes coleções de texto. Porém, ele não foi treinado com detalhes privados — como o manual de RH da sua empresa, o estoque de hoje ou a localização exata da sua equipe de TI.',
          'Sem essa informação, o modelo pode tentar adivinhar ou repetir algo parecido que aprendeu em outro lugar. O RAG primeiro pesquisa em fontes confiáveis (manuais internos, políticas, catálogos) e coloca os trechos mais relevantes diante do modelo como uma cola autorizada, para que ele responda usando fatos reais em vez de depender apenas da memória.',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'O fluxo de RAG conecta um buscador confiável diretamente antes da etapa de geração de resposta do modelo:',
        ],
        bullets: [
          {
            label: 'Passo 01 — Formular a consulta',
            text: 'Transformar a pergunta do usuário em uma consulta de busca útil (por palavras-chave, vetores semânticos ou busca híbrida).',
          },
          {
            label: 'Passo 02 — Recuperar passagens aprovadas',
            text: 'Buscar e ranquear os trechos mais relevantes dentro de fontes autorizadas e atualizadas.',
          },
          {
            label: 'Passo 03 — Responder com evidências',
            text: 'Injetar esses trechos no prompt do modelo para que ele redija a resposta fundamentada e auditável.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'Sempre que a resposta precisa estar atualizada ou ligada a dados privados da organização, o RAG é o padrão de mercado:',
        ],
        table: {
          headers: ['Aplicação', 'Como o RAG ajuda na prática'],
          rows: [
            ['Assistentes internos', 'Respondem dúvidas sobre políticas de férias, reembolso e docs de engenharia usando o manual vigente.'],
            ['Copilotos de suporte', 'Mostram passos exatos de troubleshooting enquanto o atendente conversa com o cliente.'],
            ['Ferramentas de pesquisa', 'Resumem contratos, artigos ou relatórios mantendo o trecho original visível para conferência.'],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Dica prática',
          text: 'RAG não substitui controle de acesso: garanta que a busca filtre apenas documentos que o usuário atual tem permissão de ler.',
        },
      },
    ],
    quiz: {
      id: 'ai-q1',
      question: 'Por que usamos RAG em vez de confiar apenas no conhecimento memorizado pelo modelo durante o treinamento?',
      options: [
        'Porque o RAG permite que o modelo consulte dados privados e atualizados em fontes confiáveis antes de responder, reduzindo alucinações.',
        'Porque o RAG altera permanentemente os pesos da rede neural a cada pergunta do usuário.',
        'Porque o RAG elimina a necessidade de qualquer janela de contexto.',
      ],
      correctIndex: 0,
      explanation:
        'O modelo congelado não conhece dados privados ou eventos posteriores ao treino. O RAG recupera trechos confiáveis no momento da pergunta e os entrega no prompt.',
    },
  },
  {
    id: 'ai-mod-02',
    number: '02',
    shortTitle: 'Inferência',
    title: 'Janela 02 — Inferência: O Momento de Fazer Sentido',
    duration: '5 min',
    timestamp: 'Janela 02/09 • Execução do Modelo',
    sourceLabel: 'Calendário da IA',
    lead: 'Inferência é o ato de executar um modelo já treinado sobre uma entrada nova para produzir uma previsão, gerar texto, classificar algo ou escolher a próxima ação.',
    quote: {
      text: 'Treinamento é o ensaio. Inferência é a apresentação no palco.',
      author: 'Princípio de execução em IA',
    },
    diagram: 'ai-inference',
    sections: [
      {
        title: 'Em português claro & Analogia: Usando o que o modelo aprendeu',
        paragraphs: [
          'Treinamento é a fase em que um modelo observa milhões ou bilhões de exemplos e aprende padrões estatísticos profundos.',
          'Inferência é o que acontece depois, quando você envia algo novo para esse modelo já treinado. Se você digita o começo de uma frase como "Há previsão de chuva...", o modelo aplica seus padrões aprendidos para prever o que vem a seguir ("leve um guarda-chuva"). Ele não aprende do zero a cada chamada; ele aplica o conhecimento já consolidado.',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'Cada requisição de API ou chat em IA dispara um ciclo de inferência:',
        ],
        bullets: [
          {
            label: 'Passo 01 — Receber a entrada',
            text: 'O sistema recebe um prompt de texto, uma imagem, áudio ou leitura de sensor.',
          },
          {
            label: 'Passo 02 — Processar pelos pesos aprendidos',
            text: 'A entrada percorre as camadas da rede neural (sem modificar os pesos) calculando distribuições de probabilidade.',
          },
          {
            label: 'Passo 03 — Devolver a saída',
            text: 'O modelo retorna texto gerado, um rótulo de classificação, uma previsão numérica ou uma pontuação de confiança.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'Todo recurso de IA rodando em produção para usuários finais é uma carga de trabalho de inferência:',
        ],
        table: {
          headers: ['Cenário', 'Saída da inferência'],
          rows: [
            ['Autocompletar', 'Prevê a próxima frase ou linha de código enquanto você digita um e-mail ou programa.'],
            ['Detecção de fraude', 'Pontua uma transação em milissegundos contra padrões históricos de risco.'],
            ['Sistemas de visão', 'Identifica objetos, placas ou defeitos em uma linha de fábrica em tempo real.'],
          ],
        },
        callout: {
          tone: 'warn',
          title: 'Custo e Latência',
          text: 'O treinamento acontece poucas vezes; a inferência acontece milhões de vezes por dia. Otimizar latência e tokens de inferência define a viabilidade do produto.',
        },
      },
    ],
    quiz: {
      id: 'ai-q2',
      question: 'O que diferencia inferência de treinamento em um modelo de IA?',
      options: [
        'Durante a inferência o modelo altera seus pesos internos permanentemente para memorizar cada conversa.',
        'Treinamento ajusta os pesos do modelo com muitos exemplos; inferência executa o modelo já treinado sobre uma nova entrada para gerar uma saída.',
        'Inferência só existe em modelos de visão computacional, nunca em modelos de texto.',
      ],
      correctIndex: 1,
      explanation:
        'Na inferência os pesos estão congelados: o modelo aplica os padrões aprendidos no treinamento ao novo input recebido no momento.',
    },
  },
  {
    id: 'ai-mod-03',
    number: '03',
    shortTitle: 'Embeddings',
    title: 'Janela 03 — Embeddings: Significado com Coordenadas',
    duration: '5 min',
    timestamp: 'Janela 03/09 • Espaço Vetorial',
    sourceLabel: 'Calendário da IA',
    lead: 'Um embedding transforma texto, imagens ou outros dados em uma lista de números que captura relações e significado, fazendo itens parecidos caírem próximos nesse espaço.',
    quote: {
      text: 'O significado pode ter um endereço.',
      author: 'Intuição sobre vetores semânticos',
    },
    diagram: 'ai-embeddings',
    sections: [
      {
        title: 'Em português claro & Analogia: Um mapa organizado por significado',
        paragraphs: [
          'Imagine colocar todas as frases possíveis sobre um mapa gigante. Frases sobre "reembolso" apareceriam bem perto de frases sobre "devolução de produto", mesmo quando usam palavras completamente diferentes.',
          'Já uma frase sobre "fazer pizza" ou "pôr do sol" ficaria em outro canto distante desse mapa. Um embedding atribui coordenadas numéricas (um vetor) a cada item nesse mapa de significado, permitindo que o software meça matematicamente o quanto duas ideias são parecidas.',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'Transformar linguagem em geometria torna a comparação de ideias rápida e escalável:',
        ],
        bullets: [
          {
            label: 'Passo 01 — Vetorização',
            text: 'Converter cada texto ou imagem em um vetor numérico (por exemplo, centenas ou milhares de dimensões).',
          },
          {
            label: 'Passo 02 — Espaço compartilhado',
            text: 'Posicionar todos os vetores no mesmo espaço onde distância e ângulo representam similaridade semântica.',
          },
          {
            label: 'Passo 03 — Comparação por distância',
            text: 'Calcular a proximidade (como similaridade de cosseno) para achar vizinhos relacionados em milissegundos.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'Embeddings são a engrenagem silenciosa por trás de recomendação, agrupamento e memória de longa duração:',
        ],
        table: {
          headers: ['Aplicação', 'Como usa embeddings'],
          rows: [
            ['Motores de recomendação', 'Sugere artigos, produtos ou músicas vizinhos no mapa ao que a pessoa curtiu.'],
            ['Detecção de duplicatas', 'Identifica chamados ou documentos que dizem a mesma coisa com palavras diferentes.'],
            ['Memória de assistentes', 'Armazena trechos de conversas anteriores para recuperar lembranças relevantes depois.'],
          ],
        },
      },
    ],
    quiz: {
      id: 'ai-q3',
      question: 'Por que "reembolso" e "devolução da compra" ficam próximos no espaço de embeddings?',
      options: [
        'Porque possuem a mesma quantidade de letras e começam com consoantes.',
        'Porque o modelo de embedding codifica significado e contexto em vetores numéricos, posicionando ideias semanticamente próximas perto uma da outra.',
        'Porque o banco de dados ordena as palavras em ordem alfabética.',
      ],
      correctIndex: 1,
      explanation:
        'Embeddings capturam relações semânticas em coordenadas numéricas; termos que aparecem em contextos parecidos ficam em regiões vizinhas do espaço vetorial.',
    },
  },
  {
    id: 'ai-mod-04',
    number: '04',
    shortTitle: 'Janela de Contexto',
    title: 'Janela 04 — Janela de Contexto: A Mesa de Trabalho do Modelo',
    duration: '5 min',
    timestamp: 'Janela 04/09 • Memória de Trabalho',
    sourceLabel: 'Calendário da IA',
    lead: 'A janela de contexto é a quantidade máxima de texto que um modelo consegue considerar em uma única requisição: prompt, histórico, instruções, documentos recuperados e resposta.',
    quote: {
      text: 'Mais espaço na mesa significa mais informação visível ao mesmo tempo.',
      author: 'Analogia da escrivaninha de trabalho',
    },
    diagram: 'ai-context',
    sections: [
      {
        title: 'Em português claro & Analogia: O espaço de trabalho do modelo',
        paragraphs: [
          'Pense na janela de contexto como os papéis espalhados agora sobre uma escrivaninha. O modelo consegue trabalhar com tudo o que está em cima da mesa: sua última mensagem, a conversa anterior, as instruções de sistema e os documentos trazidos por RAG.',
          'Mas a mesa tem tamanho físico limitado. Quando chega informação demais, o material mais antigo ou menos relevante precisa ser retirado da mesa ou resumido para que o modelo consiga continuar raciocinando e escrevendo.',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'A cada turno de conversa, a aplicação monta novamente tudo o que vai entrar dentro da moldura do modelo:',
        ],
        bullets: [
          {
            label: 'Passo 01 — Reunir o pacote',
            text: 'Coletar instruções do sistema, mensagens anteriores, documentos recuperados e a pergunta atual.',
          },
          {
            label: 'Passo 02 — Ajustar ao limite de tokens',
            text: 'Garantir que a soma não ultrapasse o teto da janela, podando mensagens antigas ou resumindo o histórico.',
          },
          {
            label: 'Passo 03 — Gerar dentro da moldura',
            text: 'O modelo escreve a resposta enxergando apenas o que coube dentro da janela naquele instante.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'Janelas maiores permitem tarefas mais amplas, mas gerenciar o que entra na mesa continua essencial:',
        ],
        table: {
          headers: ['Aplicação', 'O que cabe na janela'],
          rows: [
            ['Revisão de contratos', 'Comparar cláusulas em dezenas de páginas de um manual técnico ou contrato completo.'],
            ['Assistentes multi-turno', 'Manter coerência enquanto o usuário faz perguntas de acompanhamento ("e quanto ao custo?").'],
            ['Ajuda em código', 'Incluir múltiplos arquivos relacionados para o modelo diagnosticar um bug entre módulos.'],
          ],
        },
        callout: {
          tone: 'warn',
          title: 'Atenção à poluição de contexto',
          text: 'Mesmo com janelas grandes, despejar texto irrelevante reduz a atenção do modelo no que importa ("lost in the middle"). Contexto curado supera contexto gigante.',
        },
      },
    ],
    quiz: {
      id: 'ai-q4',
      question: 'O que acontece quando uma conversa ultrapassa o limite da janela de contexto de um modelo?',
      options: [
        'O modelo guarda automaticamente todas as mensagens antigas em um disco eterno dentro dos próprios pesos.',
        'Partes mais antigas ou excedentes precisam ser descartadas ou resumidas, pois o modelo só enxerga o que cabe dentro da janela naquela requisição.',
        'O modelo dobra a velocidade de resposta porque ignora as instruções de sistema.',
      ],
      correctIndex: 1,
      explanation:
        'Modelos são stateless entre chamadas: tudo que o modelo considera precisa estar dentro da janela de contexto atual. O que fica fora não é visto.',
    },
  },
  {
    id: 'ai-mod-05',
    number: '05',
    shortTitle: 'Tokens',
    title: 'Janela 05 — Tokens: Os Pequenos Blocos de Construção',
    duration: '5 min',
    timestamp: 'Janela 05/09 • Tokenização',
    sourceLabel: 'Calendário da IA',
    lead: 'Tokens são os pequenos pedaços de texto que um modelo lê e escreve. Um token pode ser uma palavra inteira, parte de uma palavra, um espaço ou pontuação.',
    quote: {
      text: 'Peças pequenas permitem que a linguagem continue flexível.',
      author: 'Princípio de tokenização por subpalavras',
    },
    diagram: 'ai-tokens',
    sections: [
      {
        title: 'Em português claro & Analogia: Texto cortado em peças gerenciáveis',
        paragraphs: [
          'Um modelo não lê texto exatamente uma palavra inteira de cada vez. Antes do processamento, um tokenizador fatia o texto em blocos reutilizáveis chamados tokens.',
          'Uma palavra comum e curta pode virar apenas 1 token, enquanto uma palavra longa ou com acentuação como "Inesquecível!" pode ser dividida em 4 ou 5 tokens (ex.: "In" + "es" + "quec" + "ível" + "!"). Cada pedaço vira um ID numérico, e o modelo prevê um novo token por vez para montar sua resposta.',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'A tokenização é a ponte entre texto humano e números que a rede neural processa:',
        ],
        bullets: [
          {
            label: 'Passo 01 — Fatiar com o tokenizador',
            text: 'Dividir o texto de entrada em pedaços recorrentes (subpalavras, espaços e símbolos).',
          },
          {
            label: 'Passo 02 — Converter em IDs',
            text: 'Mapear cada pedaço para seu número correspondente no vocabulário do modelo (ex.: 482, 9.021, 1.347).',
          },
          {
            label: 'Passo 03 — Prever token a token',
            text: 'Gerar o próximo ID de token em sequência e decodificar de volta em texto até o sinal de parada.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'Entender tokens explica desde o preço da API até o efeito de digitação em tempo real:',
        ],
        table: {
          headers: ['Aspecto', 'Relação direta com tokens'],
          rows: [
            ['Uso e cobrança', 'Provedores medem consumo e cobram por tokens de entrada (input) e saída (output).'],
            ['Capacidade do contexto', 'Limites como 128k ou 200k são medidos em tokens, não em palavras ou páginas.'],
            ['Respostas em streaming', 'O texto aparece aos poucos na tela justamente porque o modelo emite um token por vez.'],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Curiosidade prática em PT-BR',
          text: 'Textos em português costumam usar ~20% a 40% mais tokens que o equivalente em inglês por causa de acentos, flexões verbais e vocabulário.',
        },
      },
    ],
    quiz: {
      id: 'ai-q5',
      question: 'Por que modelos de linguagem dividem texto em tokens (subpalavras) em vez de trabalhar só com palavras inteiras?',
      options: [
        'Para manter um vocabulário compacto e flexível capaz de lidar com palavras raras, compostas, código e outros idiomas.',
        'Porque redes neurais só aceitam palavras com exatamente 4 letras.',
        'Para impedir que a resposta seja transmitida em streaming.',
      ],
      correctIndex: 0,
      explanation:
        'Subpalavras equilibram eficiência e cobertura: palavras comuns ficam inteiras e palavras novas ou longas são montadas combinando peças conhecidas.',
    },
  },
  {
    id: 'ai-mod-06',
    number: '06',
    shortTitle: 'Busca Semântica',
    title: 'Janela 06 — Busca Semântica: Buscar pelo que Você Quer Dizer',
    duration: '5 min',
    timestamp: 'Janela 06/09 • Intenção acima de Letras',
    sourceLabel: 'Calendário da IA',
    lead: 'A busca semântica compara o significado e a intenção da consulta com o significado dos documentos indexados, encontrando resultados certos mesmo sem palavras idênticas.',
    quote: {
      text: 'Uma boa busca escuta a pergunta por trás das palavras.',
      author: 'Princípio de busca orientada a intenção',
    },
    diagram: 'ai-search',
    sections: [
      {
        title: 'Em português claro & Analogia: Procurar pela ideia, não só pelas palavras',
        paragraphs: [
          'Uma busca tradicional por palavra-chave procura exatamente os termos digitados. Se você pesquisar "lugar silencioso para trabalhar", ela pode deixar passar um documento excelente intitulado "áreas de estudo com baixo ruído".',
          'A busca semântica compara embeddings para identificar o que tem significado próximo. Assim, "café calmo" (0.94) e "mesa na biblioteca" (0.88) aparecem no topo, enquanto "escritório movimentado" (0.31) cai no ranking mesmo contendo a palavra "escritório".',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'A busca semântica transforma busca textual em comparação geométrica:',
        ],
        bullets: [
          {
            label: 'Passo 01 — Indexar em vetores',
            text: 'Gerar vetores de embedding tanto para os documentos do acervo quanto para a pergunta do usuário.',
          },
          {
            label: 'Passo 02 — Medir similaridade',
            text: 'Comparar o vetor da pergunta contra o índice vetorial por proximidade de significado.',
          },
          {
            label: 'Passo 03 — Ranquear os mais próximos',
            text: 'Ordenar do maior grau de correspondência semântica para o menor e exibir os melhores resultados.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'A busca semântica transforma barras de pesquisa rígidas em assistentes que entendem linguagem natural:',
        ],
        table: {
          headers: ['Ambiente', 'Exemplo de ganho semântico'],
          rows: [
            ['E-commerce', 'Relaciona "jaqueta de chuva para pedalar" com produtos cadastrados como "corta-vento impermeável".'],
            ['Suporte ao cliente', 'Localiza o artigo certo na base de ajuda mesmo quando o cliente usa palavras informais.'],
            ['Busca no trabalho', 'Encontra uma decisão de projeto antiga sem precisar lembrar o nome exato do arquivo.'],
          ],
        },
      },
    ],
    quiz: {
      id: 'ai-q6',
      question: 'Qual é a principal vantagem da busca semântica sobre a busca tradicional por palavras-chave?',
      options: [
        'Ela encontra documentos relacionados pela intenção e significado, mesmo quando usam sinônimos ou palavras diferentes da consulta.',
        'Ela funciona exclusivamente com arquivos PDF escaneados sem texto.',
        'Ela elimina a necessidade de indexar documentos antes da pesquisa.',
      ],
      correctIndex: 0,
      explanation:
        'Ao comparar embeddings no espaço vetorial, a busca semântica captura sinônimos, contexto e intenção por trás da frase.',
    },
  },
  {
    id: 'ai-mod-07',
    number: '07',
    shortTitle: 'MCP (Model Context Protocol)',
    title: 'Janela 07 — MCP: Uma Tomada Comum para Ferramentas de IA',
    duration: '6 min',
    timestamp: 'Janela 07/09 • Padrão Aberto de Integração',
    sourceLabel: 'Calendário da IA',
    lead: 'O Model Context Protocol (MCP) é um conjunto compartilhado de regras para expor ferramentas, recursos e prompts a aplicações de IA, evitando integrações sob medida para cada par modelo-sistema.',
    quote: {
      text: 'Uma tomada comum, muitas conexões úteis.',
      author: 'Analogia do padrão MCP',
    },
    diagram: 'ai-mcp',
    sections: [
      {
        title: 'Em português claro & Analogia: Uma conexão padrão para ferramentas de IA',
        paragraphs: [
          'Aplicações de IA frequentemente precisam conversar com sistemas externos: arquivos, agendas, bancos de dados ou ferramentas de desenvolvimento. Sem um padrão compartilhado, cada aplicativo precisa inventar um conector diferente para cada ferramenta.',
          'O MCP oferece uma forma universal para esses sistemas descreverem o que oferecem e como a IA pode usá-los. Importante: o protocolo não libera acesso irrestrito sozinho — a aplicação hospedeira continua decidindo quais servidores conectar e quais permissões aprovar.',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'A arquitetura cliente-servidor do MCP separa a interface de IA da implementação de cada ferramenta:',
        ],
        bullets: [
          {
            label: 'Passo 01 — O servidor MCP descreve capacidades',
            text: 'Expõe ferramentas executáveis, recursos legíveis e templates de prompt em um formato padronizado.',
          },
          {
            label: 'Passo 02 — O cliente de IA descobre o catálogo',
            text: 'Qualquer cliente compatível com MCP consulta o servidor e entende como chamar cada recurso.',
          },
          {
            label: 'Passo 03 — Execução com retorno estruturado',
            text: 'Quando autorizado, o assistente aciona a ferramenta escolhida e recebe contexto estruturado de volta.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'Com um único protocolo, assistentes se conectam de forma limpa a todo o ecossistema do usuário ou da empresa:',
        ],
        table: {
          headers: ['Domínio', 'O que um servidor MCP expõe'],
          rows: [
            ['Workspaces de código', 'Inspeção de repositórios Git, issues, PRs e logs de build por uma conexão padrão.'],
            ['Sistemas de negócio', 'Acesso controlado a CRM, analytics, planilhas e ferramentas de gestão de projetos.'],
            ['Assistentes pessoais', 'Integração consistente com calendário, pastas locais e anotações.'],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Conexão com o resto do curso',
          text: 'Você já usa MCP na prática com Claude Code e OpenMAIC: em vez de código colado na mão, o cliente descobre ferramentas declaradas por servidores MCP.',
        },
      },
    ],
    quiz: {
      id: 'ai-q7',
      question: 'Qual problema o Model Context Protocol (MCP) resolve principalmente?',
      options: [
        'Substituir o treinamento de modelos de linguagem por bancos relacionais.',
        'Padronizar como servidores expõem ferramentas, recursos e prompts para clientes de IA, evitando conectores únicos e incompatíveis para cada integração.',
        'Conceder acesso irrestrito de administrador a qualquer IA conectada à internet.',
      ],
      correctIndex: 1,
      explanation:
        'O MCP cria um contrato padronizado entre clientes de IA e sistemas externos, enquanto permissões e aprovações continuam sob controle da aplicação.',
    },
  },
  {
    id: 'ai-mod-08',
    number: '08',
    shortTitle: 'Modelos',
    title: 'Janela 08 — Modelos: Diferentes Tipos de Mentes',
    duration: '5 min',
    timestamp: 'Janela 08/09 • Trade-offs e Escolha',
    sourceLabel: 'Calendário da IA',
    lead: 'Um modelo é um sistema treinado para reconhecer padrões e gerar saídas. Modelos variam em capacidade, velocidade, tamanho, custo, modalidades e especialidades.',
    quote: {
      text: 'Escolha para o momento, não pelo hype.',
      author: 'Regra de seleção de modelos',
    },
    diagram: 'ai-models',
    sections: [
      {
        title: 'Em português claro & Analogia: Motores diferentes para trabalhos diferentes',
        paragraphs: [
          'Modelos de IA são construídos e treinados de maneiras distintas. Um modelo pequeno e compacto responde perguntas simples em milissegundos usando pouquíssima energia e custo.',
          'Um modelo grande lida muito melhor com instruções sutis, planejamento longo ou raciocínio complexo, mas exige mais tempo e computação. Além disso, há modelos especializados em texto, imagens, áudio ou multimodalidade. A melhor escolha depende sempre da tarefa — não existe um único modelo ideal para tudo.',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'Times de engenharia tratam modelos como peças intercambiáveis guiadas por métricas:',
        ],
        bullets: [
          {
            label: 'Passo 01 — Definir o alvo da tarefa',
            text: 'Escolher o modelo com base na qualidade necessária, latência aceitável e orçamento por requisição.',
          },
          {
            label: 'Passo 02 — Enviar nas modalidades suportadas',
            text: 'Passar entradas no formato adequado (texto, imagem, áudio ou combinação multimodal).',
          },
          {
            label: 'Passo 03 — Avaliar e ajustar o roteamento',
            text: 'Medir resultados com testes (evals) e trocar ou combinar modelos conforme o trade-off muda.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'Comparando perfis de modelos em aplicações reais:',
        ],
        table: {
          headers: ['Porte / Perfil', 'Melhor uso em produção'],
          rows: [
            ['Pequeno (rápido · baixo custo)', 'Classificação em escala, triagem de tickets, extração de campos e autocomplete instantâneo.'],
            ['Equilibrado (qualidade · velocidade)', 'Assistentes conversacionais do dia a dia, resumo de documentos e copilotos interativos.'],
            ['Grande (profundo · mais lento)', 'Planejamento complexo, síntese multidisciplinar, arquitetura e revisão crítica.'],
            ['On-device / Local', 'Recursos privados e offline com baixíssima latência direto no celular ou notebook.'],
          ],
        },
      },
    ],
    quiz: {
      id: 'ai-q8',
      question: 'Por que sistemas de produção frequentemente combinam modelos pequenos e grandes em vez de usar sempre o maior modelo disponível?',
      options: [
        'Porque modelos grandes não conseguem processar texto em português.',
        'Porque tarefas simples exigem baixa latência e baixo custo (onde modelos pequenos vencem), reservando modelos grandes para raciocínio complexo.',
        'Porque modelos pequenos têm janela de contexto infinita.',
      ],
      correctIndex: 1,
      explanation:
        'A escolha de modelo envolve trade-offs entre qualidade, velocidade e custo. Rotear tarefas simples para modelos rápidos economiza dinheiro e tempo.',
    },
  },
  {
    id: 'ai-mod-09',
    number: '09',
    shortTitle: 'Tool Calling',
    title: 'Janela 09 — Tool Calling: Quando a IA Dá um Passo',
    duration: '6 min',
    timestamp: 'Janela 09/09 • Ações Estruturadas',
    sourceLabel: 'Calendário da IA',
    lead: 'Tool calling permite que um modelo solicite uma ação específica a um sistema externo usando nome e argumentos estruturados, usando o retorno para continuar a conversa.',
    quote: {
      text: 'O modelo decide qual ajuda pedir.',
      author: 'Divisão de papéis entre IA e aplicação',
    },
    diagram: 'ai-tool-calling',
    sections: [
      {
        title: 'Em português claro & Analogia: Usar outro programa quando falar não basta',
        paragraphs: [
          'Um modelo sabe redigir respostas, mas não consegue descobrir o estoque ao vivo nem alterar um sistema externo por conta própria.',
          'Com tool calling, a aplicação entrega ao modelo uma lista de ações aprovadas — como consultar a agenda ou checar um pedido. O modelo reconhece quando precisa de ajuda, envia uma chamada estruturada com os parâmetros necessários, a aplicação executa a função com segurança e devolve o resultado para que o modelo conclua a resposta.',
        ],
      },
      {
        title: '01 / Como funciona por baixo dos panos',
        paragraphs: [
          'Note a fronteira clara entre o que o modelo faz e o que o seu código executa:',
        ],
        bullets: [
          {
            label: 'Passo 01 — O modelo reconhece a necessidade',
            text: 'Identifica que uma ferramenta cadastrada resolve o pedido e escolhe o nome dela (ex.: calendario.buscar).',
          },
          {
            label: 'Passo 02 — Envia argumentos estruturados',
            text: 'Gera um objeto JSON validável, como { "data": "sexta-feira" }, sem inventar o resultado.',
          },
          {
            label: 'Passo 03 — O app executa e devolve',
            text: 'A aplicação roda a ferramenta, entrega "14h00 livre" ao modelo e o modelo responde ao usuário.',
          },
        ],
      },
      {
        title: '02 / Uso no mundo real',
        paragraphs: [
          'É o tool calling que transforma um chatbot passivo em um assistente capaz de agir no mundo real:',
        ],
        table: {
          headers: ['Área', 'Exemplo de chamada de ferramenta'],
          rows: [
            ['Agendamento', 'Consultar disponibilidade real na agenda e criar um compromisso a partir de linguagem natural.'],
            ['Comércio', 'Consultar estoque em tempo real, calcular frete ou iniciar um pedido com segurança.'],
            ['Operações', 'Consultar métricas ao vivo em bancos/APIs ou acionar uma ação de negócio com permissão.'],
          ],
        },
        callout: {
          tone: 'danger',
          title: 'Regra de segurança obrigatória',
          text: 'Nunca confie cegamente nos argumentos enviados pelo modelo: valide tipos, autorização do usuário e peça confirmação humana para ações destrutivas ou financeiras.',
        },
      },
    ],
    quiz: {
      id: 'ai-q9',
      question: 'Quem realmente executa o código ou consulta o banco de dados durante o tool calling?',
      options: [
        'Os pesos da rede neural executam chamadas HTTP diretamente de dentro da GPU.',
        'A aplicação hospedeira (seu código/harness) recebe o pedido estruturado do modelo, valida, executa a ferramenta e devolve o resultado ao modelo.',
        'O navegador do usuário executa comandos arbitrários sem validação.',
      ],
      correctIndex: 1,
      explanation:
        'O modelo apenas emite a intenção estruturada (nome da ferramenta + argumentos). Quem executa, valida permissões e retorna o dado é sempre a aplicação.',
    },
  },
];
