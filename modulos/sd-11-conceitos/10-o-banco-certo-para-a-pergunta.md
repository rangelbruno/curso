# Conceito 10 — O banco de dados adequado para cada problema

> **Nível:** Avançado • **Original:** *The right DB for the question* • **Duração:** 15 min

Cada tipo de pergunta pede um motor diferente: transação, análise, busca textual, grafo, série temporal, vetor. Comece com um banco geral. Some outro quando uma pergunta importante ficar lenta ou cara.

> **Comece com um banco. Some outro quando a pergunta exigir.**

## O problema em um exemplo

Uma loja usa PostgreSQL. Funciona bem para pedidos. Aí chegam três pedidos do negócio.

"Busca com erro de digitação: piza → pizza." "Painel com vendas por região dos últimos 3 anos, em 1 segundo." "Clientes que compraram também compraram…"

O PostgreSQL faz as três, mas cada uma fica mais lenta ou mais difícil. Cada pergunta tem um motor feito para ela.

## Operacional × analítico

O DDIA (cap. 1, p. 22) começa por esta divisão:

|  | Operacional (OLTP) | Analítico (OLAP) |
| --- | --- | --- |
| Pergunta típica | "Qual o pedido 123?" | "Quanto vendemos por região em 2025?" |
| Linhas por consulta | Poucas, por chave. | Milhões, poucas colunas. |
| Armazenamento | Por linha (B-tree ou LSM). | Por coluna, comprimido (cap. 4, p. 135). |
| Exemplos | PostgreSQL, MySQL, DynamoDB | ClickHouse, BigQuery, Snowflake, DuckDB |

## O mapa: pergunta → motor

Use esta tabela como ponto de partida:

| Pergunta | Tipo de motor | Estrutura por dentro | Exemplos |
| --- | --- | --- | --- |
| Gravar e ler pedidos com transação | Relacional | B-tree, WAL | PostgreSQL, MySQL |
| Ler um agregado por chave, em escala | Documento / chave-valor | LSM ou hash | DynamoDB, MongoDB, Cassandra |
| Resposta em < 1 ms para dado quente | Cache em memória | Tabela hash | Redis, Memcached |
| Buscar por texto, com relevância | Busca textual | Índice invertido (p. 145) | Elasticsearch, OpenSearch |
| Somar milhões de linhas | Colunar / analítico | Armazenamento por coluna | ClickHouse, BigQuery, DuckDB |
| Seguir ligações de vários saltos | Grafo | Lista de adjacência (cap. 3, p. 90) | Neo4j |
| Métrica por tempo | Série temporal | Partição por tempo, compressão | TimescaleDB, InfluxDB |
| Achar itens parecidos (IA) | Vetorial | Índice de vizinho mais próximo | pgvector, Qdrant |

## Vários bancos, um dado: como manter em sincronia

Com dois bancos, o mesmo dado mora em dois lugares. Gravar nos dois pelo código (dual write) gera divergência quando uma das escritas falha.

O caminho que o DDIA recomenda (caps. 12 e 13): um banco é a fonte da verdade. Os outros são derivados, alimentados por um log de mudanças (CDC, change data capture). Ferramentas como Debezium leem o log do banco e publicam no Kafka.

> **Armadilha:** Cada banco novo é mais um sistema para operar, monitorar, fazer backup e atualizar. O custo de operação costuma ser maior que o ganho de desempenho.

## Como decidir

Faça nesta ordem:

- **1:** Escreva as 5 perguntas mais importantes do sistema.
- **2:** Teste cada uma no banco que você já tem, com volume real.
- **3:** Só para a pergunta que não atende: escolha o motor da tabela.
- **4:** Defina quem é a fonte da verdade e como o dado chega ao banco novo.

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 1 (p. 22); cap. 3 — grafos (p. 90), event sourcing e CQRS (p. 107); cap. 4 — análise (p. 135), texto completo (p. 145) |
| Apoio | Stonebraker & Pavlo — What Goes Around Comes Around… And Around… (2024) | SIGMOD Record: 20 anos de modelos de dados |
| Apoio | Perkins, Redmond & Wilson — Seven Databases in Seven Weeks (2ª ed.) | Um banco de cada família, na prática |
| Grátis | Chris Riccomini — Materialized View | materializedview.io: newsletter sobre infraestrutura de dados |

## Verificação de aprendizado

**O painel "vendas por região nos últimos 3 anos" lê 400 milhões de linhas e usa 3 de 40 colunas. Que motor combina com essa pergunta?**

a) Um banco colunar, que lê só as 3 colunas e comprime bem os valores repetidos.
b) Um cache em memória com uma chave por venda.
c) Um banco de grafos, porque região se liga a venda.

<details><summary>Resposta</summary>

**a)** Consulta analítica lê muitas linhas e poucas colunas. Armazenar por coluna evita ler as outras 37 e comprime bem.

</details>

Laboratório: abra a aba **10** no laboratório da trilha na plataforma.
