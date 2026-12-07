# Parte VIII — Preparação para Entrevistas, Planos e Números

> Baseado no [One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource) por Engineering Atlas · Licença **CC BY-NC-SA 4.0**.

---

## Framework de 6 Passos (45 Minutos)
| Etapa | Tempo | Foco |
| :--- | :--- | :--- |
| **1. Requisitos** | ~5 min | 3–5 requisitos funcionais + não-funcionais (escala, latência, disponibilidade, consistência) + o que fica fora de escopo |
| **2. Estimativas** | ~3 min | Apenas números que alteram a arquitetura (QPS de pico, storage/ano, razão leitura/escrita) |
| **3. API e Dados** | ~5 min | Endpoints principais e tabelas/documentos com chaves de acesso |
| **4. High-Level Design** | ~10 min | Desenho simples atendendo cada requisito + walkthrough de 1 fluxo |
| **5. Deep Dives** | ~15 min | 2 ou 3 gargalos críticos com opções, trade-offs e decisão justificada |
| **6. Wrap-up** | ~5 min | Pontos de falha, monitoramento/alertas e próximos passos |

---

## Planos de Estudo
- **2 Semanas (~10 h/sem)**: Amplitude rápida — Partes II e III essenciais + Rate Limiter, URL Shortener, Chat, News Feed e 1 simulado.
- **6 Semanas (~8 h/sem)**: Roteiro completo de entrevista — Partes I a III + módulos selecionados de IV/V + Parte VIII + 8–10 designs práticos.
- **12 Semanas (~6 h/sem)**: Domínio profundo Sênior/Staff — Todas as 53+ seções, estudos de casos de blogs de engenharia e simulados cronometrados.

## Números Essenciais para Memorizar
- `1 dia = 86.400 s` (`1M req/dia ≈ 12 req/s` na média).
- Memória RAM (`~100 ns`) é ~1.000× mais rápida que round-trip no mesmo datacenter (`~0,5 ms`), que é ~300× mais rápido que round-trip intercontinental (`~150 ms`).
- Consulte as calculadoras interativas e o glossário completo na plataforma web!
