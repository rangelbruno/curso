# Parte III — Building Blocks Essenciais (Caps. 14 a 24b)

> Baseado no [One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource) por Engineering Atlas · Licença **CC BY-NC-SA 4.0**.

---

## Cap. 14 — Load Balancing
- **L4 vs L7**: L4 roteia TCP por IP e porta (ultrarrápido); L7 lê HTTP (path, cookies, headers).
- **Algoritmos**: Round Robin, Weighted, Least Connections, Hash por chave e *Power of Two Choices*. Evite *sticky sessions* locais.

## Cap. 15 & 16 — Caching e CDNs
- **Estratégias**: *Cache-Aside* (padrão com TTL), *Read-Through*, *Write-Through* e *Write-Back*.
- **Políticas de despejo**: LRU, LFU e TTL.
- **Cache Stampede (Thundering Herd)**: mitigue com **Request Coalescing** (apenas 1 requisição vai ao banco reconstruir a chave), **TTL com Jitter** e **Refresh antecipado**.
- **CDNs**: Pull CDN (busca na primeira falta) vs Push CDN (upload prévio). Use hash no nome dos arquivos (`app.3f9c2.js`) e *Origin Shield*.

## Cap. 17 & 18 — Escala de Bancos e Object Storage
- Ordem recomendada: **Índices & fim de N+1 → Read Replicas → Federation (por domínio) → Table Partitioning → Sharding**.
- **Shard Key**: alta cardinalidade, carga equilibrada e alinhamento com as consultas (ex.: `hash(user_id)`).
- **Arquivos grandes**: nunca passe bytes de fotos/vídeos pelo banco ou API. Emita **Pre-signed URLs** para upload direto em **Object Storage (S3)** usando *multipart resumable upload*.

## Cap. 19, 20 & 21 — Filas, APIs e Rate Limiting
- **Fila vs Pub/Sub vs Log (Kafka)**: fila distribui cada job para 1 worker; Pub/Sub entrega a múltiplos assinantes; Kafka mantém log particionado com replay por *offset* e *consumer groups*. Aplique **Back Pressure** (HTTP 429/503) em filas limitadas.
- **APIs**: paginação por **cursor** em listas grandes; **Idempotency Keys** em cobranças e ações críticas; webhooks assinados com retries exponenciais.
- **Rate Limiting**: **Token Bucket** permite rajadas controladas mantendo a taxa média, usando script Lua atômico no Redis (defina se falha aberto ou fechado se o Redis cair).

## Cap. 22, 23, 24 & 24b — Busca, Workflows, Tempo Real e Geo
- **Busca**: Índice Invertido + BM25 (Elasticsearch/OpenSearch) sincronizado de forma assíncrona.
- **Workflows**: execução durável (Temporal) para fluxos longos com timers e retries.
- **Tempo Real**: *Long Polling* vs *SSE* (unidirecional HTTP) vs *WebSockets* (bidirecional + camada Pub/Sub roteando entre gateways).
- **IDs & Geo**: **Snowflake IDs** (timestamp + machine ID + sequência) e índices geoespaciais (**Geohash, Quadtree, S2, H3**).
