# Conceito 02 — Confiabilidade, escalabilidade e manutenibilidade

> **Nível:** Básico • **Original:** *Reliable, scalable, maintainable* • **Duração:** 15 min

São os três requisitos não funcionais que o DDIA usa para julgar qualquer sistema. Cada um vira número: percentil de resposta, carga suportada e tempo para mudar com segurança.

> **Meça pelo percentil, não pela média.**

## O problema em um exemplo

Sua API responde em 120 ms na média. O painel está verde. Mesmo assim, chegam reclamações de lentidão.

Você olha os percentis. O p50 (mediana) é 80 ms. O p99 é 4 segundos. Ou seja: 1 em cada 100 requisições demora 4 s.

Uma tela que faz 20 chamadas tem 18% de chance de pegar pelo menos uma lenta (1 − 0,99²⁰). A média escondeu o problema.

## Os três requisitos, com o número de cada um

O capítulo 2 do DDIA 2ª ed. define cada requisito e como medir:

| Requisito | Pergunta | Como medir |
| --- | --- | --- |
| Confiabilidade | O sistema continua certo quando algo falha? | Taxa de erro, disponibilidade, SLO (meta de serviço) cumprido. |
| Escalabilidade | Se a carga dobrar, o que acontece? | Parâmetros de carga (req/s, usuários, tamanho dos dados) × tempo de resposta. |
| Manutenibilidade | Outras pessoas conseguem operar e mudar o sistema? | Tempo para entender, operar e mudar. O livro divide em operabilidade, simplicidade e evolutividade. |

## Percentis: a ferramenta principal

Ordene todos os tempos de resposta do menor para o maior. O percentil diz onde cai uma posição:

- **p50 (mediana):** Metade das requisições é mais rápida que isso. É a experiência "típica".
- **p95 / p99:** 5% ou 1% das requisições são mais lentas que isso. É a cauda.
- **p99,9:** Usado por quem atende muito volume. Os clientes mais lentos costumam ser os que têm mais dados, muitas vezes os mais valiosos.
- **Amplificação da cauda:** Se uma requisição chama 100 servidores e espera todos, a cauda de cada um vira a regra: 1 − 0,99¹⁰⁰ ≈ 63% das requisições pegam pelo menos um p99.

> **Armadilha:** Não tire a média de percentis de servidores diferentes. Junte os histogramas e calcule o percentil do total.

## Falha, defeito e tolerância

O livro separa duas palavras. Um defeito (fault) é uma peça que sai do normal: um disco morre, um processo trava. Uma falha (failure) é o sistema inteiro deixar de servir o usuário.

Tolerância a falhas é impedir que um defeito vire falha. Exemplo: o disco morre, mas a réplica assume e ninguém percebe.

Erro humano é a causa mais comum de pane. Por isso a manutenibilidade conta tanto quanto o hardware: bom painel, deploy reversível e ambiente de teste.

## SLO e orçamento de erro

O SRE do Google transforma confiabilidade em acordo numérico:

| Termo | O que é | Exemplo |
| --- | --- | --- |
| SLI | O indicador medido. | % de requisições abaixo de 300 ms. |
| SLO | A meta para o indicador. | 99,9% das requisições abaixo de 300 ms em 30 dias. |
| Orçamento de erro | O quanto pode falhar sem quebrar a meta. | 0,1% de 30 dias ≈ 43 minutos por mês. |

## Onde estudar

Leia na ordem. A primeira linha é a leitura principal.

| Tipo | Obra | Onde |
| --- | --- | --- |
| Principal | DDIA 2ª ed. (Kleppmann & Riccomini) | Cap. 2 — Definindo requisitos não funcionais (p. 46–70). Percentis na p. 53. |
| Apoio | Dean & Barroso — The Tail at Scale (CACM, 2013) | Por que a cauda domina sistemas com fan-out |
| Grátis | Google — Site Reliability Engineering | sre.google/books — cap. 4, Service Level Objectives |

## Verificação de aprendizado

**A média de resposta é 100 ms e o p99 é 3 s. Uma página chama 50 serviços em paralelo e espera todos. Qual métrica explica a lentidão percebida?**

a) O p99, porque com 50 chamadas a chance de pegar pelo menos uma lenta é de cerca de 40%.
b) A média, porque 100 ms × 50 = 5 s.
c) Nenhuma: com chamadas em paralelo o tempo é sempre o da mediana.

<details><summary>Resposta</summary>

**a)** 1 − 0,99⁵⁰ ≈ 0,39. Em paralelo, a página espera a chamada mais lenta. Por isso a cauda (p99) define a experiência.

</details>

Laboratório: abra a aba **02** no laboratório da trilha na plataforma.
