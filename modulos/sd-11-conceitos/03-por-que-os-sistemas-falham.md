# Conceito 03 — Por que os sistemas falham

> **Nível:** Básico • **Original:** *Why systems break* • **Duração:** 15 min

Num sistema distribuído, parte dele quebra enquanto o resto funciona. A rede atrasa, o relógio mente e o processo pausa. Você não sabe se o outro lado morreu ou só está lento.

> **A falha parcial é a regra. Projete para ela.**

## O problema em um exemplo

O serviço de pagamentos chama o banco parceiro. Passam 5 segundos sem resposta.

Três coisas podem ter acontecido. A requisição se perdeu. O parceiro processou e a resposta se perdeu. Ou o parceiro está lento e ainda vai responder.

Do seu lado, os três casos parecem iguais. Se você tentar de novo, pode cobrar duas vezes. Se desistir, pode perder a venda.

## As três fontes de incerteza

O capítulo 9 do DDIA chama isso de "problemas com sistemas distribuídos":

| Fonte | O que acontece | Consequência |
| --- | --- | --- |
| Rede não confiável | Pacotes se perdem, atrasam ou chegam fora de ordem. | Timeout não distingue "morto" de "lento". |
| Relógio não confiável | Cada máquina tem seu relógio. O NTP corrige, mas pode pular para trás. | "Último a gravar vence" pode apagar o dado mais novo. |
| Pausa de processo | Coleta de lixo, VM suspensa ou disco lento param o processo por segundos. | Um líder pausado acorda achando que ainda manda. |

## As 8 falácias da computação distribuída

Lista clássica da Sun Microsystems. Cada item é uma suposição falsa que gera bug:

- 1. A rede é confiável.
- 2. A latência é zero.
- 3. A banda é infinita.
- 4. A rede é segura.
- 5. A topologia não muda.
- 6. Existe um só administrador.
- 7. O custo de transporte é zero.
- 8. A rede é homogênea.

## Falha em cascata: como um problema pequeno derruba tudo

O banco fica lento. As requisições demoram e prendem as threads do serviço. Os clientes dão timeout e tentam de novo.

Agora o banco recebe o dobro de carga. Fica mais lento. Mais timeouts, mais tentativas. Isso é uma tempestade de retentativas.

Com 3 camadas e 3 tentativas em cada, uma requisição do usuário vira até 4 × 4 × 4 = 64 requisições no banco.

> **Retentar sem controle piora a pane:** Só retente em uma camada. Use espera exponencial com jitter (atraso aleatório). Ponha limite de tentativas.

## Os padrões de estabilidade

Michael Nygard (Release It!) reuniu os padrões que contêm a falha:

| Padrão | O que faz | Exemplo |
| --- | --- | --- |
| Timeout | Desiste depois de um tempo máximo. | Chamada ao parceiro: 2 s, nunca "sem limite". |
| Circuit breaker | Após N falhas, para de chamar por um tempo e falha rápido. | Parceiro fora: responde "tente mais tarde" sem esperar. |
| Bulkhead (antepara) | Separa recursos para uma falha não afundar tudo. | Pool de conexões próprio para cada dependência. |
| Backoff com jitter | Espaça as tentativas com atraso crescente e aleatório. | 100 ms, 200 ms, 400 ms… ± aleatório. |
| Idempotência | Repetir a operação não muda o resultado. | Chave de idempotência no pagamento. |
| Load shedding | Recusa parte da carga para servir o resto. | HTTP 503 quando a fila passa de um limite. |

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 9 — Problemas com sistemas distribuídos (p. 315) |
| Apoio | Michael Nygard — Release It! (2ª ed.) | Padrões de estabilidade e antipadrões |
| Grátis | Richard Cook — How Complex Systems Fail | 18 observações curtas sobre falhas |
| Grátis | Google SRE — cap. 22, Addressing Cascading Failures | sre.google/books |
| Grátis | Martin Kleppmann — Distributed Systems (Cambridge) | 8 aulas no YouTube + notas em PDF |

## Verificação de aprendizado

**Uma chamada ao serviço de estoque deu timeout. O que você pode concluir?**

a) Nada certo: a requisição, o processamento ou a resposta podem ter falhado, ou o serviço está só lento.
b) Que o serviço de estoque está fora do ar.
c) Que a requisição não chegou, então é seguro repetir qualquer operação.

<details><summary>Resposta</summary>

**a)** Timeout é ausência de resposta, não prova de falha. Por isso operações repetidas precisam ser idempotentes.

</details>

Laboratório: abra a aba **03** no laboratório da trilha na plataforma.
