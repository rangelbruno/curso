# Janela 08 — Modelos (Diferentes Tipos de Mentes)

> *"Escolha para o momento, não pelo hype."*

---

## Em Português Claro

Um **modelo** é um sistema treinado para reconhecer padrões e produzir saídas. Modelos variam em capacidade, velocidade, tamanho, custo, modalidades (texto, imagem, áudio) e nos tipos de tarefas em que se destacam.

---

## Imagine Assim: Motores Diferentes para Trabalhos Diferentes

Modelos de IA são construídos e treinados com tamanhos e propósitos distintos.

- Um **modelo pequeno** responde perguntas simples em frações de segundo, consome poucos recursos e custa muito pouco — perfeito para tarefas repetitivas em escala.
- Um **modelo equilibrado** oferece ótimo balanço entre qualidade, latência e preço para o uso diário.
- Um **modelo grande** (ou de raciocínio profundo) lida muito melhor com instruções complexas, planejamento arquitetural e síntese difícil, mas leva mais tempo e computação.

Além disso, alguns modelos são especialistas em texto, código, visão ou áudio. A melhor escolha depende do trabalho em questão — nunca de um único nome "melhor em tudo".

---

## Como Funciona por Baixo dos Panos

1. **Escolher conforme o alvo:** Selecione o modelo pelo equilíbrio entre qualidade exigida, velocidade e orçamento.
2. **Enviar nas modalidades suportadas:** Forneça texto, código, imagens ou áudio compatíveis com aquele modelo.
3. **Avaliar e rotear:** Meça a qualidade em produção e troque (ou roteie) modelos quando o trade-off mudar.

---

## Uso no Mundo Real

| Perfil de Modelo | Onde brilha |
| :--- | :--- |
| **Pequeno e rápido** | Classificar milhares de tickets de suporte, extrair campos simples ou moderar conteúdo em tempo real. |
| **Equilibrado** | Copilotos de código do dia a dia, resumo de reuniões e chat geral de alta responsividade. |
| **Grande / Raciocínio profundo** | Planejamento de sistemas, auditoria jurídica/técnica complexa e orquestração multi-etapas. |
| **Local / On-device** | Recursos privados e de baixíssima latência rodando direto no celular ou notebook. |

---

## Resumo da Janela 08

- **Roteamento inteligente:** Sistemas maduros usam modelos baratos para triagem e modelos potentes só onde o raciocínio exige.
- **Modalidade importa:** Nem todo problema precisa de texto longo; às vezes um classificador pequeno ou modelo de visão dedicado é 100× melhor.
- **Avaliação acima de intuição:** Sempre meça com casos reais (*evals*) antes de trocar de modelo.
