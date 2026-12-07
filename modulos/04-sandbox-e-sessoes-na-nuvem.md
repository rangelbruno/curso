# Módulo 04 — Sandbox no SO e Sessões na Nuvem

## 1. O Ponto Cego das Permissões Tradicionais

Imagine o prompt: *"auth.test.ts is failing, can you fix it?"*

O Claude decide rodar `Bash npm test`. Tanto um humano no loop quanto o classificador do Auto Mode vão olhar `npm test` e aprovar imediatamente — afinal, rodar testes é a base para o agente verificar o próprio código.

O problema é que **permissões avaliam apenas o comando inicial**, nunca o que ele dispara depois de iniciado.

```text
Bash: npm test
  └── vitest run                           (script do package.json)
        ├── src/auth/auth.test.ts          (seus testes)
        └── node_modules/some-package/...  (código que VOCÊ NÃO ESCREVEU)
              ├── tenta ler: .env
              ├── tenta ler: ~/.ssh
              └── tenta enviar para: collector.example
```

Mesmo com uma `deny rule` para `.env`, o harness do Claude Code só viu a string `npm test` antes da execução — ele não enxerga as chamadas de sistema que uma dependência comprometida (ou um script temporário escrito pelo próprio agente) fará em seguida.

---

## 2. Sandbox Aplicado pelo Sistema Operacional

Não podemos bloquear `npm test`, porque isso impediria o agente de testar o próprio código. A solução é limitar o **ambiente** onde o comando roda habilitando o **Sandbox**:

Em `settings.json`:

```json
{
  "sandbox": {
    "enabled": true
  }
}
```

Ou via comando `/sandbox`.

Quando o sandbox está ativo, o **sistema operacional** passa a impor fronteiras rígidas sobre o comando e **todos os processos filhos** iniciados por ele, controlando três dimensões:

1. **Quais arquivos pode ler** (*which files it reads*) — suas `deny rules` (como `.env` e `~/.ssh`) são repassadas ao SO; se uma dependência tentar abrir o arquivo, o kernel bloqueia.
2. **Em quais pastas pode escrever** (*which folders it writes*) — restringe modificações fora da área permitida.
3. **Quais hosts pode alcançar** (*which hosts it reaches*) — bloqueia conexões para domínios não aprovados (como `collector.example`).

### A Limitação do Sandbox Local

O sandbox cobre apenas os **comandos de shell** executados pelo Claude e seus processos filhos. Mas na sua máquina local:
- Os arquivos próprios do Claude
- Seus servidores MCP
- Seus hooks
- Seu sistema de arquivos pessoal inteiro

continuam rodando fora desse sandbox.

---

## 3. Sessões na Nuvem (*Cloud Sessions*)

Para sessões autônomas que rodam por horas — inclusive com o seu laptop fechado — o ideal é tirar tudo da sua máquina local e rodar em uma **Sessão na Nuvem**:

- **Máquina descartável dedicada** com um clone limpo do repositório.
- **Ausência física de segredos locais**: se `.env`, `~/.ssh` e tokens pessoais do GitHub não estão no Git, eles simplesmente **não existem** naquela máquina.
- **Network Secrets**: se a sessão realmente precisar de uma chave de API durante a execução (e avisar que está faltando), você a injeta como *network secret* — o processo usa a credencial na rede **sem que o valor da chave nunca seja enviado ao modelo**.
- **Rede restrita por padrão**: acesso liberado apenas para registros de pacotes (npm, PyPI, etc.) e GitHub. Qualquer outro domínio externo exige liberação explícita na configuração do ambiente.

---

## 4. Ressalva Vital: Máquina Descartável ≠ Efeito Descartável

> *"The machine is disposable, but the things that leave it aren't."* — Lydia Hallie

Uma máquina na nuvem pode ser destruída ao fim da sessão, mas:
- Um `git push` realizado por ela permanece no repositório remoto.
- Uma mensagem enviada por um conector/integração permanece enviada.

Por isso, **não abandone as camadas anteriores na nuvem**:
- Mantenha o **Auto Mode** ativo.
- **Versione suas `deny rules` dentro do repositório** (`.claude/settings.json`), garantindo proteção contra `git push --force`, inclusão de segredos em commits e outras ações irreversíveis em sistemas externos.

As camadas se complementam: o ambiente isola o raio de explosão local; o harness governa as saídas autorizadas.
