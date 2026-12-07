# Janela 07 — MCP (Model Context Protocol)

> *"Uma tomada comum, muitas conexões úteis."*

---

## Em Português Claro

O **MCP (*Model Context Protocol*)** é um conjunto compartilhado de regras para expor **ferramentas**, **recursos** e **prompts** a aplicações de IA, evitando que cada integração precise ser desenhada do zero de forma proprietária.

---

## Imagine Assim: Uma Tomada Padrão para Ferramentas de IA

Aplicações de IA frequentemente precisam acessar sistemas externos: arquivos locais, calendários, bancos de dados, repositórios Git ou APIs internas. Sem um padrão compartilhado, cada aplicativo precisa escrever conectores sob medida para cada ferramenta (*problema N × M*).

O **MCP** funciona como uma **tomada universal** (ou padrão USB-C) entre clientes de IA e sistemas externos. O servidor MCP descreve o que sabe fazer e quais dados oferece; o cliente de IA descobre essas capacidades automaticamente pelo mesmo protocolo.

Importante: o protocolo não dá acesso irrestrito — a aplicação hospedeira continua controlando quais servidores estão conectados e quais permissões o usuário aprova.

---

## Como Funciona por Baixo dos Panos

1. **O servidor MCP anuncia capacidades:** Um servidor especializado descreve as ferramentas, recursos e templates que pode fornecer.
2. **O cliente de IA descobre o catálogo:** A interface ou agente consulta o servidor usando o protocolo padrão MCP.
3. **Execução controlada com retorno estruturado:** Quando autorizado, o assistente aciona a ferramenta e recebe contexto estruturado de volta.

---

## Uso no Mundo Real

| Caso de Uso | Conexões via MCP |
| :--- | :--- |
| **Ambientes de desenvolvimento** | Permite que um assistente inspecione repositórios, issues, logs e ferramentas de build por uma única interface. |
| **Sistemas corporativos** | Conecta a IA a dados aprovados de CRM, analytics ou gestão de projetos sem integrações frágeis. |
| **Assistentes pessoais** | Dá acesso consistente a agenda, notas, e-mails e arquivos locais sob controle do usuário. |

---

## Resumo da Janela 07

- **Padronização:** Em vez de reinventar integrações para cada LLM e cada app, constrói-se um servidor MCP reutilizável.
- **Três pilares do MCP:** *Tools* (ações executáveis), *Resources* (dados/arquivos legíveis) e *Prompts* (fluxos reutilizáveis).
- **Segurança continua na borda:** Permissões, autenticação e aprovação humana continuam sob responsabilidade do cliente/harness.
