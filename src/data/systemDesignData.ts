import type { CourseModule } from './courseData';

export interface SDDecisionScenario {
  id: string;
  scenario: string;
  options: { id: string; label: string }[];
  answer: string;
  explanation: string;
}

export const SD_MODULES: CourseModule[] = [
  {
    id: 'sd-modulo-01',
    number: '01',
    shortTitle: 'Fundamentos de Engenharia',
    title: 'Parte I — Fundamentos de Engenharia (Caps. 01 a 06)',
    duration: '18 min',
    timestamp: 'Caps. 01–06 • 10% da trilha',
    sourceLabel: 'One-stop System Design Resource',
    lead: 'Antes de projetar para milhões de usuários, entenda como uma máquina e uma rede se comportam. Cada caixinha do seu diagrama se apoia em DNS, TCP, banco de dados e sistema operacional.',
    quote: {
      text: 'Design de sistemas é decidir como as peças se encaixam para funcionar sob carga real e quando algo dá errado — e saber explicar o porquê de cada escolha.',
      author: 'Engineering Atlas — One-stop System Design Resource (CC BY-NC-SA 4.0)',
    },
    heroDiagram: {
      src: '/diagrams/sd/hld-architecture-map-v2.svg',
      alt: 'Mapa completo dos 12 componentes centrais de uma arquitetura distribuída',
      caption: 'Os 12 componentes essenciais (DNS, CDN, Reverse Proxy, Load Balancer, API Gateway, Rate Limiter, Cache, SQL/NoSQL, Sharding, Replicação, Filas e Consistent Hashing) e onde cada um atua.',
    },
    sections: [
      {
        title: '01 & 02. Como a Internet Funciona e Fundamentos de Rede',
        paragraphs: [
          'Quando alguém digita uma URL no navegador, ocorre uma sequência previsível: resolução de DNS (cache local → resolvedor recursivo → servidor raiz → TLD → servidor autoritativo), abertura de conexão TCP (3-way handshake), negociação TLS (TLS 1.3 em 1 round-trip) e requisição HTTP até um Reverse Proxy ou Load Balancer encaminhar ao servidor de aplicação.',
          'Cada resposta DNS carrega um TTL (Time to Live): TTLs longos reduzem consultas, enquanto TTLs curtos permitem failover rápido entre regiões. Já na camada de transporte, a escolha entre TCP e UDP depende de uma pergunta simples: "dados atrasados são piores que dados perdidos?".',
        ],
        diagramImage: {
          src: '/diagrams/sd/request-lifecycle.svg',
          alt: 'Ciclo de vida completo de uma requisição HTTP do navegador até o banco de dados',
          caption: 'Ciclo completo da requisição: DNS, handshakes TCP/TLS, Load Balancer, App Server e Banco.',
        },
        bullets: [
          {
            label: 'DNS Lookup & Roteamento',
            text: 'DNS traduz nomes para IPs e também roteia tráfego (ponderado, por latência ou geográfico). Se o provedor de DNS cair, todo o site fica inacessível.',
          },
          {
            label: 'TCP vs UDP',
            text: 'Use TCP para APIs, pagamentos e bancos (cada byte importa em ordem). Use UDP para voz, vídeo ao vivo e jogos (dado atrasado é inútil; QUIC/HTTP3 roda sobre UDP).',
          },
          {
            label: 'Reverse Proxy vs Load Balancer',
            text: 'Um reverse proxy (NGINX, Envoy) fala em nome dos servidores (TLS, compressão, cache) e é útil até com 1 servidor. O load balancer distribui carga e faz health checks a partir de 2+ servidores.',
          },
          {
            label: 'Sockets & Connection Pooling',
            text: 'Cada conexão aberta consome descritor de arquivo e memória. Pools de conexão reutilizam sessões TCP+TLS evitando round-trips extras.',
          },
        ],
        callout: {
          tone: 'ok',
          title: 'Pratique agora',
          text: 'Execute curl -v https://example.com e identifique cada fase: resolução DNS, handshake TCP, handshake TLS, envio HTTP e resposta.',
        },
      },
      {
        title: 'Diagramas de Rede: DNS Lookup, TCP vs UDP e Proxies',
        paragraphs: [
          'Entender exatamente como a resolução DNS cacheia por TTL e por que um reverse proxy protege servidores de aplicação evita erros clássicos ao desenhar a borda do sistema.',
        ],
        diagramImage: {
          src: '/diagrams/sd/dns-lookup.svg',
          alt: 'Fluxo de consulta DNS passo a passo entre navegador, resolvedor, root, TLD e autoritativo',
          caption: 'Resolução DNS: o resolvedor consulta Root → TLD (.com) → Autoritativo e armazena conforme o TTL.',
        },
        bullets: [
          {
            label: 'Forward vs Reverse Proxy',
            text: 'Forward proxy representa o cliente (saída/egress); reverse proxy representa os servidores (entrada/ingress, terminação TLS, roteamento e proteção).',
          },
        ],
      },
      {
        title: '03. Sistemas Operacionais: Limites de Uma Única Máquina',
        paragraphs: [
          'Threads, memória virtual e I/O de disco determinam se um servidor realmente aguenta 10.000 conexões simultâneas. Trocas de contexto frequentes (context switching) aquecem menos caches de CPU e degradam a latência de cauda quando há milhares de threads ocupadas.',
          'No armazenamento em disco, uma escrita comum vai primeiro para o page cache do sistema operacional, não direto para o disco físico. Apenas uma chamada fsync força a gravação durável — é por isso que bancos usam Write-Ahead Log (WAL) com fsync para evitar o bug de "escrito confirmado, mas perdido na queda de energia".',
        ],
        diagramImage: {
          src: '/diagrams/sd/tcp-vs-udp.svg',
          alt: 'Comparação visual entre fluxo confiável TCP e datagramas rápidos UDP',
          caption: 'TCP garante ordem e retransmissão após handshake; UDP envia datagramas sem espera.',
        },
      },
      {
        title: '04. Fundamentos de Bancos de Dados (SQL vs NoSQL)',
        paragraphs: [
          'O banco de dados costuma ser a parte mais difícil de escalar e mais cara de corrigir. Nunca diga apenas "NoSQL porque escala": comece pelo padrão de acesso (o que você lê, por qual chave e com qual frequência de escrita).',
          'Normalização evita duplicação e bugs de atualização; desnormalização copia dados para a rota quente de leitura (ex.: nome do autor salvo no post) para eliminar joins caros ou impossíveis entre shards.',
        ],
        table: {
          headers: ['Família', 'Como armazena', 'Ponto forte', 'Exemplos'],
          rows: [
            ['Relacional (SQL)', 'Tabelas, linhas, joins e ACID', 'Consultas complexas, dinheiro, transações', 'PostgreSQL, MySQL'],
            ['Key-Value', 'Um valor por chave', 'Lookups ultra-rápidos, sessões, cache', 'Redis, DynamoDB'],
            ['Documento', 'Documentos JSON/BSON', 'Esquema flexível, ler objeto inteiro', 'MongoDB, Couchbase'],
            ['Wide-Column', 'Linhas agrupadas por partition key', 'Volume massivo de escrita e séries', 'Cassandra, Bigtable'],
            ['Grafo', 'Nós e arestas', 'Relacionamentos com vários saltos', 'Neo4j, Neptune'],
            ['Busca', 'Índice invertido', 'Busca textual, filtros e ranking', 'Elasticsearch, OpenSearch'],
            ['Time-Series', 'Pontos indexados por tempo', 'Métricas, eventos e rollups temporais', 'Prometheus, TimescaleDB'],
          ],
        },
        bullets: [
          {
            label: 'ACID & Isolamento',
            text: 'Níveis Read Committed, Repeatable Read e Serializable evitam anomalias distintas (dirty read, lost update, write skew, phantom). Reservas duplicadas nascem na brecha entre níveis de isolamento ou locks (otimista vs pessimista).',
          },
          {
            label: 'OLTP vs OLAP',
            text: 'OLTP atende muitas transações curtas da aplicação; OLAP varre bilhões de linhas em armazenamento colunar para analytics. Misturá-los no mesmo banco degrada ambos.',
          },
        ],
        callout: {
          tone: 'warn',
          title: 'Erro comum em entrevistas',
          text: 'Evite pular direto para NoSQL sem necessidade. Um PostgreSQL bem indexado e com read replicas leva a maioria dos produtos muito além do esperado.',
        },
      },
      {
        title: '05 & 06. Arquitetura Backend e Fundamentos de Performance',
        paragraphs: [
          'APIs são o contrato entre as caixas da sua arquitetura: REST é simples e cacheável na borda; gRPC (Protobuf sobre HTTP/2) é tipado e rápido para comunicação interna entre serviços; GraphQL permite que clientes variados peçam exatamente os campos necessários.',
          'Em performance, médias enganam. Se uma página faz 20 chamadas paralelas e cada serviço tem p99 de 200 ms, cerca de 1 em cada 5 carregamentos (1 - 0,99^20 ≈ 18%) sofre com a latência de cauda! Use a Lei de Little (Requisições no sistema = taxa de chegada × tempo médio dentro) para dimensionar pools e identificar os 5 gargalos clássicos: CPU, memória, I/O, locks e Garbage Collection.',
        ],
        diagramImage: {
          src: '/diagrams/sd/proxy-vs-reverse-proxy.svg',
          alt: 'Diferença entre Forward Proxy no lado do cliente e Reverse Proxy na frente dos servidores',
          caption: 'Forward Proxy protege/roteia clientes; Reverse Proxy termina TLS, cacheia e protege servidores.',
        },
      },
    ],
    quiz: {
      id: 'sd-q1',
      question:
        'Uma página web dispara 20 chamadas paralelas a microsserviços independentes, e cada um tem p99 de 250 ms. Por que a latência percebida pelo usuário piora tão rápido?',
      options: [
        'Porque em chamadas paralelas todas as requisições sempre esperam a média aritmética das 20 chamadas.',
        'Porque a página só termina quando a chamada mais lenta responder — cerca de 18% das cargas atingem ao menos um caso p99 (1 - 0,99^20).',
        'Porque o protocolo UDP descarta automaticamente 1% dos pacotes quando há mais de 10 conexões simultâneas.',
      ],
      correctIndex: 1,
      explanation:
        'Em fan-out paralelo, a resposta completa espera pelo componente mais lento (tail latency amplification). Por isso p95/p99 importam muito mais que a média.',
    },
  },
  {
    id: 'sd-modulo-02',
    number: '02',
    shortTitle: 'Princípios de System Design',
    title: 'Parte II — Princípios Centrais e Estimativas (Caps. 07 a 13b)',
    duration: '20 min',
    timestamp: 'Caps. 07–13b • 25% da trilha',
    sourceLabel: 'One-stop System Design Resource',
    lead: 'Aqui começa o System Design de verdade: escalabilidade, os "noves" de disponibilidade, tolerância a falhas, modelos de consistência, CAP/PACELC e estimativas Back-of-the-Envelope em menos de 3 minutos.',
    heroDiagram: {
      src: '/diagrams/sd/scale-up-vs-out.svg',
      alt: 'Comparação entre escala vertical (máquina maior) e escala horizontal (várias cópias stateless atrás de um load balancer)',
      caption: 'Escala vertical tem teto físico e mantém SPOF; escala horizontal exige servidores stateless atrás de um load balancer.',
    },
    sections: [
      {
        title: '07. Escalabilidade: Stateless primeiro, Banco depois',
        paragraphs: [
          'Um problema de performance torna o sistema lento para 1 usuário; um problema de escalabilidade o torna rápido para 1 usuário e lento sob carga. A primeira regra da escala horizontal é tornar a camada de aplicação stateless: nenhuma requisição pode depender de sessão salva na memória local de um único servidor.',
          'Leituras escalam com índices, cache, read replicas e CDNs (nessa ordem de custo). Escritas são mais difíceis porque precisam ser duráveis: usa-se batching, filas, motores LSM-tree e sharding.',
        ],
      },
      {
        title: '08 & 09. Disponibilidade ("Os Noves"), SPOF e Tolerância a Falhas',
        paragraphs: [
          'Dizer "altamente disponível" sem número não significa nada. Em série, disponibilidades multiplicam: dois serviços 99,9% em cadeia entregam 0,999 × 0,999 = 99,8%. Em paralelo com falha independente, falhas multiplicam: duas cópias 99,9% atingem 1 - (0,001 × 0,001) = 99,9999%.',
          'Defina SLIs (o que mede, ex.: % abaixo de 300 ms), SLOs (a meta) e Error Budget (a folga até 100%, gasta em deploys e experimentos). Elimine Pontos Únicos de Falha (SPOF) com redundância isolada e planos de failover e degradação graciosa.',
        ],
        diagramImage: {
          src: '/diagrams/sd/availability-math.svg',
          alt: 'Matemática da disponibilidade em série versus paralelo',
          caption: 'Em série a disponibilidade cai (0,999 × 0,999 = 99,8%); em paralelo independente a falha despenca.',
        },
        table: {
          headers: ['Disponibilidade', 'Indisponibilidade / Ano', 'Indisponibilidade / Mês (30d)'],
          rows: [
            ['99%', '~3,65 dias', '~7,2 horas'],
            ['99,9%', '~8,8 horas', '~43 minutos'],
            ['99,99%', '~53 minutos', '~4,3 minutos'],
            ['99,999%', '~5,3 minutos', '~26 segundos'],
          ],
        },
      },
      {
        title: '10. Modelos de Consistência e Read-Your-Writes',
        paragraphs: [
          'Assim que há duas cópias de um dado, uma leitura pode enxergar um valor antigo. A escada de consistência vai de fraca (vídeo ao vivo, posição em jogo) → eventual (feeds, contadores de curtidas, DNS) → causal → linearizável / forte (saldo bancário, estoque, username único).',
          'Um problema clássico em read replicas assíncronas é o usuário editar o perfil, recarregar a página e ver o nome antigo devido ao replication lag. A garantia de Read-Your-Writes resolve isso roteando as leituras daquele usuário para o líder por alguns segundos ou verificando um número de versão/posição de log.',
        ],
        diagramImage: {
          src: '/diagrams/sd/consistency-ladder.svg',
          alt: 'Escada de modelos de consistência da eventual até a linearizável e seus custos',
          caption: 'Quanto mais forte a promessa de consistência, maior a coordenação e a latência exigidas.',
        },
      },
      {
        title: 'Deep Dive: Como Read-Your-Writes evita frustração do usuário',
        paragraphs: [
          'Sistemas reais combinam consistência forte no caminho do dinheiro com consistência eventual no feed e read-your-writes nas edições do próprio autor.',
        ],
        diagramImage: {
          src: '/diagrams/sd/read-your-writes.svg',
          alt: 'Usuário escreve no líder e lê dado desatualizado da réplica; soluções para read-your-writes',
          caption: 'Read-your-writes: rotear leituras recentes do próprio autor para o líder ou exigir réplica com versão >= escrita.',
        },
      },
      {
        title: '11. CAP e PACELC: O Que Você Escolhe Todo Dia',
        paragraphs: [
          '"Escolha 2 de 3" é um mito perigoso: partições de rede (P) não são opcionais em sistemas distribuídos. O teorema CAP trata do que fazer DURANTE uma partição: recusar requisições para preservar consistência (CP, ex.: pagamentos, etcd) ou responder com dados possivelmente defasados (AP, ex.: carrinho, feed).',
          'O teorema PACELC completa a história: mesmo SEM partição (Else), você ainda escolhe todo dia entre Latência (L) e Consistência (C) ao decidir se aguarda confirmação síncrona de réplicas.',
        ],
        diagramImage: {
          src: '/diagrams/sd/cap-pacelc.svg',
          alt: 'Diagrama de decisão PACELC: durante partição C ou A; caso contrário L ou C',
          caption: 'PACELC: em partição escolha C ou A; em operação normal escolha Latência (L) ou Consistência (C).',
        },
      },
      {
        title: '12, 13 & 13b. Falhas Parciais, Trade-offs e Back-of-the-Envelope',
        paragraphs: [
          'Em uma rede, uma chamada pode não só funcionar ou falhar — ela pode travar sem resposta (timeout), deixando um desfecho desconhecido (sucesso com resposta perdida ou falha?). Por isso retries exigem idempotência e timeouts precisam acompanhar heartbeats.',
          'Nas estimativas rápidas (Back-of-the-Envelope): um dia tem 86.400 segundos (~10^5). Portanto, 1 milhão de requisições por dia ≈ 12 req/s na média (multiplique por 2x–5x para pico). Estime apenas os números que alteram a arquitetura: QPS de pico, taxa de leitura/escrita, armazenamento em 5 anos e largura de banda.',
        ],
        callout: {
          tone: 'ok',
          title: 'Dica de ouro na entrevista',
          text: 'Use nossa Calculadora Back-of-the-Envelope no Laboratório de System Design para treinar DAU → QPS, Storage e Banda em segundos.',
        },
      },
    ],
    quiz: {
      id: 'sd-q2',
      question:
        'Segundo o teorema PACELC, qual decisão um sistema distribuído enfrenta quando NÃO há partição de rede (operação normal)?',
      options: [
        'Escolher entre manter ou descartar tolerância a partições (P).',
        'Escolher o trade-off entre Latência (L) e Consistência (C) nas operações normais.',
        'Escolher entre protocolo TCP e HTTP/1.1.',
      ],
      correctIndex: 1,
      explanation:
        'PACELC = if Partition (A vs C), Else (Latency vs Consistency). Replicação síncrona garante consistência mais forte, mas aumenta a latência de cada escrita.',
    },
  },
  {
    id: 'sd-modulo-03',
    number: '03',
    shortTitle: 'Blocos de Construção',
    title: 'Parte III — Building Blocks Essenciais (Caps. 14 a 24b)',
    duration: '26 min',
    timestamp: 'Caps. 14–24b • 45% da trilha',
    sourceLabel: 'One-stop System Design Resource',
    lead: 'Os componentes que você desenha em quase toda arquitetura — Load Balancers, Caches, CDNs, Sharding, Object Storage, Filas/Kafka, Idempotência, Rate Limiters, Busca e Tempo Real — com seus modos de falha e ajustes críticos.',
    heroDiagram: {
      src: '/diagrams/sd/lb-l4-vs-l7.svg',
      alt: 'Load balancer L4 roteando por IP/porta vs L7 inspecionando requisições HTTP',
      caption: 'Cap. 14: L4 é rápido e cego ao conteúdo (IP/porta); L7 lê cabeçalhos, paths e cookies HTTP.',
    },
    sections: [
      {
        title: '14. Load Balancing & Algoritmos',
        paragraphs: [
          'Load balancers atuam na camada L4 (TCP, rápido, por IP/porta) ou L7 (HTTP, roteia por path/header/cookie). Algoritmos comuns: Round Robin, Weighted Round Robin, Least Connections (ótimo quando requisições variam de custo), Hashing por chave e Power of Two Choices.',
          'Evite sticky sessions (afinidade em memória local), pois quebram em deploys e criam desbalanceamento. E nunca deixe o Load Balancer como SPOF: rode pares active-active ou active-passive.',
        ],
      },
      {
        title: '15 & 16. Caching, Cache Stampede e CDNs',
        paragraphs: [
          'Caches vivem em 5 camadas: navegador, CDN, memória do app, cache distribuído (Redis/Memcached) e buffer pool do banco. Estratégias de escrita/leitura: Cache-Aside (padrão com TTL), Read-Through, Write-Through (mantém fresco) e Write-Back (rápido, porém arrisca perda). Políticas de despejo: LRU, LFU e TTL.',
          'Cuidado com o Cache Stampede (Thundering Herd): quando uma chave popular expira, milhares de misses simultâneos derrubam o banco. Mitigue com Request Coalescing (singleflight), TTLs com jitter aleatório e refresh antecipado em background. Já para arquivos estáticos e mídia perto do usuário, use Pull CDN (busca na primeira falta) ou Push CDN (upload prévio) com nomes versionados (app.3f9c2.js) e Origin Shield.',
        ],
        diagramImage: {
          src: '/diagrams/sd/caching-strategies.svg',
          alt: 'Comparação entre Cache-Aside, Write-Through e Write-Back',
          caption: 'Estratégias de cache: quem lê e quem escreve no banco de dados.',
        },
      },
      {
        title: 'Visualizando Camadas de Cache, Stampede e Fluxo de CDN',
        paragraphs: [
          'Dizer apenas "vamos colocar Redis" não basta; entrevistadores perguntam imediatamente o que acontece quando a chave quente expira no pico ou quando o cache reinicia vazio.',
        ],
        diagramImage: {
          src: '/diagrams/sd/cache-stampede.svg',
          alt: 'Cache stampede enviando misses em massa ao banco vs coalescing permitindo apenas uma reconstrução',
          caption: 'Request coalescing impede que mil misses simultâneos atinjam o banco pela mesma chave expirada.',
        },
        bullets: [
          {
            label: 'Camadas de Cache & CDN',
            text: 'Cache de objetos (user:42) é mais fácil de invalidar do que cache de resultados de query SQL. Na CDN, nomes com hash de conteúdo eliminam a dor de purgar caches globais.',
          },
        ],
      },
      {
        title: '17 & 18. Escala de Bancos de Dados e Storage (S3)',
        paragraphs: [
          'Escale o banco na ordem certa: índices e eliminação de N+1 queries → read replicas → federation (dividir bancos por domínio: usuários, pedidos, catálogo) → particionamento local de tabelas (ex.: por data) → sharding horizontal.',
          'A escolha da Shard Key é crítica: ela precisa ter alta cardinalidade, carga uniforme e alinhamento com as consultas principais (ex.: hash(user_id)). Para arquivos grandes (fotos, vídeos, backups), nunca os passe pelo banco nem pelos servidores de aplicação: gere Pre-signed URLs para upload direto ao Object Storage (S3) com multipart resumable upload.',
        ],
        diagramImage: {
          src: '/diagrams/sd/replication-vs-sharding.svg',
          alt: 'Replicação copia os mesmos dados; sharding divide linhas entre máquinas por chave',
          caption: 'Replicação multiplica cópias para leitura/failover; Sharding divide os dados por shard key.',
        },
      },
      {
        title: 'Detalhes de Sharding, Federation e Replicação Multi-Líder',
        paragraphs: [
          'Em replicação Leader-Follower não há conflitos de escrita, mas seguidores sofrem lag. Em Multi-Leader (útil entre regiões), duas regiões aceitam escritas e exigem resolução de conflitos (LWW, merge ou CRDTs).',
        ],
        diagramImage: {
          src: '/diagrams/sd/shard-key.svg',
          alt: 'Shard key ruim gera hot shard; hash de chave com alta cardinalidade distribui uniformemente',
          caption: 'Uma chave enviesada (como país) sobrecarrega um shard; hash(user_id) espalha o tráfego.',
        },
      },
      {
        title: '19, 20 & 21. Filas, Kafka, Idempotência e Rate Limiting',
        paragraphs: [
          'Escolha a ferramenta assíncrona certa: Fila de Mensagens (1 trabalho → 1 worker, ex.: SQS), Pub/Sub (1 evento → vários assinantes independentes) ou Log Append-Only (Kafka: partições ordenadas por chave, offsets por consumer group, replay histórico). Limite o tamanho das filas e aplique Back Pressure (HTTP 429/503) quando os workers não derem conta.',
          'Em APIs, prefira paginação por cursor (estável e rápida com índice) em vez de offset; proteja cobranças contra retentativas usando Idempotency Keys salvas na mesma transação; e proteja serviços com Rate Limiting (Token Bucket é o padrão para permitir rajadas curtas mantendo a taxa média, executado via script Lua atômico no Redis).',
        ],
        diagramImage: {
          src: '/diagrams/sd/queue-pubsub-log.svg',
          alt: 'Diferença entre fila ponto-a-ponto, pub/sub e log particionado tipo Kafka',
          caption: 'Fila entrega a 1 worker; Pub/Sub entrega a todos assinantes; Log retém para replay e múltiplos grupos.',
        },
      },
      {
        title: 'Deep Dives: Kafka Partitions, Idempotency Key e Token Bucket',
        paragraphs: [
          'Em Kafka, a quantidade de partições limita o paralelismo máximo dentro de um mesmo consumer group. E no Rate Limiter com Redis, sempre defina a política de falha quando o Redis cair: fail-open (com fallback local) ou fail-closed.',
        ],
        diagramImage: {
          src: '/diagrams/sd/token-bucket.svg',
          alt: 'Funcionamento do algoritmo Token Bucket com recarga contínua e rejeição HTTP 429',
          caption: 'Token Bucket permite rajadas controladas até a capacidade do balde e rejeita excesso com HTTP 429.',
        },
      },
      {
        title: '22, 23, 24 & 24b. Busca, Workflows, Tempo Real, IDs e Geo',
        paragraphs: [
          'Para busca textual, esqueça LIKE %termo%: use Índice Invertido + ranking BM25 (Elasticsearch/OpenSearch) alimentado de forma assíncrona. Para jobs longos ou recorrentes com retries de dias, use um motor de workflows duráveis (Temporal) ou filas agendadas com leases.',
          'Em Tempo Real, escolha entre Long Polling, Server-Sent Events (SSE — fluxo unidirecional sobre HTTP, ótimo para feeds e streaming de LLMs) e WebSockets (bidirecional para chat e jogos), usando uma camada de Pub/Sub para rotear mensagens entre gateways. Para IDs distribuídos sem coordenador central, use Snowflake IDs (timestamp + machine_id + sequência). Para "motoristas perto de mim", use índices geoespaciais (Geohash, Quadtree, S2 ou H3).',
        ],
        diagramImage: {
          src: '/diagrams/sd/idempotency-key.svg',
          alt: 'Uso de chave de idempotência para retornar resultado salvo em retentativas de pagamento',
          caption: 'Idempotency key: retentativas por queda de rede retornam o resultado salvo sem cobrar duas vezes.',
        },
      },
    ],
    quiz: {
      id: 'sd-q3',
      question:
        'Em um sistema de pagamentos, a requisição POST /payments sofre timeout na rede após o servidor processar a cobrança, e o cliente tenta novamente. O que impede a cobrança duplicada?',
      options: [
        'Trocar paginação por offset para paginação por cursor.',
        'Enviar uma Idempotency Key única por tentativa lógica de pagamento, persistida atomica/transacionalmente junto ao resultado.',
        'Aumentar o TTL do servidor DNS para 24 horas.',
      ],
      correctIndex: 1,
      explanation:
        'A chave de idempotência permite que o servidor reconheça a retentativa da mesma operação e retorne o resultado já gravado sem reexecutar a cobrança.',
    },
  },
  {
    id: 'sd-modulo-04',
    number: '04',
    shortTitle: 'Sistemas Distribuídos',
    title: 'Parte IV — Engenharia de Sistemas Distribuídos (Caps. 25 a 34)',
    duration: '22 min',
    timestamp: 'Caps. 25–34 • 55% da trilha',
    sourceLabel: 'One-stop System Design Resource',
    lead: 'O que acontece por baixo das caixinhas: coordenação, consenso (Raft/Paxos), Sagas & Transactional Outbox, quóruns, relógios lógicos, consistent hashing, Gossip, Flink e motores B-Tree vs LSM-Tree.',
    heroDiagram: {
      src: '/diagrams/sd/consistent-hashing.svg',
      alt: 'Anel de Consistent Hashing com nós virtuais distribuindo chaves uniformemente',
      caption: 'Consistent Hashing com nós virtuais: ao adicionar ou perder um nó, apenas ~1/N das chaves se movem.',
    },
    sections: [
      {
        title: '25 & 26. Coordenação Distribuída e Consenso (Raft / Paxos)',
        paragraphs: [
          'Um lock simples em Redis com TTL não é seguro sozinho: se o processo que detém o lock sofrer uma pausa longa de Garbage Collection, o TTL expira, outro worker adquire o lock e ambos escrevem no storage ao mesmo tempo! A solução segura exige Fencing Tokens (um número crescente verificado pela camada de armazenamento).',
          'Serviços de coordenação como ZooKeeper e etcd usam algoritmos de consenso (Raft / Paxos) baseados em maioria (quórum). Um cluster de 5 nós tolera 2 falhas (quórum de 3), garantindo que qualquer nova maioria sempre se sobrepõe à anterior e nunca perde decisões confirmadas.',
        ],
      },
      {
        title: '27. Transações Distribuídas: 2PC, Sagas e Transactional Outbox',
        paragraphs: [
          'Quando um pedido envolve bancos separados (Pedidos, Pagamentos e Estoque), não existe uma única transação ACID. Two-Phase Commit (2PC) oferece atomicidade, mas bloqueia se o coordenador cair. A alternativa escalável são Sagas: uma sequência de transações locais em cada serviço; se uma etapa falha, executam-se ações compensatórias idempotentes (ex.: estornar o cartão).',
          'Erro clássico: fazer UPDATE no banco e depois chamar kafka.send(). Se o processo cair entre os dois passos, o pedido foi salvo mas o evento nunca foi publicado! O padrão Transactional Outbox resolve isso gravando o pedido e o evento em uma tabela outbox na MESMA transação local, enquanto um relay separado publica no Kafka.',
        ],
        diagramImage: {
          src: '/diagrams/sd/transactional-outbox.svg',
          alt: 'Transactional Outbox: pedido e evento gravados na mesma transação local antes do relay publicar',
          caption: 'Transactional Outbox fecha a brecha entre salvar no banco e publicar no broker de eventos.',
        },
      },
      {
        title: 'Deep Dive: Fluxo Passo a Passo de uma Saga',
        paragraphs: [
          'Compensação não é rollback de banco: é uma nova transação de negócio (um estorno gera um novo registro contábil). Tanto etapas quanto compensações precisam ser idempotentes.',
        ],
        diagramImage: {
          src: '/diagrams/sd/saga.svg',
          alt: 'Saga executando passos locais em ordem e disparando compensações quando o estoque falha',
          caption: 'Saga: cria pedido → cobra cartão → falha reserva → executa compensações (estornar cartão e cancelar pedido).',
        },
      },
      {
        title: '28, 29, 30 & 31. Quóruns, Relógios Lógicos, Particionamento e Gossip',
        paragraphs: [
          'Em armazenamentos leaderless (estilo Dynamo/Cassandra) com N réplicas, W confirmações de escrita e R de leitura: quando R + W > N, há interseção garantindo leitura do valor mais recente (ajustável por requisição). Cuidado: índices secundários em dados shardeados podem ser locais (leituras consultam todos os shards — scatter/gather) ou globais (escritas tocam dois shards).',
          'Relógios físicos sofrem drift entre máquinas. Para ordenar eventos sem depender de relógio de parede, use Relógios Lógicos (Lamport, Vector Clocks) ou CRDTs (tipos que mesclam edições concorrentes sem conflito). No particionamento, Hash distribui carga uniforme mas quebra range scans; Range permite range scans mas gera hot partitions; Consistent Hashing com nós virtuais minimiza movimentação ao redimensionar. Em clusters grandes, Protocolos Gossip espalham estado e detecção de falhas em O(log N) rodadas sem coordenador central.',
        ],
      },
      {
        title: '32, 33 & 34. Big Data, Stream Processing e Motores de Armazenamento',
        paragraphs: [
          'No processamento em lote (MapReduce / Spark), a etapa cara é o shuffle pela rede; mantenha computação próxima aos dados. Em Stream Processing (Apache Flink), trabalhe por event time (quando ocorreu) e não processing time (quando chegou), usando janelas e watermarks para lidar com eventos atrasados do mobile; use CDC (Change Data Capture / Debezium) para transformar o log do banco em stream.',
          'Nos motores de armazenamento: B-Trees (PostgreSQL, MySQL) atualizam páginas no lugar e são ótimas para leituras e range queries; LSM-Trees (Cassandra, RocksDB) gravam sequencialmente em MemTable + SSTables e compactam em fundo — vencendo em escritas massivas. Para consultas de pertinência e contagem em pouquíssimos bytes, use Bloom Filters (evitam leituras inúteis em disco), Count-Min Sketch (frequência aproximada) e HyperLogLog (cardinalidade distinta com ~1–2% de erro).',
        ],
      },
    ],
    quiz: {
      id: 'sd-q4',
      question:
        'Por que um serviço nunca deve executar "UPDATE no banco" seguido imediatamente de "kafka.send()" sem o padrão Transactional Outbox (ou CDC)?',
      options: [
        'Porque o Kafka não aceita eventos vindos de bancos relacionais.',
        'Porque se o processo falhar entre as duas chamadas, o dado é salvo no banco mas o evento nunca é publicado (ou vice-versa).',
        'Porque o Kafka garante ordenação apenas quando o payload é gravado em tabelas temporárias.',
      ],
      correctIndex: 1,
      explanation:
        'Não há atomicidade entre duas tecnologias distintas sem 2PC. Gravar o evento na tabela outbox dentro da mesma transação local do banco e usar um relay garante entrega sem perda.',
    },
  },
  {
    id: 'sd-modulo-05',
    number: '05',
    shortTitle: 'Resiliência e Produção',
    title: 'Parte V — Resiliência, Recuperação e Produção (Caps. 35 a 46)',
    duration: '22 min',
    timestamp: 'Caps. 35–46 • 70% da trilha',
    sourceLabel: 'One-stop System Design Resource',
    lead: 'Como sistemas reais falham e os hábitos de produção que impedem uma hora ruim de virar uma semana fora do ar: Circuit Breakers, Retries com Jitter, Bulkheads, RPO/RTO, Células, Observabilidade e Deploys seguros.',
    heroDiagram: {
      src: '/diagrams/sd/circuit-breaker.svg',
      alt: 'Máquina de estados do Circuit Breaker: Closed, Open e Half-Open',
      caption: 'Cap. 36: Circuit Breaker protege threads e dependências doentes alternando entre Closed, Open e Half-Open.',
    },
    sections: [
      {
        title: '35, 36 & 37. Falhas em Cascata, Circuit Breakers e Retry Engineering',
        paragraphs: [
          'A maioria das grandes quedas não começa com uma máquina morrendo, mas com uma dependência LENTA que retém threads até esgotar o pool do chamador, propagando uma falha em cascata para serviços que nem tocam aquele banco.',
          'Defesas essenciais: Timeouts decrescentes ao longo da cadeia; Circuit Breaker (Closed → Open após limite de falhas → Half-Open para testar recuperação) com fail-fast e fallbacks testados; e Retries inteligentes — retente apenas operações idempotentes, em APENAS UMA camada (nunca em todas, evitando Retry Storms), com Exponential Backoff + Full Jitter e um retry budget.',
        ],
        diagramImage: {
          src: '/diagrams/sd/retry-storm.svg',
          alt: 'Retries em múltiplas camadas multiplicando exponencialmente a carga no banco em dificuldade',
          caption: 'Retry Storm: 3 retries no cliente × 3 no gateway × 3 na API viram 27× a carga sobre um banco já lento.',
        },
      },
      {
        title: 'Deep Dive: Backoff Exponencial com Jitter',
        paragraphs: [
          'Se 10.000 clientes falham no mesmo instante e esperam exatamente 100 ms, todos atacam o servidor juntos em ondas sincronizadas. O Jitter (aleatoriedade no tempo de espera) espalha a carga e permite a recuperação.',
        ],
        diagramImage: {
          src: '/diagrams/sd/backoff-jitter.svg',
          alt: 'Backoff exponencial com jitter aleatório distribuindo tentativas de retry',
          caption: 'Backoff aumenta a espera (100 ms, 200 ms, 400 ms); Jitter adiciona aleatoriedade para evitar ondas.',
        },
      },
      {
        title: '38, 39 & 40. Bulkheads, Health Checks e Disaster Recovery',
        paragraphs: [
          'Bulkheads dão a cada dependência ou grupo de clientes um pool isolado de threads/conexões para que recomendações lentas nunca derrubem o checkout. Hedged requests disparam uma cópia extra para outra réplica após um pequeno atraso para cortar tail latency em leituras idempotentes.',
          'Em Health Checks, separe Liveness (estou travado e preciso ser reiniciado?) de Readiness (posso receber tráfego agora?). Nunca coloque verificações profundas de banco dentro do liveness check, senão uma piscada no banco reinicia toda a frota! Para Disaster Recovery, defina RPO (quanto dado posso perder, ex.: 5 min) e RTO (quanto tempo posso ficar fora, ex.: 1 h) — e teste a restauração dos backups.',
        ],
      },
      {
        title: '41 & 42. Multi-Region Active-Active e Arquitetura em Células',
        paragraphs: [
          'Rodar em múltiplas regiões protege contra queda regional e aproxima o servidor do usuário: Active-Passive mantém região reserva; Active-Active atende de várias regiões ao mesmo tempo (exigindo home-region por usuário ou regras de conflito como CRDTs).',
          'Mesmo com várias regiões, um deploy ruim ou requisição venenosa pode atingir 100% dos clientes. A Arquitetura Baseada em Células divide a plataforma em cópias isoladas (células/stamps), roteadas por uma camada finíssima, limitando o raio de explosão (blast radius) a uma fração dos usuários.',
        ],
        diagramImage: {
          src: '/diagrams/sd/cell-architecture.svg',
          alt: 'Arquitetura baseada em células isolando falhas por grupo de clientes',
          caption: 'Cada célula contém sua própria pilha completa; uma falha ou deploy ruim afeta apenas aquela célula.',
        },
      },
      {
        title: '43, 44, 45 & 46. Observabilidade, Autoscaling, Segurança e Deploy',
        paragraphs: [
          'Combine os três pilares: Logs (eventos discretos com Request ID), Métricas (contadores/latências p99 baratos para alertas) e Traces distribuídos (caminho completo da requisição). No Autoscaling, escale workers de fila por profundidade da fila/idade da mensagem (não por CPU) e lembre-se de que bancos de escrita e novos nós de cluster demoram minutos para subir.',
          'Em Segurança, valide tokens na borda, use mTLS serviço-a-serviço (Zero Trust: rede interna não prova confiança), KMS com envelope encryption e rotação automática de segredos. Em Deploys, transforme releases em passos reversíveis com Canary, Blue-Green, Feature Flags, migrações online de schema (expand → migrate → contract) e Strangler Fig para substituir legados sem big-bang.',
        ],
        diagramImage: {
          src: '/diagrams/sd/multi-region.svg',
          alt: 'Topologia Active-Passive versus Active-Active entre regiões geográficas',
          caption: 'Multi-region: Active-Passive simplifica consistência; Active-Active reduz latência global mas exige resolução de conflitos.',
        },
      },
    ],
    quiz: {
      id: 'sd-q5',
      question:
        'Por que um endpoint de Liveness check no Kubernetes NÃO deve consultar o banco de dados principal?',
      options: [
        'Porque o Kubernetes só aceita respostas em formato XML para liveness.',
        'Porque se o banco tiver uma instabilidade breve, todos os pods falharão no liveness e serão reiniciados simultaneamente, agravando a queda.',
        'Porque consultas SQL no health check bloqueiam a porta 443 do Load Balancer.',
      ],
      correctIndex: 1,
      explanation:
        'Liveness verifica apenas se o próprio processo está vivo e não em deadlock. Dependências externas pertencem ao Readiness (para remover tráfego temporariamente) ou a métricas/alertas.',
    },
  },
  {
    id: 'sd-modulo-06',
    number: '06',
    shortTitle: 'Padrões de Arquitetura',
    title: 'Parte VI — Padrões de Arquitetura (Caps. 47 a 53)',
    duration: '15 min',
    timestamp: 'Caps. 47–53 • 75% da trilha',
    sourceLabel: 'One-stop System Design Resource',
    lead: 'Quando manter um monólito modular e quando extrair microsserviços? Como desenhar limites com DDD, aplicar CQRS + Event Sourcing, avaliar Serverless, Service Mesh e plataformas SaaS Multi-tenant.',
    sections: [
      {
        title: '47 & 48. Monólito Modular vs Microsserviços',
        paragraphs: [
          'A maioria dos produtos de sucesso começa como um monólito — e muitos devem permanecer assim (especialmente em times pequenos). Um Monólito Modular oferece fronteiras limpas no código e deploys simples sem o custo de chamadas de rede, consistência eventual e operação distribuída.',
          'Quando o tamanho do time ou necessidades isoladas de escala justificarem Microsserviços, defina fronteiras com Domain-Driven Design (Bounded Contexts) baseadas em quem é o DONO de cada dado. Se dois serviços precisam mudar e subir juntos toda semana, a fronteira foi mal desenhada. Use API Composition / BFF (Backend for Frontend) para agregar telas sem expor a topologia interna.',
        ],
      },
      {
        title: '49 & 50. Event-Driven Architecture, CQRS e Event Sourcing',
        paragraphs: [
          'Na Arquitetura Orientada a Eventos, serviços publicam fatos ocorridos ("PedidoCriado") e novos consumidores podem ser adicionados sem alterar o publicador. A rastreabilidade exige Correlation IDs e observabilidade distribuída.',
          'Event Sourcing grava cada mudança como evento imutável e reconstrói o estado atual via replay (ótimo para ledgers financeiros e auditoria, caro para CRUD simples). CQRS separa o modelo de escrita do modelo de leitura (Read Models / projeções mantidas por eventos para feeds e dashboards ultra-rápidos).',
        ],
      },
      {
        title: '51, 52 & 53. Serverless, Service Mesh e Multi-tenancy',
        paragraphs: [
          'Serverless (AWS Lambda) escala a zero e cobra por uso, brilhando em cargas esporádicas e orientadas a eventos (geração de miniaturas, webhooks), mas sofre com cold starts, limites de execução e custo alto em tráfego constante. Service Mesh (Istio/Envoy sidecar) tira retries, mTLS e telemetria do código da aplicação para a malha de rede (data plane + control plane) ao custo de complexidade operacional.',
          'Em SaaS Multi-tenant, escolha entre Silo (pilha isolada por cliente), Pool (infra compartilhada com tenant_id em cada query e política de row-level isolation) ou Bridge (híbrido). Separe Control Plane (cadastro, billing, config) do Data Plane (tráfego do usuário), imponha cotas por tenant contra "vizinhos barulhentos" (noisy neighbours) e faça metering preciso para faturamento.',
        ],
        table: {
          headers: ['Modelo Multi-Tenant', 'Isolamento', 'Custo por Tenant', 'Melhor uso'],
          rows: [
            ['Silo', 'Máximo (infra dedicada)', 'Alto', 'Clientes Enterprise / compliance estrito'],
            ['Bridge', 'Misto (ex.: schema ou DB por tenant)', 'Médio', 'Equilíbrio entre isolamento e operação'],
            ['Pool', 'Lógico (tenant_id em tabelas compartilhadas)', 'Muito baixo', 'Milhares de pequenos clientes SaaS'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd-q6',
      question:
        'Uma startup com 8 engenheiros está lançando seu primeiro produto SaaS B2B e considera criar 15 microsserviços separados no dia 1. Qual é a recomendação arquitetural mais sólida?',
      options: [
        'Criar 15 microsserviços com Service Mesh imediatamente para estar pronto para 100 milhões de usuários.',
        'Começar com um Monólito Modular com fronteiras claras por domínio e extrair serviços apenas quando escala independente ou autonomia de times exigir.',
        'Usar Event Sourcing global em todos os módulos desde o MVP.',
      ],
      correctIndex: 1,
      explanation:
        'Arquitetura é uma decisão organizacional e de custo. Para times pequenos, um Monólito Modular evita complexidade de rede, transações distribuídas e sobrecarga operacional sem impedir evolução futura.',
    },
  },
  {
    id: 'sd-modulo-07',
    number: '07',
    shortTitle: '76 Problemas & Casos Reais',
    title: 'Parte VII — 76 Problemas Clássicos & Soluções (Uber + Top 10)',
    duration: '25 min',
    timestamp: 'Parte VII • 92% da trilha',
    sourceLabel: 'One-stop System Design Resource',
    lead: 'Todos os 76 problemas do catálogo organizados por domínio, começando pelo quadro completo do Uber e pelos 10 problemas fundamentais que cobrem cada bloco de construção da Parte III.',
    heroDiagram: {
      src: '/diagrams/sd/uber-interview-board.svg',
      alt: 'Quadro completo de entrevista do Uber: requisitos, estimativas, APIs, modelo de dados e fluxo geoespacial',
      caption: 'Quadro de Entrevista — Design Uber: o desenho completo em uma folha (estimativas, API, modelo de dados, H3 e fluxo).',
    },
    sections: [
      {
        title: 'Por onde começar: os 10 Problemas Fundamentais',
        paragraphs: [
          'Antes de abrir qualquer solução, gaste 30 minutos desenhando a sua versão usando os 6 passos da Parte VIII. Dominar os 10 problemas abaixo cobre praticamente todos os blocos de construção cobrados em entrevistas reais:',
        ],
        bullets: [
          {
            label: '1. URL Shortener (Encurtador de URL)',
            text: 'Leitura 100:1 · API POST/GET 301/302 · Key-Value + Base62 com faixas de contador ou hash · Cache Redis + CDN para links virais.',
          },
          {
            label: '2. Rate Limiter',
            text: 'Middleware no Gateway · Redis com script Lua atômico · Token Bucket (rajadas) vs Sliding Window · Fail-open com fallback local se o Redis cair.',
          },
          {
            label: '3. Key-Value Store Distribuído',
            text: 'Consistent Hashing + nós virtuais · Replicação em N nós · Quórum ajustável (R + W > N) · Vector clocks, hinted handoff, read repair e Merkle trees.',
          },
          {
            label: '4. Typeahead (Autocomplete)',
            text: 'Sugestões em <100 ms · Pré-computação offline do Top-K por prefixo · Tabela prefixo→resultados em memória (mais simples de shardear que Trie) + debounce no cliente.',
          },
          {
            label: '5. Web Crawler',
            text: 'URL Frontier com 1 fila por host (polidez) · Workers escalando por fila · Bloom Filters para URLs vistas + hash de conteúdo para deduplicação · robots.txt e armadilhas.',
          },
          {
            label: '6. Dropbox / Google Drive',
            text: 'Arquivos quebrados em chunks endereçados por hash (content-addressed) · Upload direto via Pre-signed URLs para Object Storage · Metadados transacionais + canal de sync.',
          },
          {
            label: '7. Live Leaderboard (Ranking ao Vivo)',
            text: 'Redis Sorted Sets (ZINCRBY, ZREVRANGE, ZREVRANK) · Push via WebSockets · Batch de atualizações + persistência em banco para recuperação.',
          },
          {
            label: '8. BookMyShow / Ticketmaster',
            text: 'Reserva temporária (seat hold com TTL) · Prevenção de venda dupla via update condicional ou lock de linha no SQL + pagamento idempotente · Fila virtual em grandes shows.',
          },
          {
            label: '9. Sistema de Pagamentos',
            text: 'Máquina de estados do pagamento + Idempotency Keys · Ledger contábil imutável de partidas dobradas · Webhooks assíncronos + reconciliação diária contra o adquirente.',
          },
          {
            label: '10. Uber',
            text: 'Localizações em memória indexadas por Geohash/H3 shardeadas por região · Matching atômico garantindo 1 motorista por corrida · WebSockets + tratamento de perda de rede.',
          },
        ],
      },
      {
        title: 'Catálogo Completo: 76 Problemas em 11 Domínios',
        paragraphs: [
          'O repositório original cataloga 76 sistemas reais divididos em 11 categorias (Infraestrutura, Busca & Descoberta, Armazenamento & Mídia, Social & Feeds, Tempo Real & Colaboração, Localização & Mapas, E-commerce & Reservas, Pagamentos & Fintech, Dados/Analytics/Monitoramento, Plataformas Dev e Sistemas de IA & LLMs).',
          'Acesse a aba "Catálogo de 76 Problemas" na barra lateral para filtrar por domínio, nível de dificuldade (Fácil / Médio / Difícil), buscar por palavra-chave e marcar seu progresso prático!',
        ],
        callout: {
          tone: 'ok',
          title: 'Dica para o Uber Interview Board',
          text: 'Estude o diagrama do Uber acima por 1 minuto, feche e tente redesenhá-lo de memória em 5 minutos com estimativas, APIs, modelo de dados e setas rotuladas.',
        },
      },
    ],
    quiz: {
      id: 'sd-q7',
      question:
        'Ao projetar o Dropbox / Google Drive, por que dividimos arquivos grandes em blocos (chunks) endereçados pelo hash de seu conteúdo?',
      options: [
        'Para que apenas blocos modificados precisem ser reenviados e blocos idênticos nunca sejam armazenados em duplicidade.',
        'Para obrigar o servidor de aplicação a armazenar todo o arquivo em memória RAM antes de gravar no PostgreSQL.',
        'Para impedir que clientes utilizem Pre-signed URLs no Amazon S3.',
      ],
      correctIndex: 0,
      explanation:
        'Chunking endereçado por conteúdo garante sincronização delta (só sobe o chunk alterado), retomada após queda de rede e deduplicação automática.',
    },
  },
  {
    id: 'sd-modulo-08',
    number: '08',
    shortTitle: 'Entrevistas & Planos',
    title: 'Parte VIII — Conduzindo a Entrevista, Planos e Referências',
    duration: '16 min',
    timestamp: 'Parte VIII • 100% da trilha',
    sourceLabel: 'One-stop System Design Resource',
    lead: 'Conhecer os blocos é metade do trabalho. A outra metade é gerenciar os 45 minutos da entrevista: alinhar requisitos, estimar só o que muda o desenho, aprofundar onde dói e fechar com cenários de falha.',
    heroDiagram: {
      src: '/diagrams/sd/interview-framework.svg',
      alt: 'Framework de 6 etapas para uma entrevista de System Design de 45 minutos com orçamento de tempo',
      caption: 'Os 6 passos em 45 minutos: Requisitos (5m) → Estimativas (3m) → API/Dados (5m) → HLD (10m) → Deep Dives (15m) → Wrap-up (5m).',
    },
    sections: [
      {
        title: 'O Framework de 6 Passos para 45 Minutos',
        paragraphs: [
          'Engenheiros experientes reprovam quando começam a desenhar caixinhas antes de concordar com o escopo, ou quando gastam 20 minutos fazendo contas inúteis. Siga esta estrutura sempre:',
        ],
        table: {
          headers: ['Etapa', 'Tempo', 'O que fazer e dizer'],
          rows: [
            ['1. Requisitos', '~5 min', 'Liste 3–5 requisitos funcionais e os não-funcionais críticos (escala, latência, disponibilidade, consistência). Diga o que está FORA do escopo.'],
            ['2. Estimativas', '~3 min', 'Apenas números que mudam a arquitetura: QPS de pico, storage/ano, razão leitura/escrita. Pule o resto.'],
            ['3. API e Modelo de Dados', '~5 min', 'Principais endpoints e tabelas/documentos com as chaves de consulta.'],
            ['4. High-Level Design', '~10 min', 'Desenhe a arquitetura mais simples que atende cada requisito funcional, um por vez, e trace 1 fluxo ponta a ponta.'],
            ['5. Deep Dives', '~15 min', 'Ataque os 2 ou 3 pontos mais difíceis (geralmente onde requisitos não-funcionais apertam). Cite opções, custos e justifique sua escolha.'],
            ['6. Wrap-up', '~5 min', 'Gargalos, cenários de falha, monitoramento/alertas e próximos passos.'],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Como se destacar',
          text: 'Nomeie o trade-off ANTES que o entrevistador pergunte: "Estou escolhendo consistência eventual no feed porque alguns segundos de atraso são aceitáveis, mas o ledger de pagamentos permanece fortemente consistente."',
        },
      },
      {
        title: '3 Exemplos Resolvidos na Prática (Roteiro Rápido)',
        paragraphs: [
          'Veja como aplicar o mesmo método de 6 passos de forma enxuta em três problemas clássicos:',
        ],
        bullets: [
          {
            label: 'Exemplo 1 — URL Shortener',
            text: 'Req: encurtar URL e redirecionar (<50 ms). Est: 40 writes/s, 4k–10k reads/s, 3 TB/5 anos. API: POST /links, GET /{code}. HLD: LB → App stateless → Cache → KV Store. Deep Dives: faixas de contador base62 por servidor, cache de hot links, 301 vs 302 (analytics). Wrap-up: cache atende se DB cair; rate limit por IP; analytics via fila.',
          },
          {
            label: 'Exemplo 2 — Chat (1:1 e grupos até 100)',
            text: 'Req: tempo real, histórico, recibos, sem perda. Est: 50M DAU, 2B msgs/dia (~25k/s média, 75k/s pico), 400 GB/dia. HLD: Gateways WebSocket + session store mapeando usuário→gateway + push offline. Deep Dives: seq_id por chat para ordenação, ack + deduplicação no servidor, wide-column particionado por chat_id.',
          },
          {
            label: 'Exemplo 3 — News Feed',
            text: 'Req: postar e ler feed dos seguidos (<200 ms, eventual). Est: 35k reads/s vs 1k posts/s. HLD: post salvo → worker via fila atualiza feed em cache dos seguidores; leitura lê cache + batch de posts. Deep Dives: modelo híbrido (fan-out on write para comuns, merge on read para celebridades com milhões de seguidores).',
          },
        ],
      },
      {
        title: 'Planos de Estudo, Roteiro Visual e Referência Rápida',
        paragraphs: [
          'Use o diagrama do Roadmap abaixo e escolha um dos 3 planos (2, 6 ou 12 semanas) na aba "Planos, Números & Glossário" conforme seu prazo até a entrevista.',
        ],
        diagramImage: {
          src: '/diagrams/sd/roadmap-map.svg',
          alt: 'Mapa geral das 8 partes do roadmap de System Design em ordem',
          caption: 'As 8 partes do roadmap na ordem ideal de estudo.',
        },
      },
    ],
    quiz: {
      id: 'sd-q8',
      question:
        'Em uma entrevista de 45 minutos, qual deve ser o principal foco da etapa de Estimativas (~3 minutos)?',
      options: [
        'Calcular o custo exato em dólares de cada instância EC2 e largura de banda de logs internos.',
        'Estimar apenas os números que influenciam decisões arquiteturais (como QPS de pico, razão leitura/escrita e storage anual) e seguir para o desenho.',
        'Passar 20 minutos detalhando contas antes de definir os requisitos funcionais.',
      ],
      correctIndex: 1,
      explanation:
        'Estimativas existem para responder perguntas de arquitetura (ex.: 100 req/s cabe num único banco; 100.000 req/s exige cache/sharding), deixando tempo farto para os Deep Dives.',
    },
  },
];

export const SD_DECISION_SCENARIOS: SDDecisionScenario[] = [
  {
    id: 'sd-s1',
    scenario:
      'Seu aplicativo de streaming de vídeo ao vivo e chamadas de voz precisa de latência mínima, e pacotes atrasados são descartáveis. Qual protocolo de transporte escolher?',
    options: [
      { id: 'tcp', label: 'TCP' },
      { id: 'udp', label: 'UDP' },
      { id: 'smtp', label: 'SMTP' },
    ],
    answer: 'udp',
    explanation:
      'Quando dados atrasados são piores que dados perdidos (voz, vídeo ao vivo, jogos), UDP evita bloqueio por retransmissão (head-of-line blocking) e handshake demorado.',
  },
  {
    id: 'sd-s2',
    scenario:
      'Uma chave extremamente popular no Redis expira exatamente ao meio-dia, e 5.000 requisições simultâneas ameaçam derrubar o PostgreSQL para reconstruir o mesmo valor. Qual mitigação aplicar?',
    options: [
      { id: 'offset', label: 'Paginação por Offset' },
      { id: 'coalescing', label: 'Request Coalescing + Jitter no TTL' },
      { id: '2pc', label: 'Two-Phase Commit (2PC)' },
    ],
    answer: 'coalescing',
    explanation:
      'Esse cenário é um Cache Stampede (Thundering Herd). Request coalescing garante que apenas 1 requisição reconstrua o valor no banco enquanto as demais aguardam, e TTL com jitter evita expirações sincronizadas.',
  },
  {
    id: 'sd-s3',
    scenario:
      'Você precisa armazenar pedidos de um e-commerce onde cada usuário consulta frequentemente "meus pedidos" e há milhões de usuários. Qual estratégia de shard key funciona melhor?',
    options: [
      { id: 'country', label: 'Sharding por país (country)' },
      { id: 'hash_user', label: 'hash(user_id)' },
      { id: 'single_shard', label: 'Sem chave: gravar tudo no shard 1' },
    ],
    answer: 'hash_user',
    explanation:
      'hash(user_id) tem alta cardinalidade, distribui a carga uniformemente e mantém "meus pedidos" em um único shard. Sharding por país gera hot shards em grandes mercados.',
  },
  {
    id: 'sd-s4',
    scenario:
      'Um serviço de e-commerce precisa criar um pedido no PostgreSQL e publicar o evento PedidoCriado no Kafka sem risco de salvar o pedido e perder o evento em caso de crash. Qual padrão usar?',
    options: [
      { id: 'outbox', label: 'Transactional Outbox (ou CDC)' },
      { id: 'sticky', label: 'Sticky Sessions no Load Balancer' },
      { id: 'lww', label: 'Last-Write-Wins (LWW)' },
    ],
    answer: 'outbox',
    explanation:
      'O padrão Transactional Outbox grava o pedido e o registro de evento na mesma transação local do PostgreSQL, e um relay separado publica no Kafka com garantia de entrega.',
  },
  {
    id: 'sd-s5',
    scenario:
      'Você precisa de um Rate Limiter que permita pequenas rajadas (bursts) de cliques de usuários legítimos, mantendo uma taxa média constante por minuto em 50 servidores de API.',
    options: [
      { id: 'token_bucket_redis', label: 'Token Bucket com script Lua no Redis' },
      { id: 'local_memory', label: 'Contador na memória RAM de cada servidor' },
      { id: 'fixed_window_db', label: 'Fixed Window no SQL com LOCK TABLE' },
    ],
    answer: 'token_bucket_redis',
    explanation:
      'Token Bucket permite rajadas controladas até a capacidade do balde enquanto limita a taxa sustentada, e um script Lua no Redis garante atomicidade entre 50 servidores.',
  },
  {
    id: 'sd-s6',
    scenario:
      'Um usuário altera a foto e o nome do perfil (escrito no primário), recarrega a página e cai em uma read replica com 500 ms de atraso, vendo o nome antigo. O que aplicar?',
    options: [
      { id: 'ryow', label: 'Read-Your-Writes (ler do líder ou por versão)' },
      { id: 'gossip', label: 'Protocolo Gossip no cliente' },
      { id: 'write_back', label: 'Cache Write-Back sem persistência' },
    ],
    answer: 'ryow',
    explanation:
      'Read-your-writes roteia as leituras do próprio autor para o primário por alguns segundos após a escrita (ou exige que a réplica tenha alcançado o LSN/versão da escrita).',
  },
  {
    id: 'sd-s7',
    scenario:
      'Uma dependência de terceiros está respondendo em 15 segundos e esgotando todas as threads do seu serviço de checkout. Qual combinação de padrões contém o dano?',
    options: [
      { id: 'retry_all', label: 'Aumentar retries em todas as camadas sem timeout' },
      { id: 'cb_bulkhead', label: 'Timeout curto + Bulkhead (pool isolado) + Circuit Breaker' },
      { id: 'ttl_zero', label: 'Zerar o TTL do DNS' },
    ],
    answer: 'cb_bulkhead',
    explanation:
      'Timeouts evitam threads presas para sempre, Bulkheads isolam o pool da dependência falha e o Circuit Breaker falha rápido com fallback até o parceiro se recuperar.',
  },
  {
    id: 'sd-s8',
    scenario:
      'Você está projetando o upload de vídeos de 2 GB pelos usuários (como no YouTube ou Dropbox). Como evitar que seus servidores de API fiquem sobrecarregados com os bytes do vídeo?',
    options: [
      { id: 'presigned', label: 'Upload direto do cliente ao Object Storage (S3) via Pre-signed URLs + Multipart' },
      { id: 'blob_sql', label: 'Salvar os 2 GB como BLOB no PostgreSQL via REST JSON' },
      { id: 'sync_grpc', label: 'Passar todos os bytes em uma única chamada gRPC síncrona para a API' },
    ],
    answer: 'presigned',
    explanation:
      'Os servidores de API emitem Pre-signed URLs autenticadas e gerenciam apenas metadados; o cliente envia os chunks diretamente para o Object Storage com retomada em caso de queda.',
  },
  {
    id: 'sd-s9',
    scenario:
      'No sistema de News Feed, uma celebridade com 50 milhões de seguidores publica uma foto. O que acontece se você usar exclusivamente fan-out on write?',
    options: [
      { id: 'celeb_problem', label: 'Um único post gera 50 milhões de escritas em caches de feed, causando atraso massivo (Celebrity Problem); use abordagem híbrida.' },
      { id: 'faster', label: 'Fica instantâneo porque escrever 50 milhões de chaves é O(1).' },
      { id: 'dns_fix', label: 'Basta ativar sticky sessions no Load Balancer.' },
    ],
    answer: 'celeb_problem',
    explanation:
      'A solução padrão é híbrida: fan-out on write para autores comuns e fan-out on read (merge no momento da leitura) para celebridades.',
  },
  {
    id: 'sd-s10',
    scenario:
      'Um worker que detinha um lock distribuído no Redis sofre uma pausa de 30s de GC, o lock expira e outro worker assume o recurso. Como impedir que o worker atrasado corrompa o storage ao acordar?',
    options: [
      { id: 'fencing', label: 'Fencing Token monotonicamente crescente validado pelo storage' },
      { id: 'round_robin', label: 'Trocar o Load Balancer para Round Robin' },
      { id: 'liveness', label: 'Adicionar consulta ao banco no liveness probe' },
    ],
    answer: 'fencing',
    explanation:
      'Cada novo lock recebe um Fencing Token maior (ex.: 34 > 33). Quando o worker atrasado tentar gravar com o token antigo (33), a camada de armazenamento rejeita a escrita.',
  },
];
