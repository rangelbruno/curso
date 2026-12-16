# Módulo 02 — Bandit Parte I (Níveis 0–13): Terminal, Busca e Transformações

> **Fonte:** Wargame Bandit, Bandit 0 → 13 • **Duração:** 12 min

A primeira metade do Bandit transforma você em alguém confortável lidando com nomes de arquivos hostis, filtros de texto em fluxo e camadas sucessivas de codificação e compressão.

## Níveis 0–7: Navegação, arquivos estranhos e find

Nos primeiros níveis, o desafio é desaprender hábitos visuais e dominar como o shell interpreta argumentos. Um arquivo chamado "-" significa entrada padrão para o cat; nomes começando com "--" parecem flags; e arquivos com "." ficam ocultos.

A partir do nível 5, o volume de arquivos cresce: você passa a combinar "file" (que lê magic bytes, não extensão) e "find" (que filtra por tamanho exato em bytes, usuário, grupo e permissão de execução).

| Níveis | Obstáculo real | Ferramenta-chave |
| --- | --- | --- |
| 0 → 1 | Ler arquivo readme na home | ls, cat |
| 1 → 3 | Arquivo "-", "--spaces--" e arquivos ocultos | ./-, aspas, ls -la |
| 4 → 6 | Achar texto legível de 1033 bytes não executável | file ./*, find -size 1033c ! -executable |
| 6 → 7 | Arquivo do usuário bandit7, grupo bandit6, 33 bytes | find / -user ... -group ... 2>/dev/null |

## Níveis 7–13: Pipelines de texto, Base64, ROT13 e Hexdump

Do nível 7 ao 12, o foco muda de "achar o arquivo" para "processar o conteúdo dentro dele". Você constrói pipelines conectando a saída de um programa na entrada do próximo.

O nível 12→13 é o clássico ritual de passagem do Bandit: data.txt é um hexdump (xxd) de um arquivo que foi compactado várias vezes seguidas usando gzip, bzip2 e tar. O segredo é trabalhar dentro de uma pasta criada com mktemp -d em /tmp e consultar o comando "file" a cada etapa.

- **grep + sort + uniq:** No nível 8→9, uniq só detecta linhas duplicadas vizinhas. Por isso "sort data.txt | uniq -u" isola a linha única.
- **strings e base64:** Quando um arquivo mistura bytes binários e texto, "strings" extrai o legível; "base64 -d" decodifica payloads.
- **tr e xxd:** "tr" substitui caracteres (ROT13), enquanto "xxd -r" reverte um hexdump ASCII de volta para bytes originais.

> **Terminal bagunçado por binário?:** Se você der cat em um arquivo binário por acidente e os caracteres do terminal quebrarem, digite "reset" e aperte Enter.

## Verificação de aprendizado

**Por que precisamos rodar "sort" antes de "uniq -u" no Bandit 8 → 9?**

a) Porque o comando uniq só lê arquivos em ordem alfabética e falha caso contrário.
b) Porque o uniq compara apenas linhas adjacentes; sem ordenar antes, linhas repetidas distantes não são agrupadas.
c) Porque o sort remove espaços em branco e quebras de linha automaticamente.

<details><summary>Resposta</summary>

**b)** O utilitário uniq verifica apenas repetições consecutivas. Ordenar a entrada com sort garante que todas as cópias de uma linha fiquem juntas.

</details>
