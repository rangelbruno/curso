# Parte IV — Engenharia de Sistemas Distribuídos (Caps. 25 a 34)

> Baseado no [One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource) por Engineering Atlas · Licença **CC BY-NC-SA 4.0**.

---

## Cap. 25 & 26 — Coordenação e Consenso
- **Locks Distribuídos & Fencing Tokens**: um lock por TTL no Redis pode expirar durante uma pausa longa de GC. Use **Fencing Tokens** crescentes verificados pelo storage para barrar escritas de detentores atrasados.
- **Consenso (Raft / Paxos, ZooKeeper / etcd)**: maioria (*quórum*) garante sobreposição entre líderes sucessivos (cluster de 5 nós tolera 2 falhas).

## Cap. 27 — Transações Distribuídas
- **2PC vs Sagas**: Two-Phase Commit bloqueia se o coordenador cair. **Sagas** executam transações locais em sequência e disparam **ações compensatórias idempotentes** em caso de falha posterior.
- **Transactional Outbox**: grave o dado de negócio e o registro do evento na **mesma transação local**, e deixe um relay separado publicar no Kafka — eliminando a janela de perda entre `UPDATE` e `kafka.send()`.

## Cap. 28, 29, 30 & 31 — Replicação, Relógios, Particionamento e Gossip
- **Quórum (`R + W > N`)**: ajusta o equilíbrio entre velocidade e frescor em bancos leaderless (Dynamo/Cassandra). Índices secundários podem ser locais (scatter/gather na leitura) ou globais (escrita em 2 lugares).
- **Relógios Lógicos & CRDTs**: relógios de parede sofrem *drift*; use *Lamport/Vector Clocks* para causalidade e *CRDTs* para mesclagem automática sem conflito.
- **Consistent Hashing com Nós Virtuais**: reduz a movimentação de chaves para `~1/N` ao adicionar/remover nós e equilibra carga no anel.
- **Protocolos Gossip**: propagação descentralizada de estado e falhas em `O(log N)` rodadas.

## Cap. 32, 33 & 34 — Batch, Streaming e Motores de Armazenamento
- **MapReduce / Spark**: evite movimentação desnecessária de dados na etapa de *shuffle*.
- **Stream Processing (Flink & CDC)**: processe por **event time** com janelas e **watermarks** para eventos atrasados; use CDC (Debezium) para capturar alterações diretamente do log do banco.
- **B-Tree vs LSM-Tree & Estruturas Probabilísticas**: B-Trees favorecem leituras/range queries; LSM-Trees (MemTable + SSTables) maximizam vazão de escrita. **Bloom Filters** evitam leituras inúteis em disco; **Count-Min Sketch** estima frequência; **HyperLogLog** estima cardinalidade distinta em kilobytes.
