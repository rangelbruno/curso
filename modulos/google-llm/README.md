# Trilha 9 — Introdução a Large Language Models (Google Skills, PT-BR)

Baseada no curso oficial [Introduction to Large Language Models](https://www.skills.google/paths/118/course_templates/539) do Google Skills (trilha *Beginner: Introduction to Generative AI*).
Arquivos gerados por `node scripts/gerar-md-google-llm.ts` a partir de `src/data/googleLlmData.ts`.

| Nº | Módulo | Unidade |
| --- | --- | --- |
| 01 | [O que são LLMs](01-o-que-sao-llms.md) | Unidade 1 · Fundamentos |
| 02 | [Pré-treino e Fine-tuning](02-pre-treino-e-fine-tuning.md) | Unidade 2 · Arquitetura e Treino |
| 03 | [Casos de Uso Práticos](03-casos-de-uso-praticos.md) | Unidade 3 · Aplicações |
| 04 | [Prompt Design e Parâmetros](04-prompt-design-e-parametros.md) | Unidade 4 · Engenharia de Prompt |
| 05 | [Prompt Tuning e PETM](05-prompt-tuning-e-petm.md) | Unidade 5 · Tuning Avançado |
| 06 | [Google Cloud e Vertex AI](06-google-cloud-e-vertex-ai.md) | Unidade 6 · Ecossistema Google |

## Glossário do curso

| Termo | Definição |
| --- | --- |
| **Large Language Model (LLM)** (Modelo de Linguagem Grande) | Modelo de Deep Learning pré-treinado em volumes massivos de texto e código (bilhões/trilhões de parâmetros) capaz de resolver diversas tarefas de linguagem. |
| **Pré-treinamento** (Pre-training) | Primeira etapa do treino, auto-supervisionada em petabytes de dados, que ensina gramática, fatos e raciocínio ao modelo base. |
| **Fine-tuning** (Ajuste Fino) | Treinamento adicional supervisionado sobre um modelo pré-treinado usando um conjunto menor e específico de dados para especializá-lo em um domínio. |
| **PaLM & Gemini** (Pathways Language Model / Gemini) | PaLM foi o modelo fundacional da Google baseado na arquitetura Pathways destacado nas primeiras versões do curso; Gemini é a família multimodal atual que unifica o ecossistema. |
| **Prompt Design** (Engenharia / Design de Prompt) | Prática de estruturar instruções, contexto e exemplos no texto enviado ao LLM para obter a resposta desejada sem modificar os pesos do modelo. |
| **Zero-Shot / One-Shot / Few-Shot** (Aprendizado em Contexto) | Inclusão de 0, 1 ou vários exemplos de entrada e saída dentro do próprio prompt para ensinar ao modelo o padrão e o formato esperados. |
| **Temperature** (Temperatura) | Parâmetro de decodificação que controla a aleatoriedade da resposta: valores próximos de 0 geram saídas mais determinísticas; valores próximos de 1 aumentam a criatividade. |
| **Top-K e Top-P** (Amostragem de Tokens) | Filtros de amostragem que restringem os candidatos ao próximo token: Top-K limita aos K mais prováveis; Top-P limita ao menor grupo cuja soma de probabilidades atinge P. |
| **Prompt Tuning** (Soft Prompts) | Método eficiente em parâmetros (PETM) que congela o LLM base e treina apenas um pequeno prefixo contínuo de vetores (tokens virtuais) para adaptar o modelo a uma tarefa. |
| **PETM / PEFT** (Parameter-Efficient Tuning Methods) | Família de técnicas (como Prompt Tuning e LoRA) que adaptam grandes modelos treinando menos de 1% dos parâmetros, economizando GPU e armazenamento. |
| **Vertex AI Studio** (Evolução do Generative AI Studio) | Ambiente visual do Google Cloud para prototipar prompts, ajustar parâmetros de inferência, comparar respostas e exportar código para produção. |
| **Model Garden** (Jardim de Modelos (Vertex AI)) | Catálogo unificado no Google Cloud para descobrir, testar, customizar e implantar modelos do Google (Gemini), modelos abertos (Gemma, Llama) e parceiros. |
