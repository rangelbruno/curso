# Conceito 11 — Como os serviços se comunicam

> **Nível:** Avançado • **Original:** *How services talk* • **Duração:** 18 min

Serviços conversam de dois jeitos. Síncrono: chama e espera a resposta (REST, gRPC). Assíncrono: deixa uma mensagem e segue (fila, eventos). Cada jeito tem um custo diferente.

> **Síncrono acopla a disponibilidade. Assíncrono exige idempotência.**

## O problema em um exemplo

Ao fechar um pedido, o serviço de pedidos chama em sequência: estoque, pagamento, nota fiscal e e-mail. Cada um tem 99,9% de disponibilidade.

A cadeia toda tem 0,999⁵ ≈ 99,5%. São cerca de 3,6 horas fora do ar por mês, em vez de 43 minutos. E se o e-mail cair, ninguém consegue comprar.

Nota fiscal e e-mail não precisam acontecer antes da resposta. Eles podem virar mensagens numa fila.

## Síncrono × assíncrono

O DDIA (cap. 5, p. 168) chama isso de modos de fluxo de dados:

|  | Síncrono (REST, gRPC) | Assíncrono (fila, log de eventos) |
| --- | --- | --- |
| Como funciona | Chama e espera a resposta. | Publica a mensagem e segue. |
| Disponibilidade | Multiplica: se um cai, a cadeia cai. | A fila guarda a mensagem até o consumidor voltar. |
| Latência para o usuário | Soma de todas as chamadas. | Só o trabalho essencial. |
| Consistência | Resposta imediata e direta. | Eventual: o resultado aparece depois. |
| Depuração | Fácil de seguir. | Precisa de rastreamento distribuído. |

## As formas de cada lado

As opções mais usadas:

- **REST (HTTP + JSON):** Simples, universal. Bom para APIs públicas.
- **gRPC (HTTP/2 + Protocol Buffers):** Binário, contrato tipado, streaming. Bom entre serviços internos.
- **Fila de mensagens (RabbitMQ, SQS):** Cada mensagem vai para um consumidor e sai da fila. Bom para tarefas.
- **Log de eventos (Kafka):** Mensagens ficam guardadas e em ordem por partição. Vários consumidores leem no seu ritmo. Bom para eventos e CDC.
- **Execução durável (Temporal, p. 177):** O fluxo de vários passos é salvo a cada etapa. Se o processo cair, continua de onde parou.

## Entrega de mensagens: pelo menos uma vez

Filas e logs entregam "pelo menos uma vez" (at-least-once). Se o consumidor processa e cai antes de confirmar, a mensagem volta.

Ou seja: o consumidor vai receber duplicadas. A defesa é a idempotência: processar a mesma mensagem duas vezes dá o mesmo resultado.

- **Chave de idempotência:** Cada mensagem tem um id. O consumidor guarda os ids processados e ignora repetidos.
- **Outbox transacional:** O serviço grava o pedido e a mensagem na mesma transação local. Outro processo publica a mensagem depois. Assim não existe pedido sem evento, nem evento sem pedido.
- **Saga:** Um fluxo de várias etapas em serviços diferentes. Se uma falha, as anteriores rodam uma compensação (estorno, devolução ao estoque).

> **Armadilha: dual write:** Gravar no banco e depois publicar na fila, em dois passos, perde eventos quando o processo cai no meio. Use outbox ou CDC.

## Contratos que evoluem

Os serviços mudam em ritmos diferentes. O produtor novo e o consumidor velho rodam juntos (de novo, o conceito 04).

Protocol Buffers e Avro (DDIA cap. 5, p. 160–162) ajudam com regras claras. Campo novo é opcional. Campo removido não tem o número reaproveitado.

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 5 — Modos de fluxo de dados (p. 168): REST e RPC (p. 170), execução durável (p. 177), eventos (p. 180); cap. 12 — Processamento de fluxos (p. 436) |
| Apoio | Sam Newman — Building Microservices (2ª ed., 2021) | Capítulos sobre estilos de comunicação |
| Apoio | Hohpe & Woolf — Enterprise Integration Patterns | Catálogo grátis em enterpriseintegrationpatterns.com |
| Grátis | Chris Richardson — microservices.io | Padrões Saga, Transactional Outbox, API Gateway |
| Grátis | Martin Kleppmann — Making Sense of Stream Processing (2016) | E-book sobre logs e eventos |

## Verificação de aprendizado

**O consumidor de "pagamento aprovado" envia o e-mail e cai antes de confirmar a mensagem. O que acontece e qual a defesa?**

a) A mensagem é entregue de novo. O consumidor deve ser idempotente, guardando o id das mensagens já processadas.
b) A mensagem se perde para sempre. A defesa é usar REST.
c) A fila detecta o envio do e-mail e não entrega de novo.

<details><summary>Resposta</summary>

**a)** Entrega "pelo menos uma vez" significa duplicatas possíveis. A idempotência transforma a duplicata em operação sem efeito.

</details>

Laboratório: abra a aba **11** no laboratório da trilha na plataforma.
