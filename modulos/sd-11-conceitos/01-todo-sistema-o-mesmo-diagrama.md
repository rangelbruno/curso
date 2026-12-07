# Conceito 01 — Todo sistema segue o mesmo diagrama

> **Nível:** Básico • **Original:** *Every system is the same diagram* • **Duração:** 12 min

Um app de delivery, um banco digital e uma rede social usam as mesmas peças: cliente, borda, serviços sem estado, cache, banco, fila e workers. Quem reconhece as peças lê qualquer arquitetura em minutos.

> **Cliente, borda, serviço sem estado, dados e fila. O resto é variação.**

## O problema em um exemplo

Você abre o app de delivery e pede uma pizza. Em menos de um segundo, o pedido passa por umas dez peças.

O DNS acha o endereço. A CDN (rede de servidores perto do usuário) entrega as imagens. O balanceador de carga escolhe um servidor. O serviço de pedidos grava no banco. Uma fila avisa o restaurante e o entregador.

Troque "pizza" por "PIX" ou "post". As peças continuam as mesmas. Só muda o tamanho de cada uma.

## As peças do diagrama

Kleppmann chama essas peças de blocos de construção. Cada uma resolve um problema só:

- **Cliente:** Navegador, app ou outro sistema. Faz a requisição.
- **Borda (DNS, CDN, balanceador):** Acha o servidor, entrega arquivo estático perto do usuário e divide a carga.
- **Serviço sem estado:** Recebe a requisição, aplica a regra de negócio e responde. Não guarda nada na memória entre uma requisição e outra.
- **Banco de dados:** Guarda o dado para encontrar depois. É a fonte da verdade.
- **Cache:** Guarda o resultado de uma leitura cara para responder mais rápido na próxima vez.
- **Índice de busca:** Procura por palavra ou filtro (ex.: "pizza vegana perto de mim").
- **Fila e workers:** Guardam tarefas para fazer depois, fora da requisição do usuário (e-mail, nota fiscal, vídeo).
- **Processamento em lote e em fluxo:** Lote processa muito dado de uma vez (relatório da noite). Fluxo processa cada evento quando chega.

## As três decisões que o livro coloca antes do diagrama

O capítulo 1 do DDIA 2ª ed. abre com três trocas. Cada uma muda o desenho:

| Decisão | Lado A | Lado B |
| --- | --- | --- |
| Tipo de sistema | Operacional: atende o usuário agora (pedido, pagamento). | Analítico: responde perguntas sobre muito dado (vendas do mês). |
| Onde roda | Nuvem: serviço gerenciado, paga pelo uso. | Auto-hospedagem: você opera a máquina e o software. |
| Quantos nós | Nó único: simples, sem falha parcial. | Distribuído: mais capacidade e tolerância a falha, mais complexidade. |

> **Regra prática:** Desenhe o caminho de uma requisição de leitura e de uma de escrita. Se você não sabe onde o dado mora, ainda não entendeu o sistema.

## Como ler uma arquitetura nova em 5 passos

Use este roteiro em qualquer sistema, inclusive nos seus:

- **1:** Ache a fonte da verdade: qual banco guarda o dado oficial?
- **2:** Siga uma escrita: do cliente até o disco. Conte os saltos de rede.
- **3:** Siga uma leitura: ela passa por cache? Por réplica?
- **4:** Ache o trabalho assíncrono: o que vai para fila e quem consome?
- **5:** Marque os pontos sem cópia: se esta peça cair, o que para?

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 1 — Trade-offs na arquitetura de sistemas de dados (p. 19) |
| Apoio | Alex Xu — System Design Interview, vol. 1 | Cap. 1 — Scale from Zero to Millions of Users (resumo na Trilha 3) |
| Apoio | Richards & Ford — Fundamentals of Software Architecture | Estilos de arquitetura e características |
| Grátis | The System Design Primer (Donne Martin) | github.com/donnemartin/system-design-primer |

## Verificação de aprendizado

**Um serviço guarda o carrinho de compras na memória do servidor. O balanceador manda a próxima requisição para outro servidor. O que acontece?**

a) O carrinho some, porque o serviço tem estado. O carrinho deveria morar no banco ou num cache compartilhado.
b) Nada, porque o balanceador copia a memória entre servidores.
c) O carrinho aparece duplicado, porque cada servidor tem uma cópia.

<details><summary>Resposta</summary>

**a)** Serviço sem estado não guarda dado entre requisições. Assim qualquer cópia atende qualquer pedido. O estado vai para o banco, o cache ou o cliente.

</details>

Laboratório: abra a aba **01** no laboratório da trilha na plataforma.
