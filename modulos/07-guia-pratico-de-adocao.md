# Módulo 07 — Plano Prático de Adoção em 4 Passos

Chegamos ao fechamento do método proposto por Lydia Hallie. Quase tudo o que fazíamos manualmente no loop agora está distribuído entre **Modelo**, **Harness** e **Ambiente** — cabendo a nós iniciar a primeira sessão com clareza e revisar o resultado final proporcionalmente ao risco.

Se você quer aplicar essa abordagem no seu projeto sem tentar trocar tudo de uma vez, siga este roteiro prático em **4 passos**:

---

## Passo 1: Escolha uma tarefa muito maior do que você costuma delegar
Não teste um fluxo autônomo em uma correção de 3 linhas. Pegue uma feature inteira ou refatoração real para sentir onde o modelo moderno (Opus 5.5 / Fable 5.2) consegue caminhar sozinho quando não é interrompido.

## Passo 2: Garanta que o seu CI realmente captura o que importa
Antes de confiar em sessões longas e paralelas, audite seu pipeline de CI:
- Os testes cobrem os fluxos críticos e invariantes de negócio (ex.: sessões existentes não podem ser invalidadas)?
- O lint e a verificação de tipos rodam de forma confiável?
- Se o CI aprovar, você confia que o básico está íntegro?

## Passo 3: Configure o ambiente e versionamento de segurança
Dedique um tempo inicial configurando a base do repositório:
- Limpe o `CLAUDE.md` deixando apenas o que não é visível no código (ou rode `/doctor prompt-audit`).
- Versione `.claude/settings.json` com:
  - Regras de **Auto Mode** em linguagem natural (repositórios/domínios confiáveis).
  - **`Deny rules`** explícitas para ações irreversíveis (`.env`, chaves SSH, `git push --force`, apagar trabalho não comitado).
  - **Sandbox** habilitado para execução local e **Hooks** com `exit 2` para pontos críticos (`PostToolUse`, `TaskCompleted`, `Stop`).
- Na nuvem, configure **acesso à rede**, **network secrets** e o **script de setup** do ambiente.

## Passo 4: Comece na nuvem e observe onde a sessão ainda trava
Rode sua sessão em ambiente isolado na nuvem e preste atenção em **dois sinais**:
1. Onde a sessão ficou presa sem conseguir avançar?
2. Em que momento você precisou voltar para dentro do loop?

**Esse exato ponto de atrito é a próxima capacidade que você deve transformar em regra, secret, hook ou check de CI para entregar de vez ao Claude.**

---

## Checklist Rápido de Verificação Final

- [ ] Meu `CLAUDE.md` contém apenas contexto impossível de deduzir pelo código?
- [ ] Estou usando Auto Mode e configurei domínios/repositórios confiáveis em linguagem natural?
- [ ] Toda ação irreversível possui `deny rule` explícita no `settings.json`?
- [ ] Comandos de teste/dependências rodam em Sandbox ou em Sessão na Nuvem?
- [ ] Meus scripts de hook retornam **`exit 2`** quando falham?
- [ ] Meu CI valida todas as sessões de forma uniforme e minha revisão humana escala conforme o risco?
