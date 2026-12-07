# Conceito 08 — Índices tornam as leituras mais rápidas

> **Nível:** Avançado • **Original:** *Indexes make reads fast* • **Duração:** 15 min

Um índice é uma estrutura extra, ordenada pela coluna que você consulta. Ele troca uma varredura da tabela inteira por poucos saltos. O preço é pago em cada escrita.

> **Cada índice compra leitura rápida com escrita mais cara.**

## O problema em um exemplo

A tabela pedidos tem 10 milhões de linhas. A consulta WHERE cliente_id = 42 demora 3 segundos.

Sem índice, o banco lê as 10 milhões de linhas para achar as 30 do cliente. É como procurar um nome numa lista telefônica fora de ordem.

Com um índice B-tree em cliente_id, o banco desce 3 ou 4 níveis da árvore e chega direto às 30 linhas. A consulta cai para milissegundos.

## Como o índice B-tree encontra o dado

O índice guarda as chaves em ordem, em páginas de tamanho fixo. Cada página aponta para várias páginas filhas.

O DDIA (cap. 4, p. 125) dá a conta: uma árvore com 4 níveis, páginas de 4 KB e 500 ponteiros por página guarda até 256 TB. Por isso quase toda busca faz 3 ou 4 leituras de página.

| Linhas na tabela | Varredura completa | Busca no índice (fan-out 500) |
| --- | --- | --- |
| 10 mil | 10 mil linhas | 2 níveis |
| 10 milhões | 10 milhões de linhas | 3 níveis |
| 10 bilhões | 10 bilhões de linhas | 4 níveis |

## Tipos de índice que você vai usar

O DDIA (cap. 4, p. 132–133) descreve as variações:

- **Primário:** Pela chave primária. Identifica a linha.
- **Secundário:** Por outra coluna (cliente_id, e-mail). Pode ter valores repetidos.
- **Composto (multicoluna):** (cliente_id, data). Serve para filtros que começam pela primeira coluna. Não serve para filtrar só por data.
- **De cobertura (covering):** Inclui as colunas que a consulta devolve. O banco responde só com o índice, sem ir à tabela.
- **Hash:** Busca exata rápida. Não serve para intervalo (BETWEEN, >, ORDER BY).

## O preço do índice

Cada INSERT, UPDATE e DELETE atualiza a tabela e todos os índices dela. Uma tabela com 6 índices faz até 7 escritas por linha.

Índices também ocupam disco e memória. Índice que nenhuma consulta usa é só custo.

> **Armadilha: índice que não é usado:** WHERE LOWER(email) = ... não usa o índice em email. WHERE nome LIKE '%silva' também não. Confira sempre com EXPLAIN.

## Como decidir, passo a passo

Use o plano de execução, não o palpite:

- **1:** Ache as consultas lentas (log de consultas lentas, pg_stat_statements).
- **2:** Rode EXPLAIN ANALYZE. Procure "Seq Scan" em tabela grande.
- **3:** Crie o índice nas colunas do WHERE e do JOIN, na ordem do filtro mais seletivo.
- **4:** Rode EXPLAIN ANALYZE de novo. Confirme "Index Scan".
- **5:** Revise de tempos em tempos e apague índices sem uso.

## Índices em banco particionado

Com sharding (cap. 7, p. 249), o índice secundário tem duas formas:

| Tipo | Leitura | Escrita |
| --- | --- | --- |
| Local (por shard) | Pergunta a todos os shards e junta (scatter/gather). | Simples: só o shard da linha. |
| Global (particionado pelo termo) | Vai a um shard só. | Uma escrita pode tocar vários shards. |

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 4 — Índices multicoluna e secundários (p. 132–133); cap. 7 — Sharding e índices secundários (p. 249) |
| Grátis | Markus Winand — Use The Index, Luke! | use-the-index-luke.com |
| Grátis | Documentação do PostgreSQL | Capítulos Indexes e Using EXPLAIN |

## Verificação de aprendizado

**Existe um índice composto em (cliente_id, data). Qual consulta NÃO aproveita bem esse índice?**

a) WHERE data = '2026-12-01'
b) WHERE cliente_id = 42
c) WHERE cliente_id = 42 AND data > '2026-11-01'

<details><summary>Resposta</summary>

**a)** O índice está ordenado primeiro por cliente_id. Filtrar só por data é como procurar um primeiro nome numa lista ordenada pelo sobrenome.

</details>

Laboratório: abra a aba **08** no laboratório da trilha na plataforma.
