# Conceito 06 — SQL ou NoSQL? Conte os JOINs

> **Nível:** Intermediário • **Original:** *SQL or NoSQL? Count the joins* • **Duração:** 15 min

Não escolha o banco pela moda. Liste as consultas e conte os relacionamentos. Dado em árvore, lido inteiro de uma vez, combina com documento. Dado com muitos relacionamentos muitos-para-muitos combina com relacional.

> **O formato das consultas escolhe o modelo de dados.**

## O problema em um exemplo

Um currículo no LinkedIn tem nome, cargos, escolas e contatos. A tela mostra tudo de uma vez. Num documento JSON, isso é uma leitura só.

Agora o produto quer: "mostrar todos que estudaram na mesma escola" e "recomendar colegas da mesma empresa". Escola e empresa viraram entidades com relacionamentos.

No modelo de documento, você faz o JOIN no código, com várias consultas. No relacional, é um JOIN no banco.

## Os tipos de relacionamento

O DDIA (cap. 3, p. 73) usa este critério para comparar os modelos:

| Relacionamento | Exemplo | Modelo que combina |
| --- | --- | --- |
| Um-para-muitos, em árvore | Pedido → itens do pedido | Documento: tudo junto, uma leitura (localidade). |
| Muitos-para-um | Muitas pessoas → uma cidade | Relacional: guarda o id, evita repetir o nome. |
| Muitos-para-muitos | Alunos ↔ turmas, pessoas ↔ empresas | Relacional (ou grafo, se as ligações forem o foco). |

## Normalizar ou desnormalizar

Normalizar é guardar cada fato uma vez e apontar por id. Escrita simples, leitura com JOIN.

Desnormalizar é copiar o dado onde ele é lido. Leitura rápida, escrita em vários lugares e risco de cópias divergentes.

Bancos de documento como MongoDB e DynamoDB pedem que você modele pelos padrões de acesso. Alex DeBrie (The DynamoDB Book) mostra como: você desenha as consultas antes das tabelas.

## O teste de contar os JOINs

Faça a lista das 10 consultas mais frequentes. Para cada uma, conte quantas entidades diferentes ela junta:

- **0 JOINs na maioria:** Lê um agregado inteiro por chave (carrinho, perfil, configuração). Documento ou chave-valor serve bem.
- **1–2 JOINs frequentes:** Relacional resolve sem esforço. Documento exige cópia ou consultas extras.
- **JOINs variados e imprevisíveis:** Relatórios, filtros livres, regras novas toda semana. Relacional, com SQL e índices.
- **Caminhos de vários saltos:** "Amigos de amigos que curtiram X". Considere banco de grafos.

> **Os modelos estão convergindo:** PostgreSQL e MySQL guardam JSON com índice. MongoDB tem $lookup (JOIN). Um banco relacional com colunas JSON cobre os dois casos em muitos sistemas.

## Schema na escrita × schema na leitura

"NoSQL não tem schema" é impreciso. O schema existe. Muda quem o confere:

|  | Schema na escrita (relacional) | Schema na leitura (documento) |
| --- | --- | --- |
| Quem confere | O banco, ao gravar. | O código, ao ler. |
| Mudar o formato | Migração (ALTER TABLE). | O código trata versões antigas e novas. |
| Bom para | Dados com estrutura estável e regras fortes. | Dados heterogêneos ou de fontes externas. |

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 3 — Modelo de documentos versus modelo relacional (p. 73) |
| Apoio | Sadalage & Fowler — NoSQL Distilled | Agregados e modelos NoSQL |
| Apoio | Alex DeBrie — The DynamoDB Book | Modelagem por padrões de acesso |

## Verificação de aprendizado

**Um sistema escolar precisa de: notas por aluno, alunos por turma, turmas por professor e relatórios novos todo bimestre. Qual modelo combina melhor?**

a) Relacional: há muitos relacionamentos muitos-para-muitos e consultas que mudam com frequência.
b) Documento: cada aluno vira um JSON com tudo dentro, e os relatórios leem todos os documentos.
c) Chave-valor: cada nota tem uma chave.

<details><summary>Resposta</summary>

**a)** Alunos ↔ turmas ↔ professores é muitos-para-muitos. Relatórios variados pedem JOIN e consulta flexível, que é o forte do SQL.

</details>

Laboratório: abra a aba **06** no laboratório da trilha na plataforma.
