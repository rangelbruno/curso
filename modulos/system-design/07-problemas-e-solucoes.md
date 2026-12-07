# Parte VII — 76 Problemas Clássicos & Soluções

> Baseado no [One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource) por Engineering Atlas · Licença **CC BY-NC-SA 4.0**.

Antes de consultar qualquer solução, passe 30 minutos desenhando a sua própria proposta com o **Framework de 6 Passos** da Parte VIII.

---

## Os 10 Problemas Fundamentais
Dominar estes 10 sistemas exercita todos os blocos de construção da Parte III:

1. **URL Shortener** — Leituras 100:1, Base62 via faixas de contador ou hash, Redis + CDN, 301 vs 302.
2. **Rate Limiter** — Gateway + Redis Lua atômico, Token Bucket vs Sliding Window, *fail-open* com fallback local.
3. **Key-Value Store** — Consistent hashing + nós virtuais, replicação `N`, quórum `R + W > N`, vector clocks e Merkle trees.
4. **Typeahead (Autocomplete)** — `<100 ms`, tabela prefixo→top-K pré-computada em memória, debounce no cliente e cache CDN.
5. **Web Crawler** — URL Frontier com 1 fila por host (polidez), Bloom filter de URLs visitadas, hash de conteúdo e `robots.txt`.
6. **Dropbox / Google Drive** — Chunks endereçados por hash de conteúdo, Pre-signed URLs para Object Storage, sync delta e resolução de conflitos.
7. **Live Leaderboard** — Redis Sorted Sets (`ZINCRBY`, `ZREVRANK`, `ZREVRANGE`), push via WebSockets e persistência periódica.
8. **BookMyShow / Ticketmaster** — *Seat holds* temporários com TTL, updates condicionais ou locks em SQL + pagamento idempotente + fila virtual.
9. **Payment System** — Máquina de estados, **Idempotency Keys**, *double-entry ledger* imutável, webhooks assíncronos e reconciliação diária.
10. **Uber** — Índice geoespacial em memória (Geohash / H3) shardeado por região, matching atômico (1 motorista por corrida), WebSockets e resiliência a queda de sinal.

---

## Catálogo Completo (11 Domínios · 76 Sistemas)
Use o **Catálogo Interativo de 76 Problemas** na aplicação web (`Catálogo de 76 Problemas`) para filtrar por dificuldade (**Fácil / Médio / Difícil**), buscar e acompanhar seu progresso nas categorias:
- Infraestrutura (10)
- Busca e Descoberta (6)
- Armazenamento e Mídia (7)
- Social e Feeds (8)
- Tempo Real e Colaboração (8)
- Localização e Mapas (6)
- E-commerce e Reservas (7)
- Pagamentos e Fintech (6)
- Dados, Analytics e Monitoramento (7)
- Plataformas Dev (5)
- Sistemas de IA e LLMs (6)
