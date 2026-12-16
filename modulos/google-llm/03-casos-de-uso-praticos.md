# Módulo 03 — Casos de Uso: Um Único Modelo, Muitas Tarefas

> **Fonte:** Google Skills · Course 539 • Unidade 3 · Aplicações • **Duração:** 7 min

No Machine Learning clássico, cada tarefa exigia coletar dados, treinar e manter um modelo separado. Com LLMs, o mesmo modelo atende múltiplos casos de uso mudando apenas a instrução.

> “Em vez de construir um modelo diferente para cada tarefa de NLP, um único LLM pré-treinado pode classificar, resumir, responder perguntas e gerar texto.”
> — Princípio de unificação de tarefas — Google Skills

## Os 5 casos de uso essenciais apresentados no curso

Antes da onda dos LLMs, um time de dados precisava manter pipelines separados: um classificador para triagem de chamados, outro modelo para análise de sentimento, um extrator de entidades e um sistema específico de resumo. O curso destaca como um único LLM cobre essas frentes com muito menos atrito:

- **1. Classificação de texto e Análise de Sentimento:** Rotular avaliações de clientes como positivas, neutras ou negativas, ou encaminhar tickets para Financeiro, Suporte Técnico ou Logística.
- **2. Perguntas e Respostas (Q&A):** Responder dúvidas de usuários com base em manuais, políticas internas ou bases de conhecimento (especialmente poderoso quando combinado com busca/RAG).
- **3. Sumarização de documentos:** Condensar atas de reunião, contratos, artigos acadêmicos ou relatórios longos em tópicos executivos acionáveis.
- **4. Geração de conteúdo e Tradução:** Redigir rascunhos de e-mails, descrições de produtos, materiais didáticos e traduções contextualizadas entre idiomas.
- **5. Geração e explicação de código:** Escrever consultas SQL, scripts Python/TypeScript, testes unitários e explicar mensagens de erro para acelerar o desenvolvimento.

## Exemplo prático: varejo e atendimento em PT-BR

Imagine uma loja de eletrônicos no Brasil recebendo milhares de comentários por semana. Usando o mesmo endpoint de LLM, o sistema pode: (a) classificar o sentimento de cada avaliação, (b) extrair qual peça apresentou defeito em formato JSON, (c) gerar um resumo semanal para o time de produto e (d) rascunhar respostas cordiais para o time de atendimento revisar.

O ganho não está só na qualidade do texto, mas na velocidade de prototipação: em minutos no Vertex AI Studio você valida se a ideia funciona antes de investir meses em engenharia de treinamento.

## Limites que você precisa conhecer desde o dia 1

Ser generalista não significa ser infalível. Todo projeto sério com LLMs precisa lidar com três limitações estruturais: alucinações (o modelo gera afirmações fluentes, porém falsas, quando não sabe a resposta), conhecimento congelado na data de corte do treinamento (resolvido com busca externa/RAG) e sensibilidade à forma como a pergunta é feita.

> **Alucinação não é bug pontual — é estatística:** Como o LLM prevê o próximo token mais provável, ele pode soar extremamente confiante mesmo inventando um número de lei ou um método inexistente. Em fluxos críticos, ancore o modelo em documentos reais e adicione verificação humana ou automática.

## Verificação de aprendizado

**Qual é uma das principais vantagens operacionais de usar um LLM em comparação com modelos clássicos de ML para tarefas de linguagem?**

a) O LLM elimina completamente a necessidade de avaliar ou revisar respostas em produção.
b) Um único modelo generalista consegue executar múltiplas tarefas (classificação, resumo, Q&A, geração) apenas variando o prompt.
c) O LLM não consome memória ou poder computacional durante a inferência.

<details><summary>Resposta</summary>

**b)** A grande mudança de paradigma é substituir vários modelos especialistas isolados por um único modelo base versátil, guiado por instruções e exemplos para cada caso de uso.

</details>
