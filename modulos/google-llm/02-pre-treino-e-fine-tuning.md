# Módulo 02 — Ciclo de Vida: Pré-treinamento e Fine-tuning

> **Fonte:** Google Skills · Course 539 • Unidade 2 · Arquitetura e Treino • **Duração:** 8 min

Um LLM nasce em duas grandes fases: primeiro aprende a estrutura geral do mundo e da linguagem no pré-treino; depois pode ser especializado com dados menores e curados no fine-tuning.

> “Primeiro pré-treinamos um modelo grande para propósitos gerais; depois fazemos o ajuste fino (fine-tuning) para domínios específicos com conjuntos de dados bem menores.”
> — Síntese da arquitetura de treinamento — Google Skills

## Fase 1: Pré-treinamento (o modelo fundacional)

Durante o pré-treinamento, o modelo é exposto a um corpus gigantesco de textos não rotulados (aprendizado auto-supervisionado). A tarefa central é simples na formulação e poderosa na escala: dada uma janela de texto anterior, prever qual token vem em seguida (ou preencher trechos mascarados).

Ao repetir essa previsão trilhões de vezes sobre textos variados — literatura, documentação técnica, fóruns, código-fonte e artigos científicos —, a rede neural desenvolve representações internas de sintaxe, semântica, lógica e conhecimento factual. O resultado dessa etapa é o chamado modelo base (ou foundation model).

## Fase 2: Fine-tuning (especialização de domínio)

Um modelo base sabe completar frases muito bem, mas nem sempre segue o formato, o tom ou o vocabulário exato de uma empresa. É aí que entra o fine-tuning: pegar o modelo pré-treinado e continuar treinando-o em um conjunto de dados supervisionado, bem menor e específico para o problema.

Enquanto o pré-treino exige petabytes de dados e semanas em clusters enormes de TPUs/GPUs, o fine-tuning usa milhares (ou dezenas de milhares) de exemplos curados — como pares de perguntas e respostas de suporte médico, contratos jurídicos ou diretrizes de atendimento ao cliente.

| Etapa | Objetivo | Dados típicos | Custo computacional |
| --- | --- | --- | --- |
| Pré-treinamento | Aprender linguagem, contexto amplo e raciocínio geral | Petabytes de texto e código não rotulados | Altíssimo (feito por laboratórios de IA) |
| Fine-tuning tradicional | Especializar tom, domínio ou tarefa específica | Milhares de exemplos rotulados do domínio | Médio a alto (exige GPU/TPU e versionamento) |
| Ajuste leve / Prompting | Adaptar comportamento com custo mínimo ou zero de treino | De zero exemplos até algumas centenas | Baixíssimo (sem duplicar o modelo inteiro) |

## Além do texto humano: PaLM, Gemini e modelos de proteínas

O curso da Google cita o PaLM (Pathways Language Model) como marco importante dessa geração de modelos — treinado com a arquitetura Pathways para escalar com eficiência em TPUs e realizar raciocínio complexo, aritmética em múltiplos passos e geração de código. Na evolução da plataforma, essa linha deu origem à família Gemini, multimodal desde a concepção.

Um ponto fascinante destacado no módulo é que a lógica de "linguagem" dos LLMs não se limita a português ou inglês. Pesquisadores aplicam a mesma ideia em modelos de linguagem de proteínas (Protein Language Models): sequências de aminoácidos funcionam como "frases", permitindo prever estruturas tridimensionais e propriedades biológicas a partir de um modelo pré-treinado.

> **Regra prática antes de partir para fine-tuning:** Não comece treinando pesos. Teste primeiro um modelo fundacional moderno com bons prompts e exemplos (few-shot) ou RAG. Só faça fine-tuning quando precisar de estilo muito específico, formato rígido recorrente ou redução de latência/custo em modelo menor.

## Verificação de aprendizado

**Qual é a principal diferença entre pré-treinamento e fine-tuning em um Large Language Model?**

a) O pré-treinamento usa poucos exemplos rotulados do cliente; o fine-tuning usa petabytes de texto da internet.
b) O pré-treinamento cria a base geral em escala massiva de dados; o fine-tuning especializa essa base em um conjunto menor e focado no domínio.
c) O fine-tuning apaga completamente os pesos anteriores e reinicia a rede neural do zero.

<details><summary>Resposta</summary>

**b)** O pré-treinamento constrói o conhecimento amplo sobre linguagem em escala massiva; o fine-tuning aproveita essa base pronta e a especializa com um conjunto menor de dados do domínio.

</details>
