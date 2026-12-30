// Robo Brawl — the game's pieces.
// Deck cards: 6 kinds. The printed deck has 42 cards (copy count is in the flavor line).
window.ASSETS = [
  { id: '001', type: 'card', name: 'Attack 1', category: 'Attack', cost: 0, atk: 1, def: 0,
    effect: 'Deal 1 damage to any other living robot.', flavor: '10 in the deck.', image: 'assets/images/cards/001-attack-1.jpg' },
  { id: '002', type: 'card', name: 'Attack 2', category: 'Attack', cost: 0, atk: 2, def: 0,
    effect: 'Deal 2 damage to any other living robot.', flavor: '8 in the deck.', image: 'assets/images/cards/002-attack-2.jpg' },
  { id: '003', type: 'card', name: 'Attack 3', category: 'Attack', cost: 0, atk: 3, def: 0,
    effect: 'Deal 3 damage to any other living robot.', flavor: '5 in the deck.', image: 'assets/images/cards/003-attack-3.jpg' },
  { id: '004', type: 'card', name: 'Repair 1', category: 'Repair', cost: 0, atk: 0, def: 0,
    effect: 'Heal 1 HP on yourself (not above your starting HP).', flavor: '6 in the deck.', image: 'assets/images/cards/004-repair-1.jpg' },
  { id: '005', type: 'card', name: 'Repair 2', category: 'Repair', cost: 0, atk: 0, def: 0,
    effect: 'Heal 2 HP on yourself (not above your starting HP).', flavor: '4 in the deck.', image: 'assets/images/cards/005-repair-2.jpg' },
  { id: '006', type: 'card', name: 'Block', category: 'Block', cost: 0, atk: 0, def: 0,
    effect: 'Play when attacked: cancel the attack, then immediately draw 1 card.', flavor: '9 in the deck.', image: 'assets/images/cards/006-block.jpg' },

  // Robot cards: 1 per player, dealt face down.
  { id: '101', type: 'token', name: 'Boom', category: 'Bot', hp: 3,
    effect: 'When scrapped, deals 2 damage to the robot that scrapped it.', image: 'assets/images/tokens/101-boom.jpg' },
  { id: '102', type: 'token', name: 'Wrench', category: 'Bot', hp: 3,
    effect: 'Your Repairs heal 1 extra.', image: 'assets/images/tokens/102-wrench.jpg' },
  { id: '103', type: 'token', name: 'Tank', category: 'Bot', hp: 4,
    effect: 'Attack 1 cards do nothing to you.', image: 'assets/images/tokens/103-tank.jpg' },
  { id: '104', type: 'token', name: 'Scavenger', category: 'Bot', hp: 4,
    effect: 'Whenever you take damage, draw 1 card.', image: 'assets/images/tokens/104-scavenger.jpg' },
  { id: '105', type: 'token', name: 'Bruiser', category: 'Bot', hp: 5,
    effect: 'Your Attacks do +1 damage.', image: 'assets/images/tokens/105-bruiser.jpg' },
  { id: '106', type: 'token', name: 'Juggernaut', category: 'Bot', hp: 5,
    effect: 'Once per game, ignore an attack aimed at you without playing a Block. (Mark the robot card.)', image: 'assets/images/tokens/106-juggernaut.jpg' },
];
