# Janela 02 — Inferência (O Momento de Fazer Sentido)

> *"Treinamento é o ensaio. Inferência é a apresentação no palco."*

---

## Em Português Claro

**Inferência** é o ato de executar um modelo já treinado sobre uma entrada nova para gerar uma previsão, produzir texto, classificar um item ou escolher a próxima ação.

---

## Imagine Assim: Usar o que o Modelo Já Aprendeu

O **treinamento** é a fase longa e cara em que o modelo observa bilhões de exemplos e ajusta seus pesos internos para aprender padrões da linguagem, do código ou de imagens.

A **inferência** é o que acontece depois, no dia a dia, quando você envia algo novo. Se você digita *"Há previsão de chuva hoje..."*, o modelo usa os padrões aprendidos para prever que a continuação mais provável é algo como *"leve um guarda-chuva"*. Ele não está aprendendo do zero a cada pergunta — ele está **aplicando o que já aprendeu** ao caso que está na frente dele agora.

---

## Como Funciona por Baixo dos Panos

1. **Receber a entrada:** O sistema recebe um prompt de texto, uma imagem, um áudio ou leituras de sensores.
2. **Passar pelos padrões aprendidos:** Os dados percorrem as camadas da rede neural (pesos congelados) calculando probabilidades.
3. **Devolver a saída:** O modelo entrega texto gerado token a token, um rótulo de classificação, uma pontuação de risco ou uma previsão.

---

## Uso no Mundo Real

| Caso de Uso | Inferência em ação |
| :--- | :--- |
| **Autocompletar inteligente** | Prevê a próxima frase ou bloco de código enquanto você escreve um e-mail ou edita um arquivo. |
| **Detecção de fraude** | Pontua uma transação financeira em milissegundos comparando com padrões históricos. |
| **Visão computacional** | Identifica objetos, placas ou defeitos em uma linha de produção em tempo real. |

---

## Resumo da Janela 02

- **Treinamento vs. Inferência:** Treinar cria o modelo; inferir é usá-lo em produção.
- **Custo e latência:** É na inferência que pagamos por tempo de resposta, GPUs e tokens gerados para cada usuário.
- **Imutabilidade:** Durante uma chamada normal de inferência, o modelo não altera seus pesos — tudo que muda entre requisições é o contexto enviado.
