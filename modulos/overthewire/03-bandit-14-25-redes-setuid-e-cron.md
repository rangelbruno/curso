# Módulo 03 — Bandit Parte II (Níveis 14–25): Chaves SSH, TLS, SetUID e Cron

> **Fonte:** Wargame Bandit, Bandit 13 → 25 • **Duração:** 12 min

Na segunda fase do Bandit, você sai de arquivos estáticos e passa a interagir com serviços de rede, certificados TLS, binários com privilégio elevado (SetUID) e tarefas agendadas do sistema.

## Níveis 13–19: Chaves privadas, portas locais e .bashrc

Nem sempre você recebe uma senha em texto puro: no nível 13→14, você encontra uma chave SSH privada para logar diretamente como bandit14. Nos níveis 14→17, serviços locais escutam nas portas 30000, 30001 (TLS) e na faixa 31000–32000.

No nível 18→19, o .bashrc foi modificado para dar logout imediato ("Byebye!") ao abrir um shell interativo. A saída é passar o comando diretamente no argumento do SSH, pulando a inicialização interativa.

- **Armadilha do openssl s_client:** Senhas ou textos que começam com "R" ou "Q" acionam comandos internos do s_client (renegotiate/quit). Use a flag -ign_eof ou -quiet para evitar isso.
- **nmap para descobrir serviços:** Na faixa 31000–32000, use "nmap -p 31000-32000 -sV localhost" para descobrir quais portas abertas realmente falam SSL/TLS.

## Níveis 19–25: SetUID, Cron e Automação em Bash

Um binário com bit SetUID roda com a identidade do dono do arquivo (ex.: bandit20), permitindo ler senhas em /etc/bandit_pass/ que o seu usuário comum não pode abrir.

Em seguida, os níveis 21–24 exploram o agendador "cron" em /etc/cron.d/: você lê scripts do sistema, entende hashes MD5 usados em caminhos temporários e escreve seu próprio shell script para ser executado pelo usuário-alvo.

Por fim, o nível 24→25 exige brute-force controlado de um PIN numérico de 4 dígitos (0000 a 9999) na porta 30002 enviando todas as 10.000 tentativas em uma única conexão.

> **Cuidado nos níveis de Cron (23→24):** Os scripts colocados na pasta monitorada são executados como bandit24 e apagados logo em seguida. Crie seu script com permissão de execução (chmod +x) e faça-o gravar a saída em um arquivo com permissão de escrita para outros usuários.

## Verificação de aprendizado

**Ao usar "openssl s_client" no Bandit, por que a flag "-ign_eof" (ou "-quiet") é importante?**

a) Para acelerar o brute-force de 10.000 combinações na porta 30002.
b) Porque sem ela, linhas iniciadas com "R" ou "Q" são interpretadas pelo cliente como comandos de renegociação TLS ou saída.
c) Porque o protocolo SSH exige TLS 1.3 com -ign_eof em conexões locais.

<details><summary>Resposta</summary>

**b)** Na página de manual do s_client ("CONNECTED COMMANDS"), "R" dispara renegociação TLS e "Q" encerra a conexão; senhas aleatórias podem começar com essas letras.

</details>
