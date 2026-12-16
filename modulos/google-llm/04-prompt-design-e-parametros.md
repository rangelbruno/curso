# Módulo 04 — Prompt Design: Zero-Shot, Few-Shot e Parâmetros de Decodificação

> **Fonte:** Google Skills · Course 539 • Unidade 4 · Engenharia de Prompt • **Duração:** 9 min

Antes de treinar qualquer parâmetro, a forma como você escreve o prompt e ajusta temperatura, Top-P e Top-K já transforma radicalmente a precisão e a estabilidade das respostas.

> “Prompt design é o processo de criar um prompt claro para obter a resposta desejada do modelo; já o prompt tuning ajusta o modelo em si para a tarefa.”
> — Distinção fundamental — Curso Google Skills

## Prompt Design vs. Prompt Tuning: não confunda os termos

No dia a dia do mercado, muita gente usa "prompt tuning" como sinônimo de "ir melhorando o texto do prompt na mão". O curso da Google faz uma distinção técnica muito importante entre os dois conceitos:

Prompt Design (ou Prompt Engineering) é a arte de redigir instruções claras, dar contexto e incluir exemplos dentro do texto enviado ao modelo — sem alterar nenhum peso interno. Já Prompt Tuning (que veremos em detalhes no Módulo 05) é uma técnica de aprendizado de máquina eficiente em parâmetros para adaptar o modelo a uma tarefa.

## Zero-Shot, One-Shot e Few-Shot Prompting

Uma das formas mais diretas de melhorar a consistência de um LLM no Prompt Design é controlar quantos exemplos você inclui dentro do próprio prompt (aprendizado em contexto / in-context learning):

| Técnica | O que vai no prompt | Quando usar |
| --- | --- | --- |
| Zero-Shot | Apenas a instrução e a entrada nova (0 exemplos). | Tarefas diretas e bem conhecidas: resumir texto, traduzir, perguntas simples. |
| One-Shot | Instrução + 1 exemplo completo de entrada e saída esperada. | Quando você quer fixar um tom, estrutura ou formato específico sem gastar muitos tokens. |
| Few-Shot | Instrução + 2 a 5 exemplos variados de entrada → saída. | Classificação ambígua, extração em JSON estrito ou padrões proprietários da empresa. |

## Controlando a geração: Temperature, Top-K, Top-P e Tokens

Quando um LLM gera texto, ele calcula probabilidades para todos os próximos tokens possíveis do vocabulário. Os parâmetros de amostragem decidem o quão conservador ou criativo o modelo será ao escolher o próximo token:

- **Temperature (0.0 a 1.0+):** Controla o grau de aleatoriedade. Temperatura baixa (0.0–0.2) concentra a escolha nos tokens mais prováveis — ideal para extração, código e Q&A factual. Temperatura alta (0.7–1.0) abre espaço para respostas variadas e criativas.
- **Top-K:** Limita a escolha apenas aos K tokens mais prováveis naquele passo (ex.: Top-K = 40). Com K = 1, o modelo sempre escolhe o token número 1 (decodificação gulosa).
- **Top-P (Nucleus Sampling):** Seleciona o menor conjunto de tokens cuja soma de probabilidades atinge P (ex.: 0.85 ou 0.95). Adapta automaticamente quantos candidatos entram na disputa.
- **Max Output Tokens:** Define o teto máximo de tokens que a resposta pode gerar, ajudando a controlar latência, tamanho da saída e custo.

> **Combo vencedor para tarefas corporativas:** Para classificação, extração em JSON ou respostas de suporte, comece com Temperature baixa (0.1 ou 0.2), poucos exemplos bem escolhidos (Few-Shot) e delimitadores claros separando instrução dos dados de entrada.

## Verificação de aprendizado

**Você precisa extrair campos em JSON de notas fiscais com o máximo de consistência e o mínimo de variação criativa. Qual configuração inicial faz mais sentido?**

a) Temperature alta (0.95) e prompt Zero-Shot sem especificar o esquema de saída.
b) Temperature baixa (ex.: 0.0 a 0.2) combinada com exemplos Few-Shot mostrando o JSON exato esperado.
c) Aumentar max_output_tokens para o máximo possível para o modelo improvisar campos extras.

<details><summary>Resposta</summary>

**b)** Temperatura baixa torna a escolha de tokens mais determinística, e exemplos Few-Shot demonstram exatamente a estrutura de chaves e tipos que você espera no JSON.

</details>
