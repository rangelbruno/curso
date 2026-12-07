export interface SDNoteChapter {
  number: string;
  title: string;
  group: string;
  diagram: string | null;
  summary: string;
  requirements: string[];
  estimation: string;
  apiAndSchema: string;
  deepDives: string[];
  references: { label: string; url: string }[];
}

export const SDN_CHAPTERS: SDNoteChapter[] = [
  {
    number: '01',
    title: 'Escala de Zero a Milhões de Usuários',
    group: 'Fundamentos & Framework',
    diagram: '/diagrams/sdn/01-horizontal-scaling.png',
    summary: 'Evolução incremental de um único servidor até arquitetura distribuída multi-datacenter com cache, CDN, replicação, filas e sharding.',
    requirements: ['Suportar crescimento de 1 usuário até milhões de DAU', 'Separar camadas web/app, dados e mídia estática', 'Eliminar SPOFs e estado local em memória'],
    estimation: 'Crescimento típico: 1 servidor (MVP) → Load Balancer + Read Replicas (10k+) → Multi-DC + Sharding + Filas (1M+ DAU).',
    apiAndSchema: `Fluxo evolutivo:
1. DNS -> Web Server (Stateless)
2. Cache (Redis) + CDN (estáticos)
3. DB Primário (writes) -> Read Replicas (reads)
4. Message Queue -> Workers assíncronos
5. Sharding por hash(user_id) quando 1 primário satura`,
    deepDives: ['Mover sessões da RAM local para Redis (Stateless Tier)', 'GeoDNS e roteamento multi-datacenter', 'Sharding horizontal e resharding com consistent hashing'],
    references: [],
  },
  {
    number: '02',
    title: 'Estimativa Back-of-the-Envelope',
    group: 'Fundamentos & Framework',
    diagram: '/diagrams/sdn/02-power-of-two.png',
    summary: 'Potências de 2, latências de hardware, percentuais de disponibilidade e método passo a passo para estimar QPS, banda e disco.',
    requirements: ['Estimar QPS médio e de pico em <3 min', 'Dimensionar storage de 5 anos e largura de banda', 'Usar aproximações limpas (1 dia ≈ 86.400 s ≈ 10^5 s)'],
    estimation: 'Exemplo Twitter: 300M MAU, 150M DAU, 2 tweets/dia → 3.500 QPS médio / 7.000 pico; 10% mídia 1 MB → 30 TB/dia (~55 PB em 5 anos).',
    apiAndSchema: `Fórmulas-chave:
• QPS médio = (DAU × reqs/dia) / 86.400
• QPS pico = QPS médio × fator_pico (2x–5x)
• Storage/ano = escritas/dia × tamanho_médio × 365
• 99,9% = 8,77h/ano | 99,99% = 52,6min/ano`,
    deepDives: ['L1 (0,5 ns) vs RAM (100 ns) vs SSD (150 µs) vs Disco (10 ms) vs Rede intercontinental (150 ms)', 'Arredondar cedo e anotar premissas e unidades'],
    references: [],
  },
  {
    number: '03',
    title: 'Framework para Entrevistas de System Design',
    group: 'Fundamentos & Framework',
    diagram: null,
    summary: 'Roteiro estruturado em 4 passos para conduzir 45 minutos de entrevista com clareza e colaboração.',
    requirements: ['Passo 1: Entender problema e escopo (3–10 min)', 'Passo 2: Propor HLD e obter buy-in (10–15 min)', 'Passo 3: Design Deep Dive (10–25 min)', 'Passo 4: Wrap-up e gargalos (3–5 min)'],
    estimation: 'Orçamento de 45 min focado no Deep Dive onde reside o maior sinal sênior.',
    apiAndSchema: `Checklist dos 4 Passos:
1. Perguntar: usuários, escala, mobile/web, restrições
2. Desenhar caixas principais + estimativa rápida
3. Aprofundar 2–3 gargalos (hash, latência, concorrência)
4. Fechar com falhas, métricas e escala 10x`,
    deepDives: ['Evitar pular direto para código/caixas sem alinhar escopo', 'Evitar over-engineering prematuro e silêncio prolongado'],
    references: [],
  },
  {
    number: '04',
    title: 'Rate Limiter (Limitador de Taxa)',
    group: 'Blocos Centrais (Vol. 1)',
    diagram: '/diagrams/sdn/04-rate-limiter-arch.png',
    summary: 'Middleware de proteção contra DoS, abuso e custos excessivos usando Redis e comparação de 5 algoritmos.',
    requirements: ['Limitação precisa no servidor/gateway', 'Baixa latência e memória mínima', 'Operação distribuída e cabeçalhos HTTP 429 claros'],
    estimation: 'Contadores por user_id/IP em memória no Redis com TTL curto (ex.: 100 bytes/chave → 10M usuários ≈ 1 GB RAM).',
    apiAndSchema: `Headers de resposta HTTP 429:
X-Ratelimit-Remaining: 0
X-Ratelimit-Limit: 60
X-Ratelimit-Retry-After: 42`,
    deepDives: ['Token Bucket vs Leaking Bucket vs Fixed Window vs Sliding Window Log vs Sliding Window Counter', 'Race conditions resolvidas com script Lua ou Sorted Sets no Redis', 'Sincronização em múltiplas instâncias e cache de regras'],
    references: [
      { label: 'Circuit Breaker (Martin Fowler)', url: 'https://martinfowler.com/bliki/CircuitBreaker.html' },
      { label: 'Uber Rate Limiter (Go)', url: 'https://github.com/uber-go/ratelimit/blob/master/ratelimit.go' },
    ],
  },
  {
    number: '05',
    title: 'Consistent Hashing',
    group: 'Blocos Centrais (Vol. 1)',
    diagram: '/diagrams/sdn/05-virtual-nodes.png',
    summary: 'Distribuição de chaves em anel hash [0, 2^32 - 1] com nós virtuais para minimizar movimentação ao escalar.',
    requirements: ['Evitar o problema de rehashing (hash % N)', 'Minimizar chaves movidas ao adicionar/remover servidores', 'Distribuir carga uniformemente sem hotspots'],
    estimation: 'Com N servidores, adicionar/remover 1 nó move apenas ~1/N das chaves (vs quase 100% com módulo simples).',
    apiAndSchema: `Algoritmo no anel:
1. Mapear servidores físicos para K nós virtuais (ex.: 100–200)
2. Mapear chave via SHA-1/MurmurHash no anel
3. Caminhar no sentido horário até o próximo nó virtual`,
    deepDives: ['Por que anel básico gera espaços desiguais e partições quentes', 'Como nós virtuais reduzem o desvio padrão da distribuição'],
    references: [
      { label: 'Consistent Hashing (Tom White)', url: 'https://tom-e-white.com/2007/11/consistent-hashing.html' },
      { label: 'Google Maglev Paper', url: 'https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/44824.pdf' },
    ],
  },
  {
    number: '06',
    title: 'Key-Value Store Distribuído',
    group: 'Blocos Centrais (Vol. 1)',
    diagram: '/diagrams/sdn/06-kv-final-arch.png',
    summary: 'Banco chave-valor estilo Amazon Dynamo/Cassandra: particionamento, replicação, quóruns, vector clocks, gossip, WAL e SSTables.',
    requirements: ['Alta disponibilidade e escalabilidade horizontal', 'Consistência ajustável por operação', 'Tolerância automática a falhas de nós'],
    estimation: 'Replicação N=3 em nós físicos distintos do anel; leitura/escrita configurável via R + W > N.',
    apiAndSchema: `Interface & Storage Local:
• get(key) / put(key, value)
• Escrita: Commit Log (WAL) -> MemTable -> flush para SSTable
• Leitura: MemTable -> Bloom Filter -> SSTables`,
    deepDives: ['Quórum (W+R>N) e Sloppy Quorum', 'Vector Clocks para resolução de conflitos', 'Gossip Protocol (detecção), Hinted Handoff (temporária) e Merkle Trees (permanente)'],
    references: [
      { label: 'Amazon Dynamo Paper (SOSP 2007)', url: 'https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf' },
      { label: 'Google Bigtable Paper', url: 'https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf' },
    ],
  },
  {
    number: '07',
    title: 'Gerador de IDs Únicos (Snowflake)',
    group: 'Blocos Centrais (Vol. 1)',
    diagram: '/diagrams/sdn/07-snowflake.png',
    summary: 'Geração distribuída de IDs numéricos de 64 bits ordenáveis por tempo sem coordenador único.',
    requirements: ['IDs únicos e ordenáveis por tempo', '64 bits numéricos', '>10.000 IDs por segundo', 'Sem ponto único de falha'],
    estimation: 'Twitter Snowflake: 41 bits timestamp (~69 anos) + 10 bits datacenter/máquina (1.024 nós) + 12 bits sequência (4.096 IDs/ms/nó).',
    apiAndSchema: `Layout 64 bits Snowflake:
[1b sinal: 0] [41b timestamp ms] [5b DC] [5b machine] [12b seq]`,
    deepDives: ['Multi-master auto_increment vs UUID v4 vs Ticket Server vs Snowflake', 'Sincronização de relógio (NTP) e ajuste de bits conforme vida útil'],
    references: [
      { label: 'Flickr Ticket Servers', url: 'https://code.flickr.net/2010/02/08/ticket-servers-distributed-unique-primary-keys-on-the-cheap' },
      { label: 'Twitter Announcing Snowflake', url: 'https://blog.twitter.com/engineering/en_us/a/2010/announcing-snowflake.html' },
    ],
  },
  {
    number: '08',
    title: 'URL Shortener (Encurtador de URL)',
    group: 'Sistemas Web Clássicos (Vol. 1)',
    diagram: '/diagrams/sdn/08-url-shortening.png',
    summary: 'Serviço de encurtamento e redirecionamento rápido em Base62 com análise de 301 vs 302 e prevenção de colisões.',
    requirements: ['Encurtar URL longa em código de 7 chars', 'Redirecionar com latência mínima', 'Alta disponibilidade (leitura 100:1)'],
    estimation: '100M URLs/dia ≈ 1.160 writes/s; razão 10:1–100:1 de leitura; 10 anos = 365B registros ≈ 365 TB a 1 KB/reg; 62^7 ≈ 3,5T códigos.',
    apiAndSchema: `POST /api/v1/data/shorten { longUrl } -> shortUrl
GET /api/v1/{shortUrl} -> HTTP 301/302 Location: longUrl
Tabela url: (id PK, shortURL, longURL)`,
    deepDives: ['HTTP 301 (cache no browser) vs 302 (passa pelo backend para analytics)', 'Hash + Bloom Filter vs Gerador de ID único + Base62'],
    references: [],
  },
  {
    number: '09',
    title: 'Web Crawler',
    group: 'Sistemas Web Clássicos (Vol. 1)',
    diagram: '/diagrams/sdn/09-web-crawler.png',
    summary: 'Pipeline distribuído para indexar bilhões de páginas com polidez por domínio, deduplicação e defesa contra spider traps.',
    requirements: ['Escalar para bilhões de páginas', 'Polidez (não sobrecarregar sites)', 'Robustez contra HTML malformado e loops infinitos'],
    estimation: '1 bilhão de páginas/mês ≈ 400 páginas/s média (800/s pico); ~500 KB/página ≈ 500 TB/mês.',
    apiAndSchema: `Componentes:
Seed URLs -> URL Frontier (Front: Prioridade | Back: 1 fila/host)
-> HTML Downloader (+ DNS Cache) -> Content Parser -> Content Seen (hash) -> Storage`,
    deepDives: ['BFS vs DFS para crawling web', 'URL Frontier separando prioridade (Front) e polidez (Back)', 'Bloom Filter para URL Seen e respeito a robots.txt'],
    references: [
      { label: 'Web Crawling Survey (Stanford)', url: 'http://infolab.stanford.edu/~olston/publications/crawling_survey.pdf' },
    ],
  },
  {
    number: '10',
    title: 'Notification System (Notificações)',
    group: 'Sistemas Web Clássicos (Vol. 1)',
    diagram: '/diagrams/sdn/10-notification-hld.png',
    summary: 'Plataforma multicanal (APNs, FCM, SMS, Email) desacoplada por filas com templates, opt-out, retries e tracking.',
    requirements: ['Suportar Push iOS/Android, SMS e Email', 'Soft real-time e alta confiabilidade sem perda', 'Respeitar preferências (opt-out) e rate limits'],
    estimation: '10M push + 1M SMS + 5M emails/dia tratados via filas paralelas por canal.',
    apiAndSchema: `Tabelas: user(user_id, email, country_code) & device(device_token, user_id)
Fluxo: Serviço -> Notification Service -> Filas (iOS/Android/SMS/Email) -> Workers -> Provedores`,
    deepDives: ['Prevenção de perda com Notification Log + Retry/DLQ', 'Deduplicação por event_id e Templates reutilizáveis', 'Rastreamento de entrega, abertura e cliques'],
    references: [],
  },
  {
    number: '11',
    title: 'News Feed System',
    group: 'Sistemas Web Clássicos (Vol. 1)',
    diagram: '/diagrams/sdn/11-news-feed.png',
    summary: 'Arquitetura de publicação e leitura de feed com fan-out híbrido (push para comuns, pull para celebridades) e cache em 3 camadas.',
    requirements: ['Publicar posts (texto/mídia) e exibir feed em ordem cronológica reversa', 'Carregamento rápido (<200 ms) para 10M DAU'],
    estimation: '10M DAU abrindo feed 5×/dia ≈ 50M leituras/dia (~600 QPS, pico ~3.000 QPS).',
    apiAndSchema: `POST /v1/me/feed { content, auth_token }
GET /v1/me/feed { auth_token }
Caches: News Feed Cache (post_ids), Content Cache (posts), Social Graph & User Cache`,
    deepDives: ['Fan-out on Write vs Fan-out on Read vs Híbrido para celebridades', 'Filtragem de amigos silenciados e limpeza de usuários inativos'],
    references: [],
  },
  {
    number: '12',
    title: 'Chat System (Mensagens 1:1 e Grupos)',
    group: 'Tempo Real, Busca & Mídia (Vol. 1)',
    diagram: '/diagrams/sdn/12-chat-hld.png',
    summary: 'Sistema de chat em tempo real com WebSockets stateful, Service Discovery, Key-Value Store particionado e presença online.',
    requirements: ['Chat 1:1 e grupos de até 100 pessoas', 'Presença online/offline e histórico persistente', 'Suporte a múltiplos dispositivos e push offline'],
    estimation: '50M DAU; ~2 bilhões de mensagens/dia; ~400 GB/dia de novas mensagens.',
    apiAndSchema: `Tabelas KV (HBase/Cassandra):
• message(channel_id PK, message_id CK, message_from, content, created_at)
• Sync via cur_max_message_id por dispositivo`,
    deepDives: ['Polling vs Long Polling vs WebSocket', 'APIs Stateless vs Gateways WebSocket Stateful + ZooKeeper', 'Presença via heartbeat (5s/30s) e fan-out sob demanda'],
    references: [
      { label: 'How Discord Stores Trillions of Messages', url: 'https://discord.com/blog/how-discord-stores-trillions-of-messages' },
      { label: 'Slack Edge Cache (Flannel)', url: 'https://slack.engineering/flannel-an-application-level-edge-cache-to-make-slack-scale/' },
    ],
  },
  {
    number: '13',
    title: 'Search Autocomplete System',
    group: 'Tempo Real, Busca & Mídia (Vol. 1)',
    diagram: '/diagrams/sdn/13-autocomplete-trie.png',
    summary: 'Sugestões em <100 ms usando Trie em memória com Top-K pré-computado nos nós, agregação batch e sharding inteligente.',
    requirements: ['Top 5 sugestões por prefixo em <100 ms', 'Ordenado por popularidade', '10M DAU (~24.000 QPS média / ~48k pico)'],
    estimation: '10M DAU × 10 buscas × 20 chars ≈ 2B eventos/dia → ~24k QPS (pico ~48k QPS); ~400 MB/dia de logs.',
    apiAndSchema: `GET /v1/search?q={prefix}
Caminho offline: Analytics Logs -> Aggregators -> Workers -> Trie DB -> Trie Cache`,
    deepDives: ['Armazenar Top-K em cada nó da Trie para lookup O(p)', 'Sharding por análise de distribuição de prefixos', 'Debounce no cliente, cache no browser e filtro de termos bloqueados'],
    references: [
      { label: 'Prefixy Architecture', url: 'https://medium.com/@prefixyteam/how-we-built-prefixy-a-scalable-prefix-search-service-for-powering-autocomplete-c20f98e2eff1' },
    ],
  },
  {
    number: '14',
    title: 'YouTube (Streaming & Transcodificação)',
    group: 'Tempo Real, Busca & Mídia (Vol. 1)',
    diagram: '/diagrams/sdn/14-youtube-hld.png',
    summary: 'Plataforma de vídeo com upload direto, pipeline DAG de transcodificação paralela por GOPs e streaming adaptativo em CDN.',
    requirements: ['Upload de vídeos e streaming suave em múltiplas resoluções', '5M DAU assistindo 5 vídeos/dia', 'Entrega global via CDN'],
    estimation: '5M DAU × 5 vídeos × 50 MB (com compressão/bitrates) ≈ ~240 TB/dia de storage e ~300 Gbps de CDN.',
    apiAndSchema: `Fluxos:
1. Upload -> Original Storage -> Transcoding DAG (Split GOP -> Audio/Video Encode -> Merge) -> Transcoded Storage -> CDN
2. Streaming: Cliente -> CDN via HLS/DASH`,
    deepDives: ['Pipeline DAG configurável (Resource Manager, Task Queue, Workers)', 'Pre-signed URLs e streaming adaptativo (ABR)', 'Otimizações de custo de armazenamento e CDN'],
    references: [
      { label: 'Netflix High-Quality Video Encoding', url: 'https://netflixtechblog.com/high-quality-video-encoding-at-scale-d159db052746' },
    ],
  },
  {
    number: '15',
    title: 'Google Drive (Armazenamento & Sync)',
    group: 'Tempo Real, Busca & Mídia (Vol. 1)',
    diagram: '/diagrams/sdn/15-google-drive-hld.png',
    summary: 'Sincronização de arquivos entre dispositivos usando divisão em chunks de 4 MB, Delta Sync, Object Storage e Long Polling.',
    requirements: ['Upload, download e sync multi-dispositivo', 'Histórico de revisões e compartilhamento', 'Zero perda de dados e alta confiabilidade'],
    estimation: '10M DAU, 2 uploads/dia × 500 KB ≈ 10 TB/dia (~18 PB em 5 anos); 240 QPS uploads (pico ~480).',
    apiAndSchema: `Endpoints: POST /files/upload?uploadType=resumable | GET /files/download | GET /files/list_revisions
Tabelas SQL: user, device, namespace, file, file_version, block`,
    deepDives: ['Block Servers com compressão, criptografia e deduplicação por hash', 'Delta Sync (envia só blocos alterados)', 'Long Polling para notificações de alteração e resolução de conflitos'],
    references: [
      { label: 'Differential Synchronization', url: 'https://neil.fraser.name/writing/sync/' },
    ],
  },
  {
    number: '16',
    title: 'Proximity Service (Yelp / Negócios Próximos)',
    group: 'Geo & Mensageria (Vol. 2)',
    diagram: '/diagrams/sdn/16-proximity-final.png',
    summary: 'Busca por estabelecimentos num raio configurável com Geohash, Quadtree, Google S2 e separação entre índice espacial e dados do negócio.',
    requirements: ['Buscar negócios próximos dado lat/lng e raio (0,5–20 km)', 'CRUD de negócios (atualização visível até no dia seguinte)', '100M DAU, ~5.000 QPS de busca'],
    estimation: '200M negócios; 100M DAU × 5 buscas/dia ≈ 5.000 QPS (leitura dominante).',
    apiAndSchema: `GET /v1/search/nearby?latitude=..&longitude=..&radius=..
Caches: Geohash -> [business_ids] e business_id -> {detalhes}`,
    deepDives: ['Even Grid vs Geohash (precisão 4–6 e 8 vizinhos de borda) vs Quadtree em memória vs Google S2', 'Por que GeoDB separado + Business Service escalam melhor juntos'],
    references: [],
  },
  {
    number: '17',
    title: 'Nearby Friends (Amigos por Perto)',
    group: 'Geo & Mensageria (Vol. 2)',
    diagram: '/diagrams/sdn/17-nearby-friends.png',
    summary: 'Rastreamento ao vivo de amigos dentro de um raio usando WebSockets, Location Cache e cluster Redis Pub/Sub particionado.',
    requirements: ['Exibir amigos num raio de 5 milhas em tempo real', 'Atualização de localização a cada 30s', '100M DAU, 10M concorrentes'],
    estimation: '10M ativos × 1 update/30s ≈ 334k updates/s entrada; ~40 amigos ativos/usuário → ~14M updates/s de saída.',
    apiAndSchema: `WebSocket: periodic location update { lat, lng, timestamp }
Redis Location Cache (TTL curtíssimo) + Redis Pub/Sub (1 canal por user_id)`,
    deepDives: ['Por que banco relacional não aguenta 14M fan-out/s', 'Consistent Hashing sobre servidores Redis Pub/Sub leves em memória', 'Tratamento de usuários aleatórios / grupos e desconexões'],
    references: [],
  },
  {
    number: '18',
    title: 'Google Maps',
    group: 'Geo & Mensageria (Vol. 2)',
    diagram: '/diagrams/sdn/18-google-maps-final.png',
    summary: 'Map Tiles pré-renderizados em CDN, Routing Tiles hierárquicos para cálculo de menor caminho e ingestão de tráfego em streaming.',
    requirements: ['Renderizar mapas em 21 níveis de zoom', 'Calcular rotas e ETA adaptativo em tempo real', 'Suportar 1B DAU e navegação ativa'],
    estimation: '35M usuários ativos navegando com updates em lote a cada 15s (~200k QPS); ~2 PB de map tiles em 21 zooms na CDN.',
    apiAndSchema: `Map Tile URL: https://cdn.map.com/tiles/{z}/{x}/{y}.png
Serviços: Location Service (Kafka) -> Traffic Updater -> Shortest Path Service (Routing Tiles)`,
    deepDives: ['Projeção de Mercator e endereçamento de tiles no cliente', 'Routing Tiles hierárquicos (local, arterial, rodovias) vs grafo único', 'ETA adaptativo e recálculo de rota via WebSocket/SSE'],
    references: [],
  },
  {
    number: '19',
    title: 'Distributed Message Queue (Kafka)',
    group: 'Geo & Mensageria (Vol. 2)',
    diagram: '/diagrams/sdn/19-kafka-hld.png',
    summary: 'Arquitetura interna completa de streaming distribuído: partições, segmentos, zero-copy, ISR, Controller/ZooKeeper e consumer groups.',
    requirements: ['Mensagens ordenadas por partição', 'Retenção configurável (ex.: 2 semanas) e replay', 'Semânticas at-most-once, at-least-once e exactly-once'],
    estimation: 'Throughput na casa de centenas de MB/s por broker aproveitando I/O sequencial em disco e page cache do SO.',
    apiAndSchema: `Broker Storage:
/<topic>-<partition>/0000000.log (segmentos append-only)
• 0000000.index (offset -> posição física)
• 0000000.timeindex (timestamp -> offset)`,
    deepDives: ['Point-to-point vs Pub/Sub', 'Replicação líder/seguidor e In-Sync Replicas (ISR) com ack=0/1/all', 'Rebalanceamento de Consumer Groups e transações idempotentes'],
    references: [],
  },
  {
    number: '20',
    title: 'Metrics Monitoring and Alerting System',
    group: 'Observabilidade, Dados, Reservas & S3 (Vol. 2)',
    diagram: '/diagrams/sdn/20-metrics-final.png',
    summary: 'Coleta de séries temporais (Pull vs Push), buffer com Kafka, Time-Series DB com compressão Gorilla, downsampling e Alert Manager.',
    requirements: ['Coletar métricas de 100M DAU / 10M servidores', 'Retenção de 1 ano com downsampling (bruto 7d → 1m 30d → 1h 1y)', 'Alertas em tempo real sem falsos positivos'],
    estimation: '10M métricas/s (~100B pontos/dia) → ~10 TB/dia brutos antes de compressão e downsampling.',
    apiAndSchema: `Schema série temporal:
metric_name | tags/labels (host=i-1, region=us) | timestamp | value
Fluxo: Coletor (Pull/Push) -> Kafka -> Consumers -> TSDB -> Query Service (Cache) & Alerting`,
    deepDives: ['Pull (Prometheus + Service Discovery) vs Push (agentes)', 'Kafka para evitar perda de métricas durante sobrecarga do TSDB', 'Codificação delta-of-delta e deduplicação de alertas'],
    references: [],
  },
  {
    number: '21',
    title: 'Ad Click Event Aggregation',
    group: 'Observabilidade, Dados, Reservas & S3 (Vol. 2)',
    diagram: '/diagrams/sdn/21-ad-click.png',
    summary: 'Contagem distribuída de 1B cliques/dia com Apache Flink (event time, tumbling/sliding windows, watermarks) e reconciliação batch.',
    requirements: ['Agregar cliques por ad_id a cada minuto', 'Retornar Top-100 anúncios em <1 min', 'Suportar eventos atrasados e deduplicação'],
    estimation: '1B cliques/dia ≈ 10.000 QPS médio (pico ~50.000 QPS); ~100 GB/dia de eventos brutos.',
    apiAndSchema: `GET /v1/ads/{ad_id}/aggregated_count?start=..&end=..&filter=..
GET /v1/ads/popular_ads?count=100&window=..
Pipeline: Log Watcher -> Kafka (particionado por ad_id) -> Flink -> Cassandra + Reconciliação Batch`,
    deepDives: ['Event Time vs Processing Time e Watermarks para eventos atrasados', 'Arquitetura Lambda (Streaming + Batch Reconciliation) vs Kappa', 'Mitigação de hot ad_ids e entrega exactly-once via Flink checkpoints'],
    references: [],
  },
  {
    number: '22',
    title: 'Hotel Reservation System',
    group: 'Observabilidade, Dados, Reservas & S3 (Vol. 2)',
    diagram: '/diagrams/sdn/22-hotel-hld.png',
    summary: 'Motor de reservas com consistência forte anti-double booking, idempotência, modelagem por tipo de quarto e locks concorrentes.',
    requirements: ['5.000 hotéis, 1M quartos, 10% overbooking permitido', 'Consistência forte na reserva (zero double booking)', 'Pagamentos integrados com idempotência'],
    estimation: '300k reservas/dia ≈ ~3,5 TPS média (pico baixo em TPS, porém altíssima exigência de consistência transacional).',
    apiAndSchema: `POST /v1/reservations { startDate, endDate, hotelID, roomTypeID, reservationID }
Tabela room_type_inventory: (hotel_id, room_type_id, date PK, total_inventory, total_reserved)`,
    deepDives: ['Idempotency Key (reservationID PK) contra clique duplo', 'Pessimistic Locking vs Optimistic Locking (version) vs DB Constraints (CHECK)', 'Sharding por hotel_id quando crescer além de 1 nó SQL'],
    references: [],
  },
  {
    number: '23',
    title: 'Distributed Email Service',
    group: 'Observabilidade, Dados, Reservas & S3 (Vol. 2)',
    diagram: '/diagrams/sdn/23-email-hld.png',
    summary: 'Serviço de email distribuído com SMTP, fila de anexos em S3, metadados particionados em Wide-Column e indexação assíncrona de busca.',
    requirements: ['Enviar, receber, listar e buscar emails para 1B usuários', 'Suporte a anexos até 25 MB', 'Segurança anti-spam e entregabilidade (SPF/DKIM/DMARC)'],
    estimation: '1B usuários; ~40B emails recebidos/dia; ~1,5 PB/dia de crescimento de conteúdo + anexos.',
    apiAndSchema: `Tabelas Cassandra:
• emails_by_folder(user_id, folder_id, email_id PK, from, subject, is_read)
• Anexos no Object Storage; índice invertido no Elasticsearch via Kafka`,
    deepDives: ['Arquitetura tradicional vs Mailservers distribuídos', 'Por que indexação no Elasticsearch deve ser assíncrona via fila', 'Replicação multi-datacenter e otimização de leitura/escrita em LSM'],
    references: [],
  },
  {
    number: '24',
    title: 'S3-like Object Storage',
    group: 'Observabilidade, Dados, Reservas & S3 (Vol. 2)',
    diagram: '/diagrams/sdn/24-s3-hld.png',
    summary: 'Armazenamento de objetos imutáveis de 100 PB/ano com separação Metadata/Data Store, empacotamento de arquivos pequenos e Erasure Coding.',
    requirements: ['100 PB/ano, objetos pequenos (<1 MB) a grandes (>64 MB)', '6–11 noves de durabilidade e 99,99% disponibilidade', 'Versionamento e listagem eficiente de buckets'],
    estimation: '100 PB/ano ≈ 680M objetos; ~680 GB de metadados (~1 KB/objeto).',
    apiAndSchema: `PUT /{bucket}/{object} | GET /{bucket}/{object}
Metadata DB (SQL shardeado): bucket, object_mapping (object_name -> object_id UUID)
Data Store: Data Nodes gerenciados por Virtual Cluster Map`,
    deepDives: ['Empacotar arquivos pequenos em blocos append-only (RW → RO + Compaction) para não esgotar inodes/IOPS', 'Erasure Coding (8+4) vs Replicação 3× (economia de 150% em disco)', 'Checksums (MD5/SHA256) e isolamento de domínios de falha'],
    references: [],
  },
  {
    number: '25',
    title: 'Real-time Gaming Leaderboard',
    group: 'Gaming & Fintech Avançada (Vol. 2)',
    diagram: '/diagrams/sdn/25-leaderboard-hld.png',
    summary: 'Ranking ao vivo para 5M DAU usando Redis Sorted Sets (Hash + Skip List), particionamento de Redis e persistência em banco.',
    requirements: ['Exibir Top 10 e posição exata de qualquer jogador', 'Atualizar pontuação em tempo real ao vencer partida', '5M DAU, 25M MAU, torneios mensais'],
    estimation: '5M DAU × 10 partidas = 50M updates/dia (~580 QPS médio, ~2.500 pico); 25M usuários no Redis ≈ ~1,6 GB RAM.',
    apiAndSchema: `POST /v1/scores | GET /v1/scores (Top 10) | GET /v1/scores/{user_id}
Redis Sorted Set:
• ZINCRBY leaderboard_2026_11 1 "user_42" -> O(log N)
• ZREVRANGE ... 0 9 WITHSCORES | ZREVRANK ... "user_42"`,
    deepDives: ['Por que SQL ORDER BY quebra sob milhões de linhas vs Redis Skip List O(log N)', 'Particionamento por faixa de score (Range) vs Hash (Scatter/Gather)', 'Alternativa serverless com DynamoDB + Lambda'],
    references: [],
  },
  {
    number: '26',
    title: 'Payment System',
    group: 'Gaming & Fintech Avançada (Vol. 2)',
    diagram: '/diagrams/sdn/26-payment-payin.png',
    summary: 'Infraestrutura financeira de e-commerce: Pay-in, Pay-out, integração segura com PSP, Double-Entry Ledger, Idempotência e Reconciliação.',
    requirements: ['Fluxos Pay-in (clientes) e Pay-out (vendedores)', 'Não armazenar dados de cartão (PCI compliance)', 'Zero perda/duplicação de dinheiro e reconciliação diária'],
    estimation: '1M transações/dia (~10 TPS); o desafio é consistência forte e auditoria financeira, não QPS.',
    apiAndSchema: `POST /v1/payments { checkout_id, payment_orders: [{ amount: "3.15", currency, payment_order_id }] }
Ledger Double-Entry: cada transação gera débito + crédito somando 0`,
    deepDives: ['Por que usar string para dinheiro em vez de float/double', 'Idempotency keys enviadas ao PSP + retries com backoff/DLQ', 'Reconciliação assíncrona contra settlement reports dos PSPs'],
    references: [],
  },
  {
    number: '27',
    title: 'Digital Wallet (Carteira Digital)',
    group: 'Gaming & Fintech Avançada (Vol. 2)',
    diagram: '/diagrams/sdn/27-wallet-cqrs.png',
    summary: 'Transferências entre carteiras a 1 milhão TPS comparando 2PC, TC/C, Saga e alcançando reprodutibilidade total via Event Sourcing + Raft.',
    requirements: ['Transferência atômica entre carteiras digitais', '1 milhão TPS e 99,99% disponibilidade', 'Reprodutibilidade completa do histórico por replay'],
    estimation: '1M transferências/s = 2M operações/s; SQL comum (~1k TPS) exigiria 2.000 nós — motivando arquitetura em memória com Event Sourcing.',
    apiAndSchema: `POST /v1/wallet/balance_transfer { from_account, to_account, amount, currency, transaction_id }
Arquitetura: Command Log (Raft) -> State Machine em memória/mmap + Snapshots -> Read Models (CQRS)`,
    deepDives: ['2PC vs Try-Confirm/Cancel (TC/C) vs Saga', 'Event Sourcing + CQRS para replay determinístico', 'Grupos Raft shardeados por account_id + mmap para atingir altíssimo TPS'],
    references: [],
  },
  {
    number: '28',
    title: 'Stock Exchange (Bolsa de Valores)',
    group: 'Gaming & Fintech Avançada (Vol. 2)',
    diagram: '/diagrams/sdn/28-stock-exchange-hld.png',
    summary: 'Bolsa eletrônica em microssegundos: L1/L2/L3 Order Book, fluxo Trading/Market Data/Reporting, Sequencer, Ring Buffer via mmap e Raft.',
    requirements: ['Ordens limitadas (place/cancel) em tempo real', 'Latência p99 em ms/µs e 99,99% disponibilidade', 'Checagem de risco/saldo e determinismo absoluto'],
    estimation: '100 símbolos, 1B ordens/dia em 6,5h de pregão ≈ 43.000 QPS média e ~215.000 QPS no pico de abertura.',
    apiAndSchema: `Fluxos principais:
• Trading: Client Gateway -> Order Manager -> Sequencer -> Matching Engine (Order Book em memória) -> Fills
• Market Data: Executions -> Market Data Publisher -> L1/L2/L3 & Candlesticks
• Ring Buffer (mmap) elimina chamadas de rede/disco síncronas no hot path`,
    deepDives: ['L1 vs L2 vs L3 Market Data e estrutura do Order Book (árvore + lista duplamente ligada)', 'Sequencer garantindo determinismo para replay e recuperação', 'Replicação via Raft sem bloquear o loop de execução em memória'],
    references: [],
  },
];
