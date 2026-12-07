# Caps. 08–11 — URL Shortener, Web Crawler, Notificações & News Feed

> Adaptado de [liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes).

## Cap. 08 — URL Shortener
- `POST /api/v1/data/shorten` e `GET /api/v1/{shortUrl}`.
- 7 caracteres em Base62 (`62^7 ≈ 3,5 trilhões`). Geração por Hash + Bloom Filter contra colisões ou ID Snowflake + Base62.
- **301 vs 302**: 301 permite cache no navegador (menos carga); 302 passa pelo servidor sempre (permite analytics de cliques).

## Cap. 09 — Web Crawler
- **URL Frontier**: Front Queues (prioridade) + Back Queues (1 fila por host para polidez).
- **Robustez**: cache local de DNS, hash de conteúdo (*Content Seen*), Bloom Filter para *URL Seen*, `robots.txt` e detecção de *spider traps*.

## Cap. 10 — Notification System
- Suporta APNs, FCM, SMS e Email desacoplados em tópicos separados de fila + workers independentes.
- Prevenção de perda com Notification Log, retries + DLQ, deduplicação por `event_id`, opt-out e tracking de entrega/abertura.

## Cap. 11 — News Feed System
- **Fan-out híbrido**: *Fan-out on Write* para autores comuns e *Fan-out on Read* para celebridades com milhões de seguidores.
- Caches em 3 camadas: News Feed Cache (`post_ids`), Content Cache (`posts`) e User/Social Graph Cache.
