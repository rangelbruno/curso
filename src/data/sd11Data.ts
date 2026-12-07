import type { CourseModule } from './courseData';

/*
 * Trilha 6 — 11 Conceitos de System Design (básico → avançado)
 * Livro-base: Designing Data-Intensive Applications, 2ª ed. (Kleppmann & Riccomini, O'Reilly, 2026).
 * Páginas citadas: edição em português "Projetando Aplicações com Uso Intensivo de Dados", 2ª ed., Novatec.
 */

export type SD11Level = 'Básico' | 'Intermediário' | 'Avançado';

export interface SD11Meta {
  moduleId: string;
  number: string;
  level: SD11Level;
  original: string;
  takeaway: string;
  labTab: SD11LabTab;
}

export type SD11LabTab =
  | 'diagrama'
  | 'percentis'
  | 'falhas'
  | 'deploy'
  | 'escala'
  | 'joins'
  | 'caixa'
  | 'indice'
  | 'lsm'
  | 'banco'
  | 'comunicacao';

export const SD11_META: SD11Meta[] = [
  { moduleId: 'sd11-mod-01', number: '01', level: 'Básico', original: 'Every system is the same diagram', takeaway: 'Cliente, borda, serviço sem estado, dados e fila. O resto é variação.', labTab: 'diagrama' },
  { moduleId: 'sd11-mod-02', number: '02', level: 'Básico', original: 'Reliable, scalable, maintainable', takeaway: 'Meça pelo percentil, não pela média.', labTab: 'percentis' },
  { moduleId: 'sd11-mod-03', number: '03', level: 'Básico', original: 'Why systems break', takeaway: 'A falha parcial é a regra. Projete para ela.', labTab: 'falhas' },
  { moduleId: 'sd11-mod-04', number: '04', level: 'Intermediário', original: 'Ship without breaking prod', takeaway: 'Entregas pequenas, expostas aos poucos, com volta rápida.', labTab: 'deploy' },
  { moduleId: 'sd11-mod-05', number: '05', level: 'Intermediário', original: 'Scale out, not up', takeaway: 'Serviço sem estado escala somando cópias. O dado é a parte difícil.', labTab: 'escala' },
  { moduleId: 'sd11-mod-06', number: '06', level: 'Intermediário', original: 'SQL or NoSQL? Count the joins', takeaway: 'O formato das consultas escolhe o modelo de dados.', labTab: 'joins' },
  { moduleId: 'sd11-mod-07', number: '07', level: 'Intermediário', original: 'Transactions: the ATM problem', takeaway: 'Ler, calcular e gravar em passos separados perde dinheiro.', labTab: 'caixa' },
  { moduleId: 'sd11-mod-08', number: '08', level: 'Avançado', original: 'Indexes make reads fast', takeaway: 'Cada índice compra leitura rápida com escrita mais cara.', labTab: 'indice' },
  { moduleId: 'sd11-mod-09', number: '09', level: 'Avançado', original: 'LSM trees vs B-trees', takeaway: 'LSM anexa e compacta. B-tree atualiza no lugar.', labTab: 'lsm' },
  { moduleId: 'sd11-mod-10', number: '10', level: 'Avançado', original: 'The right DB for the question', takeaway: 'Comece com um banco. Some outro quando a pergunta exigir.', labTab: 'banco' },
  { moduleId: 'sd11-mod-11', number: '11', level: 'Avançado', original: 'How services talk', takeaway: 'Síncrono acopla a disponibilidade. Assíncrono exige idempotência.', labTab: 'comunicacao' },
];

const DDIA = 'DDIA 2ª ed. (Kleppmann & Riccomini)';

export const SD11_MODULES: CourseModule[] = [
  // ───────────────────────────── BÁSICO ─────────────────────────────
  {
    id: 'sd11-mod-01',
    number: '01',
    shortTitle: 'Todo sistema, o mesmo diagrama',
    title: 'Conceito 01 — Todo sistema segue o mesmo diagrama',
    duration: '12 min',
    timestamp: 'Básico • 01/11',
    sourceLabel: 'Nível',
    lead: 'Um app de delivery, um banco digital e uma rede social usam as mesmas peças: cliente, borda, serviços sem estado, cache, banco, fila e workers. Quem reconhece as peças lê qualquer arquitetura em minutos.',
    quote: { text: 'Cliente, borda, serviço sem estado, dados e fila. O resto é variação.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-01',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'Você abre o app de delivery e pede uma pizza. Em menos de um segundo, o pedido passa por umas dez peças.',
          'O DNS acha o endereço. A CDN (rede de servidores perto do usuário) entrega as imagens. O balanceador de carga escolhe um servidor. O serviço de pedidos grava no banco. Uma fila avisa o restaurante e o entregador.',
          'Troque "pizza" por "PIX" ou "post". As peças continuam as mesmas. Só muda o tamanho de cada uma.',
        ],
      },
      {
        title: 'As peças do diagrama',
        paragraphs: ['Kleppmann chama essas peças de blocos de construção. Cada uma resolve um problema só:'],
        bullets: [
          { label: 'Cliente', text: 'Navegador, app ou outro sistema. Faz a requisição.' },
          { label: 'Borda (DNS, CDN, balanceador)', text: 'Acha o servidor, entrega arquivo estático perto do usuário e divide a carga.' },
          { label: 'Serviço sem estado', text: 'Recebe a requisição, aplica a regra de negócio e responde. Não guarda nada na memória entre uma requisição e outra.' },
          { label: 'Banco de dados', text: 'Guarda o dado para encontrar depois. É a fonte da verdade.' },
          { label: 'Cache', text: 'Guarda o resultado de uma leitura cara para responder mais rápido na próxima vez.' },
          { label: 'Índice de busca', text: 'Procura por palavra ou filtro (ex.: "pizza vegana perto de mim").' },
          { label: 'Fila e workers', text: 'Guardam tarefas para fazer depois, fora da requisição do usuário (e-mail, nota fiscal, vídeo).' },
          { label: 'Processamento em lote e em fluxo', text: 'Lote processa muito dado de uma vez (relatório da noite). Fluxo processa cada evento quando chega.' },
        ],
      },
      {
        title: 'As três decisões que o livro coloca antes do diagrama',
        paragraphs: ['O capítulo 1 do DDIA 2ª ed. abre com três trocas. Cada uma muda o desenho:'],
        table: {
          headers: ['Decisão', 'Lado A', 'Lado B'],
          rows: [
            ['Tipo de sistema', 'Operacional: atende o usuário agora (pedido, pagamento).', 'Analítico: responde perguntas sobre muito dado (vendas do mês).'],
            ['Onde roda', 'Nuvem: serviço gerenciado, paga pelo uso.', 'Auto-hospedagem: você opera a máquina e o software.'],
            ['Quantos nós', 'Nó único: simples, sem falha parcial.', 'Distribuído: mais capacidade e tolerância a falha, mais complexidade.'],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Regra prática',
          text: 'Desenhe o caminho de uma requisição de leitura e de uma de escrita. Se você não sabe onde o dado mora, ainda não entendeu o sistema.',
        },
      },
      {
        title: 'Como ler uma arquitetura nova em 5 passos',
        paragraphs: ['Use este roteiro em qualquer sistema, inclusive nos seus:'],
        bullets: [
          { label: '1', text: 'Ache a fonte da verdade: qual banco guarda o dado oficial?' },
          { label: '2', text: 'Siga uma escrita: do cliente até o disco. Conte os saltos de rede.' },
          { label: '3', text: 'Siga uma leitura: ela passa por cache? Por réplica?' },
          { label: '4', text: 'Ache o trabalho assíncrono: o que vai para fila e quem consome?' },
          { label: '5', text: 'Marque os pontos sem cópia: se esta peça cair, o que para?' },
        ],
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 1 — Trade-offs na arquitetura de sistemas de dados (p. 19)'],
            ['Apoio', 'Alex Xu — System Design Interview, vol. 1', 'Cap. 1 — Scale from Zero to Millions of Users (resumo na Trilha 3)'],
            ['Apoio', 'Richards & Ford — Fundamentals of Software Architecture', 'Estilos de arquitetura e características'],
            ['Grátis', 'The System Design Primer (Donne Martin)', 'github.com/donnemartin/system-design-primer'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q1',
      question: 'Um serviço guarda o carrinho de compras na memória do servidor. O balanceador manda a próxima requisição para outro servidor. O que acontece?',
      options: [
        'O carrinho some, porque o serviço tem estado. O carrinho deveria morar no banco ou num cache compartilhado.',
        'Nada, porque o balanceador copia a memória entre servidores.',
        'O carrinho aparece duplicado, porque cada servidor tem uma cópia.',
      ],
      correctIndex: 0,
      explanation: 'Serviço sem estado não guarda dado entre requisições. Assim qualquer cópia atende qualquer pedido. O estado vai para o banco, o cache ou o cliente.',
    },
  },
  {
    id: 'sd11-mod-02',
    number: '02',
    shortTitle: 'Confiável, escalável, manutenível',
    title: 'Conceito 02 — Confiabilidade, escalabilidade e manutenibilidade',
    duration: '15 min',
    timestamp: 'Básico • 02/11',
    sourceLabel: 'Nível',
    lead: 'São os três requisitos não funcionais que o DDIA usa para julgar qualquer sistema. Cada um vira número: percentil de resposta, carga suportada e tempo para mudar com segurança.',
    quote: { text: 'Meça pelo percentil, não pela média.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-02',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'Sua API responde em 120 ms na média. O painel está verde. Mesmo assim, chegam reclamações de lentidão.',
          'Você olha os percentis. O p50 (mediana) é 80 ms. O p99 é 4 segundos. Ou seja: 1 em cada 100 requisições demora 4 s.',
          'Uma tela que faz 20 chamadas tem 18% de chance de pegar pelo menos uma lenta (1 − 0,99²⁰). A média escondeu o problema.',
        ],
      },
      {
        title: 'Os três requisitos, com o número de cada um',
        paragraphs: ['O capítulo 2 do DDIA 2ª ed. define cada requisito e como medir:'],
        table: {
          headers: ['Requisito', 'Pergunta', 'Como medir'],
          rows: [
            ['Confiabilidade', 'O sistema continua certo quando algo falha?', 'Taxa de erro, disponibilidade, SLO (meta de serviço) cumprido.'],
            ['Escalabilidade', 'Se a carga dobrar, o que acontece?', 'Parâmetros de carga (req/s, usuários, tamanho dos dados) × tempo de resposta.'],
            ['Manutenibilidade', 'Outras pessoas conseguem operar e mudar o sistema?', 'Tempo para entender, operar e mudar. O livro divide em operabilidade, simplicidade e evolutividade.'],
          ],
        },
      },
      {
        title: 'Percentis: a ferramenta principal',
        paragraphs: ['Ordene todos os tempos de resposta do menor para o maior. O percentil diz onde cai uma posição:'],
        bullets: [
          { label: 'p50 (mediana)', text: 'Metade das requisições é mais rápida que isso. É a experiência "típica".' },
          { label: 'p95 / p99', text: '5% ou 1% das requisições são mais lentas que isso. É a cauda.' },
          { label: 'p99,9', text: 'Usado por quem atende muito volume. Os clientes mais lentos costumam ser os que têm mais dados, muitas vezes os mais valiosos.' },
          { label: 'Amplificação da cauda', text: 'Se uma requisição chama 100 servidores e espera todos, a cauda de cada um vira a regra: 1 − 0,99¹⁰⁰ ≈ 63% das requisições pegam pelo menos um p99.' },
        ],
        callout: {
          tone: 'warn',
          title: 'Armadilha',
          text: 'Não tire a média de percentis de servidores diferentes. Junte os histogramas e calcule o percentil do total.',
        },
      },
      {
        title: 'Falha, defeito e tolerância',
        paragraphs: [
          'O livro separa duas palavras. Um defeito (fault) é uma peça que sai do normal: um disco morre, um processo trava. Uma falha (failure) é o sistema inteiro deixar de servir o usuário.',
          'Tolerância a falhas é impedir que um defeito vire falha. Exemplo: o disco morre, mas a réplica assume e ninguém percebe.',
          'Erro humano é a causa mais comum de pane. Por isso a manutenibilidade conta tanto quanto o hardware: bom painel, deploy reversível e ambiente de teste.',
        ],
      },
      {
        title: 'SLO e orçamento de erro',
        paragraphs: ['O SRE do Google transforma confiabilidade em acordo numérico:'],
        table: {
          headers: ['Termo', 'O que é', 'Exemplo'],
          rows: [
            ['SLI', 'O indicador medido.', '% de requisições abaixo de 300 ms.'],
            ['SLO', 'A meta para o indicador.', '99,9% das requisições abaixo de 300 ms em 30 dias.'],
            ['Orçamento de erro', 'O quanto pode falhar sem quebrar a meta.', '0,1% de 30 dias ≈ 43 minutos por mês.'],
          ],
        },
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 2 — Definindo requisitos não funcionais (p. 46–70). Percentis na p. 53.'],
            ['Apoio', 'Dean & Barroso — The Tail at Scale (CACM, 2013)', 'Por que a cauda domina sistemas com fan-out'],
            ['Grátis', 'Google — Site Reliability Engineering', 'sre.google/books — cap. 4, Service Level Objectives'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q2',
      question: 'A média de resposta é 100 ms e o p99 é 3 s. Uma página chama 50 serviços em paralelo e espera todos. Qual métrica explica a lentidão percebida?',
      options: [
        'O p99, porque com 50 chamadas a chance de pegar pelo menos uma lenta é de cerca de 40%.',
        'A média, porque 100 ms × 50 = 5 s.',
        'Nenhuma: com chamadas em paralelo o tempo é sempre o da mediana.',
      ],
      correctIndex: 0,
      explanation: '1 − 0,99⁵⁰ ≈ 0,39. Em paralelo, a página espera a chamada mais lenta. Por isso a cauda (p99) define a experiência.',
    },
  },
  {
    id: 'sd11-mod-03',
    number: '03',
    shortTitle: 'Por que os sistemas falham',
    title: 'Conceito 03 — Por que os sistemas falham',
    duration: '15 min',
    timestamp: 'Básico • 03/11',
    sourceLabel: 'Nível',
    lead: 'Num sistema distribuído, parte dele quebra enquanto o resto funciona. A rede atrasa, o relógio mente e o processo pausa. Você não sabe se o outro lado morreu ou só está lento.',
    quote: { text: 'A falha parcial é a regra. Projete para ela.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-03',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'O serviço de pagamentos chama o banco parceiro. Passam 5 segundos sem resposta.',
          'Três coisas podem ter acontecido. A requisição se perdeu. O parceiro processou e a resposta se perdeu. Ou o parceiro está lento e ainda vai responder.',
          'Do seu lado, os três casos parecem iguais. Se você tentar de novo, pode cobrar duas vezes. Se desistir, pode perder a venda.',
        ],
      },
      {
        title: 'As três fontes de incerteza',
        paragraphs: ['O capítulo 9 do DDIA chama isso de "problemas com sistemas distribuídos":'],
        table: {
          headers: ['Fonte', 'O que acontece', 'Consequência'],
          rows: [
            ['Rede não confiável', 'Pacotes se perdem, atrasam ou chegam fora de ordem.', 'Timeout não distingue "morto" de "lento".'],
            ['Relógio não confiável', 'Cada máquina tem seu relógio. O NTP corrige, mas pode pular para trás.', '"Último a gravar vence" pode apagar o dado mais novo.'],
            ['Pausa de processo', 'Coleta de lixo, VM suspensa ou disco lento param o processo por segundos.', 'Um líder pausado acorda achando que ainda manda.'],
          ],
        },
      },
      {
        title: 'As 8 falácias da computação distribuída',
        paragraphs: ['Lista clássica da Sun Microsystems. Cada item é uma suposição falsa que gera bug:'],
        bullets: [
          { text: '1. A rede é confiável.' },
          { text: '2. A latência é zero.' },
          { text: '3. A banda é infinita.' },
          { text: '4. A rede é segura.' },
          { text: '5. A topologia não muda.' },
          { text: '6. Existe um só administrador.' },
          { text: '7. O custo de transporte é zero.' },
          { text: '8. A rede é homogênea.' },
        ],
      },
      {
        title: 'Falha em cascata: como um problema pequeno derruba tudo',
        paragraphs: [
          'O banco fica lento. As requisições demoram e prendem as threads do serviço. Os clientes dão timeout e tentam de novo.',
          'Agora o banco recebe o dobro de carga. Fica mais lento. Mais timeouts, mais tentativas. Isso é uma tempestade de retentativas.',
          'Com 3 camadas e 3 tentativas em cada, uma requisição do usuário vira até 4 × 4 × 4 = 64 requisições no banco.',
        ],
        callout: {
          tone: 'danger',
          title: 'Retentar sem controle piora a pane',
          text: 'Só retente em uma camada. Use espera exponencial com jitter (atraso aleatório). Ponha limite de tentativas.',
        },
      },
      {
        title: 'Os padrões de estabilidade',
        paragraphs: ['Michael Nygard (Release It!) reuniu os padrões que contêm a falha:'],
        table: {
          headers: ['Padrão', 'O que faz', 'Exemplo'],
          rows: [
            ['Timeout', 'Desiste depois de um tempo máximo.', 'Chamada ao parceiro: 2 s, nunca "sem limite".'],
            ['Circuit breaker', 'Após N falhas, para de chamar por um tempo e falha rápido.', 'Parceiro fora: responde "tente mais tarde" sem esperar.'],
            ['Bulkhead (antepara)', 'Separa recursos para uma falha não afundar tudo.', 'Pool de conexões próprio para cada dependência.'],
            ['Backoff com jitter', 'Espaça as tentativas com atraso crescente e aleatório.', '100 ms, 200 ms, 400 ms… ± aleatório.'],
            ['Idempotência', 'Repetir a operação não muda o resultado.', 'Chave de idempotência no pagamento.'],
            ['Load shedding', 'Recusa parte da carga para servir o resto.', 'HTTP 503 quando a fila passa de um limite.'],
          ],
        },
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 9 — Problemas com sistemas distribuídos (p. 315)'],
            ['Apoio', 'Michael Nygard — Release It! (2ª ed.)', 'Padrões de estabilidade e antipadrões'],
            ['Grátis', 'Richard Cook — How Complex Systems Fail', '18 observações curtas sobre falhas'],
            ['Grátis', 'Google SRE — cap. 22, Addressing Cascading Failures', 'sre.google/books'],
            ['Grátis', 'Martin Kleppmann — Distributed Systems (Cambridge)', '8 aulas no YouTube + notas em PDF'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q3',
      question: 'Uma chamada ao serviço de estoque deu timeout. O que você pode concluir?',
      options: [
        'Nada certo: a requisição, o processamento ou a resposta podem ter falhado, ou o serviço está só lento.',
        'Que o serviço de estoque está fora do ar.',
        'Que a requisição não chegou, então é seguro repetir qualquer operação.',
      ],
      correctIndex: 0,
      explanation: 'Timeout é ausência de resposta, não prova de falha. Por isso operações repetidas precisam ser idempotentes.',
    },
  },

  // ─────────────────────────── INTERMEDIÁRIO ───────────────────────────
  {
    id: 'sd11-mod-04',
    number: '04',
    shortTitle: 'Entregar sem quebrar produção',
    title: 'Conceito 04 — Realizar entregas sem comprometer a produção',
    duration: '15 min',
    timestamp: 'Intermediário • 04/11',
    sourceLabel: 'Nível',
    lead: 'A maioria das panes começa com uma mudança. A defesa não é entregar menos. É entregar pedaços pequenos, expor a poucos usuários primeiro e ter um caminho de volta em minutos.',
    quote: { text: 'Entregas pequenas, expostas aos poucos, com volta rápida.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-04',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'Sexta, 18h. Um deploy com 3 semanas de mudanças vai para 100% dos servidores. O checkout quebra para quem usa cupom.',
          'Ninguém sabe qual das 140 mudanças causou o erro. Voltar a versão também quebra, porque o banco já tem uma coluna nova.',
          'Três erros juntos: lote grande, exposição total e mudança de banco sem volta.',
        ],
      },
      {
        title: 'Deploy não é release',
        paragraphs: [
          'Riccomini e Ryaboy (The Missing README, cap. 8) separam as fases: construir, liberar (release), implantar (deploy) e rodar.',
          'Deploy é colocar o código no servidor. Release é ligar a função para o usuário. Com feature flag (chave de função), você implanta desligado e liga depois, para 1% dos usuários.',
        ],
      },
      {
        title: 'As estratégias de implantação',
        paragraphs: ['Cada estratégia troca custo por segurança:'],
        table: {
          headers: ['Estratégia', 'Como funciona', 'Quando usar'],
          rows: [
            ['Rolling', 'Troca os servidores aos poucos, um grupo de cada vez.', 'Padrão em Kubernetes. Exige versões compatíveis rodando juntas.'],
            ['Blue-green', 'Sobe o ambiente novo inteiro ao lado e vira o tráfego de uma vez.', 'Volta instantânea. Custa o dobro de infraestrutura durante a troca.'],
            ['Canário', 'Manda 1–5% do tráfego para a versão nova e compara métricas.', 'Mudanças de risco. Precisa de métricas boas por versão.'],
            ['Feature flag', 'O código novo vai desligado. Liga por usuário, grupo ou %.', 'Separar deploy de release. Desligar sem novo deploy.'],
          ],
        },
      },
      {
        title: 'Banco de dados: expandir e depois contrair',
        paragraphs: [
          'Durante o rolling e o canário, a versão velha e a nova rodam ao mesmo tempo. As duas precisam ler e gravar o mesmo banco.',
          'O DDIA (cap. 5) chama isso de compatibilidade. Para trás: o código novo lê dado velho. Para frente: o código velho lê dado novo.',
        ],
        bullets: [
          { label: '1. Expandir', text: 'Adicione a coluna nova, aceitando nulo. Nada quebra.' },
          { label: '2. Gravar nas duas', text: 'O código novo grava na coluna velha e na nova.' },
          { label: '3. Migrar', text: 'Copie os dados antigos para a coluna nova, em lotes.' },
          { label: '4. Ler da nova', text: 'Troque a leitura. A volta ainda é possível.' },
          { label: '5. Contrair', text: 'Só depois de dias estável, remova a coluna velha.' },
        ],
        callout: {
          tone: 'warn',
          title: 'Armadilha',
          text: 'Renomear ou apagar coluna no mesmo deploy que muda o código impede a volta. Separe em entregas.',
        },
      },
      {
        title: 'Como medir se a entrega está saudável',
        paragraphs: ['O livro Accelerate (Forsgren, Humble e Kim) mostrou que times rápidos também são os mais estáveis. As métricas DORA:'],
        table: {
          headers: ['Métrica', 'Pergunta'],
          rows: [
            ['Frequência de deploy', 'Quantas vezes por dia/semana vamos para produção?'],
            ['Lead time de mudança', 'Quanto tempo do commit até produção?'],
            ['Taxa de falha de mudança', 'Que % dos deploys causa incidente ou volta?'],
            ['Tempo de recuperação', 'Quanto tempo para restaurar o serviço depois de uma falha?'],
          ],
        },
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', 'Riccomini & Ryaboy — The Missing README', 'Cap. 8 Delivering Software e cap. 9 Going On-Call'],
            ['Principal', DDIA, 'Cap. 5 — Codificação e evolução (p. 152)'],
            ['Apoio', 'Humble & Farley — Continuous Delivery (2010)', 'Pipeline de implantação'],
            ['Apoio', 'Forsgren, Humble & Kim — Accelerate (2018)', 'Métricas DORA'],
            ['Grátis', 'Google SRE — cap. 8 Release Engineering; SRE Workbook — cap. 16 Canarying Releases', 'sre.google/books'],
            ['Grátis', 'martinfowler.com', 'BlueGreenDeployment, CanaryRelease, Feature Toggles (Pete Hodgson)'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q4',
      question: 'Você precisa renomear a coluna "nome" para "nome_completo" sem parar o sistema. Qual a ordem segura?',
      options: [
        'Criar a coluna nova, gravar nas duas, copiar os dados, ler da nova e só depois apagar a velha.',
        'Renomear a coluna e fazer o deploy do código novo no mesmo minuto.',
        'Parar o sistema, renomear e subir de novo, porque não existe outro jeito.',
      ],
      correctIndex: 0,
      explanation: 'Expandir e contrair mantém versões velha e nova compatíveis. Assim rolling, canário e volta continuam possíveis.',
    },
  },
  {
    id: 'sd11-mod-05',
    number: '05',
    shortTitle: 'Escalar horizontalmente',
    title: 'Conceito 05 — Escalar horizontalmente, não verticalmente',
    duration: '15 min',
    timestamp: 'Intermediário • 05/11',
    sourceLabel: 'Nível',
    lead: 'Escalar verticalmente é trocar por uma máquina maior. Escalar horizontalmente é somar máquinas. Serviço sem estado escala somando cópias. Banco escala com réplicas para leitura e shards para escrita.',
    quote: { text: 'Serviço sem estado escala somando cópias. O dado é a parte difícil.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-05',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'Na Black Friday, sua loja recebe 10 vezes mais acessos. O servidor único está em 100% de CPU.',
          'Opção 1: trocar por uma máquina 4 vezes maior. Funciona hoje, mas tem teto, custa caro e ainda é um ponto único de falha.',
          'Opção 2: rodar 10 cópias do serviço atrás do balanceador. Funciona se o serviço não guardar estado. O banco continua sendo um só.',
        ],
      },
      {
        title: 'Vertical × horizontal',
        paragraphs: ['O DDIA (cap. 2, p. 64) chama as opções de memória compartilhada, disco compartilhado e sem compartilhamento (shared-nothing):'],
        table: {
          headers: ['', 'Vertical (scale up)', 'Horizontal (scale out)'],
          rows: [
            ['O que faz', 'Máquina maior: mais CPU, RAM, disco.', 'Mais máquinas iguais, cada uma com seu disco.'],
            ['Vantagem', 'Nada muda no código. Sem rede entre nós.', 'Sem teto prático. Tolera a perda de uma máquina.'],
            ['Custo', 'Cresce mais rápido que a capacidade no topo.', 'Complexidade: rede, consistência, operação.'],
            ['Limite', 'A maior máquina à venda.', 'O dado compartilhado (banco, sessão).'],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Não é dogma',
          text: 'Uma máquina grande resolve muitos sistemas por anos. Escale horizontalmente quando a carga, a disponibilidade ou a geografia exigirem.',
        },
      },
      {
        title: 'O cubo de escala (Scale Cube)',
        paragraphs: ['Abbott e Fisher (The Art of Scalability) descrevem três eixos:'],
        bullets: [
          { label: 'Eixo X — clonar', text: 'N cópias iguais atrás do balanceador. Resolve CPU de serviço sem estado.' },
          { label: 'Eixo Y — separar por função', text: 'Pedidos, pagamentos e catálogo viram serviços diferentes. Cada um escala sozinho.' },
          { label: 'Eixo Z — particionar o dado', text: 'Cada máquina cuida de uma fatia dos clientes (ex.: por id). É o sharding.' },
        ],
      },
      {
        title: 'Escalar o banco: réplicas e shards',
        paragraphs: ['O dado é a parte difícil. Duas técnicas resolvem problemas diferentes:'],
        table: {
          headers: ['Técnica', 'Resolve', 'Preço'],
          rows: [
            ['Replicação líder-seguidor (cap. 6)', 'Muitas leituras. Tolerância a falha.', 'Atraso de replicação: o usuário grava e não vê o próprio dado na réplica.'],
            ['Sharding (cap. 7)', 'Muitas escritas e dado maior que uma máquina.', 'Consulta entre shards fica cara. Escolher a chave errada cria shard quente.'],
            ['Cache', 'Leituras repetidas do mesmo dado.', 'Dado velho. Invalidação é difícil.'],
          ],
        },
        callout: {
          tone: 'warn',
          title: 'Armadilha: a chave de shard',
          text: 'Shard por data manda todas as escritas de hoje para o mesmo nó. Prefira uma chave com boa distribuição, como o id do cliente.',
        },
      },
      {
        title: 'Checklist antes de somar máquinas',
        paragraphs: ['Faça nesta ordem:'],
        bullets: [
          { label: '1', text: 'Meça onde está o gargalo: CPU, memória, disco ou banco?' },
          { label: '2', text: 'Tire o estado do serviço: sessão para Redis ou token, arquivos para armazenamento de objetos.' },
          { label: '3', text: 'Ponha o balanceador com health check.' },
          { label: '4', text: 'Leituras pesadas: cache e réplicas.' },
          { label: '5', text: 'Só então, se a escrita não cabe num nó: sharding.' },
        ],
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 2 (p. 64); cap. 6 Replicação (p. 184); cap. 7 Sharding (p. 232)'],
            ['Apoio', 'Abbott & Fisher — The Art of Scalability', 'O cubo de escala (eixos X, Y, Z)'],
            ['Apoio', 'Roberto Vitillo — Understanding Distributed Systems', 'Parte sobre escalabilidade'],
            ['Revisão', 'Trilha 3 deste curso', 'Caps. 01–03 — Escala de 0 a milhões'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q5',
      question: 'Você colocou 8 cópias do serviço. A CPU caiu, mas a página continua lenta e o banco está em 95%. Qual o próximo passo?',
      options: [
        'Reduzir a carga do banco: cache para leituras repetidas e réplicas de leitura. Sharding só se a escrita não couber.',
        'Subir mais 8 cópias do serviço.',
        'Trocar o balanceador por um mais rápido.',
      ],
      correctIndex: 0,
      explanation: 'O gargalo mudou para o dado. Mais cópias do serviço só mandam mais consultas para o mesmo banco.',
    },
  },
  {
    id: 'sd11-mod-06',
    number: '06',
    shortTitle: 'SQL ou NoSQL? Conte os JOINs',
    title: 'Conceito 06 — SQL ou NoSQL? Conte os JOINs',
    duration: '15 min',
    timestamp: 'Intermediário • 06/11',
    sourceLabel: 'Nível',
    lead: 'Não escolha o banco pela moda. Liste as consultas e conte os relacionamentos. Dado em árvore, lido inteiro de uma vez, combina com documento. Dado com muitos relacionamentos muitos-para-muitos combina com relacional.',
    quote: { text: 'O formato das consultas escolhe o modelo de dados.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-06',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'Um currículo no LinkedIn tem nome, cargos, escolas e contatos. A tela mostra tudo de uma vez. Num documento JSON, isso é uma leitura só.',
          'Agora o produto quer: "mostrar todos que estudaram na mesma escola" e "recomendar colegas da mesma empresa". Escola e empresa viraram entidades com relacionamentos.',
          'No modelo de documento, você faz o JOIN no código, com várias consultas. No relacional, é um JOIN no banco.',
        ],
      },
      {
        title: 'Os tipos de relacionamento',
        paragraphs: ['O DDIA (cap. 3, p. 73) usa este critério para comparar os modelos:'],
        table: {
          headers: ['Relacionamento', 'Exemplo', 'Modelo que combina'],
          rows: [
            ['Um-para-muitos, em árvore', 'Pedido → itens do pedido', 'Documento: tudo junto, uma leitura (localidade).'],
            ['Muitos-para-um', 'Muitas pessoas → uma cidade', 'Relacional: guarda o id, evita repetir o nome.'],
            ['Muitos-para-muitos', 'Alunos ↔ turmas, pessoas ↔ empresas', 'Relacional (ou grafo, se as ligações forem o foco).'],
          ],
        },
      },
      {
        title: 'Normalizar ou desnormalizar',
        paragraphs: [
          'Normalizar é guardar cada fato uma vez e apontar por id. Escrita simples, leitura com JOIN.',
          'Desnormalizar é copiar o dado onde ele é lido. Leitura rápida, escrita em vários lugares e risco de cópias divergentes.',
          'Bancos de documento como MongoDB e DynamoDB pedem que você modele pelos padrões de acesso. Alex DeBrie (The DynamoDB Book) mostra como: você desenha as consultas antes das tabelas.',
        ],
      },
      {
        title: 'O teste de contar os JOINs',
        paragraphs: ['Faça a lista das 10 consultas mais frequentes. Para cada uma, conte quantas entidades diferentes ela junta:'],
        bullets: [
          { label: '0 JOINs na maioria', text: 'Lê um agregado inteiro por chave (carrinho, perfil, configuração). Documento ou chave-valor serve bem.' },
          { label: '1–2 JOINs frequentes', text: 'Relacional resolve sem esforço. Documento exige cópia ou consultas extras.' },
          { label: 'JOINs variados e imprevisíveis', text: 'Relatórios, filtros livres, regras novas toda semana. Relacional, com SQL e índices.' },
          { label: 'Caminhos de vários saltos', text: '"Amigos de amigos que curtiram X". Considere banco de grafos.' },
        ],
        callout: {
          tone: 'ok',
          title: 'Os modelos estão convergindo',
          text: 'PostgreSQL e MySQL guardam JSON com índice. MongoDB tem $lookup (JOIN). Um banco relacional com colunas JSON cobre os dois casos em muitos sistemas.',
        },
      },
      {
        title: 'Schema na escrita × schema na leitura',
        paragraphs: ['"NoSQL não tem schema" é impreciso. O schema existe. Muda quem o confere:'],
        table: {
          headers: ['', 'Schema na escrita (relacional)', 'Schema na leitura (documento)'],
          rows: [
            ['Quem confere', 'O banco, ao gravar.', 'O código, ao ler.'],
            ['Mudar o formato', 'Migração (ALTER TABLE).', 'O código trata versões antigas e novas.'],
            ['Bom para', 'Dados com estrutura estável e regras fortes.', 'Dados heterogêneos ou de fontes externas.'],
          ],
        },
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 3 — Modelo de documentos versus modelo relacional (p. 73)'],
            ['Apoio', 'Sadalage & Fowler — NoSQL Distilled', 'Agregados e modelos NoSQL'],
            ['Apoio', 'Alex DeBrie — The DynamoDB Book', 'Modelagem por padrões de acesso'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q6',
      question: 'Um sistema escolar precisa de: notas por aluno, alunos por turma, turmas por professor e relatórios novos todo bimestre. Qual modelo combina melhor?',
      options: [
        'Relacional: há muitos relacionamentos muitos-para-muitos e consultas que mudam com frequência.',
        'Documento: cada aluno vira um JSON com tudo dentro, e os relatórios leem todos os documentos.',
        'Chave-valor: cada nota tem uma chave.',
      ],
      correctIndex: 0,
      explanation: 'Alunos ↔ turmas ↔ professores é muitos-para-muitos. Relatórios variados pedem JOIN e consulta flexível, que é o forte do SQL.',
    },
  },
  {
    id: 'sd11-mod-07',
    number: '07',
    shortTitle: 'Transações: o caixa eletrônico',
    title: 'Conceito 07 — Transações: o problema do caixa eletrônico',
    duration: '18 min',
    timestamp: 'Intermediário • 07/11',
    sourceLabel: 'Nível',
    lead: 'Dois saques ao mesmo tempo na mesma conta. Os dois leem o mesmo saldo e os dois liberam o dinheiro. A transação, com o nível de isolamento certo, impede isso.',
    quote: { text: 'Ler, calcular e gravar em passos separados perde dinheiro.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-07',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'A conta tem R$ 100. Você saca R$ 80 no caixa eletrônico. No mesmo segundo, alguém com o seu cartão clonado saca R$ 80 no app.',
          'Caixa: lê saldo = 100. App: lê saldo = 100. Caixa: 100 ≥ 80, grava 20. App: 100 ≥ 80, grava 20.',
          'Saíram R$ 160 de uma conta com R$ 100. O saldo final mostra R$ 20. Isso é uma atualização perdida (lost update).',
        ],
      },
      {
        title: 'ACID, no sentido que o livro dá',
        paragraphs: ['O DDIA (cap. 8, p. 256) explica que cada letra significa algo mais preciso do que o slogan:'],
        table: {
          headers: ['Letra', 'Significado real', 'No caixa eletrônico'],
          rows: [
            ['A — Atomicidade', 'Abortável: ou tudo grava, ou nada grava.', 'Debitou e caiu antes de soltar o dinheiro? Desfaz o débito.'],
            ['C — Consistência', 'Regra da aplicação (ex.: saldo ≥ 0). O banco ajuda, mas quem define é o código.', 'Saldo nunca negativo.'],
            ['I — Isolamento', 'Transações simultâneas não se atrapalham.', 'Os dois saques agem como se fossem em fila.'],
            ['D — Durabilidade', 'Depois do commit, o dado sobrevive a queda.', 'O débito não some se o servidor reiniciar.'],
          ],
        },
      },
      {
        title: 'Níveis de isolamento e o que cada um deixa passar',
        paragraphs: ['Isolamento total custa desempenho. Por isso os bancos oferecem níveis mais fracos. O padrão do PostgreSQL é read committed. O do MySQL (InnoDB) é repeatable read.'],
        table: {
          headers: ['Nível', 'Evita', 'Ainda permite'],
          rows: [
            ['Read committed', 'Ler dado não confirmado (dirty read).', 'Lost update, write skew.'],
            ['Snapshot isolation / repeatable read', 'Leituras que mudam no meio da transação.', 'Write skew. Lost update depende do banco.'],
            ['Serializable', 'Todas as anomalias: o resultado equivale a rodar uma de cada vez.', 'Nada, mas aborta mais transações e pode ser mais lento.'],
          ],
        },
      },
      {
        title: 'Três jeitos de corrigir o caixa eletrônico',
        paragraphs: ['Do mais simples ao mais geral:'],
        bullets: [
          { label: '1. Operação atômica', text: 'UPDATE contas SET saldo = saldo - 80 WHERE id = 1 AND saldo >= 80; — o banco lê e grava num passo só. Se nenhuma linha mudou, recuse o saque.' },
          { label: '2. Trava explícita', text: 'SELECT saldo FROM contas WHERE id = 1 FOR UPDATE; — o segundo saque espera o primeiro terminar.' },
          { label: '3. Isolamento serializable', text: 'O banco detecta o conflito e aborta uma das transações. O código precisa tentar de novo.' },
        ],
        callout: {
          tone: 'danger',
          title: 'Armadilha: write skew',
          text: 'Dois médicos de plantão. Cada um confere "há pelo menos 2 de plantão?" e sai. Os dois saem. Nenhum gravou na mesma linha, então trava de linha não ajuda. Só serializable ou travar o grupo resolve.',
        },
      },
      {
        title: 'E quando são dois bancos?',
        paragraphs: [
          'Transferir do Banco A para o Banco B envolve dois sistemas. O two-phase commit (2PC, p. 302) coordena os dois, mas trava tudo se o coordenador cair.',
          'Por isso sistemas entre empresas usam outro caminho. Pat Helland (Life beyond Distributed Transactions) descreve: cada lado faz sua transação local e troca mensagens idempotentes. O padrão saga desfaz com uma ação de compensação (ex.: estornar).',
        ],
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 8 — Transações (p. 254–312). Lost update p. 276; write skew p. 280; 2PC p. 302.'],
            ['Apoio', 'Jim Gray — The Transaction Concept: Virtues and Limitations (1981)', 'Origem do conceito'],
            ['Apoio', 'Berenson et al. — A Critique of ANSI SQL Isolation Levels (1995)', 'As anomalias, com precisão'],
            ['Apoio', 'Pat Helland — Life beyond Distributed Transactions', 'ACM Queue'],
            ['Grátis', 'Martin Kleppmann — Hermitage', 'github.com/ept/hermitage: testa o isolamento real de cada banco'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q7',
      question: 'O código faz: SELECT saldo; se saldo ≥ valor, UPDATE saldo = novo_valor. Roda em read committed. Qual o risco?',
      options: [
        'Lost update: dois saques leem o mesmo saldo e os dois gravam, liberando mais dinheiro que o disponível.',
        'Dirty read: um saque lê o saldo de outra conta.',
        'Nenhum, porque read committed impede qualquer conflito.',
      ],
      correctIndex: 0,
      explanation: 'Read committed não impede o ciclo ler-calcular-gravar concorrente. Use UPDATE atômico com condição, FOR UPDATE ou serializable.',
    },
  },

  // ───────────────────────────── AVANÇADO ─────────────────────────────
  {
    id: 'sd11-mod-08',
    number: '08',
    shortTitle: 'Índices aceleram leituras',
    title: 'Conceito 08 — Índices tornam as leituras mais rápidas',
    duration: '15 min',
    timestamp: 'Avançado • 08/11',
    sourceLabel: 'Nível',
    lead: 'Um índice é uma estrutura extra, ordenada pela coluna que você consulta. Ele troca uma varredura da tabela inteira por poucos saltos. O preço é pago em cada escrita.',
    quote: { text: 'Cada índice compra leitura rápida com escrita mais cara.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-08',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'A tabela pedidos tem 10 milhões de linhas. A consulta WHERE cliente_id = 42 demora 3 segundos.',
          'Sem índice, o banco lê as 10 milhões de linhas para achar as 30 do cliente. É como procurar um nome numa lista telefônica fora de ordem.',
          'Com um índice B-tree em cliente_id, o banco desce 3 ou 4 níveis da árvore e chega direto às 30 linhas. A consulta cai para milissegundos.',
        ],
      },
      {
        title: 'Como o índice B-tree encontra o dado',
        paragraphs: [
          'O índice guarda as chaves em ordem, em páginas de tamanho fixo. Cada página aponta para várias páginas filhas.',
          'O DDIA (cap. 4, p. 125) dá a conta: uma árvore com 4 níveis, páginas de 4 KB e 500 ponteiros por página guarda até 256 TB. Por isso quase toda busca faz 3 ou 4 leituras de página.',
        ],
        table: {
          headers: ['Linhas na tabela', 'Varredura completa', 'Busca no índice (fan-out 500)'],
          rows: [
            ['10 mil', '10 mil linhas', '2 níveis'],
            ['10 milhões', '10 milhões de linhas', '3 níveis'],
            ['10 bilhões', '10 bilhões de linhas', '4 níveis'],
          ],
        },
      },
      {
        title: 'Tipos de índice que você vai usar',
        paragraphs: ['O DDIA (cap. 4, p. 132–133) descreve as variações:'],
        bullets: [
          { label: 'Primário', text: 'Pela chave primária. Identifica a linha.' },
          { label: 'Secundário', text: 'Por outra coluna (cliente_id, e-mail). Pode ter valores repetidos.' },
          { label: 'Composto (multicoluna)', text: '(cliente_id, data). Serve para filtros que começam pela primeira coluna. Não serve para filtrar só por data.' },
          { label: 'De cobertura (covering)', text: 'Inclui as colunas que a consulta devolve. O banco responde só com o índice, sem ir à tabela.' },
          { label: 'Hash', text: 'Busca exata rápida. Não serve para intervalo (BETWEEN, >, ORDER BY).' },
        ],
      },
      {
        title: 'O preço do índice',
        paragraphs: [
          'Cada INSERT, UPDATE e DELETE atualiza a tabela e todos os índices dela. Uma tabela com 6 índices faz até 7 escritas por linha.',
          'Índices também ocupam disco e memória. Índice que nenhuma consulta usa é só custo.',
        ],
        callout: {
          tone: 'warn',
          title: 'Armadilha: índice que não é usado',
          text: 'WHERE LOWER(email) = ... não usa o índice em email. WHERE nome LIKE \'%silva\' também não. Confira sempre com EXPLAIN.',
        },
      },
      {
        title: 'Como decidir, passo a passo',
        paragraphs: ['Use o plano de execução, não o palpite:'],
        bullets: [
          { label: '1', text: 'Ache as consultas lentas (log de consultas lentas, pg_stat_statements).' },
          { label: '2', text: 'Rode EXPLAIN ANALYZE. Procure "Seq Scan" em tabela grande.' },
          { label: '3', text: 'Crie o índice nas colunas do WHERE e do JOIN, na ordem do filtro mais seletivo.' },
          { label: '4', text: 'Rode EXPLAIN ANALYZE de novo. Confirme "Index Scan".' },
          { label: '5', text: 'Revise de tempos em tempos e apague índices sem uso.' },
        ],
      },
      {
        title: 'Índices em banco particionado',
        paragraphs: ['Com sharding (cap. 7, p. 249), o índice secundário tem duas formas:'],
        table: {
          headers: ['Tipo', 'Leitura', 'Escrita'],
          rows: [
            ['Local (por shard)', 'Pergunta a todos os shards e junta (scatter/gather).', 'Simples: só o shard da linha.'],
            ['Global (particionado pelo termo)', 'Vai a um shard só.', 'Uma escrita pode tocar vários shards.'],
          ],
        },
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 4 — Índices multicoluna e secundários (p. 132–133); cap. 7 — Sharding e índices secundários (p. 249)'],
            ['Grátis', 'Markus Winand — Use The Index, Luke!', 'use-the-index-luke.com'],
            ['Grátis', 'Documentação do PostgreSQL', 'Capítulos Indexes e Using EXPLAIN'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q8',
      question: 'Existe um índice composto em (cliente_id, data). Qual consulta NÃO aproveita bem esse índice?',
      options: [
        'WHERE data = \'2026-12-01\'',
        'WHERE cliente_id = 42',
        'WHERE cliente_id = 42 AND data > \'2026-11-01\'',
      ],
      correctIndex: 0,
      explanation: 'O índice está ordenado primeiro por cliente_id. Filtrar só por data é como procurar um primeiro nome numa lista ordenada pelo sobrenome.',
    },
  },
  {
    id: 'sd11-mod-09',
    number: '09',
    shortTitle: 'Árvores LSM × árvores B',
    title: 'Conceito 09 — Árvores LSM versus árvores B',
    duration: '18 min',
    timestamp: 'Avançado • 09/11',
    sourceLabel: 'Nível',
    lead: 'São os dois motores de armazenamento por trás de quase todo banco. A B-tree atualiza páginas no lugar (PostgreSQL, MySQL). A LSM anexa em arquivos ordenados e junta depois (RocksDB, Cassandra).',
    quote: { text: 'LSM anexa e compacta. B-tree atualiza no lugar.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-09',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'Um sistema de telemetria recebe 200 mil leituras de sensores por segundo. Quase ninguém lê cada leitura. Os gráficos leem intervalos.',
          'Um banco B-tree precisa achar e reescrever uma página de 8 KB a cada linha. Um banco LSM junta as linhas na memória e grava em bloco, em sequência.',
          'Para essa carga, a LSM aguenta mais escrita no mesmo disco. Para um sistema de pedidos, com muita leitura por chave, a B-tree costuma ser mais previsível.',
        ],
      },
      {
        title: 'Como a LSM-tree grava',
        paragraphs: ['O DDIA (cap. 4, p. 118) chama de armazenamento estruturado em log:'],
        bullets: [
          { label: '1. WAL', text: 'Cada escrita vai primeiro para um log no disco, só anexando. Isso garante durabilidade.' },
          { label: '2. Memtable', text: 'A escrita entra numa estrutura ordenada na memória.' },
          { label: '3. Flush', text: 'Quando a memtable enche, ela vira um arquivo ordenado e imutável no disco: a SSTable.' },
          { label: '4. Leitura', text: 'Procura na memtable, depois nas SSTables da mais nova para a mais velha. Um filtro de Bloom pula arquivos que com certeza não têm a chave.' },
          { label: '5. Compactação', text: 'Em segundo plano, junta SSTables, descarta versões velhas e apagadas (tombstones).' },
        ],
      },
      {
        title: 'Como a B-tree grava',
        paragraphs: ['O DDIA (cap. 4, p. 125):'],
        bullets: [
          { label: '1. WAL', text: 'Também grava antes num log, para se recuperar de queda no meio da escrita.' },
          { label: '2. Descer a árvore', text: 'Acha a página folha onde a chave mora.' },
          { label: '3. Reescrever a página', text: 'Atualiza a página inteira no lugar, mesmo para mudar poucos bytes.' },
          { label: '4. Dividir', text: 'Se a página enche, ela se divide em duas e o pai ganha um ponteiro.' },
        ],
      },
      {
        title: 'A comparação',
        paragraphs: ['O DDIA (cap. 4, p. 129) compara as duas. Os números dependem da carga e do disco. Meça com a sua.'],
        table: {
          headers: ['Critério', 'LSM-tree', 'B-tree'],
          rows: [
            ['Escrita', 'Rápida: sequencial, em lote.', 'Mais lenta: página aleatória reescrita.'],
            ['Leitura por chave', 'Pode olhar vários arquivos (Bloom ajuda).', 'Previsível: 3–4 páginas.'],
            ['Amplificação de escrita', 'Compactação regrava o dado várias vezes.', 'WAL + página inteira por mudança.'],
            ['Espaço em disco', 'Compacta bem, pouca fragmentação.', 'Páginas com espaço livre e fragmentação.'],
            ['Latência', 'Picos quando a compactação disputa disco.', 'Mais estável.'],
            ['Exemplos', 'RocksDB, LevelDB, Cassandra, ScyllaDB, HBase', 'PostgreSQL, MySQL InnoDB, SQLite, SQL Server'],
          ],
        },
        callout: {
          tone: 'ok',
          title: 'Regra prática',
          text: 'Muita escrita, pouca leitura por chave → LSM. Leitura e escrita equilibradas, transações e consultas por intervalo → B-tree.',
        },
      },
      {
        title: 'Origem: os artigos clássicos',
        paragraphs: [
          'A B-tree vem de Bayer e McCreight (1972). A LSM-tree vem de O\'Neil e colegas (1996). O Bigtable do Google (2006) popularizou o par memtable + SSTable, que o LevelDB e o RocksDB herdaram.',
          'Alex Petrov (Database Internals, parte I) detalha as variações de cada uma.',
        ],
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 4 — Armazenamento estruturado em log (p. 118), Árvores B (p. 125), Comparando árvores B e LSM (p. 129)'],
            ['Apoio', 'Alex Petrov — Database Internals (2019)', 'Parte I — motores de armazenamento'],
            ['Apoio', 'Bayer & McCreight (1972); O\'Neil et al. (1996)', 'Artigos originais da B-tree e da LSM-tree'],
            ['Grátis', 'CMU 15-445 Database Systems (Andy Pavlo)', 'Aulas no YouTube sobre armazenamento e B+Tree'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q9',
      question: 'Por que uma leitura por chave pode ser mais cara numa LSM-tree do que numa B-tree?',
      options: [
        'Porque a chave pode estar na memtable ou em qualquer uma de várias SSTables, e a busca pode olhar vários arquivos.',
        'Porque a LSM-tree não mantém as chaves ordenadas.',
        'Porque a LSM-tree grava cada página no lugar, travando a leitura.',
      ],
      correctIndex: 0,
      explanation: 'Cada SSTable é ordenada, mas existem várias. A compactação reduz o número e o filtro de Bloom evita ler arquivos sem a chave.',
    },
  },
  {
    id: 'sd11-mod-10',
    number: '10',
    shortTitle: 'O banco certo para a pergunta',
    title: 'Conceito 10 — O banco de dados adequado para cada problema',
    duration: '15 min',
    timestamp: 'Avançado • 10/11',
    sourceLabel: 'Nível',
    lead: 'Cada tipo de pergunta pede um motor diferente: transação, análise, busca textual, grafo, série temporal, vetor. Comece com um banco geral. Some outro quando uma pergunta importante ficar lenta ou cara.',
    quote: { text: 'Comece com um banco. Some outro quando a pergunta exigir.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-10',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'Uma loja usa PostgreSQL. Funciona bem para pedidos. Aí chegam três pedidos do negócio.',
          '"Busca com erro de digitação: piza → pizza." "Painel com vendas por região dos últimos 3 anos, em 1 segundo." "Clientes que compraram também compraram…"',
          'O PostgreSQL faz as três, mas cada uma fica mais lenta ou mais difícil. Cada pergunta tem um motor feito para ela.',
        ],
      },
      {
        title: 'Operacional × analítico',
        paragraphs: ['O DDIA (cap. 1, p. 22) começa por esta divisão:'],
        table: {
          headers: ['', 'Operacional (OLTP)', 'Analítico (OLAP)'],
          rows: [
            ['Pergunta típica', '"Qual o pedido 123?"', '"Quanto vendemos por região em 2025?"'],
            ['Linhas por consulta', 'Poucas, por chave.', 'Milhões, poucas colunas.'],
            ['Armazenamento', 'Por linha (B-tree ou LSM).', 'Por coluna, comprimido (cap. 4, p. 135).'],
            ['Exemplos', 'PostgreSQL, MySQL, DynamoDB', 'ClickHouse, BigQuery, Snowflake, DuckDB'],
          ],
        },
      },
      {
        title: 'O mapa: pergunta → motor',
        paragraphs: ['Use esta tabela como ponto de partida:'],
        table: {
          headers: ['Pergunta', 'Tipo de motor', 'Estrutura por dentro', 'Exemplos'],
          rows: [
            ['Gravar e ler pedidos com transação', 'Relacional', 'B-tree, WAL', 'PostgreSQL, MySQL'],
            ['Ler um agregado por chave, em escala', 'Documento / chave-valor', 'LSM ou hash', 'DynamoDB, MongoDB, Cassandra'],
            ['Resposta em < 1 ms para dado quente', 'Cache em memória', 'Tabela hash', 'Redis, Memcached'],
            ['Buscar por texto, com relevância', 'Busca textual', 'Índice invertido (p. 145)', 'Elasticsearch, OpenSearch'],
            ['Somar milhões de linhas', 'Colunar / analítico', 'Armazenamento por coluna', 'ClickHouse, BigQuery, DuckDB'],
            ['Seguir ligações de vários saltos', 'Grafo', 'Lista de adjacência (cap. 3, p. 90)', 'Neo4j'],
            ['Métrica por tempo', 'Série temporal', 'Partição por tempo, compressão', 'TimescaleDB, InfluxDB'],
            ['Achar itens parecidos (IA)', 'Vetorial', 'Índice de vizinho mais próximo', 'pgvector, Qdrant'],
          ],
        },
      },
      {
        title: 'Vários bancos, um dado: como manter em sincronia',
        paragraphs: [
          'Com dois bancos, o mesmo dado mora em dois lugares. Gravar nos dois pelo código (dual write) gera divergência quando uma das escritas falha.',
          'O caminho que o DDIA recomenda (caps. 12 e 13): um banco é a fonte da verdade. Os outros são derivados, alimentados por um log de mudanças (CDC, change data capture). Ferramentas como Debezium leem o log do banco e publicam no Kafka.',
        ],
        callout: {
          tone: 'warn',
          title: 'Armadilha',
          text: 'Cada banco novo é mais um sistema para operar, monitorar, fazer backup e atualizar. O custo de operação costuma ser maior que o ganho de desempenho.',
        },
      },
      {
        title: 'Como decidir',
        paragraphs: ['Faça nesta ordem:'],
        bullets: [
          { label: '1', text: 'Escreva as 5 perguntas mais importantes do sistema.' },
          { label: '2', text: 'Teste cada uma no banco que você já tem, com volume real.' },
          { label: '3', text: 'Só para a pergunta que não atende: escolha o motor da tabela.' },
          { label: '4', text: 'Defina quem é a fonte da verdade e como o dado chega ao banco novo.' },
        ],
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 1 (p. 22); cap. 3 — grafos (p. 90), event sourcing e CQRS (p. 107); cap. 4 — análise (p. 135), texto completo (p. 145)'],
            ['Apoio', 'Stonebraker & Pavlo — What Goes Around Comes Around… And Around… (2024)', 'SIGMOD Record: 20 anos de modelos de dados'],
            ['Apoio', 'Perkins, Redmond & Wilson — Seven Databases in Seven Weeks (2ª ed.)', 'Um banco de cada família, na prática'],
            ['Grátis', 'Chris Riccomini — Materialized View', 'materializedview.io: newsletter sobre infraestrutura de dados'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q10',
      question: 'O painel "vendas por região nos últimos 3 anos" lê 400 milhões de linhas e usa 3 de 40 colunas. Que motor combina com essa pergunta?',
      options: [
        'Um banco colunar, que lê só as 3 colunas e comprime bem os valores repetidos.',
        'Um cache em memória com uma chave por venda.',
        'Um banco de grafos, porque região se liga a venda.',
      ],
      correctIndex: 0,
      explanation: 'Consulta analítica lê muitas linhas e poucas colunas. Armazenar por coluna evita ler as outras 37 e comprime bem.',
    },
  },
  {
    id: 'sd11-mod-11',
    number: '11',
    shortTitle: 'Como os serviços se comunicam',
    title: 'Conceito 11 — Como os serviços se comunicam',
    duration: '18 min',
    timestamp: 'Avançado • 11/11',
    sourceLabel: 'Nível',
    lead: 'Serviços conversam de dois jeitos. Síncrono: chama e espera a resposta (REST, gRPC). Assíncrono: deixa uma mensagem e segue (fila, eventos). Cada jeito tem um custo diferente.',
    quote: { text: 'Síncrono acopla a disponibilidade. Assíncrono exige idempotência.', author: 'Ideia-chave do módulo' },
    diagram: 'sd11-11',
    sections: [
      {
        title: 'O problema em um exemplo',
        paragraphs: [
          'Ao fechar um pedido, o serviço de pedidos chama em sequência: estoque, pagamento, nota fiscal e e-mail. Cada um tem 99,9% de disponibilidade.',
          'A cadeia toda tem 0,999⁵ ≈ 99,5%. São cerca de 3,6 horas fora do ar por mês, em vez de 43 minutos. E se o e-mail cair, ninguém consegue comprar.',
          'Nota fiscal e e-mail não precisam acontecer antes da resposta. Eles podem virar mensagens numa fila.',
        ],
      },
      {
        title: 'Síncrono × assíncrono',
        paragraphs: ['O DDIA (cap. 5, p. 168) chama isso de modos de fluxo de dados:'],
        table: {
          headers: ['', 'Síncrono (REST, gRPC)', 'Assíncrono (fila, log de eventos)'],
          rows: [
            ['Como funciona', 'Chama e espera a resposta.', 'Publica a mensagem e segue.'],
            ['Disponibilidade', 'Multiplica: se um cai, a cadeia cai.', 'A fila guarda a mensagem até o consumidor voltar.'],
            ['Latência para o usuário', 'Soma de todas as chamadas.', 'Só o trabalho essencial.'],
            ['Consistência', 'Resposta imediata e direta.', 'Eventual: o resultado aparece depois.'],
            ['Depuração', 'Fácil de seguir.', 'Precisa de rastreamento distribuído.'],
          ],
        },
      },
      {
        title: 'As formas de cada lado',
        paragraphs: ['As opções mais usadas:'],
        bullets: [
          { label: 'REST (HTTP + JSON)', text: 'Simples, universal. Bom para APIs públicas.' },
          { label: 'gRPC (HTTP/2 + Protocol Buffers)', text: 'Binário, contrato tipado, streaming. Bom entre serviços internos.' },
          { label: 'Fila de mensagens (RabbitMQ, SQS)', text: 'Cada mensagem vai para um consumidor e sai da fila. Bom para tarefas.' },
          { label: 'Log de eventos (Kafka)', text: 'Mensagens ficam guardadas e em ordem por partição. Vários consumidores leem no seu ritmo. Bom para eventos e CDC.' },
          { label: 'Execução durável (Temporal, p. 177)', text: 'O fluxo de vários passos é salvo a cada etapa. Se o processo cair, continua de onde parou.' },
        ],
      },
      {
        title: 'Entrega de mensagens: pelo menos uma vez',
        paragraphs: [
          'Filas e logs entregam "pelo menos uma vez" (at-least-once). Se o consumidor processa e cai antes de confirmar, a mensagem volta.',
          'Ou seja: o consumidor vai receber duplicadas. A defesa é a idempotência: processar a mesma mensagem duas vezes dá o mesmo resultado.',
        ],
        bullets: [
          { label: 'Chave de idempotência', text: 'Cada mensagem tem um id. O consumidor guarda os ids processados e ignora repetidos.' },
          { label: 'Outbox transacional', text: 'O serviço grava o pedido e a mensagem na mesma transação local. Outro processo publica a mensagem depois. Assim não existe pedido sem evento, nem evento sem pedido.' },
          { label: 'Saga', text: 'Um fluxo de várias etapas em serviços diferentes. Se uma falha, as anteriores rodam uma compensação (estorno, devolução ao estoque).' },
        ],
        callout: {
          tone: 'danger',
          title: 'Armadilha: dual write',
          text: 'Gravar no banco e depois publicar na fila, em dois passos, perde eventos quando o processo cai no meio. Use outbox ou CDC.',
        },
      },
      {
        title: 'Contratos que evoluem',
        paragraphs: [
          'Os serviços mudam em ritmos diferentes. O produtor novo e o consumidor velho rodam juntos (de novo, o conceito 04).',
          'Protocol Buffers e Avro (DDIA cap. 5, p. 160–162) ajudam com regras claras. Campo novo é opcional. Campo removido não tem o número reaproveitado.',
        ],
      },
      {
        title: 'Onde estudar',
        paragraphs: ['Leia na ordem. A primeira linha é a leitura principal.'],
        table: {
          headers: ['Tipo', 'Obra', 'Onde'],
          rows: [
            ['Principal', DDIA, 'Cap. 5 — Modos de fluxo de dados (p. 168): REST e RPC (p. 170), execução durável (p. 177), eventos (p. 180); cap. 12 — Processamento de fluxos (p. 436)'],
            ['Apoio', 'Sam Newman — Building Microservices (2ª ed., 2021)', 'Capítulos sobre estilos de comunicação'],
            ['Apoio', 'Hohpe & Woolf — Enterprise Integration Patterns', 'Catálogo grátis em enterpriseintegrationpatterns.com'],
            ['Grátis', 'Chris Richardson — microservices.io', 'Padrões Saga, Transactional Outbox, API Gateway'],
            ['Grátis', 'Martin Kleppmann — Making Sense of Stream Processing (2016)', 'E-book sobre logs e eventos'],
          ],
        },
      },
    ],
    quiz: {
      id: 'sd11-q11',
      question: 'O consumidor de "pagamento aprovado" envia o e-mail e cai antes de confirmar a mensagem. O que acontece e qual a defesa?',
      options: [
        'A mensagem é entregue de novo. O consumidor deve ser idempotente, guardando o id das mensagens já processadas.',
        'A mensagem se perde para sempre. A defesa é usar REST.',
        'A fila detecta o envio do e-mail e não entrega de novo.',
      ],
      correctIndex: 0,
      explanation: 'Entrega "pelo menos uma vez" significa duplicatas possíveis. A idempotência transforma a duplicata em operação sem efeito.',
    },
  },
];

// ─────────────────────────── Bibliografia ───────────────────────────

export interface SD11Reference {
  id: string;
  title: string;
  authors: string;
  year: string;
  kind: 'Livro' | 'Artigo' | 'Curso grátis' | 'Site grátis' | 'Newsletter';
  free: boolean;
  concepts: string[];
  note: string;
  url?: string;
}

export const SD11_REFERENCES: SD11Reference[] = [
  { id: 'ddia2', title: 'Designing Data-Intensive Applications, 2ª ed.', authors: 'Martin Kleppmann, Chris Riccomini', year: '2026', kind: 'Livro', free: false, concepts: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'], note: 'Livro-base da trilha. Em português: Projetando Aplicações com Uso Intensivo de Dados, 2ª ed., Novatec (ISBN 978-65-83913-06-7).', url: 'https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html' },
  { id: 'missing-readme', title: 'The Missing README', authors: 'Chris Riccomini, Dmitriy Ryaboy', year: '2021', kind: 'Livro', free: false, concepts: ['04'], note: 'Cap. 8 Delivering Software; cap. 9 Going On-Call; cap. 11 Creating Evolvable Architectures.', url: 'https://nostarch.com/missing-readme' },
  { id: 'kleppmann-cam', title: 'Distributed Systems (curso de Cambridge)', authors: 'Martin Kleppmann', year: '2020–', kind: 'Curso grátis', free: true, concepts: ['03', '05', '07'], note: '8 aulas no YouTube e notas em PDF (CC BY-SA): falhas, relógios, replicação, consenso, 2PC.', url: 'https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/materials.html' },
  { id: 'materialized-view', title: 'Materialized View', authors: 'Chris Riccomini', year: 'contínuo', kind: 'Newsletter', free: true, concepts: ['10'], note: 'Newsletter e podcast sobre infraestrutura de dados.', url: 'https://materializedview.io' },
  { id: 'hermitage', title: 'Hermitage', authors: 'Martin Kleppmann', year: '2014–', kind: 'Site grátis', free: true, concepts: ['07'], note: 'Testes que mostram quais anomalias cada banco deixa passar em cada nível de isolamento.', url: 'https://github.com/ept/hermitage' },
  { id: 'streams', title: 'Making Sense of Stream Processing', authors: 'Martin Kleppmann', year: '2016', kind: 'Livro', free: true, concepts: ['10', '11'], note: 'E-book curto sobre logs, eventos e CDC.' },
  { id: 'sre', title: 'Site Reliability Engineering + The Site Reliability Workbook', authors: 'Google (Beyer et al.)', year: '2016/2018', kind: 'Site grátis', free: true, concepts: ['02', '03', '04'], note: 'SLOs (cap. 4), Release Engineering (cap. 8), Cascading Failures (cap. 22); Workbook cap. 16 Canarying Releases.', url: 'https://sre.google/books/' },
  { id: 'tail', title: 'The Tail at Scale', authors: 'Jeffrey Dean, Luiz André Barroso', year: '2013', kind: 'Artigo', free: true, concepts: ['02'], note: 'Por que a latência da cauda domina sistemas com fan-out.' },
  { id: 'cook', title: 'How Complex Systems Fail', authors: 'Richard I. Cook', year: '1998', kind: 'Artigo', free: true, concepts: ['03'], note: '18 observações curtas. Leitura de 10 minutos.' },
  { id: 'release-it', title: 'Release It! (2ª ed.)', authors: 'Michael T. Nygard', year: '2018', kind: 'Livro', free: false, concepts: ['03', '04'], note: 'Padrões de estabilidade: timeout, circuit breaker, bulkhead.' },
  { id: 'cd', title: 'Continuous Delivery', authors: 'Jez Humble, David Farley', year: '2010', kind: 'Livro', free: false, concepts: ['04'], note: 'O pipeline de implantação.' },
  { id: 'accelerate', title: 'Accelerate', authors: 'Nicole Forsgren, Jez Humble, Gene Kim', year: '2018', kind: 'Livro', free: false, concepts: ['04'], note: 'As métricas DORA e a pesquisa por trás delas.' },
  { id: 'fowler', title: 'BlueGreenDeployment, CanaryRelease, Feature Toggles', authors: 'Martin Fowler, Danilo Sato, Pete Hodgson', year: '2010–2017', kind: 'Site grátis', free: true, concepts: ['04'], note: 'Artigos curtos com diagramas.', url: 'https://martinfowler.com' },
  { id: 'scale-cube', title: 'The Art of Scalability', authors: 'Martin L. Abbott, Michael T. Fisher', year: '2015 (2ª ed.)', kind: 'Livro', free: false, concepts: ['05'], note: 'O cubo de escala: eixos X, Y e Z.' },
  { id: 'vitillo', title: 'Understanding Distributed Systems', authors: 'Roberto Vitillo', year: '2022 (2ª ed.)', kind: 'Livro', free: false, concepts: ['03', '05', '11'], note: 'Introdução curta e prática a sistemas distribuídos.' },
  { id: 'nosql-distilled', title: 'NoSQL Distilled', authors: 'Pramod Sadalage, Martin Fowler', year: '2012', kind: 'Livro', free: false, concepts: ['06'], note: 'Agregados e as famílias NoSQL.' },
  { id: 'dynamodb-book', title: 'The DynamoDB Book', authors: 'Alex DeBrie', year: '2020', kind: 'Livro', free: false, concepts: ['06'], note: 'Modelar pelos padrões de acesso.' },
  { id: 'gray', title: 'The Transaction Concept: Virtues and Limitations', authors: 'Jim Gray', year: '1981', kind: 'Artigo', free: true, concepts: ['07'], note: 'O artigo que deu forma ao conceito de transação.' },
  { id: 'berenson', title: 'A Critique of ANSI SQL Isolation Levels', authors: 'Hal Berenson et al.', year: '1995', kind: 'Artigo', free: true, concepts: ['07'], note: 'Define com precisão as anomalias de isolamento.' },
  { id: 'helland', title: 'Life beyond Distributed Transactions', authors: 'Pat Helland', year: '2007 / 2016', kind: 'Artigo', free: true, concepts: ['07', '11'], note: 'Como sistemas grandes vivem sem transação distribuída.' },
  { id: 'luke', title: 'Use The Index, Luke!', authors: 'Markus Winand', year: 'contínuo', kind: 'Site grátis', free: true, concepts: ['08'], note: 'Índices em SQL, do básico ao plano de execução.', url: 'https://use-the-index-luke.com' },
  { id: 'pg-docs', title: 'PostgreSQL Documentation — Indexes, Using EXPLAIN', authors: 'PostgreSQL Global Development Group', year: 'atual', kind: 'Site grátis', free: true, concepts: ['08'], note: 'Referência oficial.', url: 'https://www.postgresql.org/docs/current/indexes.html' },
  { id: 'petrov', title: 'Database Internals', authors: 'Alex Petrov', year: '2019', kind: 'Livro', free: false, concepts: ['08', '09'], note: 'Parte I: B-trees, LSM e motores de armazenamento.' },
  { id: 'btree-paper', title: 'Organization and Maintenance of Large Ordered Indexes', authors: 'Rudolf Bayer, Edward McCreight', year: '1972', kind: 'Artigo', free: true, concepts: ['09'], note: 'Artigo original da B-tree.' },
  { id: 'lsm-paper', title: 'The Log-Structured Merge-Tree (LSM-Tree)', authors: 'Patrick O\'Neil et al.', year: '1996', kind: 'Artigo', free: true, concepts: ['09'], note: 'Artigo original da LSM-tree.' },
  { id: 'cmu', title: 'CMU 15-445/645 Database Systems', authors: 'Andy Pavlo', year: 'anual', kind: 'Curso grátis', free: true, concepts: ['08', '09', '10'], note: 'Aulas no YouTube: armazenamento, índices, transações.', url: 'https://15445.courses.cs.cmu.edu' },
  { id: 'wgaca', title: 'What Goes Around Comes Around… And Around…', authors: 'Michael Stonebraker, Andrew Pavlo', year: '2024', kind: 'Artigo', free: true, concepts: ['06', '10'], note: 'Balanço de 20 anos de modelos de dados.' },
  { id: 'seven-dbs', title: 'Seven Databases in Seven Weeks (2ª ed.)', authors: 'Luc Perkins, Eric Redmond, Jim Wilson', year: '2018', kind: 'Livro', free: false, concepts: ['10'], note: 'Um banco de cada família, na prática.' },
  { id: 'newman', title: 'Building Microservices (2ª ed.)', authors: 'Sam Newman', year: '2021', kind: 'Livro', free: false, concepts: ['11'], note: 'Estilos de comunicação entre serviços.' },
  { id: 'eip', title: 'Enterprise Integration Patterns', authors: 'Gregor Hohpe, Bobby Woolf', year: '2003', kind: 'Livro', free: false, concepts: ['11'], note: 'Catálogo de padrões de mensageria (catálogo grátis no site).', url: 'https://www.enterpriseintegrationpatterns.com' },
  { id: 'microservices-io', title: 'microservices.io', authors: 'Chris Richardson', year: 'contínuo', kind: 'Site grátis', free: true, concepts: ['11'], note: 'Saga, Transactional Outbox, API Gateway.', url: 'https://microservices.io' },
  { id: 'primer', title: 'The System Design Primer', authors: 'Donne Martin', year: 'contínuo', kind: 'Site grátis', free: true, concepts: ['01', '05'], note: 'Visão geral dos blocos de construção.', url: 'https://github.com/donnemartin/system-design-primer' },
  { id: 'fsa', title: 'Fundamentals of Software Architecture (2ª ed.)', authors: 'Mark Richards, Neal Ford', year: '2025', kind: 'Livro', free: false, concepts: ['01'], note: 'Estilos de arquitetura e características.' },
];
