# Módulo 04 — Bandit Parte III (Níveis 26–33): Escapes de Pager, Git e Shells Restritas

> **Fonte:** Wargame Bandit, Bandit 25 → 33 • **Duração:** 10 min

A reta final do Bandit mostra como shells restritas podem ser contornadas quando ferramentas interativas permitem invocar comandos e como segredos vazam no histórico do Git.

## Níveis 25–26 e 32–33: Escapando de ambientes limitados

Em /etc/passwd, o usuário bandit26 não usa /bin/bash, mas um script que exibe um banner usando o paginador "more" e sai imediatamente. Reduzindo a altura da janela do terminal, o "more" pausa na primeira tela e aceita a tecla "v" para abrir o editor "vi".

Dentro do vi, basta definir ":set shell=/bin/bash" e rodar ":shell" para ganhar um prompt completo. Já no nível 32→33, uma shell converte tudo para MAIÚSCULAS — e a variável "$0" permite invocar o shell sem usar letras.

## Níveis 27–32: Auditoria de repositórios Git via SSH

Cinco níveis consecutivos (27→32) simulam vazamentos reais em repositórios Git hospedados na porta 2220. Você clona da sua própria máquina e investiga camadas ocultas do versionamento:

| Nível | Conceito Git | Comandos principais |
| --- | --- | --- |
| 27 → 28 | Clone básico via ssh://.../repo na porta 2220 | git clone ssh://bandit27-git@...:2220/... |
| 28 → 29 | Segredo commitado e apagado depois | git log -p / git show <hash> |
| 29 → 30 | Segredo isolado em outra branch remota | git branch -a / git checkout |
| 30 → 31 | Segredo escondido em uma tag | git tag / git show <tag> |
| 31 → 32 | Enviar arquivo barrado pelo .gitignore | git add -f / git commit / git push |

> **Lição para vida real:** Apagar uma senha em um commit novo não a remove do repositório: ela continua acessível via git log, branches antigas ou tags. Segredos vazados no Git precisam ser revogados.

## Verificação de aprendizado

**Se alguém commitou uma senha por engano e fez um segundo commit removendo o arquivo, o segredo está seguro no Git?**

a) Sim, desde que o arquivo não esteja mais na branch main atual.
b) Não; o conteúdo continua gravado nos objetos históricos do repositório e pode ser visto com "git log -p" ou "git show".
c) Sim, se o arquivo for adicionado ao .gitignore no commit seguinte.

<details><summary>Resposta</summary>

**b)** O Git mantém o histórico imutável de commits anteriores (como praticado no Bandit 28→29). Senhas expostas precisam ser rotacionadas.

</details>
