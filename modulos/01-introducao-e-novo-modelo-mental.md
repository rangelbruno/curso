# Módulo 01 — O Novo Modelo Mental: Saindo do Loop com Segurança

> *"A setup built around an older model can become an obstacle for a newer one."* — Lydia Hallie

---

## 1. A Virada de Chave: De Operador para Gestor

Há pouco tempo, trabalhar com agentes de código significava ficar o tempo inteiro **dentro do loop**:

- Sessões curtas com modelos como o **Opus 4.5**, que paravam cedo e precisavam de empurrões constantes.
- Correções manuais no meio do caminho (*"não faça assim, use aquele arquivo"*).
- Acúmulo de regras gritadas no `CLAUDE.md` (`IMPORTANT!`, `NEVER!`).
- Aprovação manual de cada comando no terminal — ou o extremo arriscado de rodar com `--dangerously-skip-permissions`.
- Uma ou duas sessões por vez, sob supervisão direta.

Com modelos mais recentes — como **Opus 5.5** (excelente *daily driver* para implementação e entendimento de código) e **Fable 5.2** (especialista em tarefas longas, raciocínio complexo e verificação do próprio resultado) — o formato de trabalho mudou radicalmente.

Na Anthropic, essa evolução se refletiu diretamente em escala:
- Em **maio**: cerca de **2.500 alterações por dia**.
- Em **setembro**: mais de **30.000 alterações por dia**.

Hoje, desenvolvedores rodam **dezenas de sessões em paralelo**, que duram **horas**, verificam seus próprios resultados ao longo do percurso e até **orquestram outras sessões**.

---

## 2. Onde Moram as Antigas "Melhores Práticas"?

Quando você sai do loop humano, as preocupações de qualidade e segurança **não deixam de existir**. Se você não está mais aprovando comando por comando nem lendo cada linha em tempo real, quem assumiu esse trabalho?

Toda responsabilidade que antes era sua precisa migrar explicitamente para um de três lugares:

1. **O Modelo** — Capacidade nativa de entender intenção, navegar pelo codebase e julgar resultados.
2. **O Harness (Arcabouço do Agente)** — Regras determinísticas (`deny rules`), classificadores (`auto mode`), hooks de ciclo de vida e orquestração.
3. **O Ambiente de Execução** — Sandbox no sistema operacional, máquinas isoladas na nuvem, controle de rede, *network secrets* e pipeline de CI.

### O Mapa da Migração

| O que você fazia manualmente | Para onde foi | Mecanismo principal |
| :--- | :--- | :--- |
| **Direcionar** a sessão | **Modelo** | Opus 5.5 / Fable 5.2 + `CLAUDE.md` mínimo |
| **Aprovar** comandos | **Harness** | Auto Mode (padrão desde agosto) |
| **Restringir / Proibir** ações perigosas | **Harness + Ambiente** | `deny rules` + Sandbox no SO + Cloud Sessions |
| **Verificar** o que foi feito | **Harness + Ambiente** | Critérios de pronto + Testes + Hooks (`exit 2`) + CI |
| **Iniciar e acompanhar** múltiplas frentes | **Harness** | Orquestrador (*Claude Code Projects*) |

---

## 3. Os Novos Padrões de Início

Na prática atual da equipe do Claude Code, dois padrões substituíram a configuração manual antiga logo na largada:

1. **Modelo atualizado** (ex.: sair de Opus 4.5 para **Opus 5.5** ou **Fable 5.2**), eliminando a necessidade de ficar guiando o agente a cada passo.
2. **Auto Mode como modo de permissão padrão** (adotado como padrão desde agosto), eliminando a fadiga de aprovar comandos rotineiros.

Sair do loop ficou fácil com esses padrões. A pergunta difícil — e o foco do restante deste curso — é:

> **Como garantir que as sessões estão seguras e produzindo exatamente o que queremos quando não estamos olhando?**

---

## Resumo do Módulo

- Não tente encaixar modelos modernos em fluxos pensados para modelos que precisavam de microgerenciamento.
- Ao remover intervenção humana do loop, certifique-se de que **Modelo**, **Harness** ou **Ambiente** cobriu aquela lacuna.
- Nos próximos módulos, vamos reconstruir cada camada dessa arquitetura.
