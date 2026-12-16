# Módulo 05 — Prompt Tuning e Métodos Eficientes em Parâmetros (PETM)

> **Fonte:** Google Skills · Course 539 • Unidade 5 · Tuning Avançado • **Duração:** 8 min

Se o Prompt Design já não basta e o Fine-tuning completo é caro demais para manter dezenas de versões gigantes, o Prompt Tuning e os métodos PETM resolvem o impasse congelando o modelo base.

> “Prompt tuning é um método eficiente em parâmetros para adaptar um modelo de linguagem grande a novas tarefas sem precisar retreinar todos os seus pesos.”
> — Conceito-chave de PETM — Google Skills

## O gargalo do Fine-tuning tradicional em escala

Imagine que sua empresa usa um LLM de 50 bilhões de parâmetros e precisa adaptá-lo para 10 tarefas distintas: triagem jurídica, suporte fiscal, análise de currículo, resumo médico e assim por diante.

Se você fizer fine-tuning completo tradicional para cada tarefa, acabará com 10 cópias independentes de um modelo gigante para treinar, armazenar e servir em GPUs dedicadas. O custo de memória, armazenamento e operação explode rapidamente.

## Como funciona o Prompt Tuning ("Soft Prompts")

Para resolver esse gargalo, o curso apresenta o Prompt Tuning como parte dos Métodos de Ajuste Eficientes em Parâmetros — chamados pela Google de PETM (Parameter-Efficient Tuning Methods, frequentemente chamados na literatura de PEFT).

Em vez de atualizar os bilhões de pesos da rede inteira, o Prompt Tuning mantém todos os parâmetros do LLM pré-treinado completamente congelados. Ele anexa um pequeno prefixo treinável — um conjunto de vetores contínuos chamados de "soft prompts" ou "tokens virtuais" — antes da entrada do usuário e otimiza apenas esses poucos milhares de números usando seus dados rotulados.

Como o modelo base continua intacto, você pode hospedar um único LLM na memória e apenas trocar o pequeno arquivo de soft prompt (de alguns kilobytes ou megabytes) dependendo da tarefa requisitada!

- **Pesos do modelo base congelados:** Preserva o conhecimento geral aprendido no pré-treino e evita o "esquecimento catastrófico".
- **Tokens virtuais treináveis:** Diferente de um prompt em texto escrito por humanos, o soft prompt é ajustado por gradiente descendente diretamente no espaço de embeddings.
- **Outros métodos PETM/PEFT (ex.: LoRA):** Técnicas irmãs como LoRA (Low-Rank Adaptation) inserem pequenas matrizes adaptadoras de baixo posto dentro das camadas de atenção, alcançando ótimo equilíbrio entre custo e precisão.

## Comparativo: qual abordagem escolher?

Na prática de engenharia, as três técnicas formam uma escada progressiva de complexidade. Suba o degrau apenas quando o degrau anterior não atingir a qualidade ou o custo necessários:

| Abordagem | O que muda | Volume de dados | Custo & Manutenção |
| --- | --- | --- | --- |
| Prompt Design (Zero/Few-Shot) | Nada no modelo; apenas o texto de entrada e parâmetros. | 0 a 10 exemplos no prompt | Mínimo; iteração instantânea |
| Prompt Tuning / PETM (LoRA) | Pequenos vetores ou adaptadores (< 1% dos parâmetros); base congelada. | Centenas a poucos milhares de exemplos | Baixo/médio; um modelo base serve várias tarefas |
| Fine-Tuning Completo | Todos (ou quase todos) os bilhões de pesos são atualizados. | Dezenas de milhares de exemplos curados | Alto; gera uma nova cópia pesada do modelo |

## Verificação de aprendizado

**No contexto técnico do curso da Google (PETM), como o Prompt Tuning adapta um LLM para uma nova tarefa?**

a) Reescrevendo manualmente os comentários do código-fonte do modelo sem usar dados de treino.
b) Mantendo os pesos do modelo base congelados e treinando apenas um pequeno conjunto de parâmetros adicionais (soft prompts / tokens virtuais).
c) Duplicando o modelo inteiro e retreinando 100% dos bilhões de parâmetros a cada novo cliente.

<details><summary>Resposta</summary>

**b)** Prompt Tuning é um método eficiente em parâmetros (PETM/PEFT): o modelo base permanece congelado e apenas um pequeno prefixo contínuo (soft prompt) é treinado para especializar a tarefa.

</details>
