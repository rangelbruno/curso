# Caps. 04–07 — Rate Limiter, Consistent Hashing, KV Store e ID Único

> Adaptado de [liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes).

## Cap. 04 — Rate Limiter
- **Posicionamento**: middleware no API Gateway com regras cacheadas e contadores atômicos no Redis (`HTTP 429` + `X-Ratelimit-Remaining` / `Retry-After`).
- **5 Algoritmos**: Token Bucket (rajadas, simples), Leaking Bucket (FIFO vazão fixa), Fixed Window (pico na borda), Sliding Window Log (preciso, alto uso de RAM) e Sliding Window Counter (híbrido leve).

## Cap. 05 — Consistent Hashing
- Resolve o problema de `hash(key) % N` (quase todas as chaves movem quando `N` muda).
- Mapeia nós e chaves em um anel `[0, 2^32 - 1]`. **Nós virtuais** reduzem variância e evitam hotspots quando há poucos servidores físicos.

## Cap. 06 — Key-Value Store Distribuído (Estilo Dynamo)
- Particionamento por Consistent Hashing + replicação em `N` nós físicos distintos.
- Consistência ajustável por quórum (`W + R > N`), resolução de conflitos com **Vector Clocks**.
- Falhas: **Gossip Protocol** (detecção), **Hinted Handoff** (falha temporária) e **Merkle Trees** (anti-entropia).
- Storage local: Commit Log (WAL) + MemTable → SSTables + Bloom Filters.

## Cap. 07 — Gerador de IDs Únicos (Snowflake)
- Compara Multi-master `auto_increment`, UUID v4 (128 bits, aleatório), Ticket Server (SPOF) e **Twitter Snowflake** (64 bits):
  - `1 bit` sinal (`0`) + `41 bits` timestamp ms + `5 bits` datacenter + `5 bits` machine + `12 bits` sequência (`4.096 IDs/ms/nó`).
