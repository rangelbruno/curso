# Módulo 07 — Leviathan, Narnia, Behemoth, Utumno e Maze: Análise e Exploração Binária

> **Fonte:** Trilha Binária, Dificuldade 1/10 → 5/10 • **Duração:** 12 min

Todos esses jogos vêm sem descrição por nível de propósito: a investigação faz parte do jogo. Você analisa binários Linux/x86 usando ltrace, strace, objdump, gdb e Ghidra.

## Duas abordagens complementares: Dinâmica × Estática

O próprio guia do Leviathan recomenda dominar análise dinâmica antes de partir para engenharia reversa estática pesada:

- **Análise Dinâmica (observar rodando):** ltrace intercepta chamadas a bibliotecas (ex.: strcmp, fopen); strace mostra chamadas ao kernel (openat, execve); gdb/pwndbg permite pausar em breakpoints e inspecionar registradores e stack.
- **Análise Estática (ler sem rodar):** strings exibe literais embutidas; hexdump e objdump mostram bytes e assembly x86; ferramentas como Ghidra ou radare2 reconstroem o grafo de fluxo e pseudo-C.

## A escada oficial de dificuldade em x86

Cada wargame da trilha binária sobe um degrau na complexidade:

| Jogo | Dificuldade | Porta SSH | Pasta | O que muda em relação ao anterior |
| --- | --- | --- | --- | --- |
| Leviathan | 1/10 (8 níveis) | 2223 | home (~) | Não exige programação; resolve-se com ltrace, strace e comandos *nix. |
| Narnia | 2/10 (10 níveis) | 2226 | /narnia/ | Entrega o código-fonte em C; introduz stack overflow, shellcode e format strings. |
| Behemoth | 3/10 (9 níveis) | 2221 | /behemoth/ | Vulnerabilidades reais comuns (buffer overflow, race condition) sem fonte dado de graça. |
| Utumno | 4/10 (10 níveis) | 2227 | /utumno/ | Mais difícil que Behemoth; exige domínio sólido de GDB, linking e memória. |
| Maze | 5/10 (9 níveis) | 2225 | /maze/ | Níveis estranhos com truques anti-análise e exploração + programação em C. |

> **Por que esses níveis dizem "no information, intentionally"?:** Diferente do Bandit, a partir do Leviathan o objetivo é aprender a enumerar o sistema por conta própria: listar o diretório do jogo (/narnia/, /behemoth/, etc.), checar permissões SUID e inspecionar os binários.

## Verificação de aprendizado

**Qual é a diferença prática entre usar ltrace e strace ao investigar um binário no Leviathan?**

a) ltrace monitora chamadas a funções de bibliotecas compartilhadas (como strcmp), enquanto strace rastreia chamadas de sistema feitas ao kernel Linux (como openat e read).
b) ltrace serve apenas para aplicações web PHP e strace apenas para scripts Bash.
c) Ambos são sinônimos exatos para desmontar código assembly sem executar o programa.

<details><summary>Resposta</summary>

**a)** ltrace (library trace) mostra chamadas à libc/bibliotecas; strace (system call trace) mostra syscalls de entrada/saída, processos e arquivos no kernel.

</details>
