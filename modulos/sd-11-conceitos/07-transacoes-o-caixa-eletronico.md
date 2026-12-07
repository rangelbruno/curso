# Conceito 07 — Transações: o problema do caixa eletrônico

> **Nível:** Intermediário • **Original:** *Transactions: the ATM problem* • **Duração:** 18 min

Dois saques ao mesmo tempo na mesma conta. Os dois leem o mesmo saldo e os dois liberam o dinheiro. A transação, com o nível de isolamento certo, impede isso.

> **Ler, calcular e gravar em passos separados perde dinheiro.**

## O problema em um exemplo

A conta tem R$ 100. Você saca R$ 80 no caixa eletrônico. No mesmo segundo, alguém com o seu cartão clonado saca R$ 80 no app.

Caixa: lê saldo = 100. App: lê saldo = 100. Caixa: 100 ≥ 80, grava 20. App: 100 ≥ 80, grava 20.

Saíram R$ 160 de uma conta com R$ 100. O saldo final mostra R$ 20. Isso é uma atualização perdida (lost update).

## ACID, no sentido que o livro dá

O DDIA (cap. 8, p. 256) explica que cada letra significa algo mais preciso do que o slogan:

| Letra | Significado real | No caixa eletrônico |
| --- | --- | --- |
| A — Atomicidade | Abortável: ou tudo grava, ou nada grava. | Debitou e caiu antes de soltar o dinheiro? Desfaz o débito. |
| C — Consistência | Regra da aplicação (ex.: saldo ≥ 0). O banco ajuda, mas quem define é o código. | Saldo nunca negativo. |
| I — Isolamento | Transações simultâneas não se atrapalham. | Os dois saques agem como se fossem em fila. |
| D — Durabilidade | Depois do commit, o dado sobrevive a queda. | O débito não some se o servidor reiniciar. |

## Níveis de isolamento e o que cada um deixa passar

Isolamento total custa desempenho. Por isso os bancos oferecem níveis mais fracos. O padrão do PostgreSQL é read committed. O do MySQL (InnoDB) é repeatable read.

| Nível | Evita | Ainda permite |
| --- | --- | --- |
| Read committed | Ler dado não confirmado (dirty read). | Lost update, write skew. |
| Snapshot isolation / repeatable read | Leituras que mudam no meio da transação. | Write skew. Lost update depende do banco. |
| Serializable | Todas as anomalias: o resultado equivale a rodar uma de cada vez. | Nada, mas aborta mais transações e pode ser mais lento. |

## Três jeitos de corrigir o caixa eletrônico

Do mais simples ao mais geral:

- **1. Operação atômica:** UPDATE contas SET saldo = saldo - 80 WHERE id = 1 AND saldo >= 80; — o banco lê e grava num passo só. Se nenhuma linha mudou, recuse o saque.
- **2. Trava explícita:** SELECT saldo FROM contas WHERE id = 1 FOR UPDATE; — o segundo saque espera o primeiro terminar.
- **3. Isolamento serializable:** O banco detecta o conflito e aborta uma das transações. O código precisa tentar de novo.

> **Armadilha: write skew:** Dois médicos de plantão. Cada um confere "há pelo menos 2 de plantão?" e sai. Os dois saem. Nenhum gravou na mesma linha, então trava de linha não ajuda. Só serializable ou travar o grupo resolve.

## E quando são dois bancos?

Transferir do Banco A para o Banco B envolve dois sistemas. O two-phase commit (2PC, p. 302) coordena os dois, mas trava tudo se o coordenador cair.

Por isso sistemas entre empresas usam outro caminho. Pat Helland (Life beyond Distributed Transactions) descreve: cada lado faz sua transação local e troca mensagens idempotentes. O padrão saga desfaz com uma ação de compensação (ex.: estornar).

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 8 — Transações (p. 254–312). Lost update p. 276; write skew p. 280; 2PC p. 302. |
| Apoio | Jim Gray — The Transaction Concept: Virtues and Limitations (1981) | Origem do conceito |
| Apoio | Berenson et al. — A Critique of ANSI SQL Isolation Levels (1995) | As anomalias, com precisão |
| Apoio | Pat Helland — Life beyond Distributed Transactions | ACM Queue |
| Grátis | Martin Kleppmann — Hermitage | github.com/ept/hermitage: testa o isolamento real de cada banco |

## Verificação de aprendizado

**O código faz: SELECT saldo; se saldo ≥ valor, UPDATE saldo = novo_valor. Roda em read committed. Qual o risco?**

a) Lost update: dois saques leem o mesmo saldo e os dois gravam, liberando mais dinheiro que o disponível.
b) Dirty read: um saque lê o saldo de outra conta.
c) Nenhum, porque read committed impede qualquer conflito.

<details><summary>Resposta</summary>

**a)** Read committed não impede o ciclo ler-calcular-gravar concorrente. Use UPDATE atômico com condição, FOR UPDATE ou serializable.

</details>

Laboratório: abra a aba **07** no laboratório da trilha na plataforma.
