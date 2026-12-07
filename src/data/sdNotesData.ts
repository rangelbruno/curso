import type { CourseModule } from './courseData';

export const SDN_MODULES: CourseModule[] = [
  {
    id: 'sdn-mod-01',
    number: '01',
    shortTitle: 'Escala, Estimativas & Framework',
    title: 'Caps. 01–03 — Escala (0 a Milhões), Estimativas e Framework de 4 Passos',
    duration: '14 min',
    timestamp: 'Caps. 01–03 • Vol. 1',
    sourceLabel: 'System Design Notes',
    lead: 'A jornada evolutiva de um único servidor até milhões de usuários, como realizar cálculos Back-of-the-Envelope em minutos e o roteiro de 4 etapas usado em entrevistas.',
    quote: {
      text: 'Escalar um sistema para milhões de usuários é uma jornada iterativa de refinamento: comece simples, meça o gargalo e só introduza complexidade quando o tráfego exigir.',
      author: 'liquidslr/system-design-notes (baseado em System Design Interview Vol. 1 & 2)',
    },
    heroDiagram: {
      src: '/diagrams/sdn/01-horizontal-scaling.png',
      alt: 'Arquitetura escalando horizontalmente com Load Balancer, servidores stateless, réplicas de banco, cache e CDN',
      caption: 'Cap. 01: Evolução do servidor único para múltiplas camadas desacopladas (Web/App, Cache, Read Replicas, CDN e Filas).',
    },
    sections: [
      {
        title: 'Cap. 01 — Escalando de Zero a Milhões de Usuários',
        paragraphs: [
          'Todo sistema começa em um servidor único rodando aplicação, banco e cache juntos. À medida que o tráfego cresce, separamos a camada web/mobile do banco de dados (SQL vs NoSQL), adicionamos um Load Balancer para distribuir carga entre servidores stateless, introduzimos replicação Master-Slave (escritas no primário, leituras nas réplicas), cache em memória e CDN para ativos estáticos.',
          'Para suportar múltiplas regiões e tráfego global, removemos estado de sessão da máquina local (movendo para Redis/NoSQL), adotamos múltiplos datacenters com GeoDNS, filas assíncronas para desacoplar tarefas pesadas e sharding horizontal quando um único banco primário não comporta mais os dados ou escritas.',
        ],
        bullets: [
          { label: 'Stateless Web Tier', text: 'Mover dados de sessão para armazenamento compartilhado permite autoscaling e failover transparente entre servidores.' },
          { label: 'Multi-DC & Filas', text: 'GeoDNS roteia usuários ao datacenter mais próximo; message queues absorvem picos e desacoplam workers.' },
        ],
      },
      {
        title: 'Cap. 02 — Estimativa Back-of-the-Envelope',
        paragraphs: [
          'Cálculos rápidos validam se a arquitetura suporta a escala antes de desenhar caixinhas. Memorize potências de 2 (2^10 = 1 KB, 2^20 = 1 MB, 2^30 = 1 GB, 2^40 = 1 TB, 2^50 = 1 PB), números de latência (L1 0,5 ns, RAM 100 ns, SSD 150 µs, disco 10 ms, pacote EUA–Europa 150 ms) e os percentuais de disponibilidade (99,9% ≈ 8,77 h/ano; 99,99% ≈ 52,6 min/ano).',
          'Exemplo prático do capítulo (Twitter QPS & Storage): 300M MAU, 50% DAU (150M/dia), 2 tweets/dia → 300M tweets / 86.400 s ≈ 3.500 QPS (pico ~7.000 QPS). Com 10% tendo mídia de 1 MB → 30 TB/dia de mídia (~55 PB em 5 anos).',
        ],
        diagramImage: {
          src: '/diagrams/sdn/02-power-of-two.png',
          alt: 'Tabela visual de potências de dois e unidades de armazenamento',
          caption: 'Cap. 02: Potências de 2 usadas como base para cálculos rápidos de memória, banda e disco.',
        },
      },
      {
        title: 'Cap. 03 — Framework de 4 Passos para Entrevistas (45 min)',
        paragraphs: [
          'Estruture qualquer entrevista em 4 passos disciplinados: (1) Entender o problema e fechar o escopo (3–10 min); (2) Propor High-Level Design, endpoints, schema e estimativas obtendo buy-in (10–15 min); (3) Design Deep Dive nos 2 ou 3 gargalos críticos (10–25 min); (4) Wrap-up com pontos de falha, observabilidade e próximos passos (3–5 min).',
        ],
        table: {
          headers: ['Etapa', 'Tempo Sugerido', 'Objetivo Principal'],
          rows: [
            ['1. Escopo e Requisitos', '3–10 min', 'Fazer perguntas de esclarecimento e registrar suposições por escrito'],
            ['2. High-Level Design', '10–15 min', 'Desenhar fluxo principal, APIs, tabelas e estimar QPS/armazenamento'],
            ['3. Design Deep Dive', '10–25 min', 'Aprofundar algoritmos, particionamento, concorrência e trade-offs'],
            ['4. Wrap-Up', '3–5 min', 'Apontar gargalos, failover, monitoramento e evolução de escala'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sdn-q1',
      question: 'No exemplo do Cap. 02 (150M DAU, 2 posts/dia, 10% com imagem de 1 MB), qual é aproximadamente o armazenamento diário só de mídia?',
      options: [
        '~300 GB por dia',
        '~30 TB por dia (30 milhões de imagens × 1 MB)',
        '~3 PB por dia',
      ],
      correctIndex: 1,
      explanation: '150M DAU × 2 posts = 300M posts/dia. 10% com mídia = 30 milhões de imagens/dia × 1 MB = 30 TB/dia (~11 PB/ano).',
    },
  },
  {
    id: 'sdn-mod-02',
    number: '02',
    shortTitle: 'Blocos Centrais (Caps. 04–07)',
    title: 'Caps. 04–07 — Rate Limiter, Consistent Hashing, KV Store e ID Único',
    duration: '18 min',
    timestamp: 'Caps. 04–07 • Vol. 1',
    sourceLabel: 'System Design Notes',
    lead: 'Os quatro blocos fundacionais do Vol. 1 dissecados em detalhes: cinco algoritmos de Rate Limiting, anel com nós virtuais, mini-Dynamo com quóruns/Merkle trees e geração distribuída de IDs de 64 bits.',
    heroDiagram: {
      src: '/diagrams/sdn/06-kv-final-arch.png',
      alt: 'Arquitetura completa do Key-Value Store distribuído com consistent hashing, replicação, SSTables e WAL',
      caption: 'Cap. 06: Arquitetura completa de um Key-Value Store estilo Dynamo (anel, quórum, MemTable, WAL e SSTables).',
    },
    sections: [
      {
        title: 'Cap. 04 — Design a Rate Limiter',
        paragraphs: [
          'Posicionamento ideal: middleware no API Gateway, mantendo contadores em Redis (baixa latência, comandos atômicos com Lua/INCR/EXPIRE) e retornando HTTP 429 com cabeçalhos X-Ratelimit-Remaining, X-Ratelimit-Limit e Retry-After.',
          'O capítulo compara 5 algoritmos: Token Bucket (permite rajadas, simples, padrão da indústria), Leaking Bucket (fila FIFO com vazão fixa), Fixed Window Counter (problema de pico duplo na borda da janela), Sliding Window Log (preciso, alto consumo de memória) e Sliding Window Counter (híbrido leve e preciso).',
        ],
        diagramImage: {
          src: '/diagrams/sdn/04-rate-limiter-arch.png',
          alt: 'Arquitetura do Rate Limiter com API Gateway, Redis e regras em cache',
          caption: 'Cap. 04: O middleware consulta regras cacheadas e verifica os contadores atômicos no Redis.',
        },
      },
      {
        title: 'Cap. 05 — Consistent Hashing & Nós Virtuais',
        paragraphs: [
          'O hash modular (hash(key) % N) causa uma tempestade de cache misses quando um servidor entra ou sai porque quase todas as chaves mudam de índice. O Consistent Hashing mapeia servidores e chaves em um anel [0, 2^32 - 1], atribuindo cada chave ao primeiro servidor no sentido horário.',
          'Para evitar partições desiguais quando há poucos servidores físicos, cada servidor recebe múltiplos Nós Virtuais no anel: isso reduz a variância de carga e espalha as chaves de um nó caído por vários vizinhos.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/05-virtual-nodes.png',
          alt: 'Anel de Consistent Hashing com nós virtuais distribuídos',
          caption: 'Cap. 05: Nós virtuais equilibram o espaço do anel entre servidores físicos.',
        },
      },
      {
        title: 'Cap. 06 — Key-Value Store Distribuído (Estilo Dynamo)',
        paragraphs: [
          'Combina particionamento por Consistent Hashing, replicação em N nós distintos (pulando nós físicos repetidos no anel), consistência ajustável por quórum (W + R > N), resolução de conflitos via Vector Clocks e detecção/recuperação de falhas: Gossip Protocol (detecção), Hinted Handoff (falhas temporárias) e Anti-Entropy com Merkle Trees (falhas permanentes).',
          'No caminho de escrita local de cada nó: grava primeiro no Commit Log (WAL) sequencial e na MemTable em memória; ao encher, descarrega para SSTables imutáveis em disco (otimizadas por Bloom Filters na leitura).',
        ],
      },
      {
        title: 'Cap. 07 — Gerador de IDs Únicos (Snowflake)',
        paragraphs: [
          'Compara 4 abordagens: Multi-master auto_increment (não escala entre DCs e não ordena globalmente por tempo), UUID v4 (128 bits, aleatório, fragmenta índices B-Tree), Ticket Server central (SPOF) e Twitter Snowflake (64 bits: 1 bit sinal + 41 bits timestamp ms + 5 bits datacenter ID + 5 bits machine ID + 12 bits sequência = 4.096 IDs/ms por máquina).',
        ],
        diagramImage: {
          src: '/diagrams/sdn/07-snowflake.png',
          alt: 'Layout de 64 bits do ID Twitter Snowflake',
          caption: 'Cap. 07: Estrutura de 64 bits do Snowflake garantindo ordenação temporal sem coordenação central.',
        },
      },
    ],
    quiz: {
      id: 'sdn-q2',
      question: 'No Cap. 06 (Key-Value Store), qual estrutura é usada para comparar rapidamente dois intervalos de chaves entre réplicas e sincronizar apenas o que divergiu?',
      options: [
        'Sliding Window Log',
        'Merkle Tree (árvore de hashes)',
        'Sticky Session Table',
      ],
      correctIndex: 1,
      explanation: 'Merkle Trees comparam hashes da raiz até as folhas: se os hashes dos nós pais baterem, subárvores inteiras estão idênticas e não precisam ser transferidas pela rede.',
    },
  },
  {
    id: 'sdn-mod-03',
    number: '03',
    shortTitle: 'Sistemas Web (Caps. 08–11)',
    title: 'Caps. 08–11 — URL Shortener, Web Crawler, Notificações & News Feed',
    duration: '16 min',
    timestamp: 'Caps. 08–11 • Vol. 1',
    sourceLabel: 'System Design Notes',
    lead: 'Quatro sistemas web clássicos: codificação Base62 e redirecionamento 301 vs 302, crawling educado em escala web, fan-out multicanal de notificações e arquitetura híbrida de News Feed.',
    heroDiagram: {
      src: '/diagrams/sdn/09-web-crawler.png',
      alt: 'Arquitetura do Web Crawler com URL Frontier, DNS Resolver, HTML Downloader, Content Seen e Storage',
      caption: 'Cap. 09: Pipeline completo de um Web Crawler distribuído com filas de prioridade e polidez.',
    },
    sections: [
      {
        title: 'Cap. 08 — URL Shortener (TinyURL)',
        paragraphs: [
          'Endpoints essenciais: POST /api/v1/data/shorten e GET /api/v1/{shortUrl}. Um código de 7 caracteres em Base62 ([0-9a-zA-Z]) gera 62^7 ≈ 3,5 trilhões de combinações. Há duas abordagens para gerar o código: Hash (CRC32/MD5/SHA-1 truncado + verificação de colisão com Bloom filter) ou Gerador de ID único + conversão direta para Base62.',
          'Diferença crucial no redirecionamento: HTTP 301 (Moved Permanently) permite que o navegador faça cache local e reduza carga nos seus servidores; HTTP 302 (Found) força toda visita a passar pelo seu backend — obrigatório se você precisar de analytics de cliques.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/08-url-shortening.png',
          alt: 'Fluxo de encurtamento de URL com Bloom Filter e persistência',
          caption: 'Cap. 08: Fluxo de geração de URL curta evitando colisões e leituras desnecessárias no banco.',
        },
      },
      {
        title: 'Cap. 09 — Web Crawler',
        paragraphs: [
          'Requisitos-chave: escalabilidade, polidez (nunca derrubar um site fazendo muitas requisições simultâneas), extensibilidade e robustez contra spider traps. A arquitetura usa uma URL Frontier dividida em duas partes: Front Queues (prioridade) e Back Queues (1 fila por host + tabela de mapeamento para garantir polidez e intervalo mínimo entre downloads ao mesmo domínio).',
          'Evite baixar conteúdo duplicado calculando hash do conteúdo (Content Seen) e use cache local de DNS para eliminar o gargalo síncrono de resolução DNS nos downloaders.',
        ],
      },
      {
        title: 'Cap. 10 — Sistema de Notificações',
        paragraphs: [
          'Suporta iOS Push (APNs), Android (FCM), SMS e Email. Um serviço central coleta tokens/preferências (opt-out) no banco/cache e publica cada canal em tópicos dedicados de fila (Kafka/SQS), onde workers independentes consomem e disparam para provedores externos.',
          'Para confiabilidade: grave um log de notificações antes do envio, aplique retries com exponential backoff + DLQ em falhas de terceiros, deduplicação por event_id, rate limiting por usuário e rastreamento de eventos (enviado, entregue, clicado).',
        ],
        diagramImage: {
          src: '/diagrams/sdn/10-notification-hld.png',
          alt: 'Arquitetura do Sistema de Notificações com filas separadas por canal, workers e analytics',
          caption: 'Cap. 10: Desacoplamento por filas separadas para APNs, FCM, SMS e Email com retries e templates.',
        },
      },
      {
        title: 'Cap. 11 — News Feed System',
        paragraphs: [
          'Dois fluxos principais: Publicação de Post e Construção de Feed. No fan-out (entrega do novo post aos seguidores), o Fan-out on Write (push) pré-computa a timeline em cache (Redis de post_id + user_id) tornando a leitura instantânea, mas sofre com o "problema das celebridades" (milhões de seguidores).',
          'A solução padrão é híbrida: Fan-out on Write para usuários comuns e Fan-out on Read (pull no momento do carregamento) para celebridades com milhões de seguidores. O cache mantém 3 camadas: News Feed (IDs), Content (posts) e Social Graph/User.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/11-news-feed.png',
          alt: 'Fluxo de leitura do News Feed agregando IDs do cache com posts e perfis',
          caption: 'Cap. 11: Leitura do News Feed hidratando IDs do feed cache a partir dos caches de usuários e posts.',
        },
      },
    ],
    quiz: {
      id: 'sdn-q3',
      question: 'No Cap. 08 (URL Shortener), por que escolher HTTP 302 em vez de HTTP 301 quando o produto exige métricas precisas de cliques?',
      options: [
        'Porque o HTTP 301 não suporta URLs com protocolo HTTPS.',
        'Porque o HTTP 301 é cacheado permanentemente pelo navegador, que passa a ir direto ao destino sem avisar o servidor encurtador.',
        'Porque o HTTP 302 comprime automaticamente o banco de dados em Base62.',
      ],
      correctIndex: 1,
      explanation: 'HTTP 301 reduz carga no servidor porque o browser memoriza o redirecionamento; HTTP 302 força novas visitas a passarem pelo servidor, permitindo contabilizar cada clique.',
    },
  },
  {
    id: 'sdn-mod-04',
    number: '04',
    shortTitle: 'Tempo Real & Mídia (Caps. 12–15)',
    title: 'Caps. 12–15 — Chat, Autocomplete, YouTube e Google Drive',
    duration: '20 min',
    timestamp: 'Caps. 12–15 • Vol. 1',
    sourceLabel: 'System Design Notes',
    lead: 'Sistemas interativos de baixa latência e grandes arquivos: gateways WebSocket com presença online, Trie cacheada com agregação de buscas, pipeline DAG de transcodificação do YouTube e sync delta em blocos no Google Drive.',
    heroDiagram: {
      src: '/diagrams/sdn/12-chat-hld.png',
      alt: 'Arquitetura híbrida do Chat System: APIs stateless, servidores stateful WebSocket e presença',
      caption: 'Cap. 12: Chat System combinando serviços stateless (login/perfil), servidores stateful (WebSockets) e Service Discovery.',
    },
    sections: [
      {
        title: 'Cap. 12 — Chat System (1:1 e Grupos Pequenos)',
        paragraphs: [
          'Separe o tráfego em três partes: Serviços Stateless (login, cadastro, perfil), Serviços Stateful (Chat Servers mantendo conexões WebSocket persistentes com Service Discovery via ZooKeeper) e Notificações Push para usuários offline.',
          'Armazenamento: mensagens vão para Key-Value Store (HBase/Cassandra) por volume massivo de escrita e busca recente por channel_id + message_id (Snowflake ordenado por tempo). Presença online usa heartbeats periódicos (ex.: a cada 5s com timeout de 30s) e fan-out apenas para contatos ativos ou sob demanda em grupos grandes.',
        ],
      },
      {
        title: 'Cap. 13 — Search Autocomplete System',
        paragraphs: [
          'Requisito: retornar top 5 sugestões em <100 ms para 10M DAU. Em vez de atualizar uma Trie a cada letra digitada no tráfego vivo, o sistema usa dois caminhos: Data Gathering offline (logs → agregação semanal/diária via MapReduce → Trie DB → snapshot no cache) e Query Service ultrarrápido lendo diretamente o cache de Trie onde cada nó já armazena suas Top-K consultas pré-computadas.',
          'Otimizações no cliente e borda: debounce na digitação, cache no navegador e sharding inteligente por faixa de prefixos analisando o histórico real (não apenas letras A–Z uniformes, pois "s" tem muito mais buscas que "z").',
        ],
        diagramImage: {
          src: '/diagrams/sdn/13-autocomplete-trie.png',
          alt: 'Trie cacheada em memória com top-K consultas pré-computadas em cada nó',
          caption: 'Cap. 13: Trie cacheada em memória guardando top-K termos por prefixo para consulta em O(1) após navegar o prefixo.',
        },
      },
      {
        title: 'Cap. 14 — YouTube (Upload, Transcodificação e Streaming)',
        paragraphs: [
          'O tráfego é fortemente orientado à leitura (streaming via CDN com protocolos adaptativos DASH/HLS). No upload, vídeos grandes sobem para Original Storage e disparam um pipeline de transcodificação baseado em DAG (Directed Acyclic Graph): inspeção → divisão em GOPs (Group of Pictures) → codificação paralela em múltiplas resoluções/codecs → merge → upload para Transcoded Storage e distribuição na CDN.',
          'Otimizações: pré-assinatura de URLs para upload direto, segmentação por cena/GOP para acelerar paralelismo e envio via fila de tarefas para workers dedicados.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/14-youtube-hld.png',
          alt: 'Arquitetura do YouTube separando fluxo de upload/transcodificação e streaming via CDN',
          caption: 'Cap. 14: Upload assíncrono alimentando transcodificação paralela e entrega global via CDN.',
        },
      },
      {
        title: 'Cap. 15 — Google Drive (Sincronização de Arquivos)',
        paragraphs: [
          'Foco em sync eficiente entre dispositivos e zero perda de dados. Arquivos são divididos em blocos (chunks de 4 MB), comprimidos/criptografados no cliente e enviados ao Cloud Storage (S3) via Pre-signed URLs. Apenas chunks modificados são reenviados (Delta Sync).',
          'Metadados ficam em banco relacional ACID (usuários, workspaces, versões, histórico de blocos). Um Notification Service (Long Polling — já que notificações de arquivo são pouco frequentes e unidirecionais) avisa outros dispositivos conectados para baixarem os deltas; conflitos offline são resolvidos preservando ambas as versões para o usuário mesclar.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/15-google-drive-hld.png',
          alt: 'Arquitetura do Google Drive com Block Servers, Cloud Storage, Metadata DB e Notification Service',
          caption: 'Cap. 15: Separação entre metadados transacionais e blocos imutáveis em Object Storage.',
        },
      },
    ],
    quiz: {
      id: 'sdn-q4',
      question: 'Por que o Cap. 13 (Search Autocomplete) pré-calcula as Top-K sugestões diretamente nos nós da Trie e atualiza via snapshots periódicos?',
      options: [
        'Para garantir latência abaixo de 100 ms sem sofrer contenção de escrita em tempo real na Trie.',
        'Porque navegadores não conseguem enviar texto por HTTP.',
        'Para evitar o uso de qualquer sistema de cache em memória.',
      ],
      correctIndex: 0,
      explanation: 'Separar o caminho de agregação (offline/assíncrono) do caminho de leitura (Trie cacheada com Top-K em cada nó) entrega respostas em poucos milissegundos sob altíssimo QPS.',
    },
  },
  {
    id: 'sdn-mod-05',
    number: '05',
    shortTitle: 'Geo & Streaming (Caps. 16–19)',
    title: 'Caps. 16–19 — Proximity, Nearby Friends, Google Maps e Kafka',
    duration: '22 min',
    timestamp: 'Caps. 16–19 • Vol. 2',
    sourceLabel: 'System Design Notes',
    lead: 'Sistemas baseados em localização (Geohash, Quadtree, H3, tiles de mapas e roteamento hierárquico) e a engenharia interna de uma fila de mensagens distribuída no estilo Apache Kafka.',
    heroDiagram: {
      src: '/diagrams/sdn/19-kafka-hld.png',
      alt: 'Arquitetura completa da fila de mensagens distribuída com Brokers, Partições, ZooKeeper/Controller e Consumer Groups',
      caption: 'Cap. 19: Arquitetura interna de um broker estilo Kafka (produtores, partições, réplicas ISR, coordenação e consumidores).',
    },
    sections: [
      {
        title: 'Cap. 16 — Proximity Service (Yelp / Lugares Próximos)',
        paragraphs: [
          'Negócios mudam pouco e leituras dominam (~5.000 QPS). Compara índices espaciais: Even Grid (ruim com densidade desigual), Geohash (string em prefixo compartilhado; atenção aos 8 vizinhos de borda e precisão 4–6), Quadtree (árvore em memória subdividida por densidade; ótimo em RAM) e Google S2 (curvas de Hilbert em esfera).',
          'Arquitetura final: Location-Based Service (LBS) sem estado consultando índice Geohash no Redis (ou Quadtree em memória), separando dados detalhados do negócio no Business Service + Read Replicas em múltiplas regiões.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/16-proximity-final.png',
          alt: 'Arquitetura final do Proximity Service separando LBS geoespacial e Business Service',
          caption: 'Cap. 16: Separação entre índice geoespacial rápido (Geohash/Quadtree) e metadados detalhados dos locais.',
        },
      },
      {
        title: 'Cap. 17 — Nearby Friends (Amigos em Movimento)',
        paragraphs: [
          'Diferente de restaurantes estáticos, aqui milhões de usuários enviam coordenadas a cada 30s (~334k updates/s) e cada amigo ativo precisa receber atualizações em tempo real (~14M updates/s no fan-out).',
          'Solução elegante: servidores WebSocket conectados a um cluster de Redis Pub/Sub particionado por Consistent Hashing. Cada usuário possui seu canal no Pub/Sub; amigos ativos assinam o canal do usuário enquanto mantêm a tela aberta, filtrando pelo raio (ex.: 5 milhas) no servidor WebSocket do receptor!',
        ],
        diagramImage: {
          src: '/diagrams/sdn/17-nearby-friends.png',
          alt: 'Arquitetura Nearby Friends usando servidores WebSocket, Location Cache e Redis Pub/Sub',
          caption: 'Cap. 17: Atualizações efêmeras fluem por canais Redis Pub/Sub para os WebSockets dos amigos próximos.',
        },
      },
      {
        title: 'Cap. 18 — Google Maps (Tiles, Navegação e ETA Adaptativo)',
        paragraphs: [
          'Divide a terra em Map Tiles pré-renderizados em 21 níveis de zoom servidos via CDN (calculando a URL do tile no cliente pela latitude/longitude e zoom). Para rotas, um grafo rodoviário global único é grande demais para Dijkstra/A* em um único nó: usa-se Routing Tiles hierárquicos (local, arterial, rodovias) particionados geograficamente.',
          'Telemetria em lote dos celulares entra via Kafka → Traffic Service atualiza pesos dinâmicos das arestas em tempo real e fornece ETA adaptativo com recálculo automático em caso de desvio.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/18-google-maps-final.png',
          alt: 'Arquitetura do Google Maps integrando CDN de Map Tiles, Location Service, Routing Tiles e Traffic Updater',
          caption: 'Cap. 18: Tiles estáticos em CDN + Routing Tiles hierárquicos + pipeline de tráfego via Kafka.',
        },
      },
      {
        title: 'Cap. 19 — Distributed Message Queue (Kafka)',
        paragraphs: [
          'Suporta retenção longa (2 semanas), consumo repetido por offset, ordenação garantida dentro de cada partição e semânticas configuráveis (at-most-once ack=0, at-least-once ack=all/1, exactly-once via produtor idempotente + transações).',
          'Por dentro do Broker: cada partição é dividida em segmentos append-only em disco (sequenciais + zero-copy sendfile + batching para altíssima vazão) acompanhados de arquivos de índice (.index e .timeindex). Replicação usa In-Sync Replicas (ISR) coordenadas pelo Controller (ZooKeeper ou KRaft). Consumer Groups coordenam rebalanceamentos via heartbeats.',
        ],
      },
    ],
    quiz: {
      id: 'sdn-q5',
      question: 'No Cap. 18 (Google Maps), por que não rodamos Dijkstra diretamente em um único grafo com todas as ruas do mundo inteiro para cada rota?',
      options: [
        'Porque o algoritmo não suporta vias de mão dupla.',
        'Porque o grafo mundial inteiro consome memória e tempo excessivos; Routing Tiles hierárquicos (ruas locais → arteriais → rodovias) mantêm a busca rápida e particionável.',
        'Porque o Google Maps usa apenas imagens estáticas sem grafo.',
      ],
      correctIndex: 1,
      explanation: 'Particionar em Routing Tiles com níveis hierárquicos permite carregar apenas os tiles relevantes na fronteira de origem/destino e subir para a malha de rodovias em longas distâncias.',
    },
  },
  {
    id: 'sdn-mod-06',
    number: '06',
    shortTitle: 'Métricas, Ads, Hotel & S3 (Caps. 20–24)',
    title: 'Caps. 20–24 — Métricas, Ad Clicks, Hotel, Email e Object Storage (S3)',
    duration: '22 min',
    timestamp: 'Caps. 20–24 • Vol. 2',
    sourceLabel: 'System Design Notes',
    lead: 'Sistemas de alta vazão analítica e alta consistência/durabilidade: séries temporais com Pull vs Push, agregação Flink com Watermarks, travas anti double-booking em hotéis, email distribuído e um S3 com Erasure Coding.',
    heroDiagram: {
      src: '/diagrams/sdn/24-s3-hld.png',
      alt: 'Arquitetura de Object Storage estilo Amazon S3 separando API Service, IAM, Metadata Store e Data Store',
      caption: 'Cap. 24: Separação rigorosa entre Metadata Store e Data Store (com buckets, versionamento e durabilidade por Erasure Coding).',
    },
    sections: [
      {
        title: 'Cap. 20 — Sistema de Métricas, Monitoramento e Alertas',
        paragraphs: [
          'Compara coleta Pull (Prometheus raspando /metrics com Service Discovery via etcd/Consul) vs Push (agentes enviando via HTTP/UDP). Para evitar sobrecarregar o Time-Series DB (InfluxDB/Gorilla) em picos, injeta-se Kafka entre os coletores e os consumidores de armazenamento.',
          'Otimização de storage: compressão delta-of-delta + XOR (Gorilla), downsampling progressivo (1s → 1 min → 1h) e Alerting System consumindo do cache/TSDB com deduplicação, silenciamento e roteamento (PagerDuty/Slack).',
        ],
        diagramImage: {
          src: '/diagrams/sdn/20-metrics-final.png',
          alt: 'Arquitetura final de Métricas e Alertas com coletores, Kafka, TSDB, Query Cache e Alert Manager',
          caption: 'Cap. 20: Pipeline completo de coleta, buffer no Kafka, série temporal, cache de consulta e alertas.',
        },
      },
      {
        title: 'Cap. 21 — Ad Click Event Aggregation',
        paragraphs: [
          'Conta 1 bilhão de cliques/dia por ad_id em janelas de 1 minuto e consulta os Top-100 anúncios mais clicados. Usa Kafka particionado por ad_id → Apache Flink com event time (não processing time) e Watermarks para tolerar eventos atrasados sem atrasar o fechamento da janela.',
          'Combina Streaming (baixa latência no Cassandra) + Batch (reconciliação noturna estilo Arquitetura Lambda para corrigir discrepâncias raras) + deduplicação com offsets e atomic commit.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/21-ad-click.png',
          alt: 'Arquitetura de agregação de cliques em anúncios com Kafka, Flink, banco e reconciliação',
          caption: 'Cap. 21: Ingestão via Kafka, agregação em janelas no Flink e reconciliação batch.',
        },
      },
      {
        title: 'Cap. 22 — Sistema de Reserva de Hotéis (Airbnb / Booking)',
        paragraphs: [
          'O foco não é QPS alto, mas NUNCA vender o mesmo quarto duas vezes (overbooking controlado ≤10% via total_inventory vs total_reserved). A arquitetura separa serviços de busca/inventário (com cache agressivo) do serviço de reservas transacional em SQL.',
          'Para evitar double booking sob concorrência: Idempotency Key na API contra clique duplo do usuário; e no banco, comparação entre Pessimistic Locking (SELECT ... FOR UPDATE), Optimistic Locking (coluna version, ótimo sob baixa contenção) e Constraint no Banco (CHECK (total_inventory - total_reserved >= 0)).',
        ],
        diagramImage: {
          src: '/diagrams/sdn/22-hotel-hld.png',
          alt: 'Arquitetura do sistema de reservas de hotel com API Gateway, Cache de quartos e Banco transacional',
          caption: 'Cap. 22: Cache acelera buscas de disponibilidade; reservas passam por banco relacional com controle de concorrência.',
        },
      },
      {
        title: 'Cap. 23 & 24 — Distributed Email Service & S3-like Object Storage',
        paragraphs: [
          'No Email Distribuído (Cap. 23): servidores SMTP recebem/enviam, anexos grandes vão para Object Storage, metadados e pastas ficam em Wide-Column (Cassandra particionado por user_id + folder_id) e busca full-text vai via Kafka para Elasticsearch (evitando chamadas síncronas no recebimento). Autenticação SPF, DKIM e DMARC garantem entregabilidade.',
          'No Object Storage estilo S3 (Cap. 24): objetos são imutáveis ("write once, read many"). A camada de dados usa Data Nodes agrupados com Virtual Cluster Map, empacotando objetos pequenos em arquivos maiores (Read-Only + Read-Write append-only com WAL e compaction para evitar limite de inodes/IOPS). Durabilidade de 6–11 noves é alcançada com Erasure Coding (ex.: 8+4 blocos Reed-Solomon entre domínios de falha distintos — 50% de overhead em vez de 200% da replicação 3×!) e checksums MD5/SHA256 verificados periodicamente.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/23-email-hld.png',
          alt: 'Arquitetura distribuída de email com SMTP, filas, storage de anexos, metadados e busca',
          caption: 'Cap. 23: Pipeline de recebimento e envio de emails com filas de spam/busca e armazenamento separado de anexos.',
        },
      },
    ],
    quiz: {
      id: 'sdn-q6',
      question: 'No Cap. 24 (S3-like Object Storage), qual é a grande vantagem do Erasure Coding (ex.: 8 blocos de dados + 4 de paridade) em comparação à replicação tripla (3×)?',
      options: [
        'Elimina a necessidade de qualquer verificação por checksum.',
        'Atinge durabilidade ainda maior tolerando até 4 falhas simultâneas com apenas ~50% de overhead de armazenamento (contra 200% da replicação 3×).',
        'Permite executar JOINs SQL diretamente dentro dos arquivos binários.',
      ],
      correctIndex: 1,
      explanation: 'Replicação 3× triplica o espaço gasto (+200% overhead) e tolera apenas 2 falhas. Erasure Coding (8+4) tolera até 4 falhas custando apenas 50% extras de disco, em troca de mais CPU na codificação/reconstrução.',
    },
  },
  {
    id: 'sdn-mod-07',
    number: '07',
    shortTitle: 'Gaming & Fintech (Caps. 25–28)',
    title: 'Caps. 25–28 — Leaderboard, Pagamentos, Carteira Digital e Bolsa de Valores',
    duration: '22 min',
    timestamp: 'Caps. 25–28 • Vol. 2',
    sourceLabel: 'System Design Notes',
    lead: 'Sistemas onde milissegundos ou um único centavo errado custam milhões: Redis Sorted Sets (Skip Lists), Double-Entry Ledger e Reconciliação, Event Sourcing com Raft a 1M TPS e o núcleo determinístico em memória de uma Bolsa de Valores.',
    heroDiagram: {
      src: '/diagrams/sdn/28-stock-exchange-hld.png',
      alt: 'Arquitetura da Bolsa de Valores eletrônica com Fluxo de Trading, Market Data Publisher e Reporter',
      caption: 'Cap. 28: Os três fluxos de uma Bolsa de Valores: Trading (C1–C6), Market Data (M1–M3) e Reporting (R1–R2).',
    },
    sections: [
      {
        title: 'Cap. 25 — Real-time Gaming Leaderboard',
        paragraphs: [
          'Com 5M DAU e ~2.500 updates/s no pico, um SELECT ... ORDER BY em SQL trava conforme milhões de jogadores entram. A solução usa Redis Sorted Sets (implementado internamente como Hash Table + Skip List): ZINCRBY atualiza pontuação e ZREVRANK / ZREVRANGE leem o ranking e o Top-10 em O(log N).',
          'Para escalar além de um nó Redis, particione por faixas fixas de pontuação (Range Partition — fácil achar o Top-10 lendo só a partição mais alta) ou por hash de user_id (Scatter/Gather para mesclar Top-10). Mantenha um banco persistente para histórico e recuperação.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/25-leaderboard-hld.png',
          alt: 'Arquitetura do Leaderboard em tempo real com Game Service e Redis Sorted Sets',
          caption: 'Cap. 25: Redis Sorted Sets mantêm Top-K e posição exata de qualquer jogador em tempo real.',
        },
      },
      {
        title: 'Cap. 26 — Payment System (Pay-in, Pay-out e Ledger)',
        paragraphs: [
          'Nunca armazene números de cartão (PCI-DSS): delegue ao PSP (Stripe/Adyen) usando Hosted Payment Page ou tokenização. Represente valores monetários sempre como string/inteiro na menor unidade (nunca float/double!).',
          'Três pilares de confiabilidade: (1) Idempotency Keys (UUID no header/payment_order_id) em cada chamada ao PSP; (2) Double-Entry Ledger imutável onde cada movimentação possui débito e crédito cuja soma é zero; (3) Reconciliação diária assíncrona comparando o arquivo de liquidação (settlement report) do PSP contra o ledger interno.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/26-payment-payin.png',
          alt: 'Fluxo Pay-in de pagamentos coordenando Payment Service, Executor, PSP, Wallet e Ledger',
          caption: 'Cap. 26: Fluxo de entrada (Pay-in) com Executor idempotente, PSP externo, Wallet e Ledger contábil.',
        },
      },
      {
        title: 'Cap. 27 — Digital Wallet (1 Milhão TPS com Reprodutibilidade)',
        paragraphs: [
          'Um banco relacional tradicional suporta ~1.000 TPS, exigindo 2.000 nós para 1M transferências/s (2M operações). Compara transações distribuídas 2PC (bloqueante), Try-Confirm/Cancel (TC/C com reserva) e Saga antes de evoluir para Event Sourcing + CQRS.',
          'Em Event Sourcing, cada comando validado é gravado como evento imutável em um log replicado por Raft (grupos shardeados por account_id), enquanto o estado em memória (RocksDB/mmap + snapshots periódicos) processa dezenas de milhares de TPS por nó e permite reproduzir toda a história contábil do zero para auditoria.',
        ],
        diagramImage: {
          src: '/diagrams/sdn/27-wallet-cqrs.png',
          alt: 'Arquitetura CQRS + Event Sourcing da Carteira Digital com Event Store e Read Models',
          caption: 'Cap. 27: Event Sourcing + CQRS permite auditar cada centavo por replay e escalar leituras separadamente.',
        },
      },
      {
        title: 'Cap. 28 — Stock Exchange (Bolsa de Valores Eletrônica)',
        paragraphs: [
          'Latência alvo na casa de microssegundos/milissegundos com 99,99% de disponibilidade e determinismo absoluto. Divide-se em 3 fluxos: Trading (Gateway → Order Manager com checagens de risco e saldo → Sequencer → Matching Engine), Market Data (L1/L2/L3 Order Book + Candlesticks) e Reporting.',
          'Segredo da performance extrema: tudo no caminho crítico roda em um único processo determinístico em memória sem chamadas de rede/disco síncronas — o Sequencer ordena cada ordem com sequence_id e o Matching Engine usa ring buffers via mmap (Aeron/LMAX Disruptor pattern) mantendo o Order Book em árvore + lista duplamente ligada (O(1) para cancelar/executar), replicado por Raft para alta disponibilidade.',
        ],
      },
    ],
    quiz: {
      id: 'sdn-q7',
      question: 'No Cap. 28 (Stock Exchange), como o Matching Engine atinge latência determinística na casa de microssegundos sem gargalos de banco de dados?',
      options: [
        'Executando transações SQL SERIALIZABLE em um PostgreSQL remoto para cada ordem.',
        'Rodando o Order Book inteiramente em memória em loop single-thread determinístico com ring buffers via mmap e sequenciamento estrito (Sequencer).',
        'Usando polling HTTP a cada 5 segundos entre o Order Manager e os corretores.',
      ],
      correctIndex: 1,
      explanation: 'Eliminar I/O de rede, locks de thread e consultas a disco do caminho crítico (usando Sequencer + mmap ring buffer + replicação determinística estilo Raft) permite processar centenas de milhares de ordens por segundo em microssegundos.',
    },
  },
];
