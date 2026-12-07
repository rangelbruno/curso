# Caps. 16–19 — Proximity, Nearby Friends, Google Maps e Kafka

> Adaptado de [liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes).

## Cap. 16 — Proximity Service (Yelp)
- Compara Even Grid, **Geohash** (precisão 4–6 + 8 vizinhos de borda), **Quadtree** em memória e **Google S2**.
- Separa GeoDB/LBS (índice espacial rápido) do Business Service (detalhes em read replicas regionais).

## Cap. 17 — Nearby Friends
- 10M concorrentes enviando localização a cada 30s (`~334k updates/s` entrada; `~14M/s` fan-out).
- WebSockets conectados a um cluster **Redis Pub/Sub** particionado por Consistent Hashing (1 canal por `user_id`), filtrando o raio no receptor.

## Cap. 18 — Google Maps
- **Map Tiles**: pré-renderizados em 21 níveis de zoom servidos via CDN (`tiles/{z}/{x}/{y}.png`).
- **Routing Tiles hierárquicos** (local, arterial, rodovias) evitam rodar Dijkstra no grafo global inteiro.
- Telemetria via Kafka → Traffic Updater → ETA adaptativo e recálculo de rotas.

## Cap. 19 — Distributed Message Queue (Kafka)
- Retenção de semanas, replay por offset e semânticas configuráveis (`ack=0/1/all`, idempotência/transações).
- Storage do Broker: segmentos append-only (I/O sequencial + zero-copy `sendfile`) + `.index` / `.timeindex`. Replicação **ISR** coordenada por ZooKeeper/KRaft e Consumer Groups com rebalanceamento.
