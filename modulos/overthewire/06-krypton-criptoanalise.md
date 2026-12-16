# Módulo 06 — Krypton (Níveis 0–6): Criptografia Clássica e Quebra de Cifras

> **Fonte:** Wargame Krypton, Krypton 0 → 6 • **Duração:** 11 min

O Krypton mostra na prática por que cifras simples quebram rápido: começa com Base64, passa por César e substituição monoalfabética, avança para Vigenère e termina em uma cifra de fluxo com gerador fraco.

## Atenção à numeração especial do Krypton

No site oficial, o Krypton usa "specialNumbering": a página krypton0 explica como passar do Nível 0 → Nível 1 (decodificando a string Base64 S1JZUFRPTklTR1JFQVQ= para logar como krypton1 via SSH na porta 2231). Os arquivos dos desafios ficam em /krypton/.

## Progressão das técnicas de criptoanálise

Cada nível retira uma muleta e obriga você a usar uma técnica matemática ou estatística mais forte:

| Nível | Tipo de cifra | Técnica de ataque |
| --- | --- | --- |
| 0 → 1 | Base64 | Decodificação direta (Base64 não é criptografia, é encoding) |
| 1 → 2 | Rotação simples | ROT13 / força bruta das 26 rotações preservando espaços |
| 2 → 3 | César (blocos de 5) | Ataque de texto claro escolhido (Chosen-Plaintext) com /krypton/krypton2/encrypt |
| 3 → 4 | Substituição monoalfabética | Análise de frequência em inglês (E, T, A, O, I, N e trigramas como THE) |
| 4 → 5 | Vigenère (chave = 6) | Dividir o texto em 6 fatias e aplicar análise de frequência em cada coluna |
| 5 → 6 | Vigenère (chave desconhecida) | Índice de Coincidência / Kasiski para achar o comprimento antes das colunas |
| 6 → 7 | Cifra de fluxo (PRNG fraco) | Known-plaintext XOR contra o binário encrypt6 para revelar o padrão do keystream |

> **Experimente aqui mesmo no Laboratório:** Na aba "Bancada de Cifras" do Laboratório OverTheWire desta plataforma, você tem decodificador Base64, força bruta de César (todas as 26 rotações), Vigenère e analisador de frequência.

## Verificação de aprendizado

**Por que o nível 6 do Krypton contrasta o "One-Time Pad" ideal com o binário encrypt6?**

a) Porque o One-Time Pad usa chave do mesmo tamanho da mensagem gerada de forma verdadeiramente aleatória e nunca reutilizada; quando o PRNG é fraco, o keystream vaza padrões via XOR.
b) Porque o One-Time Pad é idêntico à cifra de César com deslocamento 13.
c) Porque o encrypt6 usa criptografia assimétrica RSA com chave de 6 letras.

<details><summary>Resposta</summary>

**a)** Um One-Time Pad verdadeiramente aleatório e de uso único é matematicamente inquebrável, mas qualquer previsibilidade ou repetição no gerador permite recuperar o keystream com texto claro conhecido.

</details>
