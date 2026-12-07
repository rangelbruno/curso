# Trilha — 11 Conceitos de System Design (do básico ao avançado)

> Plano do curso e mapa de referências. Livro-base: **Designing Data-Intensive Applications, 2ª ed.**
> (Martin Kleppmann e Chris Riccomini, O'Reilly, março de 2026).
> Edição em português: **Projetando Aplicações com Uso Intensivo de Dados, 2ª ed.** (Novatec, trad. Márcio Martins,
> ISBN 978-65-83913-06-7). As páginas abaixo são dessa edição em português.

---

## 1. Os autores-âncora

| Autor | Por que é âncora | Obras usadas na trilha |
| :--- | :--- | :--- |
| **Martin Kleppmann** | Pesquisador de sistemas distribuídos (Cambridge). Autor do livro mais citado da área. | DDIA 2ª ed.; aulas de *Distributed Systems* (Cambridge, grátis); *Making Sense of Stream Processing*; teste *Hermitage* (níveis de isolamento). |
| **Chris Riccomini** | Coautor da 2ª ed. do DDIA. Criou o Apache Samza (LinkedIn). Escreve sobre infraestrutura de dados. | DDIA 2ª ed.; *The Missing README* (com Dmitriy Ryaboy); newsletter e podcast *Materialized View*. |

## 2. Níveis da trilha

| Nível | Conceitos | Objetivo do aluno |
| :--- | :--- | :--- |
| **Básico** | 01, 02, 03 | Ler qualquer arquitetura e dizer o que pode dar errado. |
| **Intermediário** | 04, 05, 06, 07 | Colocar no ar, escalar e escolher o modelo de dados com segurança. |
| **Avançado** | 08, 09, 10, 11 | Entender o motor do banco por dentro e ligar serviços entre si. |

---

## 3. Mapa de referências por conceito

Legenda: **[P]** principal · **[C]** complementar · **[G]** grátis on-line

### Básico

#### 01 — Todo sistema segue o mesmo diagrama
Pergunta central: cliente → balanceador → serviços → cache/banco/fila. Por que quase todo sistema tem essa forma?
- **[P]** DDIA cap. 1 *Trade-offs na arquitetura de sistemas de dados* (p. 19): operacional × analítico, nuvem × auto-hospedagem, distribuído × nó único.
- **[C]** Alex Xu, *System Design Interview* vol. 1, cap. 1 *Scale from Zero to Millions of Users* (já resumido na Trilha 3).
- **[C]** Mark Richards e Neal Ford, *Fundamentals of Software Architecture* (2ª ed.).
- **[G]** *The System Design Primer* (github.com/donnemartin/system-design-primer).

#### 02 — Confiabilidade, escalabilidade e manutenibilidade
Pergunta central: como medir se um sistema é "bom"? (percentis, SLO, carga).
- **[P]** DDIA cap. 2 *Definindo requisitos não funcionais* (p. 46–70). É o conceito 02 quase palavra por palavra: estudo de caso de timelines, percentis (p. 53), confiabilidade (p. 56), escalabilidade (p. 62), manutenibilidade = operabilidade + simplicidade + evolutividade (p. 66).
- **[C]** Jeffrey Dean e Luiz André Barroso, *The Tail at Scale* (CACM, 2013): por que o p99 importa.
- **[G]** Google, *Site Reliability Engineering*, cap. 4 *Service Level Objectives* (sre.google/books).

#### 03 — Por que os sistemas falham
Pergunta central: rede, relógio e processo falham. O que fazer quando a falha é parcial?
- **[P]** DDIA cap. 9 *Problemas com sistemas distribuídos* (p. 315): falhas parciais, redes e relógios não confiáveis.
- **[C]** Michael Nygard, *Release It!* (2ª ed.): timeout, circuit breaker, bulkhead.
- **[C]** As 8 *Fallacies of Distributed Computing* (Peter Deutsch e outros, Sun).
- **[G]** Richard Cook, *How Complex Systems Fail* (texto curto, 18 itens).
- **[G]** Google SRE, cap. 22 *Addressing Cascading Failures*.
- **[G]** Kleppmann, aulas de *Distributed Systems* em Cambridge: 8 aulas no YouTube + notas em PDF (CC BY-SA), em cl.cam.ac.uk/teaching/ConcDisSys.

### Intermediário

#### 04 — Entregar sem quebrar produção
Pergunta central: como publicar várias vezes por dia sem derrubar usuários? (canary, blue-green, feature flag, rollback).
- **[P]** Riccomini e Ryaboy, *The Missing README*, cap. 8 *Delivering Software* e cap. 9 *Going On-Call*.
- **[P]** DDIA cap. 5 *Codificação e evolução* (p. 152): compatibilidade para frente e para trás, que permite *rolling upgrade*.
- **[C]** Jez Humble e David Farley, *Continuous Delivery* (2010).
- **[C]** Forsgren, Humble e Kim, *Accelerate* (2018): as métricas DORA.
- **[G]** Google SRE, cap. 8 *Release Engineering*; *SRE Workbook*, cap. 16 *Canarying Releases*.
- **[G]** martinfowler.com: *BlueGreenDeployment*, *CanaryRelease*, *Feature Toggles* (Pete Hodgson).

#### 05 — Escalar horizontalmente, não verticalmente
Pergunta central: quando vale somar máquinas em vez de trocar por uma maior? Qual o preço?
- **[P]** DDIA cap. 2, *Arquiteturas de memória compartilhada, disco compartilhado e sem compartilhamento* (p. 64); cap. 6 *Replicação* (p. 184); cap. 7 *Sharding* (p. 232).
- **[C]** Abbott e Fisher, *The Art of Scalability*: o *Scale Cube* (eixos X, Y, Z).
- **[C]** Roberto Vitillo, *Understanding Distributed Systems*, parte de escalabilidade.

#### 06 — SQL ou NoSQL? Conte os JOINs
Pergunta central: o formato das consultas decide o modelo. Muitos relacionamentos → relacional; documento autocontido → documento.
- **[P]** DDIA cap. 3, *Modelo de documentos versus modelo relacional* (p. 73): relações muitos-para-um, muitos-para-muitos e o custo dos JOINs.
- **[C]** Pramod Sadalage e Martin Fowler, *NoSQL Distilled*.
- **[C]** Alex DeBrie, *The DynamoDB Book*: modelar pelos padrões de acesso.

#### 07 — Transações: o problema do caixa eletrônico
Pergunta central: dois saques ao mesmo tempo na mesma conta. Como o banco evita saldo negativo?
- **[P]** DDIA cap. 8 *Transações* (p. 254–312): ACID (p. 256), níveis fracos de isolamento (p. 266), *lost update* (p. 276), *write skew* (p. 280), serializabilidade (p. 285), *two-phase commit* (p. 302).
- **[C]** Jim Gray, *The Transaction Concept: Virtues and Limitations* (1981).
- **[C]** Berenson et al., *A Critique of ANSI SQL Isolation Levels* (1995).
- **[C]** Pat Helland, *Life beyond Distributed Transactions* (ACM Queue).
- **[G]** Kleppmann, *Hermitage* (github.com/ept/hermitage): testa o isolamento real de cada banco.

### Avançado

#### 08 — Índices tornam as leituras mais rápidas
Pergunta central: por que um índice acelera a leitura e atrasa a escrita?
- **[P]** DDIA cap. 4, *Índices multicoluna e secundários* (p. 132) e *Armazenando valores dentro do índice* (p. 133); cap. 7, *Sharding e índices secundários* (p. 249).
- **[G]** Markus Winand, *Use The Index, Luke!* (use-the-index-luke.com): índices em SQL, com EXPLAIN.
- **[G]** Documentação do PostgreSQL: capítulos *Indexes* e *Using EXPLAIN*.

#### 09 — Árvores LSM versus árvores B
Pergunta central: escrever em sequência (LSM) ou atualizar no lugar (B-tree)? Quem ganha em escrita, leitura e espaço?
- **[P]** DDIA cap. 4: *Armazenamento estruturado em log* (p. 118), *Árvores B* (p. 125), *Comparando árvores B e LSM* (p. 129).
- **[C]** Alex Petrov, *Database Internals* (2019), parte I.
- **[C]** Artigos originais: Bayer e McCreight (1972), B-tree; O'Neil et al., *The Log-Structured Merge-Tree* (1996).
- **[G]** CMU 15-445 *Database Systems* (Andy Pavlo), aulas no YouTube.

#### 10 — O banco adequado para cada problema
Pergunta central: transação, análise, busca textual, grafo, série temporal. Cada pergunta pede um motor.
- **[P]** DDIA cap. 1, *Sistemas operacionais versus analíticos* (p. 22); cap. 3, *Modelos de dados de grafos* (p. 90) e *Event sourcing e CQRS* (p. 107); cap. 4, *Armazenamento para análise* (p. 135) e *Índices multidimensionais e de texto completo* (p. 145).
- **[C]** Stonebraker e Pavlo, *What Goes Around Comes Around… And Around…* (SIGMOD Record, 2024).
- **[C]** Perkins, Redmond e Wilson, *Seven Databases in Seven Weeks* (2ª ed.).
- **[G]** Riccomini, newsletter *Materialized View* (materializedview.io).

#### 11 — Como os serviços se comunicam
Pergunta central: chamada síncrona (REST, gRPC) ou mensagem assíncrona (fila, eventos)? E quando a mensagem chega duas vezes?
- **[P]** DDIA cap. 5, *Modos de fluxo de dados* (p. 168): REST e RPC (p. 170), execução durável (p. 177), arquiteturas orientadas a eventos (p. 180); cap. 12 *Processamento de fluxos* (p. 436).
- **[C]** Sam Newman, *Building Microservices* (2ª ed., 2021), capítulos de estilos de comunicação.
- **[C]** Hohpe e Woolf, *Enterprise Integration Patterns* (catálogo grátis em enterpriseintegrationpatterns.com).
- **[G]** Chris Richardson, microservices.io (padrões Saga, Outbox, API Gateway).
- **[G]** Kleppmann, *Making Sense of Stream Processing* (e-book, 2016).

---

## 4. Ligação com as trilhas que já existem

| Conceito | Já aparece em |
| :--- | :--- |
| 01, 05 | Trilha 3, caps. 01–03 (escala de 0 a milhões) |
| 03 | Trilha 2, Parte V (resiliência) |
| 05, 08 | Trilha 2, Parte III (building blocks) |
| 11 | Trilha 2, Parte VI (padrões de arquitetura) |

A trilha nova não repete esse conteúdo. Ela aprofunda pelo DDIA e aponta para as trilhas antigas como revisão.

## 5. Formato de cada módulo (proposta)

1. **Pergunta central** e um exemplo concreto (ex.: dois saques simultâneos).
2. **Teoria** em Linguagem Simples, com capítulo e página do DDIA.
3. **Diagrama** do conceito.
4. **Laboratório interativo** na plataforma (ex.: simular *lost update*; comparar escrita em LSM × B-tree).
5. **Checklist** do que o aluno deve conseguir explicar.
6. **Leituras**: principal, complementar e grátis.

## Observações

- Não achei a fonte original dos 11 títulos em inglês. Nenhuma página da web tem as frases juntas.
- Títulos e páginas do DDIA conferidos no sumário oficial da Novatec. Capítulos de *The Missing README* conferidos no site da editora.
- As demais obras (Nygard, Petrov, Newman etc.) são clássicos citados de memória. Não abri o sumário de cada uma; confirmar capítulo antes de citar no módulo.
