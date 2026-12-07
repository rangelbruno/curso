# Parte VI — Padrões de Arquitetura (Caps. 47 a 53)

> Baseado no [One-stop System Design Resource](https://github.com/abhishekgoyal17/one-stop-system-design-resource) por Engineering Atlas · Licença **CC BY-NC-SA 4.0**.

---

## Cap. 47 & 48 — Monólito Modular vs Microsserviços
- **Monolith First**: a maioria dos produtos começa melhor como um **Monólito Modular** (fronteiras limpas no código, deploy simples, transações ACID locais, sem latência de rede).
- **Extração de Microsserviços**: use *Bounded Contexts* (DDD) baseados na posse dos dados. Se dois serviços precisam ser alterados e implantados juntos toda semana, os limites estão errados. Use **BFF / API Composition** para evitar múltiplas chamadas do cliente móvel.

## Cap. 49 & 50 — Event-Driven, CQRS e Event Sourcing
- **Arquitetura Orientada a Eventos**: produtores publicam fatos (*PedidoPago*) desacoplados dos consumidores; exige *Correlation IDs* para depuração.
- **Event Sourcing & CQRS**: armazene cada mudança como evento imutável (auditoria e replay) e construa **Read Models** otimizados para consultas rápidas de feeds e dashboards.

## Cap. 51, 52 & 53 — Serverless, Service Mesh e Multi-Tenancy
- **Serverless**: ideal para cargas esporádicas e orientadas a eventos (escala a zero), com atenção a *cold starts*, limites de tempo e custo em carga contínua.
- **Service Mesh**: proxies *sidecar* (*data plane*) gerenciados por um *control plane* tratam retries, mTLS e telemetria fora do código da aplicação.
- **Multi-tenancy**: compare modelos **Silo** (isolamento físico máximo), **Pool** (compartilhado com `tenant_id` em toda consulta) e **Bridge** (híbrido). Separe *Control Plane* de *Data Plane*, aplique cotas contra *noisy neighbours* e faça *metering* confiável para cobrança.
