# Caps. 20–24 — Métricas, Ad Clicks, Hotel, Email e Object Storage (S3)

> Adaptado de [liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes).

## Cap. 20 — Metrics Monitoring & Alerting
- Coleta **Pull** (Prometheus + etcd/Consul) vs **Push** (agentes) com **Kafka** como buffer antes do **Time-Series DB**.
- Compressão delta-of-delta (Gorilla), downsampling progressivo (`7d` bruto → `30d` 1m → `1y` 1h) e Alert Manager com deduplicação.

## Cap. 21 — Ad Click Event Aggregation
- 1B cliques/dia (`~10k QPS` média, `~50k` pico) particionados por `ad_id` no Kafka → **Apache Flink** usando **event time** e **Watermarks** para eventos atrasados.
- Arquitetura Lambda: camada streaming (Cassandra) + reconciliação batch noturna.

## Cap. 22 — Hotel Reservation System
- Zero *double booking* (overbooking controlado ≤10%). Separa busca em cache da reserva em SQL transacional.
- **Idempotency Key** (`reservationID` PK) + controle de concorrência (**Pessimistic Locking** `FOR UPDATE` vs **Optimistic Locking** `version` vs **DB Constraint** `CHECK`).

## Cap. 23 — Distributed Email Service
- SMTP + anexos em Object Storage + metadados em Cassandra (`user_id`, `folder_id`, `email_id`) + indexação assíncrona via Kafka para Elasticsearch + SPF/DKIM/DMARC.

## Cap. 24 — S3-like Object Storage
- 100 PB/ano, objetos imutáveis, separação Metadata DB vs Data Nodes (Virtual Cluster Map).
- Empacotamento de arquivos pequenos em blocos append-only (RW → RO + compaction) + **Erasure Coding (8+4)** (~50% overhead vs 200% da replicação 3×) + checksums periódicos.
