# Janela 09 — Tool Calling (Quando a IA Dá um Passo)

> *"O modelo decide qual ajuda pedir."*

---

## Em Português Claro

**Tool calling** (chamada de ferramentas) permite que um modelo solicite uma ação específica a um sistema externo usando um **nome** e **argumentos estruturados**, e depois use o resultado retornado para continuar a conversa.

---

## Imagine Assim: Pedir Ajuda a Outro Programa Quando Responder Não Basta

Um modelo sozinho só gera texto — ele não consegue consultar um dado ao vivo nem alterar um sistema externo por conta própria.

Com **tool calling**, a aplicação entrega ao modelo um cardápio de ações aprovadas, como `calendario.buscar` ou `estoque.consultar`. Quando percebe que precisa de um dado real para responder bem, o modelo **não executa nada sozinho**: ele emite um pedido estruturado (ex.: `{ ferramenta: "calendario.buscar", data: "sexta-feira" }`).

A aplicação valida e executa a ferramenta, devolve o resultado (`"14h00 livre"`) ao modelo e pede que ele formule a resposta final ao usuário.

---

## Como Funciona por Baixo dos Panos

1. **O modelo reconhece a necessidade:** Ao ler o pedido do usuário, identifica que uma ferramenta cadastrada ajuda e escolhe seu nome.
2. **Envia argumentos estruturados:** Produz um JSON seguindo o esquema esperado (data, local, termo de busca, ID).
3. **A aplicação executa e devolve:** O software roda a função com segurança, retorna os dados e o modelo conclui a resposta.

---

## Uso no Mundo Real

| Caso de Uso | Tool Calling em ação |
| :--- | :--- |
| **Agendamento** | Verifica horários livres na agenda e cria um evento a partir de um pedido em linguagem natural. |
| **Comércio e atendimento** | Consulta estoque em tempo real, calcula frete ou inicia uma troca de pedido. |
| **Operações e engenharia** | Consulta métricas ao vivo, busca logs ou dispara um fluxo de trabalho autorizado. |

---

## Resumo da Janela 09

- **O modelo planeja; seu código executa:** Toda validação de permissão, autenticação e tratamento de erro vive na aplicação, não dentro dos pesos do modelo.
- **Tool Calling + MCP:** O tool calling é o mecanismo do modelo; o MCP é o padrão que conecta diversas ferramentas a ele de forma limpa.
- **Base dos Agentes:** É encadeando chamadas de ferramentas em loop com observação de resultados que nascem os agentes autônomos de IA.
