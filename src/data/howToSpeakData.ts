import type { CourseModule } from './courseData';

/*
 * Trilha 7 — Como Falar.
 * Fonte: transcrição "How To Speak", aula de Patrick Winston no MIT (MIT OpenCourseWare).
 * "Págs." indica as páginas do PDF da transcrição (16 páginas).
 * Texto próprio em PT-BR; citações traduzidas da transcrição.
 */

const AUTOR = 'Patrick Winston — How To Speak (MIT)';
const FONTE = 'Transcrição MIT OCW';

export const HTS_MODULES: CourseModule[] = [
  {
    id: 'hts-01',
    number: '01',
    shortTitle: 'A fórmula e como começar',
    title: 'A Fórmula da Comunicação e Como Começar uma Palestra',
    duration: '7 min',
    timestamp: 'págs. 1–2',
    sourceLabel: FONTE,
    lead: 'Falar bem depende muito mais do que você sabe e pratica do que de talento. E a primeira frase da palestra deve ser uma promessa, não uma piada.',
    quote: {
      text: 'Seu sucesso na vida vai depender muito da sua capacidade de falar, da sua capacidade de escrever e da qualidade das suas ideias, nessa ordem.',
      author: AUTOR,
    },
    sections: [
      {
        title: 'Q = f(C, P, t): conhecimento vence talento',
        paragraphs: [
          'Winston resume a qualidade da comunicação (Q) numa fórmula: ela depende do conhecimento (C), da prática com esse conhecimento (P) e do talento (t). Ele escreve o t pequeno de propósito: o talento pesa pouco.',
          'Exemplo dele: numa estação de esqui, viu a ginasta olímpica Mary Lou Retton na pista de iniciantes. Ela era uma atleta excepcional, mas ele esquiava melhor. Ele tinha o C e o P. Ela só tinha o t.',
        ],
        callout: {
          tone: 'ok',
          title: 'Consequência prática',
          text: 'Falar bem se aprende. Esta trilha entrega o C (técnicas). O P fica com você: ensaie cada técnica numa conversa real.',
        },
      },
      {
        title: 'A regra de engajamento: sem notebook, sem celular',
        paragraphs: [
          'Nós temos um só processador de linguagem. Quem lê e-mail durante a palestra não consegue ouvir. E pior: distrai quem está ao lado. Winston também confessa que um notebook aberto na plateia faz ele falar pior.',
          'Por isso ele pede, antes de começar, que todos fechem notebooks e celulares. Só começa quando todos fecharam.',
        ],
      },
      {
        title: 'Não comece com piada. Comece com uma promessa',
        paragraphs: [
          'No início, as pessoas ainda guardam o notebook e se acostumam com a sua voz. Elas não estão prontas para rir. A piada costuma cair no vazio.',
          'Comece com uma promessa de empoderamento: diga o que a plateia vai saber no fim que não sabia no começo. Essa promessa é o motivo de as pessoas estarem ali.',
        ],
        table: {
          headers: ['Abertura', 'Exemplo', 'Funciona?'],
          rows: [
            ['Piada', '"Um programador entra num bar..."', 'Não. A plateia ainda está se ajustando.'],
            ['Agradecimento', '"Obrigado pelo convite, é uma honra..."', 'Fraca. Gasta os primeiros segundos sem dizer nada.'],
            ['Promessa', '"Em 30 minutos, você vai saber cortar pela metade o tempo do deploy."', 'Sim. Diz o que a pessoa ganha ficando.'],
          ],
        },
      },
    ],
    quiz: {
      id: 'hts-q1',
      question: 'Segundo Winston, qual é a melhor forma de abrir uma palestra?',
      options: [
        'Com uma piada, para quebrar o gelo.',
        'Com uma promessa do que a plateia vai saber no fim que não sabia no começo.',
        'Agradecendo ao organizador e à plateia pela presença.',
      ],
      correctIndex: 1,
      explanation:
        'No começo a plateia ainda está se ajustando e a piada cai no vazio. A promessa de empoderamento diz por que vale a pena ficar.',
    },
  },
  {
    id: 'hts-02',
    number: '02',
    shortTitle: 'Quatro heurísticas',
    title: 'Quatro Heurísticas para Não Perder a Plateia',
    duration: '7 min',
    timestamp: 'págs. 2–3',
    sourceLabel: FONTE,
    lead: 'Em qualquer momento, cerca de 20% da plateia está distraída. Estas quatro técnicas trazem essas pessoas de volta e deixam sua ideia clara.',
    quote: {
      text: 'Em qualquer momento, uns 20% de vocês estarão desligados, não importa qual seja a aula.',
      author: AUTOR,
    },
    sections: [
      {
        title: '1. Circule o assunto',
        paragraphs: [
          'Diga a ideia principal três vezes, de jeitos diferentes: na abertura, no meio e no fim. Não é tratar a plateia como burra. É uma conta: se 20% está desligado a cada momento, falar três vezes aumenta muito a chance de todos ouvirem pelo menos uma vez.',
        ],
      },
      {
        title: '2. Construa uma cerca em volta da ideia',
        paragraphs: [
          'Mostre o que a sua ideia é e também o que ela não é. Assim ninguém confunde a sua ideia com a de outra pessoa.',
          'Exemplo técnico de Winston: "Meu algoritmo pode parecer o do Jones, mas o dele é exponencial e o meu é linear."',
        ],
      },
      {
        title: '3. Use pontuação verbal',
        paragraphs: [
          'Quem se distraiu precisa de um ponto para "subir de volta no ônibus". Dê esses pontos: mostre o roteiro, numere as partes e anuncie a troca ("Essa foi a ideia 2. Agora, a ideia 3.").',
        ],
      },
      {
        title: '4. Faça uma pergunta e espere',
        paragraphs: [
          'Uma pergunta acorda a plateia. Depois de perguntar, espere até 7 segundos em silêncio. Para quem fala, parece uma eternidade. Para a plateia, é o tempo normal de pensar.',
          'A pergunta precisa ter a dificuldade certa. Fácil demais: ninguém responde, por vergonha de dizer o óbvio. Difícil demais: ninguém tem o que dizer.',
        ],
        callout: {
          tone: 'warn',
          title: 'Armadilha comum',
          text: 'Perguntar e responder você mesmo depois de 2 segundos. A plateia aprende que não precisa pensar.',
        },
      },
      {
        title: 'O objetivo de fundo: monte o seu repertório',
        paragraphs: [
          'Winston quer provar que existe conhecimento sobre falar bem. Assista aos palestrantes que você admira e pergunte: por que funciona? Anote a técnica e use. Assim você cria o seu próprio estilo.',
          'Ele mesmo fez isso: assistiu duas vezes a uma aula de Seymour Papert. A primeira vez para o conteúdo, a segunda para o estilo.',
        ],
      },
    ],
    quiz: {
      id: 'hts-q2',
      question: 'Você fez uma pergunta à plateia. O que Winston recomenda fazer em seguida?',
      options: [
        'Responder logo, para não deixar silêncio.',
        'Esperar até cerca de 7 segundos por uma resposta.',
        'Trocar por uma pergunta mais fácil depois de 2 segundos.',
      ],
      correctIndex: 1,
      explanation:
        'Sete segundos parecem eternos para quem fala, mas são o tempo normal de espera. Responder logo ensina a plateia a não pensar.',
    },
  },
  {
    id: 'hts-03',
    number: '03',
    shortTitle: 'Hora, lugar, quadro e objetos',
    title: 'Hora, Lugar, Quadro e Objetos de Cena',
    duration: '9 min',
    timestamp: 'págs. 3–6',
    sourceLabel: FONTE,
    lead: 'A sala, a luz e a ferramenta mudam o resultado. Para ensinar, o quadro e os objetos de cena vencem os slides.',
    quote: {
      text: 'É extremamente difícil ver slides através de pálpebras fechadas.',
      author: AUTOR,
    },
    sections: [
      {
        title: 'Hora e lugar',
        paragraphs: [
          'Melhor horário: 11h. As pessoas já acordaram, ainda não voltaram a ter sono e não acabaram de comer.',
        ],
        bullets: [
          { label: 'Sala bem iluminada', text: 'Luz baixa diz ao corpo que é hora de dormir. Peça à equipe técnica para deixar as luzes acesas.' },
          { label: 'Conheça a sala antes', text: 'Visite o local antes, como um ladrão estuda o banco. Assim você descobre problemas a tempo de resolver.' },
          { label: 'Sala do tamanho certo', text: 'Não precisa lotar, mas deve ficar mais da metade cheia. Com 10 pessoas num auditório, todos se perguntam onde está o evento melhor.' },
        ],
      },
      {
        title: 'Quadro para ensinar, slides para expor',
        paragraphs: [
          'Winston usa o quadro quando o objetivo é informar e ensinar. Ele dá três motivos:',
        ],
        bullets: [
          { label: 'Gráfico', text: 'No quadro, desenhar é natural.' },
          { label: 'Velocidade', text: 'A velocidade de escrever é parecida com a velocidade de absorver uma ideia. Ninguém acompanha uma sequência rápida de slides.' },
          { label: 'Alvo para as mãos', text: 'Iniciantes não sabem o que fazer com as mãos e escondem no bolso ou nas costas, o que é ofensivo em algumas culturas. Com o quadro, você aponta para ele.' },
        ],
      },
      {
        title: 'Objetos de cena ficam na memória',
        paragraphs: [
          'Os dramaturgos sabem disso. Em Hedda Gabler, de Ibsen, um manuscrito e uma fogueira que cresce durante a peça fazem você esperar o momento em que o manuscrito vai para o fogo. É isso que Winston lembra da peça décadas depois.',
          'Exemplo de aula: para explicar para onde gira uma roda de bicicleta quando você empurra o eixo, Papert marcava um pedaço da roda com fita adesiva e pensava só nesse pedaço. A resposta fica óbvia. Outro exemplo: o professor Alan Lazarus soltou uma bola de aço presa ao teto encostada no nariz. A bola voltou e só tocou o nariz. A plateia viu que ele confiava na conservação de energia.',
        ],
      },
      {
        title: 'Por que funciona: espelhamento empático',
        paragraphs: [
          'Winston chama esta ideia de "visão da franja lunática" (palpite dele, não um fato comprovado): quando você vê alguém escrever no quadro ou mexer num objeto, os neurônios-espelho fazem você sentir a ação. Um slide ou uma foto não causam esse efeito.',
          'Nas pesquisas com alunos, o pedido se repete: mais giz, menos PowerPoint.',
        ],
        callout: {
          tone: 'ok',
          title: 'Para quem fala de software',
          text: 'O "objeto de cena" pode ser uma demo ao vivo, um terminal com um comando real ou um diagrama desenhado na hora. A plateia acompanha o gesto, não só o resultado.',
        },
      },
    ],
    quiz: {
      id: 'hts-q3',
      question: 'Por que Winston prefere o quadro aos slides quando o objetivo é ensinar?',
      options: [
        'Porque o quadro dispensa preparação.',
        'Porque a velocidade de escrever acompanha a velocidade de absorver, e o quadro é gráfico e dá destino às mãos.',
        'Porque slides são proibidos no MIT.',
      ],
      correctIndex: 1,
      explanation:
        'Os três motivos são: qualidade gráfica, velocidade parecida com a da absorção e um alvo para as mãos. Slides servem para expor ideias, não para ensiná-las.',
    },
  },
  {
    id: 'hts-04',
    number: '04',
    shortTitle: 'Os crimes dos slides',
    title: 'Os Crimes dos Slides e Como Corrigir Cada Um',
    duration: '9 min',
    timestamp: 'págs. 6–9',
    sourceLabel: FONTE,
    lead: 'Quase toda apresentação tem slides demais, com palavras demais. Cada palavra a mais tira a atenção de você.',
    quote: {
      text: 'Você tem slides demais, e eles têm palavras demais. Sempre é verdade.',
      author: AUTOR,
    },
    sections: [
      {
        title: 'Slide é tempero, não prato principal',
        paragraphs: [
          'O slide deve apoiar o que você diz. Se ele tem muito texto, a plateia lê e para de ouvir: temos um só processador de linguagem.',
          'Um aluno de Winston testou isso: metade do conteúdo no slide, metade falada. Os alunos lembraram melhor do que leram. Um deles reclamou: "Queria que você não tivesse falado tanto. Distraía."',
        ],
      },
      {
        title: 'Os crimes e as correções',
        paragraphs: [],
        table: {
          headers: ['Crime', 'O que acontece', 'Correção'],
          rows: [
            ['Palavras demais', 'A plateia lê em vez de ouvir.', 'Deixe só palavras-chave. O resto, você fala.'],
            ['Ler o slide', 'A plateia sabe ler e se irrita.', 'Fale o que não está escrito.'],
            ['Longe da tela', 'Efeito "partida de tênis": olhar vai e volta entre você e a tela.', 'Fique perto da imagem projetada.'],
            ['Fundo, logos, título e marcadores', 'Poluição visual que não diz nada.', 'Remova. O título, você diz em voz alta.'],
            ['Fonte pequena', 'Cabe texto demais.', 'Mínimo de 40 a 50 pontos.'],
            ['Laser pointer', 'Você vira de costas e perde o contato visual.', 'Coloque uma seta numerada no slide: "veja a seta 1".'],
            ['Apresentação pesada', 'Muito texto, pouco ar, poucas imagens.', 'Imprima tudo e espalhe na mesa. O peso aparece na hora.'],
          ],
        },
      },
      {
        title: 'A exceção: o hapax legomenon',
        paragraphs: [
          'Hapax legomenon é uma palavra que aparece uma vez só num texto. Winston usa o termo para o slide que você só pode usar uma vez por apresentação: aquele propositalmente impossível de entender, para mostrar que algo é complexo.',
          'Exemplo dele: um diagrama famoso sobre a complexidade de governar o Afeganistão. Ninguém entende, e esse é o ponto. Usar dois já é crime.',
        ],
      },
      {
        title: 'Sim, esses crimes acontecem',
        paragraphs: [
          'Winston mostra uma foto real: palestrante longe da tela, usando laser pointer, no slide 80, onde se lê "este é o primeiro de 10 slides de conclusão". Na plateia, o patrocinador lê e-mail e o copatrocinador estuda o cardápio do almoço.',
        ],
        callout: {
          tone: 'danger',
          title: 'Teste rápido antes de apresentar',
          text: 'Se você consegue fazer a palestra só lendo os slides, eles têm palavras demais.',
        },
      },
    ],
    quiz: {
      id: 'hts-q4',
      question: 'Você precisa destacar um ponto numa imagem do slide. O que Winston recomenda?',
      options: [
        'Usar um laser pointer para circular o ponto.',
        'Colocar uma seta numerada no slide e falar "veja a seta 1".',
        'Ler em voz alta a legenda que explica o ponto.',
      ],
      correctIndex: 1,
      explanation:
        'Com laser pointer você vira de costas e perde o contato com a plateia. A seta numerada aponta sem que você se vire.',
    },
  },
  {
    id: 'hts-05',
    number: '05',
    shortTitle: 'Informar e inspirar',
    title: 'Informar, Inspirar e Ensinar a Pensar',
    duration: '6 min',
    timestamp: 'págs. 9–10',
    sourceLabel: FONTE,
    lead: 'Para ensinar bem, faça a promessa no começo e mostre paixão pelo assunto. Para ensinar a pensar, dê histórias às pessoas.',
    quote: {
      text: 'Elas se inspiraram quando alguém mostrou paixão pelo que estava fazendo.',
      author: AUTOR,
    },
    sections: [
      {
        title: 'O que inspira as pessoas',
        paragraphs: [
          'Winston perguntou a calouros e a professores veteranos o que os inspirou. As respostas mudaram com a idade, mas uma se repetiu em todos.',
        ],
        table: {
          headers: ['Quem respondeu', 'O que inspirou'],
          rows: [
            ['Calouros', 'Um professor do ensino médio que disse: "você consegue".'],
            ['Professores veteranos', 'Alguém que ajudou a ver um problema de um jeito novo.'],
            ['Todos', 'Alguém que mostrou paixão pelo que fazia.'],
          ],
        },
      },
      {
        title: 'Promessa com paixão: um exemplo',
        paragraphs: [
          'Na aula sobre alocação de recursos, Winston mostra um programa que pinta o mapa dos EUA sem repetir cor entre estados vizinhos. A primeira versão levaria mais tempo que a vida do Sol para terminar. Depois de um pequeno ajuste, ela termina em segundos.',
          'Então ele promete: "Nos próximos 50 minutos, você vai entender esse ajuste." A promessa e o entusiasmo vêm juntos.',
        ],
      },
      {
        title: 'Como se ensina alguém a pensar?',
        paragraphs: [
          'Professores dizem que o mais importante é "ensinar a pensar". Quando você pergunta como, a resposta é um olhar vazio.',
          'A resposta de Winston: somos animais contadores de histórias. Começamos com contos de fadas e seguimos com casos em direito, administração e medicina. Para ensinar a pensar, dê às pessoas:',
        ],
        bullets: [
          { text: 'as histórias que elas precisam conhecer;' },
          { text: 'as perguntas que devem fazer sobre essas histórias;' },
          { text: 'formas de analisar e de juntar histórias;' },
          { text: 'formas de avaliar se uma história é confiável.' },
        ],
      },
    ],
    quiz: {
      id: 'hts-q5',
      question: 'Na pesquisa de Winston, o que inspirou pessoas de todas as idades?',
      options: [
        'Um professor que mostrava paixão pelo que fazia.',
        'Uma aula com muitos slides bem desenhados.',
        'Notas altas no começo do curso.',
      ],
      correctIndex: 0,
      explanation:
        'Calouros e veteranos citaram coisas diferentes, mas todos citaram alguém que mostrou paixão pelo próprio trabalho.',
    },
  },
  {
    id: 'hts-06',
    number: '06',
    shortTitle: 'Persuadir e ser lembrado',
    title: 'Persuadir: Banca, Palestra de Emprego e a Estrela de Winston',
    duration: '9 min',
    timestamp: 'págs. 10–13',
    sourceLabel: FONTE,
    lead: 'Numa palestra técnica, você tem 5 minutos para mostrar visão e algo feito. Para ser lembrado, sua ideia precisa das cinco pontas da estrela.',
    quote: {
      text: 'Suas ideias são como seus filhos. Você não quer que elas saiam pelo mundo em trapos.',
      author: AUTOR,
    },
    sections: [
      {
        title: 'Banca e defesa oral: situe e pratique',
        paragraphs: [
          'Quem reprova numa banca quase sempre falha em duas coisas: situar e praticar.',
        ],
        bullets: [
          { label: 'Situar', text: 'Coloque a pesquisa no contexto: o problema é estudado no mundo todo, ninguém avançou em 30 anos, e a solução teria impacto em muitas outras áreas.' },
          { label: 'Praticar com quem não conhece o trabalho', text: 'Colegas e orientador "alucinam" o conteúdo que falta, porque já sabem o que você faz. Ensaie com amigos de fora e peça: "se vocês não me fizerem chorar, deixo de considerar vocês meus amigos".' },
        ],
      },
      {
        title: 'Palestra de emprego: visão e algo feito, em 5 minutos',
        paragraphs: [
          'Winston perguntou a dois colegas da comissão científica da Marinha o que eles procuram num candidato. Resposta: visão e prova de que a pessoa já fez algo. Prazo para mostrar as duas coisas: 5 minutos.',
          'A visão tem duas partes: um problema que alguém considera importante e uma abordagem nova. "Algo feito" você mostra listando os passos até a solução. Não precisa ter feito todos.',
        ],
        table: {
          headers: ['Parte', 'O que dizer', 'Exemplo de Winston'],
          rows: [
            ['Visão: problema', 'Um problema que importa.', 'Entender a natureza da inteligência humana.'],
            ['Visão: abordagem', 'O que há de novo no seu jeito de atacar.', 'Perguntar o que nos diferencia de chimpanzés e neandertais.'],
            ['Passos', 'O que precisa ser feito para chegar lá.', 'Especificar o comportamento, listar restrições, implementar o sistema, demonstrar.'],
            ['Fechamento', 'Contribuições, espelhando os passos.', 'A lista do que foi feito de fato.'],
          ],
        },
      },
      {
        title: 'A estrela de Winston: cinco pontas com S',
        paragraphs: [
          'Ser ignorado é pior que ser famoso: "você se acostuma com a fama", disse Julia Child a Winston, mas ninguém se acostuma a ser ignorado. Para que a ideia seja reconhecida, ela precisa de cinco elementos. Em inglês, todos começam com S.',
          'O exemplo é a tese de doutorado do próprio Winston sobre aprender o conceito de arco. O trabalho ficou conhecido e só anos depois ele percebeu que, por acaso, tinha as cinco pontas.',
        ],
        table: {
          headers: ['Ponta', 'O que é', 'Na tese do arco'],
          rows: [
            ['Symbol (símbolo)', 'Uma imagem ligada ao trabalho.', 'O próprio arco.'],
            ['Slogan', 'Uma frase curta que serve de "alça".', '"One-shot learning" (aprender com um exemplo).'],
            ['Surprise (surpresa)', 'Algo que contraria o esperado.', 'Não precisa de um milhão de exemplos. Um basta.'],
            ['Salient idea (ideia saliente)', 'A ideia que se destaca. Não é "a mais importante", é a que aparece.', 'O "quase acerto" (near miss): não é arco, mas por pouco.'],
            ['Story (história)', 'Como você fez, como funciona, por que importa.', 'A narrativa da pesquisa.'],
          ],
        },
        callout: {
          tone: 'warn',
          title: 'Ideias boas demais',
          text: 'Algumas teses têm ideias boas demais e ninguém sabe qual é a principal. Escolha uma para ser a saliente.',
        },
      },
    ],
    quiz: {
      id: 'hts-q6',
      question: 'Numa palestra de emprego, em quanto tempo você precisa mostrar visão e algo feito?',
      options: ['Nos 30 segundos iniciais.', 'Em 5 minutos.', 'Até o fim da palestra, no slide de conclusões.'],
      correctIndex: 1,
      explanation:
        'Os avaliadores consultados por Winston responderam 5 minutos. Se até lá você não mostrou visão e trabalho feito, já perdeu.',
    },
  },
  {
    id: 'hts-07',
    number: '07',
    shortTitle: 'Como terminar',
    title: 'Como Terminar: o Último Slide e as Últimas Palavras',
    duration: '8 min',
    timestamp: 'págs. 13–16',
    sourceLabel: FONTE,
    lead: 'O último slide fica na tela durante as perguntas. Use-o para as suas contribuições. E a última frase não deve ser "obrigado".',
    quote: {
      text: 'Você não vai para o inferno se terminar dizendo obrigado, mas é um movimento fraco.',
      author: AUTOR,
    },
    sections: [
      {
        title: 'O último slide',
        paragraphs: [
          'O último slide pode ficar na tela por 20 minutos, enquanto a plateia pergunta e vai embora. Não desperdice esse espaço.',
        ],
        table: {
          headers: ['Último slide', 'Problema'],
          rows: [
            ['Lista de colaboradores', 'Divide o mérito por todos e sugere que ninguém fez algo grande. Coloque os colaboradores no primeiro slide.'],
            ['"Perguntas?"', 'O pior final. Ocupa a tela por muito tempo e não diz quem você é.'],
            ['Link do site / "Fim"', 'Ninguém anota. Desperdiça a oportunidade.'],
            ['"Conclusões"', 'Conclusões legítimas que ninguém liga. As pessoas querem saber o que você fez.'],
            ['"Contribuições"', 'Correto. Espelha os passos do começo e mostra o que você fez. Deixe a plateia ler.'],
          ],
        },
      },
      {
        title: 'As últimas palavras',
        paragraphs: [
          'No fim, você precisa avisar que acabou. Opções:',
        ],
        bullets: [
          { label: 'Piada', text: 'No fim funciona: a plateia já se acostumou com você. Doug Lenat sempre termina com uma piada, "e assim as pessoas acham que se divertiram o tempo todo".' },
          { label: '"Obrigado"', text: 'Fraco. Sugere que a plateia ficou só por educação. Quando os aplausos começarem, pode agradecer sem problema.' },
          { label: 'Bênção', text: 'Políticos terminam com uma bênção ("Deus abençoe vocês"). Bill Clinton aperta os lábios para não dizer obrigado.' },
          { label: 'Saudar a plateia', text: 'Diga o que você valorizou no lugar e nas pessoas: "Foi ótimo ver o que vocês fazem aqui. As perguntas me fizeram pensar. Quero voltar."' },
        ],
      },
      {
        title: 'Como Winston termina esta aula',
        paragraphs: [
          'Ele saúda a plateia: "Estou feliz por vocês estarem aqui. Vocês mostraram que entendem que a forma de apresentar e empacotar as ideias importa. E eu saúdo vocês por isso." E fecha: "Voltem e tragam seus amigos."',
          'Repare: ele usa as próprias técnicas. Promessa no começo, ideias numeradas, perguntas com espera, objetos de cena e fim com saudação.',
        ],
        callout: {
          tone: 'ok',
          title: 'Exercício',
          text: 'Pegue sua última apresentação. Troque o último slide por "Contribuições" e reescreva a frase final sem "obrigado".',
        },
      },
    ],
    quiz: {
      id: 'hts-q7',
      question: 'O que deve estar no último slide, segundo Winston?',
      options: [
        'A lista de colaboradores, para dar crédito à equipe.',
        'A palavra "Perguntas?" para abrir o debate.',
        'As suas contribuições.',
      ],
      correctIndex: 2,
      explanation:
        'O último slide fica na tela durante as perguntas. Colaboradores vão no primeiro slide. "Perguntas?" e "Conclusões" desperdiçam o espaço.',
    },
  },
];

/* Checklist prático: cada item aponta o módulo de origem. */
export interface HTSChecklistGroup {
  title: string;
  items: { id: string; text: string; moduleId: string }[];
}

export const HTS_CHECKLIST: HTSChecklistGroup[] = [
  {
    title: 'Antes do dia',
    items: [
      { id: 'c-sala', text: 'Visitei a sala (ou pedi fotos) e sei onde ficam tomada, tela e luz.', moduleId: 'hts-03' },
      { id: 'c-luz', text: 'Combinei com a equipe técnica: luzes acesas.', moduleId: 'hts-03' },
      { id: 'c-ensaio', text: 'Ensaiei com alguém que não conhece o meu trabalho.', moduleId: 'hts-06' },
      { id: 'c-mesa', text: 'Imprimi os slides e espalhei na mesa: há ar e imagens.', moduleId: 'hts-04' },
    ],
  },
  {
    title: 'Abertura',
    items: [
      { id: 'c-regra', text: 'Peço para fechar notebooks e celulares.', moduleId: 'hts-01' },
      { id: 'c-promessa', text: 'A primeira frase é uma promessa do que a plateia vai saber no fim.', moduleId: 'hts-01' },
      { id: 'c-colab', text: 'Os colaboradores estão no primeiro slide.', moduleId: 'hts-07' },
      { id: 'c-5min', text: 'Em 5 minutos mostro o problema, a abordagem nova e o que já fiz.', moduleId: 'hts-06' },
    ],
  },
  {
    title: 'Durante',
    items: [
      { id: 'c-ciclo', text: 'Repito a ideia principal três vezes, de jeitos diferentes.', moduleId: 'hts-02' },
      { id: 'c-cerca', text: 'Digo o que a minha ideia não é (a cerca).', moduleId: 'hts-02' },
      { id: 'c-pont', text: 'Numero as partes e anuncio cada troca.', moduleId: 'hts-02' },
      { id: 'c-pergunta', text: 'Tenho uma pergunta preparada e espero até 7 segundos.', moduleId: 'hts-02' },
      { id: 'c-prop', text: 'Uso pelo menos uma demo, desenho ao vivo ou objeto de cena.', moduleId: 'hts-03' },
    ],
  },
  {
    title: 'Slides',
    items: [
      { id: 'c-palavras', text: 'Não consigo dar a palestra só lendo os slides.', moduleId: 'hts-04' },
      { id: 'c-fonte', text: 'Nenhuma fonte abaixo de 40 pontos.', moduleId: 'hts-04' },
      { id: 'c-laser', text: 'Sem laser pointer: uso setas numeradas.', moduleId: 'hts-04' },
      { id: 'c-limpo', text: 'Sem fundo decorado, logos repetidos ou marcadores à toa.', moduleId: 'hts-04' },
    ],
  },
  {
    title: 'Fechamento',
    items: [
      { id: 'c-contrib', text: 'O último slide se chama "Contribuições".', moduleId: 'hts-07' },
      { id: 'c-final', text: 'A última frase não é "obrigado": é uma saudação, uma piada ou um convite.', moduleId: 'hts-07' },
    ],
  },
];

export const HTS_STAR_POINTS = [
  { key: 'symbol', label: 'Símbolo', hint: 'Que imagem a plateia vai ligar ao seu trabalho?', example: 'O arco.' },
  { key: 'slogan', label: 'Slogan', hint: 'Que frase curta serve de "alça" para a ideia?', example: '"One-shot learning".' },
  { key: 'surprise', label: 'Surpresa', hint: 'O que contraria o que a plateia espera?', example: 'Um exemplo basta; não precisa de um milhão.' },
  { key: 'salient', label: 'Ideia saliente', hint: 'Qual é a UMA ideia que se destaca?', example: 'O "quase acerto" (near miss).' },
  { key: 'story', label: 'História', hint: 'Como você fez, como funciona e por que importa?', example: 'Como a tese ensinou o arco a um programa.' },
] as const;
