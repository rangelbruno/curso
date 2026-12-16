# Módulo 06 — Ferramentas do Google Cloud: Vertex AI Studio, Model Garden e Gemini

> **Fonte:** Google Skills · Course 539 • Unidade 6 · Ecossistema Google • **Duração:** 8 min

Para tirar ideias de IA Generativa do papel e levá-las à produção, o curso apresenta a plataforma Vertex AI — hoje unificada em torno da família Gemini e do programa Gemini Agent Ready (GEAR).

> “O Google Cloud está unificando suas experiências de IA sob o Gemini, permitindo prototipar no Vertex AI Studio, escolher modelos no Model Garden e escalar via APIs.”
> — Visão do ecossistema — Google Skills (Trilha 118)

## Do antigo Generative AI Studio ao Vertex AI Studio

Quando o curso "Introduction to Large Language Models" foi lançado originalmente, ele destacava o Generative AI Studio e os modelos PaLM (como text-bison). Como o próprio aviso atual da página do Google Skills informa, o Google Cloud está unificando suas experiências de IA sob a marca Gemini — e o ambiente evoluiu para o Vertex AI Studio.

Independentemente da troca de nome, o papel da ferramenta é o mesmo e continua central: oferecer uma bancada visual dentro do Google Cloud onde você testa prompts (Zero-Shot, Few-Shot, chat estruturado), ajusta temperatura/Top-P, compara respostas entre modelos e aciona trabalhos de tuning sem precisar montar infraestrutura na mão.

## Model Garden: um catálogo único para escolher o motor certo

Nem todo problema precisa do maior e mais caro modelo do mundo. Dentro da Vertex AI, o Model Garden funciona como um catálogo curado onde times de engenharia descobrem, testam, ajustam e implantam diferentes famílias de modelos em um só lugar:

- **Modelos próprios do Google (Gemini / histórico PaLM):** Família Gemini (Pro, Flash) para raciocínio multimodal, contexto longo e baixa latência, sucedendo a geração PaLM apresentada nas primeiras versões do curso.
- **Modelos abertos (Open Models):** Modelos como Gemma (da própria Google) e Llama, que podem ser implantados em endpoints dedicados quando há requisitos específicos de controle ou custo.
- **Modelos de parceiros e especializados:** Opções de terceiros e modelos voltados a visão, embeddings e tarefas específicas integrados à governança e segurança do Google Cloud.

## Do protótipo à produção com IA Responsável e GEAR

Depois de validar um prompt no Vertex AI Studio, a própria interface gera o código pronto em Python (Vertex AI SDK / Google GenAI SDK), REST ou Node.js para integrar ao seu backend. É a ponte direta entre experimento e aplicação real.

Por fim, o curso conecta essa jornada técnica ao próximo passo da Trilha 118 (Introduction to Generative AI) e ao programa Gemini Agent Ready (GEAR): construir aplicações e agentes com IA Responsável — configurando filtros de segurança, protegendo dados sensíveis, monitorando alucinações e mantendo humanos na revisão de decisões críticas.

| Ferramenta / Conceito | Papel no fluxo de engenharia | Quando você usa |
| --- | --- | --- |
| Vertex AI Studio | Playground visual para prompts, parâmetros e testes rápidos. | Na fase de descoberta e validação de casos de uso. |
| Model Garden | Catálogo centralizado de modelos Google, abertos e de parceiros. | Para comparar custo, latência e escolher o modelo ideal. |
| Vertex AI Tuning / Pipelines | Infraestrutura gerenciada para Prompt Tuning, LoRA e avaliação. | Quando prompts puros não bastam e há dados curados. |
| SDK / APIs + IA Responsável | Integração no app com filtros de segurança, logs e governança. | Ao publicar a aplicação ou agente em produção. |

> **Próximo passo na plataforma:** Abra o Laboratório de Prompts & Ajuste no menu lateral para testar Zero-Shot vs Few-Shot, variar Temperature/Top-P na prática e simular a escolha entre Prompt Design, Prompt Tuning e Fine-Tuning.

## Verificação de aprendizado

**Qual é o papel principal do Vertex AI Studio e do Model Garden no ecossistema do Google Cloud?**

a) Substituir o navegador do usuário final e impedir o uso de APIs externas.
b) O Vertex AI Studio permite prototipar e ajustar prompts/modelos rapidamente, enquanto o Model Garden centraliza a descoberta e implantação de modelos do Google, abertos e de parceiros.
c) Servir exclusivamente como repositório de imagens estáticas para websites.

<details><summary>Resposta</summary>

**b)** Vertex AI Studio é a bancada de experimentação e ajuste; Model Garden é o catálogo unificado para explorar, customizar e implantar diferentes modelos fundacionais.

</details>
