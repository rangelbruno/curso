// Vila das Palavras — dados do jogo (vocabulário, mapa, personagens e missões).
// Script clássico: roda no navegador e no ambiente headless do Game-Anything.
(function (root) {
  // Vocabulário do slice "Vila e Fazenda".
  // Nível: Pre A1 (Cambridge Young Learners). PENDENTE: conferir cada palavra na lista oficial Starters/Movers.
  // tier: 1 = palavra curta e transparente; 2 = palavra mais difícil (golpe forte no combate).
  // say/sayPt: frase de contexto ao examinar o objeto no mundo.
  const words = [
    // Animais
    { id: 'cow', en: 'cow', pt: 'vaca', cat: 'animal', tier: 1, say: "It's a cow.", sayPt: 'É uma vaca.' },
    { id: 'pig', en: 'pig', pt: 'porco', cat: 'animal', tier: 1, say: "It's a pig.", sayPt: 'É um porco.' },
    { id: 'chicken', en: 'chicken', pt: 'galinha', cat: 'animal', tier: 2, say: "It's a chicken.", sayPt: 'É uma galinha.' },
    { id: 'sheep', en: 'sheep', pt: 'ovelha', cat: 'animal', tier: 2, say: "It's a sheep.", sayPt: 'É uma ovelha.' },
    { id: 'horse', en: 'horse', pt: 'cavalo', cat: 'animal', tier: 2, say: "It's a horse.", sayPt: 'É um cavalo.' },
    { id: 'duck', en: 'duck', pt: 'pato', cat: 'animal', tier: 1, say: "It's a duck.", sayPt: 'É um pato.' },
    { id: 'dog', en: 'dog', pt: 'cachorro', cat: 'animal', tier: 1, say: "It's a dog.", sayPt: 'É um cachorro.' },
    { id: 'cat', en: 'cat', pt: 'gato', cat: 'animal', tier: 1, say: "It's a cat.", sayPt: 'É um gato.' },
    // Comidas
    { id: 'apple', en: 'apple', pt: 'maçã', cat: 'food', tier: 1, say: "It's an apple.", sayPt: 'É uma maçã.' },
    { id: 'banana', en: 'banana', pt: 'banana', cat: 'food', tier: 1, say: "It's a banana.", sayPt: 'É uma banana.' },
    { id: 'orange', en: 'orange', pt: 'laranja', cat: 'food', tier: 2, say: "It's an orange.", sayPt: 'É uma laranja.' },
    { id: 'grapes', en: 'grapes', pt: 'uvas', cat: 'food', tier: 2, say: "They're grapes.", sayPt: 'São uvas.' },
    { id: 'bread', en: 'bread', pt: 'pão', cat: 'food', tier: 2, say: "It's bread.", sayPt: 'É pão.' },
    { id: 'milk', en: 'milk', pt: 'leite', cat: 'food', tier: 1, say: "It's milk.", sayPt: 'É leite.' },
    { id: 'egg', en: 'egg', pt: 'ovo', cat: 'food', tier: 1, say: "It's an egg.", sayPt: 'É um ovo.' },
    { id: 'cheese', en: 'cheese', pt: 'queijo', cat: 'food', tier: 2, say: "It's cheese.", sayPt: 'É queijo.' },
    { id: 'carrot', en: 'carrot', pt: 'cenoura', cat: 'food', tier: 2, say: "It's a carrot.", sayPt: 'É uma cenoura.' },
    { id: 'cake', en: 'cake', pt: 'bolo', cat: 'food', tier: 1, say: "It's a cake.", sayPt: 'É um bolo.' },
    // Cores
    { id: 'red', en: 'red', pt: 'vermelho', cat: 'color', tier: 1, say: 'This flower is red.', sayPt: 'Esta flor é vermelha.' },
    { id: 'yellow', en: 'yellow', pt: 'amarelo', cat: 'color', tier: 2, say: 'This flower is yellow.', sayPt: 'Esta flor é amarela.' },
    { id: 'blue', en: 'blue', pt: 'azul', cat: 'color', tier: 1, say: 'This flower is blue.', sayPt: 'Esta flor é azul.' },
    { id: 'pink', en: 'pink', pt: 'rosa', cat: 'color', tier: 1, say: 'This flower is pink.', sayPt: 'Esta flor é rosa.' },
    { id: 'white', en: 'white', pt: 'branco', cat: 'color', tier: 2, say: 'This flower is white.', sayPt: 'Esta flor é branca.' },
    // Números
    { id: 'one', en: 'one', pt: 'um', cat: 'number', tier: 1, say: 'One egg!', sayPt: 'Um ovo!' },
    { id: 'two', en: 'two', pt: 'dois', cat: 'number', tier: 1, say: 'Two eggs!', sayPt: 'Dois ovos!' },
    { id: 'three', en: 'three', pt: 'três', cat: 'number', tier: 2, say: 'Three eggs!', sayPt: 'Três ovos!' },
    // Lugares e coisas da vila
    { id: 'house', en: 'house', pt: 'casa', cat: 'place', tier: 1, say: "It's a house.", sayPt: 'É uma casa.' },
    { id: 'tree', en: 'tree', pt: 'árvore', cat: 'place', tier: 1, say: "It's a tree.", sayPt: 'É uma árvore.' },
    { id: 'flower', en: 'flower', pt: 'flor', cat: 'place', tier: 2, say: "It's a flower.", sayPt: 'É uma flor.' },
    { id: 'water', en: 'water', pt: 'água', cat: 'place', tier: 2, say: "It's water.", sayPt: 'É água.' },
  ];

  // Itens da mochila. word = palavra ensinada pelo item. heal = corações recuperados ao comer.
  const items = {
    apple: { word: 'apple', heal: 1 }, banana: { word: 'banana', heal: 1 }, orange: { word: 'orange', heal: 1 },
    grapes: { word: 'grapes', heal: 1 }, carrot: { word: 'carrot', heal: 1 }, milk: { word: 'milk', heal: 1 },
    bread: { word: 'bread', heal: 1 }, cheese: { word: 'cheese', heal: 1 }, cake: { word: 'cake', heal: 9 },
    egg: { word: 'egg' },
    'flower-red': { word: 'red', flower: true }, 'flower-yellow': { word: 'yellow', flower: true },
    'flower-blue': { word: 'blue', flower: true }, 'flower-pink': { word: 'pink', flower: true },
    'flower-white': { word: 'white', flower: true },
  };

  // Mapa 30 x 20. Legenda: T árvore (bloqueia) · . grama · , grama com detalhe · = caminho
  // ~ água (bloqueia) · s areia · # cerca (bloqueia) · f canteiro · c horta
  const map = [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T.......,..........,.........T',
    'T........T..........T........T',
    'T.,..............,...........T',
    'T............................T',
    'T...=........=.........=.....T',
    'T============================T',
    'T.,....,.....=....,..........T',
    'T......fffff.=...####.#####..T',
    'T......fffff.=...#........#..T',
    'T......fffff.=...#........#..T',
    'T......,.....=...#........#..T',
    'T.ssssss.....=...##########..T',
    'Ts~~~~~s.....================T',
    'Ts~~~~~s..T..=.....,.....,...T',
    'Ts~~~~~s.....=...............T',
    'T.sssss....,.=..T............T',
    'T............=.....ccc...ccc.T',
    'T..,.....T...=..........,....T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ];

  // Construções (bloqueiam a área). door = porta; ao examinar a casa do jogador abre o guarda-roupa.
  const buildings = [
    { id: 'home', x: 2, y: 1, w: 5, h: 4, door: [4, 4], roof: 'r', word: 'house' },
    { id: 'bakery', x: 11, y: 1, w: 5, h: 4, door: [13, 4], roof: 'o', word: 'house' },
    { id: 'barn', x: 21, y: 1, w: 6, h: 4, door: [23, 4], roof: 'R', word: 'house' },
  ];

  // Entidades fixas do mundo.
  // kind: npc · animal · pickup (some ao pegar) · tree (dá fruta) · flower · stall (comida da padaria)
  const entities = [
    { id: 'grandma', kind: 'npc', x: 7, y: 5, art: 'grandma' },
    { id: 'ana', kind: 'npc', x: 19, y: 7, art: 'farmer' },
    { id: 'ben', kind: 'npc', x: 12, y: 5, art: 'baker' },
    { id: 'lia', kind: 'npc', x: 9, y: 11, art: 'lia' },

    { id: 'dog', kind: 'animal', x: 2, y: 5, word: 'dog' },
    { id: 'cat', kind: 'animal', x: 10, y: 4, word: 'cat' },
    { id: 'horse', kind: 'animal', x: 18, y: 9, word: 'horse' },
    { id: 'cow', kind: 'animal', x: 19, y: 10, word: 'cow', gives: 'milk' },
    { id: 'chicken', kind: 'animal', x: 22, y: 10, word: 'chicken' },
    { id: 'sheep', kind: 'animal', x: 23, y: 9, word: 'sheep' },
    { id: 'pig', kind: 'animal', x: 25, y: 10, word: 'pig' },
    { id: 'duck', kind: 'animal', x: 4, y: 14, word: 'duck', swims: true },

    { id: 'egg1', kind: 'pickup', x: 18, y: 11, item: 'egg' },
    { id: 'egg2', kind: 'pickup', x: 23, y: 11, item: 'egg' },
    { id: 'egg3', kind: 'pickup', x: 25, y: 9, item: 'egg' },

    { id: 'tree-apple', kind: 'tree', x: 19, y: 15, item: 'apple', word: 'apple' },
    { id: 'tree-orange', kind: 'tree', x: 21, y: 15, item: 'orange', word: 'orange' },
    { id: 'tree-banana', kind: 'tree', x: 23, y: 15, item: 'banana', word: 'banana' },
    { id: 'vine-grapes', kind: 'tree', x: 25, y: 15, item: 'grapes', word: 'grapes' },
    { id: 'carrots', kind: 'tree', x: 20, y: 17, item: 'carrot', word: 'carrot', crop: true },

    { id: 'flower-red', kind: 'flower', x: 7, y: 8, item: 'flower-red', word: 'red', color: 'r' },
    { id: 'flower-yellow', kind: 'flower', x: 9, y: 8, item: 'flower-yellow', word: 'yellow', color: 'y' },
    { id: 'flower-blue', kind: 'flower', x: 11, y: 8, item: 'flower-blue', word: 'blue', color: 'b' },
    { id: 'flower-pink', kind: 'flower', x: 8, y: 10, item: 'flower-pink', word: 'pink', color: 'p' },
    { id: 'flower-white', kind: 'flower', x: 10, y: 10, item: 'flower-white', word: 'white', color: 'w' },

    { id: 'stall-bread', kind: 'stall', x: 10, y: 5, item: 'bread', word: 'bread' },
    { id: 'stall-cheese', kind: 'stall', x: 16, y: 5, item: 'cheese', word: 'cheese' },
  ];

  // Bagunças: andam perto do ponto inicial e voltam depois de derrotadas.
  const messies = [
    { id: 'm1', x: 5, y: 9 },
    { id: 'm2', x: 16, y: 11 },
    { id: 'm3', x: 11, y: 16 },
    { id: 'm4', x: 26, y: 13 },
  ];
  const boss = { id: 'boss', x: 23, y: 5 };
  const home = { x: 4, y: 5 };

  // Falas. Toda fala tem EN e PT (texto bilíngue sempre). {name} = apelido do jogador.
  const L = (en, pt) => ({ en, pt });
  const talk = {
    grandma: {
      intro: [
        L("Hello, {name}! I'm Grandma Rosa.", 'Olá, {name}! Eu sou a Vovó Rosa.'),
        L('Oh no! The Messies are making a mess in the village!', 'Ah, não! As Bagunças estão bagunçando a vila!'),
        L('Messies are afraid of English words.', 'As Bagunças têm medo de palavras em inglês.'),
        L('Look around. Touch things to learn their names.', 'Olhe em volta. Toque nas coisas para aprender os nomes.'),
        L('Find three new words. Then come back to me.', 'Encontre três palavras novas. Depois volte aqui.'),
      ],
      q1wait: [L('Find three new words, please.', 'Encontre três palavras novas, por favor.')],
      q1done: [
        L('Great job! You know three words!', 'Muito bem! Você já sabe três palavras!'),
        L('If you see a Messy, listen to the word and pick the right picture.', 'Se encontrar uma Bagunça, ouça a palavra e escolha a figura certa.'),
        L('Now go to the farm. Ana needs help.', 'Agora vá até a fazenda. A Ana precisa de ajuda.'),
      ],
      q2wait: [L('Ana is at the farm. Go and help her!', 'A Ana está na fazenda. Vá ajudar!')],
      q34wait: [L('Ben and Lia need help too!', 'O Ben e a Lia também precisam de ajuda!')],
      q5start: [
        L('You helped everyone! Thank you!', 'Você ajudou todo mundo! Obrigada!'),
        L('But look! The Big Messy is at the barn!', 'Mas olhe! A Bagunçona está no celeiro!'),
        L('Use all your words. You can do it!', 'Use todas as suas palavras. Você consegue!'),
      ],
      q5wait: [L('The Big Messy is at the barn. Be brave!', 'A Bagunçona está no celeiro. Coragem!')],
      done: [L('The village is clean. You are a hero!', 'A vila está limpa. Você é um herói!')],
      rest: [L('Rest a little. Your hearts are full now.', 'Descanse um pouco. Seus corações estão cheios.')],
    },
    ana: {
      locked: [L("Hello! I'm busy now. Talk to Grandma Rosa.", 'Olá! Estou ocupada agora. Fale com a Vovó Rosa.')],
      start: [
        L("Hi! I'm Ana. My chickens have eggs.", 'Oi! Eu sou a Ana. Minhas galinhas botaram ovos.'),
        L('Can you find three eggs on the farm?', 'Você pode encontrar três ovos na fazenda?'),
      ],
      wait: [L('Find three eggs, please. They are near the animals.', 'Encontre três ovos, por favor. Eles estão perto dos animais.')],
      ask: [L('You have eggs! How many eggs do you have?', 'Você tem ovos! Quantos ovos você tem?')],
      right: [L('Yes! Three eggs! Thank you!', 'Isso! Três ovos! Obrigada!'), L('Here is a straw hat for you.', 'Aqui está um chapéu de palha para você.')],
      wrong: [L('Hmm… Count again: one, two, three.', 'Hum… Conte de novo: um, dois, três.')],
      done: [L('Thank you for the eggs! Ben and Lia need help too.', 'Obrigada pelos ovos! O Ben e a Lia também precisam de ajuda.')],
    },
    ben: {
      locked: [L('Hello! Help Ana at the farm first.', 'Olá! Primeiro ajude a Ana na fazenda.')],
      start: [
        L("Hello! I'm Ben, the baker.", 'Olá! Eu sou o Ben, o padeiro.'),
        L('I want to make a cake for the party.', 'Quero fazer um bolo para a festa.'),
        L('I need milk and an apple.', 'Preciso de leite e de uma maçã.'),
        L('The cow gives milk. Apples are in the orchard.', 'A vaca dá leite. As maçãs ficam no pomar.'),
      ],
      ask: [L('What do you have for me?', 'O que você tem para mim?')],
      need: L('I need {list}.', 'Preciso de {listPt}.'),
      thanks: L('{word}! Thank you!', '{wordPt}! Obrigado!'),
      wrong: L("That's {word}. I need {list}.", 'Isso é {wordPt}. Preciso de {listPt}.'),
      reward: [L('Here is a cake for you! Yum!', 'Aqui está um bolo para você! Hum!'), L('And a baker hat!', 'E um chapéu de padeiro!')],
      done: [L('Thank you! The cake is delicious.', 'Obrigado! O bolo está delicioso.')],
    },
    lia: {
      locked: [L('Hi! Help Ana at the farm first.', 'Oi! Primeiro ajude a Ana na fazenda.')],
      start: [
        L("Hi! I'm Lia. I love flowers!", 'Oi! Eu sou a Lia. Eu amo flores!'),
        L('Please bring me a red flower and a yellow flower.', 'Por favor, me traga uma flor vermelha e uma flor amarela.'),
      ],
      ask: [L('Do you have my flowers?', 'Você tem as minhas flores?')],
      need: L('I need {list}.', 'Preciso de {listPt}.'),
      thanks: L('{word}! Beautiful!', '{wordPt}! Que linda!'),
      wrong: L("That's {word}. I need {list}.", 'Isso é {wordPt}. Preciso de {listPt}.'),
      reward: [L('Thank you! Here is a flower crown!', 'Obrigada! Aqui está uma coroa de flores!')],
      done: [L('The flowers are perfect for the party!', 'As flores estão perfeitas para a festa!')],
    },
  };

  // Como o NPC fala de cada item quando pede ou recusa (com artigo correto).
  const phrase = {
    milk: L('milk', 'leite'), apple: L('an apple', 'uma maçã'), egg: L('an egg', 'um ovo'),
    orange: L('an orange', 'uma laranja'), banana: L('a banana', 'uma banana'), grapes: L('grapes', 'uvas'),
    carrot: L('a carrot', 'uma cenoura'), bread: L('bread', 'pão'), cheese: L('cheese', 'queijo'), cake: L('a cake', 'um bolo'),
    'flower-red': L('a red flower', 'uma flor vermelha'), 'flower-yellow': L('a yellow flower', 'uma flor amarela'),
    'flower-blue': L('a blue flower', 'uma flor azul'), 'flower-pink': L('a pink flower', 'uma flor rosa'),
    'flower-white': L('a white flower', 'uma flor branca'),
  };

  // Missões. needs = itens que o NPC pede (entrega um por vez, escolhendo na mochila).
  const quests = [
    { id: 'q1', npc: 'grandma', title: L('Hello, village!', 'Olá, vila!'), goal: L('Learn 3 words', 'Aprenda 3 palavras'), xp: 30 },
    { id: 'q2', npc: 'ana', title: L('Three eggs', 'Três ovos'), goal: L('Find 3 eggs for Ana', 'Encontre 3 ovos para a Ana'), xp: 40, reward: 'hat-straw', after: ['q1'] },
    { id: 'q3', npc: 'ben', title: L('A cake for the party', 'Um bolo para a festa'), goal: L('Bring milk and an apple to Ben', 'Leve leite e uma maçã para o Ben'), xp: 40, needs: ['milk', 'apple'], reward: 'hat-baker', after: ['q2'] },
    { id: 'q4', npc: 'lia', title: L('Party colors', 'Cores da festa'), goal: L('Bring a red and a yellow flower to Lia', 'Leve uma flor vermelha e uma amarela para a Lia'), xp: 40, needs: ['flower-red', 'flower-yellow'], reward: 'hat-flowers', after: ['q2'] },
    { id: 'q5', npc: 'grandma', title: L('The Big Messy', 'A Bagunçona'), goal: L('Beat the Big Messy at the barn', 'Vença a Bagunçona no celeiro'), xp: 100, reward: 'hat-crown', after: ['q3', 'q4'] },
  ];

  const hats = [
    { id: 'none', name: L('No hat', 'Sem chapéu') },
    { id: 'hat-straw', name: L('Straw hat', 'Chapéu de palha') },
    { id: 'hat-baker', name: L('Baker hat', 'Chapéu de padeiro') },
    { id: 'hat-flowers', name: L('Flower crown', 'Coroa de flores') },
    { id: 'hat-crown', name: L('Gold crown', 'Coroa de ouro') },
  ];

  // Aparência do personagem (cores em pixel art).
  const looks = {
    skin: [['#f6d2b0', '#d9a882'], ['#e0aa7e', '#b98059'], ['#b9774c', '#8e5534'], ['#7a4a2c', '#5a331d']],
    hair: [['#3a2418', '#24150d'], ['#8a4f2a', '#62351a'], ['#e8b84a', '#b88a2a'], ['#d0603a', '#9a3f22'], ['#2e2a3a', '#1a1724']],
    shirt: [['#d9473f', '#9b2c32'], ['#5aa0e0', '#33609e'], ['#4f9a45', '#2f6a3a'], ['#f7d046', '#c9962a'], ['#8a5aa8', '#5e3a7a'], ['#f08a32', '#b85a1e']],
  };

  // Revisão espaçada (sistema Leitner): caixa 0 = palavra nova, 5 = dominada.
  // Intervalo em dias até a próxima revisão, por caixa.
  const leitnerDays = [0, 0, 1, 2, 4, 7];
  // XP acumulado para cada nível (índice = nível - 1).
  const levels = [0, 40, 100, 180, 280, 400, 550, 720, 900, 1100];

  root.GAME_DATA = { words, items, map, buildings, entities, messies, boss, home, talk, phrase, quests, hats, looks, leitnerDays, levels };
})(typeof window !== 'undefined' ? window : globalThis);
