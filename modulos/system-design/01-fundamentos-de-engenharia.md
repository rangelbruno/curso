# Parte I — Fundamentos de Engenharia (Caps. 01 a 06)

> Baseado no [One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource) por Engineering Atlas · Licença **CC BY-NC-SA 4.0**.

Antes de projetar para milhões de usuários, é fundamental dominar como uma máquina e uma rede se comportam. Cada componente de uma arquitetura distribuída se apoia em DNS, TCP/UDP, sistema operacional, banco de dados e contratos de API.

---

## Cap. 01 — Como a Internet Funciona
- **Modelo Cliente-Servidor & IPs**: clientes pedem, servidores respondem e detêm o estado. IPs privados vs públicos e NAT explicam por que os servidores ficam protegidos atrás de um load balancer.
- **Resolução DNS**: navegador → cache do SO → resolvedor recursivo (ISP / `8.8.8.8`) → Root → TLD (`.com`) → Servidor Autoritativo. Cada resposta carrega um **TTL** (TTLs curtos agilizam failover; longos poupam consultas).
- **HTTP/HTTPS & TLS**: HTTP/2 multiplexa requisições em uma conexão TCP; HTTP/3 usa QUIC sobre UDP. TLS 1.3 conclui o handshake em 1 round-trip, reforçando o valor do reúso de conexões.

## Cap. 02 — Fundamentos de Redes
- **TCP vs UDP**: TCP garante entrega ordenada e confiável (3-way handshake, retransmissão, controle de fluxo/congestionamento) — ideal para APIs, pagamentos e bancos. UDP envia datagramas sem estado nem espera — ideal para voz, vídeo ao vivo e jogos, onde dado atrasado é inútil.
- **Forward Proxy vs Reverse Proxy**: Forward proxy fala pelo cliente (saída/egress); Reverse proxy fala pelos servidores (entrada/ingress: terminação TLS, compressão, cache, roteamento).
- **Sockets & Connection Pooling**: cada conexão aberta consome descritor de arquivo e memória; pools evitam pagar vários round-trips TCP+TLS a cada consulta.

## Cap. 03 — Sistemas Operacionais
- **Processos vs Threads & Context Switching**: threads compartilham memória e exigem locks; milhares de threads ocupadas geram troca de contexto frequente e degradação da latência de cauda.
- **Page Cache & `fsync`**: escritas normalmente vão primeiro ao page cache do SO, não direto para o disco. Apenas `fsync` garante persistência física — base do **Write-Ahead Log (WAL)** dos bancos de dados.

## Cap. 04 — Fundamentos de Bancos de Dados
- **SQL vs NoSQL**: a escolha depende do padrão de acesso (*access pattern*):
  - **Relacional (PostgreSQL, MySQL)**: tabelas, joins, transações ACID, integridade forte.
  - **Key-Value (Redis, DynamoDB)**: lookups O(1) por chave, sessões, cache.
  - **Documento (MongoDB)**: documentos JSON com esquema flexível.
  - **Wide-Column (Cassandra, Bigtable)**: altíssimo volume de escrita agrupado por *partition key*.
  - **Grafo (Neo4j)**, **Busca (Elasticsearch)** e **Time-Series (Prometheus, TimescaleDB)**.
- **Normalização vs Desnormalização**: normalize na fonte da verdade; desnormalize nas rotas quentes de leitura para evitar joins caros ou impossíveis entre shards.
- **ACID, Isolamento & OLTP vs OLAP**: *Read Committed*, *Repeatable Read* e *Serializable* protegem contra anomalias (*dirty reads*, *lost updates*, *write skew*, *phantoms*). Separe OLTP (transações do app) de OLAP (analytics colunar).

## Cap. 05 & 06 — Arquitetura Backend e Performance
- **REST vs gRPC vs GraphQL**: REST na borda (simples e cacheável), gRPC entre microsserviços (Protobuf sobre HTTP/2, rápido e tipado), GraphQL para telas agregando múltiplas fontes.
- **API Gateway & Auth**: gateway centraliza roteamento, rate limit e autenticação (Sessões vs JWT vs OAuth 2.0 / OIDC), mas deve permanecer fino sem lógica de negócio.
- **Latência de Cauda (p99) e Lei de Little**: em chamadas paralelas (fan-out de 20 serviços), `1 - 0,99^20 ≈ 18%` das páginas sofrem um caso p99. Identifique os 5 gargalos clássicos: **CPU, Memória, I/O, Locks e Garbage Collection**.

### Autoavaliação
1. Trace o caminho completo ao digitar `https://example.com` até o primeiro byte de HTML.
2. Quando escolher TCP vs UDP?
3. Por que uma escrita confirmada pelo SO ainda pode se perder em uma queda de energia sem `fsync`?
