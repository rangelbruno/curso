# Parte II — Princípios Centrais e Estimativas (Caps. 07 a 13b)

> Baseado no [One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource) por Engineering Atlas · Licença **CC BY-NC-SA 4.0**.

---

## Cap. 07 — Escalabilidade
- **Performance vs Escalabilidade**: performance resolve lentidão para 1 usuário; escalabilidade resolve lentidão sob aumento de carga.
- **Vertical vs Horizontal**: escalar verticalmente (*scale up*) é simples, mas tem teto físico e mantém SPOF. Escalar horizontalmente (*scale out*) exige camada de aplicação **stateless**.
- **Leituras vs Escritas**: leituras escalam com índices, cache, *read replicas* e CDNs; escritas exigem batching, filas, LSM-trees e sharding.

## Cap. 08 & 09 — Disponibilidade, Confiabilidade e Tolerância a Falhas
| Disponibilidade | Indisponibilidade / Ano | Indisponibilidade / Mês (30d) |
| :--- | :--- | :--- |
| **99%** | ~3,65 dias | ~7,2 horas |
| **99,9%** | ~8,8 horas | ~43 minutos |
| **99,99%** | ~53 minutos | ~4,3 minutos |
| **99,999%** | ~5,3 minutos | ~26 segundos |

- **Em série, disponibilidades multiplicam**: duas dependências `99,9%` em sequência resultam em `99,8%`.
- **Em paralelo independente, falhas multiplicam**: duas réplicas `99,9%` resultam em `99,9999%`, desde que não compartilhem o mesmo ponto único de falha (SPOF).
- **SLI / SLO / Error Budget**: meça com SLI, defina a meta no SLO e use o Error Budget para equilibrar velocidade de entrega e estabilidade.

## Cap. 10 & 11 — Consistência, CAP e PACELC
- **Modelos de Consistência**: Fraca (vídeo ao vivo, posição em jogos) → Eventual (feeds, DNS, curtidas) → Causal → Linearizável / Forte (saldos bancários, estoque, reservas).
- **Read-Your-Writes**: após uma escrita, o próprio autor deve enxergar sua alteração mesmo havendo *replication lag* (roteie leituras do autor ao líder por alguns segundos ou compare versões/LSN).
- **CAP e PACELC**: partições (P) são inevitáveis. Em partição escolha **C** (consistência) ou **A** (disponibilidade). Sem partição (*Else*), escolha **L** (latência) ou **C** (consistência) no dia a dia.

## Cap. 12, 13 & 13b — Falhas Parciais e Back-of-the-Envelope
- **Timeout ≠ Falha**: na rede, um timeout deixa o resultado desconhecido — exigindo operações idempotentes.
- **Estimativas em 3 minutos**:
  - `1 dia = 86.400 s` (~`10^5 s`): 1 milhão de req/dia ≈ **12 req/s** na média.
  - Multiplique por fator de pico (2x–5x), calcule armazenamento em 5 anos e largura de banda apenas onde isso define decisões de arquitetura.
