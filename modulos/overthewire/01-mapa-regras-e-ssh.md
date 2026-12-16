# Módulo 01 — Introdução ao OverTheWire: Regras, Ordem e Conexão SSH

> **Fonte:** OverTheWire, overthewire.org/wargames • **Duração:** 8 min

Wargames ensinam segurança e fundamentos de sistemas através de desafios reais em servidores remotos. Antes de conectar, entenda a ética da comunidade, a ordem recomendada e como cada porta funciona.

> “Os wargames oferecidos pela comunidade OverTheWire ajudam você a aprender e praticar conceitos de segurança em forma de jogos divertidos.”
> — Comunidade OverTheWire (tradução livre)

## A ordem sugerida para evoluir sem travar

O próprio site do OverTheWire recomenda começar pelo Bandit, pois ele constrói a fluência mínima no terminal Linux que todos os outros jogos assumem que você já tem.

Depois do Bandit, você escolhe uma especialização inicial (Web com Natas, Criptografia com Krypton ou Reversa básica com Leviathan) e, se quiser seguir em exploração binária, sobe a escada Narnia → Behemoth → Utumno → Maze.

| Etapa | Wargame | Foco Principal | Acesso |
| --- | --- | --- | --- |
| 1. Base obrigatória | Bandit (34 níveis) | Linux, arquivos, pipes, redes, cron e Git | SSH porta 2220 |
| 2A. Caminho Web | Natas (35 níveis) | Segurança web server-side (HTTP, PHP, SQLi) | HTTP Basic Auth (sem SSH) |
| 2B. Caminho Cripto | Krypton (7 níveis) | Cifras clássicas, frequência, Vigenère e fluxo | SSH porta 2231 |
| 2C. Caminho Reversa | Leviathan (8 níveis) | ltrace, strace, strings e lógica sem código-fonte | SSH porta 2223 |
| 3–6. Escada Binária | Narnia → Behemoth → Utumno → Maze | Buffer overflow, format string, GDB e x86 | Portas 2226, 2221, 2227, 2225 |

## Regras da comunidade e boas práticas no servidor

Os servidores do OverTheWire são compartilhados gratuitamente por milhares de estudantes no mundo todo. Por isso existem regras simples e rígidas:

- **Não publique senhas nem spoilers:** Tutoriais e anotações educacionais são bem-vindos, mas nunca publique credenciais de níveis. Cada pessoa deve conquistar o acesso por conta própria.
- **Limpe seus rastros em /tmp:** Use nomes aleatórios (ex.: mktemp -d) ao criar pastas temporárias e apague seus arquivos ao concluir o nível.
- **Não faça ataques de negação de serviço (DoS):** Nunca sobrecarregue o servidor compartilhado nem tente interferir na sessão de outros jogadores.
- **Dica para VMs com rede em NAT:** Se sua VM der erro de "broken pipe" no SSH, adicione "IPQoS throughput" no arquivo /etc/ssh/ssh_config ou mude a rede da VM para modo Bridged.

> **Como pedir ajuda sem travar:** Antes de buscar dicas fora, use "man <comando>" no terminal (aperte "/" para pesquisar e "q" para sair) ou "help <comando>" para built-ins do bash como cd.

## Verificação de aprendizado

**Qual é o ponto de partida oficial recomendado pelo OverTheWire e como você se conecta a ele?**

a) Natas, conectando via SSH na porta 22.
b) Bandit, conectando via SSH em bandit.labs.overthewire.org na porta 2220.
c) Vortex, baixando uma máquina virtual local pelo Vagrant.

<details><summary>Resposta</summary>

**b)** O Bandit é a porta de entrada oficial para aprender linha de comando Linux, acessível via SSH em bandit.labs.overthewire.org na porta 2220 (usuário inicial bandit0).

</details>
