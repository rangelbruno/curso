# Caps. 12–15 — Chat, Autocomplete, YouTube e Google Drive

> Adaptado de [liquidslr/system-design-notes](https://github.com/liquidslr/system-design-notes).

## Cap. 12 — Chat System
- Serviços **Stateless** (login/perfil) + Gateways **Stateful WebSocket** + Service Discovery (ZooKeeper) + Push offline.
- Armazenamento em Wide-Column/KV (`channel_id` PK, `message_id` Snowflake CK). Presença via heartbeats (`5s/30s`) e fan-out sob demanda.

## Cap. 13 — Search Autocomplete
- `<100 ms` para 10M DAU (~24k QPS médio, ~48k pico).
- Separação entre **Data Gathering offline** (logs → agregação MapReduce → Trie DB → snapshot) e **Query Service** lendo uma **Trie em memória com Top-K pré-computado em cada nó**.
- Otimizações: debounce, cache no navegador e sharding balanceado por histórico de prefixos.

## Cap. 14 — YouTube
- **Upload + Transcodificação DAG**: vídeo bruto → divisão por GOPs → codificação paralela multi-resolução/codec → merge → CDN (HLS/DASH adaptativo).
- Pre-signed URLs e workers escalados por fila.

## Cap. 15 — Google Drive
- Arquivos divididos em blocos de `4 MB`, comprimidos/criptografados no cliente e enviados via Pre-signed URLs para Object Storage.
- **Delta Sync** envia apenas chunks alterados; metadados transacionais em SQL; notificações de mudança via **Long Polling**.
