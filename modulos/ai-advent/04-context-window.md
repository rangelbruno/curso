# Janela 04 — Janela de Contexto (A Mesa de Trabalho do Modelo)

> *"Mais espaço na mesa significa mais informação visível ao mesmo tempo."*

---

## Em Português Claro

A **janela de contexto** (*context window*) é a quantidade máxima de texto que um modelo consegue considerar em uma única requisição: seu prompt, mensagens anteriores, instruções de sistema, documentos recuperados e a própria resposta sendo gerada.

---

## Imagine Assim: A Mesa de Trabalho da IA

Pense na janela de contexto como os papéis atualmente espalhados em cima de uma escrivaninha.

O modelo consegue olhar e trabalhar com qualquer coisa que esteja **sobre essa mesa**: sua última pergunta, o início da conversa, as regras de comportamento e um trecho do manual trazido por RAG.

Mas a mesa tem um tamanho físico limitado. Quando você continua empilhando papéis novos, o material mais antigo ou menos relevante precisa ser **removido, recortado ou resumido** para que caiba espaço para o modelo continuar trabalhando e escrevendo a resposta.

---

## Como Funciona por Baixo dos Panos

1. **Reunir as peças:** O sistema junta instruções do sistema, histórico da conversa, arquivos anexados e trechos de busca.
2. **Ajustar ao limite de tokens:** Se o total passar da janela (ex.: 8k, 128k ou 1M tokens), mensagens antigas são truncadas ou resumidas.
3. **Gerar com o que está visível:** O modelo produz a resposta usando exclusivamente o que cabe dentro da moldura naquele instante.

---

## Uso no Mundo Real

| Caso de Uso | Impacto da Janela de Contexto |
| :--- | :--- |
| **Revisão de documentos longos** | Compara cláusulas espalhadas por um contrato, política ou manual técnico inteiro de uma vez. |
| **Assistentes multi-turno** | Mantém a conversa coerente enquanto o usuário faz perguntas de acompanhamento sem repetir tudo. |
| **Ajuda em bases de código** | Entrega arquivos relacionados suficientes para o modelo entender um bug entre múltiplos módulos. |

---

## Resumo da Janela 04

- **Memória de trabalho, não disco rígido:** O que sai da janela de contexto deixa de existir para aquela chamada.
- **Qualidade vs. Lotação:** Encher a janela de ruído piora o foco do modelo; contexto enxuto e relevante gera respostas melhores.
- **Entrada + Saída somam juntas:** O limite inclui tanto o que você envia quanto o que o modelo responde.
