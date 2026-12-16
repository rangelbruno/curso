# Word Village · Vila das Palavras — brief

## Pedido (palavras do dono)
RPG educativo 2D de inglês para crianças de 7 a 10 anos. Mundo explorável em pixel art, personagem
personalizável, NPCs com falas em inglês e português, missões, inventário, combate por turnos ligado ao
aprendizado, vocabulário do ambiente, dificuldade adaptativa, XP/níveis/recompensas, revisão espaçada,
pronúncia e salvamento local. Aprender pelas mecânicas, não por questionário.

## Decisões da entrevista (ga-start, 2026-12-09)
| Pergunta | Resposta |
| --- | --- |
| 1ª área | Vila e fazenda (animais, comidas, cores, números) |
| Combate | Feitiço por áudio: ouve a palavra, escolhe a figura |
| Leitura | Texto bilíngue sempre (EN + PT em toda fala) |
| Base GA | Template Action RPG + estilo Cozy Pixel |

## Padrões assumidos (assumed)
- Escopo do slice: 30 palavras, 5 missões, ~15 min; números só 1 a 3.
- Pronúncia = ouvir (voz do navegador, Web Speech API). A criança não grava a voz:
  reconhecimento de fala manda áudio de criança para servidores externos (risco LGPD).
- Apelido (não nome real) e progresso ficam só no localStorage do aparelho.
- Desktop e tablet/celular: teclado, toque no mapa e d-pad.

## Como o aprendizado entra nas mecânicas
- Explorar: tocar num objeto ensina a palavra com frase de contexto ("It's a cow.").
- Missões: o NPC pede um item em inglês; a criança escolhe na mochila. Item errado = o NPC corrige.
- Contar: a Ana pergunta quantos ovos (one/two/three) depois de a criança coletar e ouvir a contagem.
- Combate: só aparecem palavras já descobertas. Palavra "vencida" na revisão aparece mais.
- Leitner: sobe 1 caixa por dia de revisão; errou volta à caixa 1 e repete na mesma batalha.
- Adaptação: 2 → 4 figuras; distratores da mesma categoria nos níveis altos.

## Pendências antes de expandir
- Dono jogar o slice e dar o veredito (checkpoint greybox/slice do GA).
- Conferir as 30 palavras na lista oficial Cambridge.
- Teste com 1 ou 2 crianças da faixa etária (primeiro minuto: entende o objetivo?).
