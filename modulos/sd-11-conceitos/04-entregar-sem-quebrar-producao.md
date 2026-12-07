# Conceito 04 — Realizar entregas sem comprometer a produção

> **Nível:** Intermediário • **Original:** *Ship without breaking prod* • **Duração:** 15 min

A maioria das panes começa com uma mudança. A defesa não é entregar menos. É entregar pedaços pequenos, expor a poucos usuários primeiro e ter um caminho de volta em minutos.

> **Entregas pequenas, expostas aos poucos, com volta rápida.**

## O problema em um exemplo

Sexta, 18h. Um deploy com 3 semanas de mudanças vai para 100% dos servidores. O checkout quebra para quem usa cupom.

Ninguém sabe qual das 140 mudanças causou o erro. Voltar a versão também quebra, porque o banco já tem uma coluna nova.

Três erros juntos: lote grande, exposição total e mudança de banco sem volta.

## Deploy não é release

Riccomini e Ryaboy (The Missing README, cap. 8) separam as fases: construir, liberar (release), implantar (deploy) e rodar.

Deploy é colocar o código no servidor. Release é ligar a função para o usuário. Com feature flag (chave de função), você implanta desligado e liga depois, para 1% dos usuários.

## As estratégias de implantação

Cada estratégia troca custo por segurança:

| Estratégia | Como funciona | Quando usar |
| --- | --- | --- |
| Rolling | Troca os servidores aos poucos, um grupo de cada vez. | Padrão em Kubernetes. Exige versões compatíveis rodando juntas. |
| Blue-green | Sobe o ambiente novo inteiro ao lado e vira o tráfego de uma vez. | Volta instantânea. Custa o dobro de infraestrutura durante a troca. |
| Canário | Manda 1–5% do tráfego para a versão nova e compara métricas. | Mudanças de risco. Precisa de métricas boas por versão. |
| Feature flag | O código novo vai desligado. Liga por usuário, grupo ou %. | Separar deploy de release. Desligar sem novo deploy. |

## Banco de dados: expandir e depois contrair

Durante o rolling e o canário, a versão velha e a nova rodam ao mesmo tempo. As duas precisam ler e gravar o mesmo banco.

O DDIA (cap. 5) chama isso de compatibilidade. Para trás: o código novo lê dado velho. Para frente: o código velho lê dado novo.

- **1. Expandir:** Adicione a coluna nova, aceitando nulo. Nada quebra.
- **2. Gravar nas duas:** O código novo grava na coluna velha e na nova.
- **3. Migrar:** Copie os dados antigos para a coluna nova, em lotes.
- **4. Ler da nova:** Troque a leitura. A volta ainda é possível.
- **5. Contrair:** Só depois de dias estável, remova a coluna velha.

> **Armadilha:** Renomear ou apagar coluna no mesmo deploy que muda o código impede a volta. Separe em entregas.

## Como medir se a entrega está saudável

O livro Accelerate (Forsgren, Humble e Kim) mostrou que times rápidos também são os mais estáveis. As métricas DORA:

| Métrica | Pergunta |
| --- | --- |
| Frequência de deploy | Quantas vezes por dia/semana vamos para produção? |
| Lead time de mudança | Quanto tempo do commit até produção? |
| Taxa de falha de mudança | Que % dos deploys causa incidente ou volta? |
| Tempo de recuperação | Quanto tempo para restaurar o serviço depois de uma falha? |

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | Riccomini & Ryaboy — The Missing README | Cap. 8 Delivering Software e cap. 9 Going On-Call |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 5 — Codificação e evolução (p. 152) |
| Apoio | Humble & Farley — Continuous Delivery (2010) | Pipeline de implantação |
| Apoio | Forsgren, Humble & Kim — Accelerate (2018) | Métricas DORA |
| Grátis | Google SRE — cap. 8 Release Engineering; SRE Workbook — cap. 16 Canarying Releases | sre.google/books |
| Grátis | martinfowler.com | BlueGreenDeployment, CanaryRelease, Feature Toggles (Pete Hodgson) |

## Verificação de aprendizado

**Você precisa renomear a coluna "nome" para "nome_completo" sem parar o sistema. Qual a ordem segura?**

a) Criar a coluna nova, gravar nas duas, copiar os dados, ler da nova e só depois apagar a velha.
b) Renomear a coluna e fazer o deploy do código novo no mesmo minuto.
c) Parar o sistema, renomear e subir de novo, porque não existe outro jeito.

<details><summary>Resposta</summary>

**a)** Expandir e contrair mantém versões velha e nova compatíveis. Assim rolling, canário e volta continuam possíveis.

</details>

Laboratório: abra a aba **04** no laboratório da trilha na plataforma.
