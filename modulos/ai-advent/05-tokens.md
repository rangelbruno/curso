# Janela 05 — Tokens (Os Pequenos Blocos de Construção)

> *"Peças pequenas permitem que a linguagem continue flexível."*

---

## Em Português Claro

**Tokens** são os pequenos pedaços de texto que um modelo lê e escreve. Dependendo do tokenizador, um token pode ser uma palavra inteira, parte de uma palavra, um espaço ou até um sinal de pontuação.

---

## Imagine Assim: Texto Cortado em Peças Reaproveitáveis

Um modelo de linguagem não lê texto exatamente palavra por palavra, nem letra por letra. Antes de processar qualquer frase, um **tokenizador** corta o texto em peças frequentes e reaproveitáveis chamadas tokens.

Uma palavra comum como *"casa"* pode virar **1 único token**. Já uma palavra longa ou composta como **"Inesquecível!"** pode ser quebrada em pedaços menores como `In` + `es` + `quec` + `ível` + `!`. Cada pedaço vira um número de catálogo (ID), e o modelo prevê **um novo token por vez** para montar sua resposta.

---

## Como Funciona por Baixo dos Panos

1. **Fatiar o texto:** O tokenizador divide a entrada em pedaços recorrentes (subpalavras, espaços e símbolos).
2. **Mapear para IDs numéricos:** Cada token é convertido em um número inteiro do vocabulário do modelo.
3. **Prever em sequência:** O modelo prevê o próximo ID e converte de volta em texto, repetindo até concluir a resposta.

---

## Uso no Mundo Real

| Caso de Uso | Por que Tokens importam |
| :--- | :--- |
| **Uso e faturamento** | APIs de IA cobram e medem consumo pela quantidade de tokens enviados (input) e gerados (output). |
| **Limites de contexto** | Determinam se uma conversa ou documento cabe inteiro na janela do modelo. |
| **Streaming de respostas** | Permitem exibir a resposta surgindo na tela pedaço a pedaço enquanto novos tokens nascem. |

---

## Resumo da Janela 05

- **Regra prática em PT-BR:** Em português, 1 palavra costuma equivaler a ~1,3 a 1,8 tokens (palavras acentuadas e longas geram mais tokens que em inglês).
- **Por que não letras?** Letra por letra deixaria sequências longas demais e lentas; palavra por palavra exigiria um vocabulário infinito. Subpalavras são o equilíbrio ideal.
- **Comportamento curioso:** Tarefas de contar letras ou soletrar falham com frequência porque o modelo "enxerga" blocos de tokens, não caracteres isolados.
