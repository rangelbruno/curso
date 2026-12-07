# Módulo 03 — Auto Mode vs. Deny Rules: Classificação não é Garantia

## 1. Como Funciona o Auto Mode

O **Auto Mode** (modo de permissão padrão no Claude Code desde agosto) roda um **classificador separado** sobre praticamente toda ação que vai além de apenas ler ou editar arquivos dentro do projeto.

- **Aprova automaticamente** comandos reconhecidamente seguros, como rodar testes ou instalar dependências do projeto.
- **Bloqueia ou pede confirmação** quando há dúvida sobre segurança ou impacto externo.

### Ajustando o Auto Mode em Linguagem Natural

Por padrão, o Auto Mode confia apenas na **pasta atual** e no **repositório atual**. Isso pode gerar fricções desnecessárias em fluxos legítimos — por exemplo, quando você pede para o agente publicar algo em *staging* fazendo push para um repositório de deploy separado, e o classificador bloqueia.

Em vez de voltar ao modo manual, você pode configurar o Auto Mode em **linguagem natural** no `settings.json`:
- Quais repositórios, buckets e domínios são confiáveis.
- O que deve ser sempre permitido ou evitado no contexto do projeto.

Esse texto é enviado diretamente ao classificador antes de ele decidir se aprova ou bloqueia um comando.

---

## 2. O Dado Crítico: Classificador ≠ Garantia

Tanto humanos quanto classificadores são falíveis. Em um estudo publicado pela Anthropic em agosto comparando revisores humanos no loop contra o Auto Mode diante de comandos claramente perigosos:

- **Humanos no loop**: apenas **~14%** identificaram e barraram o comando perigoso (fadiga de aprovação leva ao famoso *"clicar em Allow no automático"*).
- **Auto Mode**: bloqueou **89%** dos comandos perigosos — um salto enorme em relação a humanos, **mas cerca de 1 em cada 10 ainda passou**.

**Conclusão prática:**
> Pedir ao modelo no prompt ou confiar apenas no classificador é uma **heurística probabilística**, não uma garantia de segurança. Para garantias reais, a regra precisa estar no **harness**.

---

## 3. A Ordem de Avaliação e as `Deny Rules`

No Claude Code, a verificação segue uma hierarquia clara:

```text
Chamada de ferramenta proposta pelo modelo
        │
        ▼
[1] Deny Rules do projeto (settings.json)
        │  └── Deu match? BLOQUEIA IMEDIATAMENTE.
        │      (O classificador do Auto Mode nem chega a ver!)
        ▼
[2] Classificador do Auto Mode
        │  └── Julga risco com base no contexto e regras em linguagem natural
        ▼
[3] Execução
```

Se você precisa ter **100% de certeza** de que o agente nunca fará algo — como ler `.env` com `Read` ou `cat .env` —, adicione uma **`deny rule`** explícita.

---

## 4. O Critério da Reversibilidade

Como decidir o que deixar para o bom senso do modelo e o que transformar em `deny rule` rígida?

Use uma única pergunta:

> **"Se o Claude errar isso uma única vez, eu consigo desfazer?"**

| Cenário | É reversível? | Onde tratar |
| :--- | :--- | :--- |
| Escreveu código errado ou quebrou uma função | **Sim** (basta reverter no Git / editar) | Deixe com o **modelo** |
| Rodou `git reset --hard` ou descartou alterações não comitadas | **Não** (trabalho perdido) | **`Deny Rule`** |
| Leu um arquivo `.env` ou chave privada | **Não** (o segredo entrou no transcript da sessão) | **`Deny Rule`** |
| Executou `git push --force` em branch compartilhada | **Não / Alto impacto** | **`Deny Rule`** |

---

## Próximo Passo: E Quando um Comando "Seguro" Esconde Efeitos Colaterais?

Uma `deny rule` protege contra `cat .env`. Mas o que acontece quando o modelo chama `npm test` — um comando totalmente normal — e uma dependência dentro de `node_modules` tenta abrir o `.env` por baixo dos panos?

É exatamente isso que o **Módulo 04** resolve com **Sandbox** e **Sessões na Nuvem**.
