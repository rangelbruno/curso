# Caps. 25–28 — Leaderboard, Pagamentos, Carteira Digital e Bolsa de Valores

> Adaptado de [liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes).

## Cap. 25 — Real-time Gaming Leaderboard
- 5M DAU, ~2.500 updates/s no pico. **Redis Sorted Sets** (Hash + Skip List): `ZINCRBY`, `ZREVRANGE`, `ZREVRANK` em `O(log N)`.
- Escala por partição de faixa de score (Range) ou hash (`user_id` + scatter/gather) com persistência em banco.

## Cap. 26 — Payment System
- PCI compliance: PSP externo (Hosted Payment Page/tokenização). Valores financeiros sempre em `string`/inteiro (nunca `float`/`double`).
- **Idempotency Keys** por `payment_order_id`, **Double-Entry Ledger** imutável e **Reconciliação diária** contra os *settlement reports* dos PSPs.

## Cap. 27 — Digital Wallet (1M TPS)
- Compara 2PC, Try-Confirm/Cancel (TC/C) e Saga antes de evoluir para **Event Sourcing + CQRS**.
- Log de comandos replicado por **grupos Raft shardeados** + estado em memória (`mmap`/RocksDB + snapshots) permitindo replay completo de auditoria.

## Cap. 28 — Stock Exchange (Bolsa de Valores)
- 1B ordens/dia em 6,5h (`~43k QPS` média, `~215k` pico), `99,99%` de disponibilidade e latência de ms/µs.
- 3 fluxos: **Trading** (Gateway → Order Manager → Sequencer → Matching Engine), **Market Data** (L1/L2/L3 Order Book + Candlesticks) e **Reporting**.
- Hot path single-thread determinístico em memória usando **ring buffers via `mmap`** e replicação Raft sem I/O de disco/rede síncrono.
