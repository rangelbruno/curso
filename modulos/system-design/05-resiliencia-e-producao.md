# Parte V — Resiliência, Recuperação e Produção (Caps. 35 a 46)

> Baseado no [One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource) por Engineering Atlas · Licença **CC BY-NC-SA 4.0**.

---

## Cap. 35, 36 & 37 — Modos de Falha, Circuit Breakers e Retries
- **Falhas em Cascata**: uma dependência lenta retém threads até esgotar pools de serviços chamadores não relacionados.
- **Circuit Breaker**: alterna entre *Closed*, *Open* (fail-fast + fallback) e *Half-Open* (sondagem de recuperação).
- **Retry Engineering**: retente apenas requisições idempotentes, em **uma única camada** (evitando *Retry Storms*), com **Exponential Backoff + Full Jitter**, *retry budget* e timeouts decrescentes ao longo da cadeia.

## Cap. 38, 39 & 40 — Bulkheads, Health Checks e Disaster Recovery
- **Bulkheads & Hedged Requests**: isole pools de threads/conexões por dependência; *hedged requests* disparam segunda cópia de leitura lenta após atraso curto para cortar p99.
- **Health Checks**: separe **Liveness** (reiniciar processo travado — nunca consulte o banco aqui!) de **Readiness** (remover instância do tráfego enquanto dependência está degradada).
- **Disaster Recovery**: defina **RPO** (perda máxima tolerada de dados) e **RTO** (tempo máximo de parada) e teste restaurações regularmente.

## Cap. 41 & 42 — Multi-Region e Arquitetura Baseada em Células
- **Active-Passive vs Active-Active**: Active-Active reduz latência global, mas requer *home-region* por usuário ou resolução de conflitos entre escritas concorrentes.
- **Cell-Based Architecture**: divida o sistema em células independentes atrás de um roteador mínimo, limitando o *blast radius* de deploys defeituosos ou vizinhos ruidosos.

## Cap. 43, 44, 45 & 46 — Observabilidade, Autoscaling, Segurança e Deploy
- **Observabilidade**: Logs (Request ID), Métricas (p99, erros) e Traces distribuídos.
- **Autoscaling**: escale workers por profundidade/idade da fila (não CPU); antecipe gargalos de escrita e tempo de provisionamento de nós.
- **Segurança**: autenticação na borda, **mTLS** entre serviços (*Zero Trust*), KMS (*envelope encryption*) e rotação de segredos.
- **Deploy Seguro**: *Canary*, *Blue-Green*, *Feature Flags*, migrações online (*expand → migrate → contract*) e *Strangler Fig* para sistemas legados.
