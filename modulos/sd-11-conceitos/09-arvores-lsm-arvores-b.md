# Conceito 09 — Árvores LSM versus árvores B

> **Nível:** Avançado • **Original:** *LSM trees vs B-trees* • **Duração:** 18 min

São os dois motores de armazenamento por trás de quase todo banco. A B-tree atualiza páginas no lugar (PostgreSQL, MySQL). A LSM anexa em arquivos ordenados e junta depois (RocksDB, Cassandra).

> **LSM anexa e compacta. B-tree atualiza no lugar.**

## O problema em um exemplo

Um sistema de telemetria recebe 200 mil leituras de sensores por segundo. Quase ninguém lê cada leitura. Os gráficos leem intervalos.

Um banco B-tree precisa achar e reescrever uma página de 8 KB a cada linha. Um banco LSM junta as linhas na memória e grava em bloco, em sequência.

Para essa carga, a LSM aguenta mais escrita no mesmo disco. Para um sistema de pedidos, com muita leitura por chave, a B-tree costuma ser mais previsível.

## Como a LSM-tree grava

O DDIA (cap. 4, p. 118) chama de armazenamento estruturado em log:

- **1. WAL:** Cada escrita vai primeiro para um log no disco, só anexando. Isso garante durabilidade.
- **2. Memtable:** A escrita entra numa estrutura ordenada na memória.
- **3. Flush:** Quando a memtable enche, ela vira um arquivo ordenado e imutável no disco: a SSTable.
- **4. Leitura:** Procura na memtable, depois nas SSTables da mais nova para a mais velha. Um filtro de Bloom pula arquivos que com certeza não têm a chave.
- **5. Compactação:** Em segundo plano, junta SSTables, descarta versões velhas e apagadas (tombstones).

## Como a B-tree grava

O DDIA (cap. 4, p. 125):

- **1. WAL:** Também grava antes num log, para se recuperar de queda no meio da escrita.
- **2. Descer a árvore:** Acha a página folha onde a chave mora.
- **3. Reescrever a página:** Atualiza a página inteira no lugar, mesmo para mudar poucos bytes.
- **4. Dividir:** Se a página enche, ela se divide em duas e o pai ganha um ponteiro.

## A comparação

O DDIA (cap. 4, p. 129) compara as duas. Os números dependem da carga e do disco. Meça com a sua.

| Critério | LSM-tree | B-tree |
| --- | --- | --- |
| Escrita | Rápida: sequencial, em lote. | Mais lenta: página aleatória reescrita. |
| Leitura por chave | Pode olhar vários arquivos (Bloom ajuda). | Previsível: 3–4 páginas. |
| Amplificação de escrita | Compactação regrava o dado várias vezes. | WAL + página inteira por mudança. |
| Espaço em disco | Compacta bem, pouca fragmentação. | Páginas com espaço livre e fragmentação. |
| Latência | Picos quando a compactação disputa disco. | Mais estável. |
| Exemplos | RocksDB, LevelDB, Cassandra, ScyllaDB, HBase | PostgreSQL, MySQL InnoDB, SQLite, SQL Server |

> **Regra prática:** Muita escrita, pouca leitura por chave → LSM. Leitura e escrita equilibradas, transações e consultas por intervalo → B-tree.

## Origem: os artigos clássicos

A B-tree vem de Bayer e McCreight (1972). A LSM-tree vem de O'Neil e colegas (1996). O Bigtable do Google (2006) popularizou o par memtable + SSTable, que o LevelDB e o RocksDB herdaram.

Alex Petrov (Database Internals, parte I) detalha as variações de cada uma.

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 4 — Armazenamento estruturado em log (p. 118), Árvores B (p. 125), Comparando árvores B e LSM (p. 129) |
| Apoio | Alex Petrov — Database Internals (2019) | Parte I — motores de armazenamento |
| Apoio | Bayer & McCreight (1972); O'Neil et al. (1996) | Artigos originais da B-tree e da LSM-tree |
| Grátis | CMU 15-445 Database Systems (Andy Pavlo) | Aulas no YouTube sobre armazenamento e B+Tree |

## Verificação de aprendizado

**Por que uma leitura por chave pode ser mais cara numa LSM-tree do que numa B-tree?**

a) Porque a chave pode estar na memtable ou em qualquer uma de várias SSTables, e a busca pode olhar vários arquivos.
b) Porque a LSM-tree não mantém as chaves ordenadas.
c) Porque a LSM-tree grava cada página no lugar, travando a leitura.

<details><summary>Resposta</summary>

**a)** Cada SSTable é ordenada, mas existem várias. A compactação reduz o número e o filtro de Bloom evita ler arquivos sem a chave.

</details>

Laboratório: abra a aba **09** no laboratório da trilha na plataforma.
