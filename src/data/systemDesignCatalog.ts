export type ProblemDifficulty = 'Fácil' | 'Médio' | 'Difícil';

export interface SystemDesignProblem {
  id: string;
  title: string;
  category: string;
  difficulty: ProblemDifficulty;
  whyRead: string;
  solutionUrl?: string;
}

export interface StudyPlanWeek {
  week: string;
  read: string;
  practise: string;
}

export interface StudyPlan {
  id: string;
  title: string;
  subtitle: string;
  weeks: StudyPlanWeek[];
}

export interface GlossaryEntry {
  term: string;
  meaning: string;
  chapter: string;
}

const EA_BASE = 'https://engineering-atlas.in';
const UTM = '?utm_source=github&utm_medium=roadmap&utm_campaign=curso-ptbr';

export const SD_PROBLEMS: SystemDesignProblem[] = [
  // Infraestrutura (10)
  {
    id: 'rate-limiter',
    title: 'Rate Limiter (Limitador de Taxa)',
    category: 'Infraestrutura',
    difficulty: 'Fácil',
    whyRead: 'O melhor primeiro problema: um componente pequeno, escolha clara de algoritmo e a questão real do que fazer quando o Redis está lento.',
    solutionUrl: `${EA_BASE}/system-design/infrastructure/design-a-rate-limiter/${UTM}`,
  },
  {
    id: 'key-value-store',
    title: 'Key-Value Store Distribuído',
    category: 'Infraestrutura',
    difficulty: 'Médio',
    whyRead: 'Um mini DynamoDB. Leia para ver particionamento, replicação, quóruns e resolução de conflitos trabalhando juntos.',
    solutionUrl: `${EA_BASE}/system-design/infrastructure/design-a-key-value-store/${UTM}`,
  },
  {
    id: 'unique-id-generator',
    title: 'Gerador de IDs Únicos (Snowflake)',
    category: 'Infraestrutura',
    difficulty: 'Fácil',
    whyRead: 'Curto e profundo: como gerar IDs ordenáveis em várias máquinas sem contador central e o que quebra com clock skew.',
    solutionUrl: `${EA_BASE}/system-design/infrastructure/design-a-unique-id-generator/${UTM}`,
  },
  {
    id: 'distributed-cache',
    title: 'Cache Distribuído',
    category: 'Infraestrutura',
    difficulty: 'Médio',
    whyRead: 'Constrói um cache estilo Redis do zero: consistent hashing, políticas de despejo (eviction), replicação e hot keys.',
    solutionUrl: `${EA_BASE}/system-design/infrastructure/design-a-distributed-cache/${UTM}`,
  },
  {
    id: 'cdn-cloudflare',
    title: 'CDN como Cloudflare',
    category: 'Infraestrutura',
    difficulty: 'Médio',
    whyRead: 'Como requisições chegam à borda mais próxima, como as bordas fazem cache e como um purge atinge centenas de PoPs.',
    solutionUrl: `${EA_BASE}/system-design/infrastructure/design-a-cdn/${UTM}`,
  },
  {
    id: 'distributed-message-queue',
    title: 'Fila de Mensagens Distribuída (Kafka)',
    category: 'Infraestrutura',
    difficulty: 'Difícil',
    whyRead: 'Entenda o log append-only: partições, replicação, consumer groups e por que o Kafka é tão rápido.',
    solutionUrl: `${EA_BASE}/system-design/infrastructure/design-a-distributed-message-queue/${UTM}`,
  },
  {
    id: 'workflow-engine',
    title: 'Motor de Workflows (Temporal)',
    category: 'Infraestrutura',
    difficulty: 'Difícil',
    whyRead: 'Execução durável explicada: como processos multi-etapas sobrevivem a quedas, retries e timers de dias.',
    solutionUrl: `${EA_BASE}/system-design/infrastructure/design-a-workflow-engine/${UTM}`,
  },
  {
    id: 'job-scheduler',
    title: 'Agendador de Tarefas (Job Scheduler)',
    category: 'Infraestrutura',
    difficulty: 'Médio',
    whyRead: 'Jobs atrasados e recorrentes em escala, garantindo execução única mesmo quando workers caem.',
  },
  {
    id: 'notification-system',
    title: 'Sistema de Notificações',
    category: 'Infraestrutura',
    difficulty: 'Fácil',
    whyRead: 'Fan-out por filas para email, SMS e push, com retries, preferências de usuário e rate limits por canal.',
  },
  {
    id: 'distributed-lock',
    title: 'Lock Distribuído',
    category: 'Infraestrutura',
    difficulty: 'Difícil',
    whyRead: 'Por que um lock com timeout não basta, e o que leases e fencing tokens acrescentam para garantir segurança.',
  },

  // Busca e Descoberta (6)
  {
    id: 'typeahead',
    title: 'Typeahead (Autocomplete)',
    category: 'Busca e Descoberta',
    difficulty: 'Fácil',
    whyRead: 'Sugestões em menos de 100 ms enquanto você digita: índices de prefixo, top resultados pré-computados e cache em camadas.',
    solutionUrl: `${EA_BASE}/system-design/search-discovery/design-typeahead/${UTM}`,
  },
  {
    id: 'web-crawler',
    title: 'Web Crawler',
    category: 'Busca e Descoberta',
    difficulty: 'Médio',
    whyRead: 'Um ótimo primeiro pipeline de dados: URL frontier, polidez por domínio, deduplicação e Bloom filters.',
    solutionUrl: `${EA_BASE}/system-design/search-discovery/design-web-crawler/${UTM}`,
  },
  {
    id: 'product-search',
    title: 'Busca de Produtos (E-commerce)',
    category: 'Busca e Descoberta',
    difficulty: 'Médio',
    whyRead: 'Busca com filtros, facetas e ranqueamento, além do pipeline que mantém o índice sincronizado com o catálogo.',
    solutionUrl: `${EA_BASE}/system-design/search-discovery/design-product-search/${UTM}`,
  },
  {
    id: 'google-search',
    title: 'Motor de Busca como Google',
    category: 'Busca e Descoberta',
    difficulty: 'Difícil',
    whyRead: 'Crawling, indexação e ranqueamento em escala web, respondendo consultas a partir de milhares de shards de índice.',
  },
  {
    id: 'post-search',
    title: 'Busca de Posts (Twitter / Facebook)',
    category: 'Busca e Descoberta',
    difficulty: 'Médio',
    whyRead: 'Busca sobre um fluxo contínuo de novos posts onde frescor importa tanto quanto relevância.',
  },
  {
    id: 'news-aggregator',
    title: 'Agregador de Notícias (Google News)',
    category: 'Busca e Descoberta',
    difficulty: 'Médio',
    whyRead: 'Coleta de fontes, agrupamento (clustering) de matérias sobre o mesmo evento e ranqueamento por atualidade.',
  },

  // Armazenamento e Mídia (7)
  {
    id: 'url-shortener',
    title: 'Encurtador de URL (e Pastebin)',
    category: 'Armazenamento e Mídia',
    difficulty: 'Fácil',
    whyRead: 'O clássico problema inicial: modelo chave-valor, geração de IDs em base62 e cache para leitura intensa.',
    solutionUrl: `${EA_BASE}/system-design/storage-media/design-a-url-shortener/${UTM}`,
  },
  {
    id: 'dropbox-drive',
    title: 'Dropbox / Google Drive',
    category: 'Armazenamento e Mídia',
    difficulty: 'Médio',
    whyRead: 'Sincronização de arquivos bem feita: upload em chunks, deduplicação por hash, sync entre dispositivos e conflitos.',
    solutionUrl: `${EA_BASE}/system-design/storage-media/design-dropbox-google-drive/${UTM}`,
  },
  {
    id: 'youtube',
    title: 'YouTube',
    category: 'Armazenamento e Mídia',
    difficulty: 'Médio',
    whyRead: 'Pipeline de upload e transcodificação, streaming adaptativo (HLS/DASH) e por que vídeos vivem em CDNs.',
    solutionUrl: `${EA_BASE}/system-design/storage-media/design-youtube/${UTM}`,
  },
  {
    id: 'spotify',
    title: 'Spotify',
    category: 'Armazenamento e Mídia',
    difficulty: 'Médio',
    whyRead: 'Streaming de áudio, busca de catálogo e downloads offline para centenas de milhões de usuários.',
    solutionUrl: `${EA_BASE}/system-design/storage-media/design-spotify/${UTM}`,
  },
  {
    id: 'gta-6',
    title: 'Backend de Jogo Massivo (GTA 6)',
    category: 'Armazenamento e Mídia',
    difficulty: 'Difícil',
    whyRead: 'Backend de jogo em escala de dia de lançamento: game servers, sincronização de estado, matchmaking e pico de login.',
    solutionUrl: `${EA_BASE}/system-design/storage-media/design-gta-6/${UTM}`,
  },
  {
    id: 'netflix',
    title: 'Netflix',
    category: 'Armazenamento e Mídia',
    difficulty: 'Médio',
    whyRead: 'Posicionamento preditivo de conteúdo na borda (Open Connect) antes do clique e o caminho de playback.',
  },
  {
    id: 'object-store-s3',
    title: 'Object Store como Amazon S3',
    category: 'Armazenamento e Mídia',
    difficulty: 'Difícil',
    whyRead: 'Metadados vs dados, erasure coding e como um storage promete 11 noves (99,999999999%) de durabilidade.',
  },

  // Social e Feeds (8)
  {
    id: 'live-comments',
    title: 'Comentários ao Vivo (Live Comments)',
    category: 'Social e Feeds',
    difficulty: 'Médio',
    whyRead: 'Entregar um stream rápido de comentários para milhões de pessoas assistindo ao mesmo vídeo simultaneamente.',
    solutionUrl: `${EA_BASE}/system-design/social-feeds/design-live-comments/${UTM}`,
  },
  {
    id: 'news-feed',
    title: 'News Feed',
    category: 'Social e Feeds',
    difficulty: 'Médio',
    whyRead: 'O trade-off clássico de feeds: fan-out on write vs fan-out on read, e o problema das celebridades.',
  },
  {
    id: 'twitter',
    title: 'Twitter / X',
    category: 'Social e Feeds',
    difficulty: 'Médio',
    whyRead: 'Timelines, follows e trending topics combinados com distribuições muito desiguais de seguidores.',
  },
  {
    id: 'instagram',
    title: 'Instagram',
    category: 'Social e Feeds',
    difficulty: 'Médio',
    whyRead: 'Upload de fotos, feed e stories com mídia servida via CDNs globais.',
  },
  {
    id: 'tiktok',
    title: 'TikTok',
    category: 'Social e Feeds',
    difficulty: 'Difícil',
    whyRead: 'Feed dirigido por recomendação em vez de grafo de seguidores, e entrega de vídeo curto em escala massiva.',
  },
  {
    id: 'reddit',
    title: 'Reddit',
    category: 'Social e Feeds',
    difficulty: 'Médio',
    whyRead: 'Comentários em árvore, votação em alta concorrência e ranqueamento dinâmico conforme votos chegam.',
  },
  {
    id: 'tinder',
    title: 'Tinder',
    category: 'Social e Feeds',
    difficulty: 'Médio',
    whyRead: 'Matching geoespacial, fila de swipes por usuário e detecção atômica de match mútuo.',
  },
  {
    id: 'pymk',
    title: 'People You May Know (Sugestões de Conexão)',
    category: 'Social e Feeds',
    difficulty: 'Difícil',
    whyRead: 'Recomendações baseadas em grafos computadas em batch/offline e servidas em milissegundos.',
  },

  // Tempo Real e Colaboração (8)
  {
    id: 'live-leaderboard',
    title: 'Ranking ao Vivo (Live Leaderboard)',
    category: 'Tempo Real e Colaboração',
    difficulty: 'Médio',
    whyRead: 'Sorted sets no Redis, consultas de posição para milhões de jogadores e push ao vivo de mudanças no ranking.',
    solutionUrl: `${EA_BASE}/system-design/real-time/design-a-live-leaderboard/${UTM}`,
  },
  {
    id: 'realtime-updates-platform',
    title: 'Plataforma de Updates em Tempo Real (Ably / Pusher)',
    category: 'Tempo Real e Colaboração',
    difficulty: 'Difícil',
    whyRead: 'Milhões de conexões abertas, fan-out de canais e garantias de entrega oferecidas como produto.',
    solutionUrl: `${EA_BASE}/system-design/real-time/design-a-realtime-updates-platform/${UTM}`,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    category: 'Tempo Real e Colaboração',
    difficulty: 'Médio',
    whyRead: 'Gateways WebSocket, ordenação por chat, recibos de entrega/leitura e fila para usuários offline.',
  },
  {
    id: 'slack-discord',
    title: 'Slack / Discord',
    category: 'Tempo Real e Colaboração',
    difficulty: 'Médio',
    whyRead: 'Canais com milhares de membros, indicador de presença online e busca no histórico de mensagens.',
  },
  {
    id: 'zoom',
    title: 'Zoom (Áudio e Vídeo em Tempo Real)',
    category: 'Tempo Real e Colaboração',
    difficulty: 'Difícil',
    whyRead: 'Áudio e vídeo em tempo real: media servers (SFU/MCU), UDP e adaptação dinâmica a redes ruins.',
  },
  {
    id: 'google-docs',
    title: 'Google Docs (Edição Colaborativa)',
    category: 'Tempo Real e Colaboração',
    difficulty: 'Difícil',
    whyRead: 'Múltiplas pessoas editando o mesmo documento: Operational Transformation (OT) ou CRDTs e presença de cursores.',
  },
  {
    id: 'gmail',
    title: 'Serviço de Email (Gmail)',
    category: 'Tempo Real e Colaboração',
    difficulty: 'Médio',
    whyRead: 'Envio (SMTP), recebimento, armazenamento de anexos e busca em bilhões de caixas de entrada.',
  },
  {
    id: 'online-chess',
    title: 'Jogo de Xadrez Online',
    category: 'Tempo Real e Colaboração',
    difficulty: 'Médio',
    whyRead: 'Matchmaking, estado de partida autoritativo, relógios sincronizados e reconexão após queda.',
  },

  // Localização e Mapas (6)
  {
    id: 'uber',
    title: 'Uber',
    category: 'Localização e Mapas',
    difficulty: 'Difícil',
    whyRead: 'Localização ao vivo de motoristas, matching geoespacial (H3/Geohash) e garantia de 1 motorista por corrida.',
    solutionUrl: `${EA_BASE}/system-design/location/design-uber/${UTM}`,
  },
  {
    id: 'food-delivery',
    title: 'Delivery de Comida (iFood / DoorDash)',
    category: 'Localização e Mapas',
    difficulty: 'Difícil',
    whyRead: 'Marketplace de três pontas (clientes, restaurantes e entregadores) com máquina de estados do pedido.',
    solutionUrl: `${EA_BASE}/system-design/location/design-food-delivery/${UTM}`,
  },
  {
    id: 'strava',
    title: 'Strava',
    category: 'Localização e Mapas',
    difficulty: 'Médio',
    whyRead: 'Ingestão de trilhas GPS, correspondência de segmentos (segment matching) e rankings.',
    solutionUrl: `${EA_BASE}/system-design/location/design-strava/${UTM}`,
  },
  {
    id: 'yelp',
    title: 'Busca por Proximidade (Yelp)',
    category: 'Localização e Mapas',
    difficulty: 'Médio',
    whyRead: 'O clássico problema de índice geoespacial: encontrar locais dentro de um raio com baixa latência.',
  },
  {
    id: 'google-maps',
    title: 'Google Maps',
    category: 'Localização e Mapas',
    difficulty: 'Difícil',
    whyRead: 'Tiles de mapa, cálculo de rotas sobre grafo viário particionado e trânsito em tempo real.',
  },
  {
    id: 'nearby-friends',
    title: 'Amigos por Perto (Nearby Friends)',
    category: 'Localização e Mapas',
    difficulty: 'Médio',
    whyRead: 'Usuários em movimento buscando outros usuários em movimento, com fan-out de localização para amigos.',
  },

  // E-commerce e Reservas (7)
  {
    id: 'bookmyshow',
    title: 'BookMyShow / Ticketmaster',
    category: 'E-commerce e Reservas',
    difficulty: 'Médio',
    whyRead: 'Reserva temporária de assentos (seat hold), prevenção de venda duplicada e sobrevivência a picos de abertura.',
    solutionUrl: `${EA_BASE}/system-design/ecommerce/design-ticketmaster-bookmyshow/${UTM}`,
  },
  {
    id: 'hotel-booking',
    title: 'Reserva de Hotéis (Airbnb)',
    category: 'E-commerce e Reservas',
    difficulty: 'Médio',
    whyRead: 'Busca de disponibilidade por intervalos de datas e consistência forte na reserva.',
    solutionUrl: `${EA_BASE}/system-design/ecommerce/design-a-hotel-booking-system/${UTM}`,
  },
  {
    id: 'amazon-store',
    title: 'Loja Online (Amazon)',
    category: 'E-commerce e Reservas',
    difficulty: 'Médio',
    whyRead: 'Catálogo, carrinho, checkout e inventário desacoplados em serviços com limites claros.',
  },
  {
    id: 'checkout-cart',
    title: 'Checkout e Carrinho',
    category: 'E-commerce e Reservas',
    difficulty: 'Médio',
    whyRead: 'O caminho crítico do dinheiro: estado do carrinho, precificação, reserva de estoque, pagamento e pedido.',
  },
  {
    id: 'flash-sale',
    title: 'Flash Sale (Venda Relâmpago)',
    category: 'E-commerce e Reservas',
    difficulty: 'Difícil',
    whyRead: 'Um milhão de compradores disputando mil itens: filas virtuais, locks de inventário e justiça na fila.',
  },
  {
    id: 'ebay-auction',
    title: 'Leilão Online (eBay)',
    category: 'E-commerce e Reservas',
    difficulty: 'Médio',
    whyRead: 'Lances concorrentes nos últimos segundos antes do encerramento e determinação determinística do vencedor.',
  },
  {
    id: 'price-tracker',
    title: 'Monitor de Preços (Price Tracker)',
    category: 'E-commerce e Reservas',
    difficulty: 'Fácil',
    whyRead: 'Coleta periódica (scraping), detecção de variação de preço e disparo de alertas.',
  },

  // Pagamentos e Fintech (6)
  {
    id: 'payment-system',
    title: 'Sistema de Pagamentos',
    category: 'Pagamentos e Fintech',
    difficulty: 'Difícil',
    whyRead: 'Chaves de idempotência, razão contábil de partidas dobradas (double-entry ledger) e reconciliação.',
    solutionUrl: `${EA_BASE}/system-design/payments/design-a-payment-system/${UTM}`,
  },
  {
    id: 'stock-trading',
    title: 'App de Corretagem (Robinhood / XP)',
    category: 'Pagamentos e Fintech',
    difficulty: 'Difícil',
    whyRead: 'Fluxo de ordens, fan-out de cotações em tempo real e o pico na abertura do pregão.',
    solutionUrl: `${EA_BASE}/system-design/payments/design-a-stock-trading-app/${UTM}`,
  },
  {
    id: 'kyc-system',
    title: 'Sistema de KYC / Verificação de Identidade',
    category: 'Pagamentos e Fintech',
    difficulty: 'Difícil',
    whyRead: 'Verificação multi-etapas com provedores externos, retries e trilha completa de auditoria.',
    solutionUrl: `${EA_BASE}/system-design/payments/design-a-kyc-system/${UTM}`,
  },
  {
    id: 'double-entry-ledger',
    title: 'Ledger de Partidas Dobradas',
    category: 'Pagamentos e Fintech',
    difficulty: 'Difícil',
    whyRead: 'O núcleo contábil de qualquer fintech: lançamentos imutáveis onde débitos e créditos sempre fecham.',
  },
  {
    id: 'digital-wallet',
    title: 'Carteira Digital (Digital Wallet)',
    category: 'Pagamentos e Fintech',
    difficulty: 'Médio',
    whyRead: 'Saldos, transferências entre usuários e garantia contra gasto duplo sob alta concorrência.',
  },
  {
    id: 'stock-exchange',
    title: 'Bolsa de Valores (Stock Exchange)',
    category: 'Pagamentos e Fintech',
    difficulty: 'Difícil',
    whyRead: 'Motores de matching de ordens (order book), sequenciamento estrito e latência de microssegundos.',
  },

  // Dados, Analytics e Monitoramento (7)
  {
    id: 'ad-click-aggregator',
    title: 'Agregador de Cliques em Anúncios',
    category: 'Dados, Analytics e Monitoramento',
    difficulty: 'Difícil',
    whyRead: 'Contar bilhões de cliques corretamente em tempo real (Flink) e reconciliar com processamento batch.',
    solutionUrl: `${EA_BASE}/system-design/data-analytics/design-an-ad-click-aggregator/${UTM}`,
  },
  {
    id: 'top-k-trending',
    title: 'Top-K em Tempo Real (Trending)',
    category: 'Dados, Analytics e Monitoramento',
    difficulty: 'Médio',
    whyRead: 'Contagens em streaming, Count-Min Sketch, heaps e janelas deslizantes de tempo.',
    solutionUrl: `${EA_BASE}/system-design/data-analytics/design-top-k-trending/${UTM}`,
  },
  {
    id: 'distributed-logging',
    title: 'Sistema de Logging Distribuído',
    category: 'Dados, Analytics e Monitoramento',
    difficulty: 'Difícil',
    whyRead: 'Ingestão de altíssimo volume via agentes e filas, indexação e camadas quentes/frias de armazenamento.',
    solutionUrl: `${EA_BASE}/system-design/data-analytics/design-a-distributed-logging-system/${UTM}`,
  },
  {
    id: 'cdc-pipeline',
    title: 'Change Data Capture (CDC)',
    category: 'Dados, Analytics e Monitoramento',
    difficulty: 'Médio',
    whyRead: 'Transformar o log de alterações do banco em eventos confiáveis para caches, busca e data warehouses.',
    solutionUrl: `${EA_BASE}/system-design/data-analytics/design-change-data-capture/${UTM}`,
  },
  {
    id: 'web-analytics',
    title: 'Web Analytics (Google Analytics)',
    category: 'Dados, Analytics e Monitoramento',
    difficulty: 'Médio',
    whyRead: 'Coleta de eventos na borda e rollups pré-agregados para dashboards rápidos.',
  },
  {
    id: 'recommendation-feed',
    title: 'Feed de Recomendação',
    category: 'Dados, Analytics e Monitoramento',
    difficulty: 'Difícil',
    whyRead: 'Geração de candidatos, ranqueamento por ML e entrega personalizada em baixa latência.',
  },
  {
    id: 'metrics-monitoring',
    title: 'Métricas, Monitoramento e Alertas',
    category: 'Dados, Analytics e Monitoramento',
    difficulty: 'Difícil',
    whyRead: 'Ingestão de séries temporais, downsampling de histórico e alertas confiáveis sem falsos positivos.',
  },

  // Plataformas Dev (5)
  {
    id: 'online-judge',
    title: 'Juiz Online (LeetCode)',
    category: 'Plataformas Dev',
    difficulty: 'Médio',
    whyRead: 'Executar código não confiável com segurança em sandboxes isolados e filas para picos de competições.',
  },
  {
    id: 'cicd-system',
    title: 'Sistema de CI/CD e Deploy',
    category: 'Plataformas Dev',
    difficulty: 'Difícil',
    whyRead: 'Filas de build, armazenamento de artefatos e rollouts seguros (canary/blue-green) entre dezenas de serviços.',
  },
  {
    id: 'webhook-delivery',
    title: 'Serviço de Entrega de Webhooks',
    category: 'Plataformas Dev',
    difficulty: 'Médio',
    whyRead: 'Entrega confiável para endpoints externos fora do seu controle: retries, assinatura HMAC, backoff e circuit breaker.',
  },
  {
    id: 'multi-tenant-saas',
    title: 'Plataforma SaaS Multi-tenant',
    category: 'Plataformas Dev',
    difficulty: 'Difícil',
    whyRead: 'Isolamento de dados por tenant, separação control/data plane e justiça contra noisy neighbours.',
  },
  {
    id: 'usage-billing',
    title: 'Medição de Uso e Faturamento (Metering & Billing)',
    category: 'Plataformas Dev',
    difficulty: 'Difícil',
    whyRead: 'Contar uso com precisão suficiente para faturar clientes sem perder nem duplicar eventos.',
  },

  // Sistemas de IA e LLMs (6)
  {
    id: 'chatgpt',
    title: 'ChatGPT (Assistente Conversacional)',
    category: 'Sistemas de IA e LLMs',
    difficulty: 'Difícil',
    whyRead: 'Streaming de tokens (SSE), capacidade e batching de GPUs, e persistência de conversas.',
  },
  {
    id: 'rag-search',
    title: 'Busca RAG em Documentos Corporativos',
    category: 'Sistemas de IA e LLMs',
    difficulty: 'Difícil',
    whyRead: 'Chunking, embeddings, busca vetorial híbrida (BM25 + vetor) e ancoragem de respostas com ACL.',
  },
  {
    id: 'llm-inference',
    title: 'Serviço de Inferência de LLMs',
    category: 'Sistemas de IA e LLMs',
    difficulty: 'Difícil',
    whyRead: 'Continuous batching, KV-cache, agendamento em GPUs e o trade-off entre latência (TTFT/TPOT) e custo.',
  },
  {
    id: 'llm-gateway',
    title: 'LLM Gateway',
    category: 'Sistemas de IA e LLMs',
    difficulty: 'Difícil',
    whyRead: 'Porta de entrada única para múltiplos provedores de modelos: roteamento, cotas de tokens, cache semântico e fallbacks.',
  },
  {
    id: 'gpu-scheduler',
    title: 'Agendador de Jobs em GPU',
    category: 'Sistemas de IA e LLMs',
    difficulty: 'Difícil',
    whyRead: 'Compartilhar GPUs escassas e caras de forma justa entre jobs de treino e inferência com preempção e gang scheduling.',
  },
  {
    id: 'ai-agent-platform',
    title: 'Plataforma de Agentes de IA',
    category: 'Sistemas de IA e LLMs',
    difficulty: 'Difícil',
    whyRead: 'Agentes de longa duração com uso de ferramentas, memória, execução em sandbox e limites de segurança.',
  },
];

export const SD_STUDY_PLANS: StudyPlan[] = [
  {
    id: '2-weeks',
    title: 'Plano Intensivo — 2 Semanas',
    subtitle: '~10 horas/semana · foco em amplitude e impacto rápido',
    weeks: [
      {
        week: 'Semana 1',
        read: 'Módulo 02 (Caps. 07 a 13b) + Caps. 14, 15, 17 e 19 (Módulo 03)',
        practise: 'Aplicar o framework de 6 passos no Encurtador de URL',
      },
      {
        week: 'Semana 2',
        read: 'Caps. 16, 20, 21, 24 (Módulo 03) + Caps. 35 a 37 (Módulo 05)',
        practise: 'Rate Limiter, App de Chat, News Feed e 1 simulado cronometrado',
      },
    ],
  },
  {
    id: '6-weeks',
    title: 'Plano Entrevista — 6 Semanas',
    subtitle: '~8 horas/semana · preparação sólida para entrevistas',
    weeks: [
      {
        week: 'Semana 1',
        read: 'Módulo 01 (Caps. 01 a 06), revisando o que já domina',
        practise: 'Traçar uma requisição ponta a ponta no papel (DNS → TLS → App → DB)',
      },
      {
        week: 'Semana 2',
        read: 'Módulo 02 (Caps. 07 a 13b)',
        practise: '2 exercícios de estimativa Back-of-the-Envelope no laboratório',
      },
      {
        week: 'Semana 3',
        read: 'Módulo 03 — Parte 1 (Caps. 14 a 19: LB, Cache, CDN, DB Scaling, Storage, Filas)',
        practise: 'Encurtador de URL e Rate Limiter',
      },
      {
        week: 'Semana 4',
        read: 'Módulo 03 — Parte 2 (Caps. 20 a 24b: APIs, Busca, Workflows, Real-time, Geo)',
        practise: 'Sistema de Notificações, Chat e News Feed',
      },
      {
        week: 'Semana 5',
        read: 'Caps. 26, 27, 30, 33 (Módulo 04) + Caps. 35 a 37, 41 (Módulo 05)',
        practise: 'YouTube, Reserva de Ingressos (BookMyShow) e Sistema de Pagamentos',
      },
      {
        week: 'Semana 6',
        read: 'Módulo 08 (Framework de entrevista, erros comuns e cheat sheets)',
        practise: 'Uber ou problema difícil + 1 entrevista simulada de 45 minutos',
      },
    ],
  },
  {
    id: '12-weeks',
    title: 'Plano Completo — 12 Semanas',
    subtitle: '~6 horas/semana · domínio profundo para níveis Sênior e Staff',
    weeks: [
      { week: 'Semana 1', read: 'Caps. 01 a 03 (Internet, Redes, SO)', practise: 'Drill completo do ciclo de vida da requisição' },
      { week: 'Semana 2', read: 'Caps. 04 a 06 (Bancos, Backend, Performance)', practise: 'Modelar tabelas de uma loja online e comparar EXPLAIN' },
      { week: 'Semana 3', read: 'Caps. 07 a 10 (Escala, Disponibilidade, Falhas, Consistência)', practise: 'Exercício de matemática de disponibilidade (série vs paralelo)' },
      { week: 'Semana 4', read: 'Caps. 11 a 13b (CAP/PACELC, Sist. Distribuídos, Estimativas)', practise: '3 drills de estimativa em menos de 3 minutos cada' },
      { week: 'Semana 5', read: 'Caps. 14 a 17 (LB, Cache, CDN, Escala de DB)', practise: 'Encurtador de URL e Key-Value Store' },
      { week: 'Semana 6', read: 'Caps. 18 a 21 (Storage, Filas, APIs, Rate Limiting)', practise: 'Rate Limiter e Dropbox / Google Drive' },
      { week: 'Semana 7', read: 'Caps. 22 a 24b (Busca, Workflows, Real-time, IDs/Geo)', practise: 'Typeahead, Chat e Busca por Proximidade' },
      { week: 'Semana 8', read: 'Caps. 25 a 29 (Locks, Consenso, Sagas/Outbox, Replicação)', practise: 'Sistema de Pagamentos + 1 post de engenharia real' },
      { week: 'Semana 9', read: 'Caps. 30 a 34 (Consistent Hashing, Gossip, Spark, Flink, LSM)', practise: 'Agregador de Cliques + 1 post de engenharia real' },
      { week: 'Semana 10', read: 'Caps. 35 a 40 (Falhas, Circuit Breaker, Retries, Bulkheads, DR)', practise: 'Sistema de Notificações com cenários de falha' },
      { week: 'Semana 11', read: 'Caps. 41 a 46 + Módulo 06 (Multi-region, Cells, Padrões)', practise: 'Uber + Simulado 1 cronometrado' },
      { week: 'Semana 12', read: 'Módulo 08 + revisão dos capítulos mais fracos', practise: '2 problemas difíceis + Simulado 2 cronometrado' },
    ],
  },
];

export const SD_NUMBERS_CHEATSHEET = {
  powersOfTwo: [
    { power: '2^10', exact: '1.024', approx: 'mil', name: '1 KB' },
    { power: '2^20', exact: '1.048.576', approx: '1 milhão', name: '1 MB' },
    { power: '2^30', exact: '1.073.741.824', approx: '1 bilhão', name: '1 GB' },
    { power: '2^40', exact: '~1,1 trilhão', approx: '1 trilhão', name: '1 TB' },
    { power: '2^50', exact: '~1,1 quatrilhão', approx: '1 quatrilhão', name: '1 PB' },
  ],
  latencies: [
    { op: 'Referência em cache L1', time: '~1 ns' },
    { op: 'Referência em memória RAM', time: '~100 ns' },
    { op: 'Leitura sequencial de 1 MB na RAM', time: 'alguns microssegundos' },
    { op: 'Leitura aleatória em SSD', time: 'dezenas de microssegundos' },
    { op: 'Leitura sequencial de 1 MB em SSD', time: '~50 µs' },
    { op: 'Round-trip dentro do mesmo datacenter', time: '~0,5 ms' },
    { op: 'Leitura sequencial de 1 MB em HDD', time: '~1 ms' },
    { op: 'Seek em disco rígido (HDD)', time: 'alguns ms' },
    { op: 'Round-trip intercontinental', time: '~150 ms' },
  ],
  throughput: [
    { component: 'Servidor web / API simples', capacity: '1.000 a 10.000 req/s' },
    { component: 'Banco relacional (1 primário)', capacity: '5.000 a 20.000 queries simples/s' },
    { component: 'Redis ou Memcached', capacity: '100.000+ ops/s' },
    { component: 'Broker Kafka', capacity: 'centenas de MB/s' },
    { component: 'Link de rede 1 Gbps', capacity: '~125 MB/s' },
    { component: 'Link de rede 10 Gbps', capacity: '~1,25 GB/s' },
  ],
  sizes: [
    { item: '1 caractere (ASCII / UTF-8 comum)', size: '1 byte' },
    { item: 'UUID', size: '16 bytes (36 como texto)' },
    { item: 'Inteiro 64-bit ou timestamp', size: '8 bytes' },
    { item: 'Post curto estilo tweet + metadados', size: '300 bytes a 1 KB' },
    { item: 'Linha de perfil de usuário', size: '~1 KB' },
    { item: 'Foto comprimida', size: '200 KB a 2 MB' },
    { item: '1 minuto de vídeo HD', size: '50 a 100 MB' },
  ],
  availability: [
    { sla: '99%', year: '~3,65 dias', month: '~7,2 horas' },
    { sla: '99,9%', year: '~8,8 horas', month: '~43 minutos' },
    { sla: '99,99%', year: '~53 minutos', month: '~4,3 minutos' },
    { sla: '99,999%', year: '~5,3 minutos', month: '~26 segundos' },
  ],
};

export const SD_GLOSSARY: GlossaryEntry[] = [
  { term: 'ACID', meaning: 'Atomicidade, Consistência, Isolamento e Durabilidade: garantias de uma transação de banco.', chapter: 'Cap. 04' },
  { term: 'Back pressure', meaning: 'Consumidor lento sinalizando aos produtores para reduzirem o ritmo antes de colapsar o sistema.', chapter: 'Cap. 19' },
  { term: 'Bloom filter', meaning: 'Estrutura probabilística compacta que responde "com certeza não existe" ou "talvez exista".', chapter: 'Cap. 34' },
  { term: 'Bulkhead', meaning: 'Pools de recursos isolados para que uma dependência com falha não drene todas as threads.', chapter: 'Cap. 38' },
  { term: 'Teorema CAP', meaning: 'Durante uma partição de rede, o sistema deve escolher entre Consistência (C) ou Disponibilidade (A).', chapter: 'Cap. 11' },
  { term: 'CDC (Change Data Capture)', meaning: 'Capturar alterações do log do banco e publicá-las como eventos para outros sistemas.', chapter: 'Cap. 33 / 49' },
  { term: 'CDN', meaning: 'Servidores na borda próximos aos usuários que fazem cache de conteúdo, poupando a origem.', chapter: 'Cap. 16' },
  { term: 'Arquitetura Baseada em Células', meaning: 'Dividir o sistema em cópias independentes (células) para limitar o raio de explosão de falhas.', chapter: 'Cap. 42' },
  { term: 'Circuit Breaker', meaning: 'Interrompe chamadas para uma dependência em falha temporariamente para permitir sua recuperação.', chapter: 'Cap. 36' },
  { term: 'Consenso', meaning: 'Fazer vários nós concordarem com um valor mesmo sob falhas (ex.: Raft, Paxos).', chapter: 'Cap. 26' },
  { term: 'Consistent Hashing', meaning: 'Posicionar chaves e nós em um anel para que adicionar/remover nós mova apenas ~1/N das chaves.', chapter: 'Cap. 30' },
  { term: 'CQRS', meaning: 'Separação entre o modelo de escrita (Commands) e o modelo de leitura (Queries).', chapter: 'Cap. 50' },
  { term: 'CRDT', meaning: 'Tipo de dado replicado livre de conflitos que converge automaticamente ao mesclar edições concorrentes.', chapter: 'Cap. 29 / 41' },
  { term: 'Event Sourcing', meaning: 'Armazenar cada mudança de estado como evento imutável e reconstruir o estado via replay.', chapter: 'Cap. 50' },
  { term: 'Consistência Eventual', meaning: 'Réplicas podem divergir temporariamente, mas convergem para o mesmo valor quando escritas cessam.', chapter: 'Cap. 10' },
  { term: 'Fencing Token', meaning: 'Número monotonicamente crescente que permite ao storage rejeitar escritas de um detentor de lock expirado.', chapter: 'Cap. 25' },
  { term: 'Protocolo Gossip', meaning: 'Nós trocam estado periodicamente com pares aleatórios até que todo o cluster saiba.', chapter: 'Cap. 31' },
  { term: 'Health Check', meaning: 'Endpoint que informa ao load balancer ou orquestrador se a instância está pronta (readiness) ou viva (liveness).', chapter: 'Cap. 39' },
  { term: 'Escala Horizontal', meaning: 'Adicionar mais máquinas ao pool em vez de trocar por uma máquina maior (escala vertical).', chapter: 'Cap. 07' },
  { term: 'Idempotência', meaning: 'Executar a mesma operação múltiplas vezes produz exatamente o mesmo efeito de executá-la uma vez.', chapter: 'Cap. 20' },
  { term: 'Jitter', meaning: 'Aleatoriedade somada aos intervalos de retry para evitar ondas sincronizadas (thundering herd).', chapter: 'Cap. 37' },
  { term: 'Eleição de Líder', meaning: 'Escolher um nó coordenador e eleger outro automaticamente caso o atual falhe.', chapter: 'Cap. 25 / 26' },
  { term: 'Load Balancer', meaning: 'Distribui requisições recebidas entre um conjunto de servidores saudáveis.', chapter: 'Cap. 14' },
  { term: 'LSM-Tree', meaning: 'Motor de armazenamento otimizado para escrita que acumula em memória e mescla arquivos ordenados em disco.', chapter: 'Cap. 34' },
  { term: 'Outbox Pattern', meaning: 'Gravar o evento numa tabela dentro da mesma transação do dado de negócio e publicar via relay.', chapter: 'Cap. 27 / 49' },
  { term: 'PACELC', meaning: 'Estende o CAP: mesmo sem partição (Else), há trade-off entre Latência (L) e Consistência (C).', chapter: 'Cap. 11' },
  { term: 'Particionamento (Sharding)', meaning: 'Dividir dados entre múltiplos nós para que cada máquina guarde apenas uma fatia.', chapter: 'Cap. 17' },
  { term: 'Latência p99', meaning: 'Tempo máximo dentro do qual 99% das requisições respondem (tail latency sentida pelos usuários).', chapter: 'Cap. 06' },
  { term: 'Quórum', meaning: 'Número mínimo de réplicas que precisam confirmar uma leitura (R) ou escrita (W): R + W > N.', chapter: 'Cap. 28' },
  { term: 'Rate Limiting', meaning: 'Limitar quantas requisições um cliente pode fazer em uma janela de tempo.', chapter: 'Cap. 21' },
  { term: 'Read Replica', meaning: 'Cópia do banco que segue o primário e atende consultas de leitura.', chapter: 'Cap. 17 / 28' },
  { term: 'RPO e RTO', meaning: 'Quanto dado pode ser perdido (RPO) e quanto tempo o sistema pode ficar fora (RTO) após um desastre.', chapter: 'Cap. 40' },
  { term: 'Saga', meaning: 'Transação longa dividida em etapas locais, cada uma com uma ação compensatória de desfazer.', chapter: 'Cap. 27' },
  { term: 'Service Mesh', meaning: 'Proxies sidecar gerenciados por um control plane para lidar com retries, mTLS e roteamento.', chapter: 'Cap. 52' },
  { term: 'SLI, SLO e SLA', meaning: 'Indicador medido (SLI), meta interna (SLO) e contrato/promessa ao cliente (SLA).', chapter: 'Cap. 08' },
  { term: 'Split Brain', meaning: 'Dois nós acreditam simultaneamente que são o líder e aceitam escritas conflitantes.', chapter: 'Cap. 35' },
  { term: 'Thundering Herd / Cache Stampede', meaning: 'Múltiplos clientes atingem o banco ao mesmo tempo após expiração de uma chave popular.', chapter: 'Cap. 15' },
  { term: 'Two-Phase Commit (2PC)', meaning: 'Coordenador pede "prepare" a todos os participantes e depois "commit", garantindo atomicidade ou bloqueando na queda.', chapter: 'Cap. 27' },
  { term: 'Vector Clock', meaning: 'Contadores lógicos por nó que determinam causalidade ("aconteceu antes") ou conflito concorrente.', chapter: 'Cap. 12 / 29' },
  { term: 'WebSocket', meaning: 'Conexão bidirecional persistente sobre TCP entre cliente e servidor.', chapter: 'Cap. 24' },
  { term: 'Write-Ahead Log (WAL)', meaning: 'Registro sequencial durável gravado antes da modificação de páginas, permitindo recuperação pós-queda.', chapter: 'Cap. 04 / 34' },
];
