# Módulo 05 — Natas (Níveis 0–34): Segurança Web Server-Side na Prática

> **Fonte:** Wargame Natas, Natas 0 → 34 • **Duração:** 12 min

Diferente dos jogos via SSH, o Natas roda inteiramente sobre HTTP. Cada nível é uma pequena aplicação web vulnerável que guarda a senha do próximo nível em /etc/natas_webpass/.

## Como funciona a mecânica do Natas

Cada desafio fica em http://natasX.natas.labs.overthewire.org (onde X vai de 0 a 34). O acesso é feito via HTTP Basic Auth com usuário natasX. As credenciais iniciais públicas são natas0 / natas0.

Você pode usar o navegador com DevTools (F12), curl no terminal, scripts Python com a biblioteca requests ou um proxy de interceptação como o OWASP ZAP.

## Mapa das vulnerabilidades exploradas ao longo dos 35 níveis

Os níveis progridem gradualmente de erros triviais de configuração até falhas clássicas de lógica, banco de dados e desserialização em PHP/Perl/Python:

| Faixa aproximada | Família de vulnerabilidade | O que você aprende |
| --- | --- | --- |
| Níveis 0–5 | Exposição e HTTP básico | Inspecionar HTML, arquivos /files, robots.txt, cabeçalho Referer e Cookies |
| Níveis 6–10 | Segredos no código e Command Injection | Arquivos include vazados, XOR/base64 reversível e filtros fracos em chamadas shell |
| Níveis 11–13 | Cookies XOR, Upload inseguro e Magic Bytes | Recuperar chave XOR de cookie JSON e bypass de validação de imagem no upload |
| Níveis 14–17 | SQL Injection (Clássica e Blind) | Autenticação quebrada, Blind SQLi booleana e Time-based SQLi automatizada via script |
| Níveis 18–26 | Sessões, PHP Type Juggling e Desserialização | Enumeração de PHPSESSID, comparação frouxa (==), LFI/log poisoning e objetos PHP |
| Níveis 27–34 | SQL avançado, Perl/CGI e Race Conditions | Truncation em SQL, manipulação de parâmetros em Perl/CGI e falhas avançadas de parser |

> **Dica de ouro no Natas:** Muitos níveis exibem o botão "View sourcecode" (index-source.html). Leia o código PHP linha por linha antes de tentar qualquer payload.

## Verificação de aprendizado

**Como você acessa os níveis do Natas e onde as senhas ficam armazenadas no servidor?**

a) Via SSH na porta 2222, com senhas em /etc/bandit_pass/.
b) Via HTTP em natasX.natas.labs.overthewire.org (sem SSH), e as senhas ficam em /etc/natas_webpass/.
c) Via FTP anônimo e arquivos locais no Vagrant.

<details><summary>Resposta</summary>

**b)** O Natas não possui login SSH: cada nível é um site acessível por navegador/curl com HTTP Basic Auth e acesso de leitura à senha seguinte em /etc/natas_webpass/.

</details>
