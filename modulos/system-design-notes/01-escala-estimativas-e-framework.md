# Caps. 01–03 — Escala (0 a Milhões), Estimativas e Framework de 4 Passos

> Adaptado de [liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes) (Vol. 1 & 2).

## Cap. 01 — Escalando de Zero a Milhões de Usuários
1. **Servidor único**: app, banco e cache juntos.
2. **Separação do banco**: SQL vs NoSQL conforme estrutura e escala.
3. **Escala Horizontal + Load Balancer**: servidores *stateless* (sessão fora da máquina local, em Redis/DB).
4. **Replicação Master-Slave**: escritas no líder, leituras distribuídas entre réplicas.
5. **Cache + CDN**: alivia banco e entrega conteúdo estático próximo ao usuário.
6. **Multi-Datacenter + Filas + Sharding**: GeoDNS, desacoplamento assíncrono via message queues e particionamento horizontal do banco.

## Cap. 02 — Estimativa Back-of-the-Envelope
- **Potências de 2**: `2^10 = 1 KB`, `2^20 = 1 MB`, `2^30 = 1 GB`, `2^40 = 1 TB`, `2^50 = 1 PB`.
- **Latências de referência**: L1 (`0,5 ns`), RAM (`100 ns`), SSD (`150 µs`), Disco (`10 ms`), Pacote EUA–Europa (`150 ms`).
- **Disponibilidade**: `99,9%` ≈ 8,77 h/ano; `99,99%` ≈ 52,6 min/ano.
- **Exemplo Twitter**: 150M DAU × 2 tweets/dia ≈ 3.500 QPS médio (~7k pico); 10% com mídia 1 MB → 30 TB/dia (~55 PB em 5 anos).

## Cap. 03 — Framework de 4 Passos (45 Minutos)
1. **Entender problema e escopo (3–10 min)**: perguntas de esclarecimento e suposições registradas.
2. **Propor HLD e obter buy-in (10–15 min)**: caixas principais, APIs, schema e cálculos rápidos.
3. **Design Deep Dive (10–25 min)**: atacar 2–3 gargalos críticos e trade-offs.
4. **Wrap-Up (3–5 min)**: pontos de falha, observabilidade e próximos passos.
