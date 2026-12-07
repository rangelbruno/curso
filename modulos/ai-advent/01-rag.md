# Janela 01 — RAG (Busca + Geração)

> *"Pesquise primeiro. Fale depois."*

---

## Em Português Claro

**RAG** (*Retrieval-Augmented Generation*, ou **Geração Aumentada por Recuperação**) permite que uma IA consulte uma coleção confiável de documentos, traga os trechos mais relevantes para dentro do prompt e escreva uma resposta fundamentada diretamente nessas evidências.

---

## Imagine Assim: Dar uma Cola Confiável para o Modelo

Um modelo de linguagem aprende padrões amplos e conhecimento geral a partir de grandes coleções de texto durante o treinamento. Porém, ele não foi treinado com detalhes privados ou recentes — como a política de férias da sua empresa, o estoque de hoje às 10h ou a localização exata do suporte interno de TI.

Sem essa informação, o modelo pode tentar adivinhar ou repetir algo parecido que viu em outro lugar (**alucinação**).

O **RAG** resolve isso em duas etapas antes de responder: primeiro ele **busca** em fontes que você confia (manuais, base de conhecimento, catálogo de produtos) e depois coloca os trechos certos diante do modelo, como uma cola oficial em uma prova com consulta. Assim, o modelo responde usando **fatos verificados** em vez de depender apenas da memória do treinamento.

---

## Como Funciona por Baixo dos Panos

1. **Transformar a pergunta em busca:** O sistema converte a dúvida do usuário em uma consulta de busca útil (por palavras-chave, vetores semânticos ou ambos).
2. **Recuperar trechos aprovados:** Um buscador localiza os parágrafos mais relevantes dentro de documentos autorizados (PDFs, wikis, políticas, chamados).
3. **Responder com evidências:** Esses trechos entram no contexto do prompt junto com a pergunta para que o modelo redija a resposta citando e respeitando a fonte.

---

## Uso no Mundo Real

| Caso de Uso | O que o RAG faz na prática |
| :--- | :--- |
| **Assistentes internos de conhecimento** | Responde perguntas consultando manuais atualizados, políticas de RH e docs de projetos. |
| **Copilotos de suporte** | Traz passos exatos de resolução de problemas enquanto o atendente conversa com o cliente. |
| **Ferramentas de pesquisa** | Resume artigos, contratos ou relatórios mantendo os trechos originais visíveis para auditoria. |

---

## Resumo da Janela 01

- **Problema que resolve:** Modelos têm corte temporal e não conhecem seus dados privados.
- **Ideia central:** Separar o *raciocínio linguístico* (modelo) da *memória factual atualizada* (base de documentos).
- **Regra de ouro:** Sem recuperação precisa, o modelo improvisa; com bom RAG, a resposta ganha lastro e rastreabilidade.
