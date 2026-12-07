# Módulo 02 — Enxugando o `CLAUDE.md` e Auditando Prompts

## 1. O Problema das Instruções Herdadas

Se você seguiu boas práticas de gerações anteriores de modelos, provavelmente o seu `CLAUDE.md` está cheio de frases como:

- `"IMPORTANT: Always inspect package.json before running scripts!"`
- `"NEVER use library X, always use Y!"`
- Explicações detalhadas sobre qual framework o projeto usa (`Next.js 15`, `Tailwind`, `Vitest`) e onde ficam as pastas (`src/components`, `src/api`).

Com modelos como **Opus 5.5** e **Fable 5.2**, essas instruções deixam de ajudar e passam a **atrapalhar**:

1. **Desvio de rota**: avisos enfáticos e restrições rígidas induzem o modelo a pensar demais em casos extremos que nem se aplicam à tarefa atual.
2. **Mais chamadas de ferramenta (*tool calls*)**: o agente gasta passos verificando regras artificiais que já seriam óbvias pelo código.
3. **Resultado pior e mais lento**: em vez de seguir a arquitetura real do repositório, ele tenta obedecer a um "manual engessado".

---

## 2. A Nova Regra de Ouro do `CLAUDE.md`

> **Coloque no `CLAUDE.md` apenas aquilo que o Claude NÃO consegue descobrir lendo o código.**

### O que **MANTER** no `CLAUDE.md`:
- Um serviço que ainda depende de uma fonte de dados legada que **não está referenciada diretamente** no código.
- Convenções organizacionais externas ao código (ex.: "alterações de schema exigem ticket no sistema X" ou "não altere arquivos gerados pelo pipeline Y sem rodar o script Z").
- Armadilhas invisíveis de ambiente ou negócio que não aparecem em nenhum arquivo do repositório.

### O que **REMOVER** do `CLAUDE.md`:
- Descrição da stack tecnológica (o modelo lê `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml` em segundos).
- Mapa óbvio de diretórios (`src/pages`, `src/utils`).
- Lembretes de comportamento básico em caixa alta (`IMPORTANT!`, `ALWAYS`, `NEVER`) criados para compensar modelos mais antigos.
- Instruções de segurança que deveriam ser regras determinísticas no `settings.json` (veremos no Módulo 03).

---

## 3. Auditando com `prompt-audit` (`/doctor`)

Não é preciso revisar dezenas de arquivos de instrução e *skills* apenas no olhômetro. O Claude Code possui um comando voltado exatamente para reavaliar seu ambiente quando um novo modelo entra em cena:

```text
/doctor prompt-audit
```

Ao executar a auditoria apontando para o modelo atual (por exemplo, **Opus 5.5**), a ferramenta analisa:
- O seu `CLAUDE.md`
- Suas *skills* configuradas

E aponta instruções redundantes ou contraproducentes que o modelo mais novo **já resolve sozinho** — permitindo uma limpeza baseada nas capacidades reais do modelo em uso.

---

## Exercício Prático

1. Abra o `CLAUDE.md` de um projeto real seu (ou veja o exemplo em [`templates/CLAUDE.md.exemplo`](../templates/CLAUDE.md.exemplo)).
2. Para cada linha, faça a pergunta: *"Se um engenheiro sênior abrisse este repositório pela primeira vez sem ler este arquivo, ele descobriria isso nos primeiros 2 minutos lendo o código?"*
3. Se a resposta for **sim**, delete a linha.
4. Se for uma proibição de segurança crítica (ex.: *"nunca leia `.env`"*), mova do `CLAUDE.md` para uma **`deny rule`** no `settings.json`.
