# Conceito 05 — Escalar horizontalmente, não verticalmente

> **Nível:** Intermediário • **Original:** *Scale out, not up* • **Duração:** 15 min

Escalar verticalmente é trocar por uma máquina maior. Escalar horizontalmente é somar máquinas. Serviço sem estado escala somando cópias. Banco escala com réplicas para leitura e shards para escrita.

> **Serviço sem estado escala somando cópias. O dado é a parte difícil.**

## O problema em um exemplo

Na Black Friday, sua loja recebe 10 vezes mais acessos. O servidor único está em 100% de CPU.

Opção 1: trocar por uma máquina 4 vezes maior. Funciona hoje, mas tem teto, custa caro e ainda é um ponto único de falha.

Opção 2: rodar 10 cópias do serviço atrás do balanceador. Funciona se o serviço não guardar estado. O banco continua sendo um só.

## Vertical × horizontal

O DDIA (cap. 2, p. 64) chama as opções de memória compartilhada, disco compartilhado e sem compartilhamento (shared-nothing):

|  | Vertical (scale up) | Horizontal (scale out) |
| --- | --- | --- |
| O que faz | Máquina maior: mais CPU, RAM, disco. | Mais máquinas iguais, cada uma com seu disco. |
| Vantagem | Nada muda no código. Sem rede entre nós. | Sem teto prático. Tolera a perda de uma máquina. |
| Custo | Cresce mais rápido que a capacidade no topo. | Complexidade: rede, consistência, operação. |
| Limite | A maior máquina à venda. | O dado compartilhado (banco, sessão). |

> **Não é dogma:** Uma máquina grande resolve muitos sistemas por anos. Escale horizontalmente quando a carga, a disponibilidade ou a geografia exigirem.

## O cubo de escala (Scale Cube)

Abbott e Fisher (The Art of Scalability) descrevem três eixos:

- **Eixo X — clonar:** N cópias iguais atrás do balanceador. Resolve CPU de serviço sem estado.
- **Eixo Y — separar por função:** Pedidos, pagamentos e catálogo viram serviços diferentes. Cada um escala sozinho.
- **Eixo Z — particionar o dado:** Cada máquina cuida de uma fatia dos clientes (ex.: por id). É o sharding.

## Escalar o banco: réplicas e shards

O dado é a parte difícil. Duas técnicas resolvem problemas diferentes:

| Técnica | Resolve | Preço |
| --- | --- | --- |
| Replicação líder-seguidor (cap. 6) | Muitas leituras. Tolerância a falha. | Atraso de replicação: o usuário grava e não vê o próprio dado na réplica. |
| Sharding (cap. 7) | Muitas escritas e dado maior que uma máquina. | Consulta entre shards fica cara. Escolher a chave errada cria shard quente. |
| Cache | Leituras repetidas do mesmo dado. | Dado velho. Invalidação é difícil. |

> **Armadilha: a chave de shard:** Shard por data manda todas as escritas de hoje para o mesmo nó. Prefira uma chave com boa distribuição, como o id do cliente.

## Checklist antes de somar máquinas

Faça nesta ordem:

- **1:** Meça onde está o gargalo: CPU, memória, disco ou banco?
- **2:** Tire o estado do serviço: sessão para Redis ou token, arquivos para armazenamento de objetos.
- **3:** Ponha o balanceador com health check.
- **4:** Leituras pesadas: cache e réplicas.
- **5:** Só então, se a escrita não cabe num nó: sharding.

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 2 (p. 64); cap. 6 Replicação (p. 184); cap. 7 Sharding (p. 232) |
| Apoio | Abbott & Fisher — The Art of Scalability | O cubo de escala (eixos X, Y, Z) |
| Apoio | Roberto Vitillo — Understanding Distributed Systems | Parte sobre escalabilidade |
| Revisão | Trilha 3 deste curso | Caps. 01–03 — Escala de 0 a milhões |

## Verificação de aprendizado

**Você colocou 8 cópias do serviço. A CPU caiu, mas a página continua lenta e o banco está em 95%. Qual o próximo passo?**

a) Reduzir a carga do banco: cache para leituras repetidas e réplicas de leitura. Sharding só se a escrita não couber.
b) Subir mais 8 cópias do serviço.
c) Trocar o balanceador por um mais rápido.

<details><summary>Resposta</summary>

**a)** O gargalo mudou para o dado. Mais cópias do serviço só mandam mais consultas para o mesmo banco.

</details>

Laboratório: abra a aba **05** no laboratório da trilha na plataforma.
