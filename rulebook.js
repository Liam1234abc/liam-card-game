// Robo Brawl rulebook — the gallery reads these keys and `npm test` checks them.
window.RULEBOOK = {
  // Branding — the page header and browser tab come from these three.
  title: 'Robo Brawl',
  mark: '⚙', // one emoji or symbol shown next to the title
  tagline: 'Fighter robots, every robot for itself',

  // The rules panel (also page one of the printout).
  theme: 'Fighter robots. Every robot for itself: 2-5 players, fast and chaotic.',
  howToPlay: 'Shuffle the 42-card deck and deal 3 cards to each player. Shuffle the 6 robot cards face down and deal 1 to each player; unused robots go back in the box. Each player controls one robot.',
  aTurn: 'Draw 1 card (hand goes from 3 to 4), then play 1 card: Attack N to hit any other living robot for N damage, Repair N to heal yourself (never above your starting HP), or discard 1 and pass. Block is the exception: when your robot is attacked you may play a Block to cancel the attack, then immediately draw 1 card.',
  winCondition: 'Last robot standing wins. A robot at 0 HP is scrapped and its player is out (their hand is discarded); if the last robots scrap at the same time, the game is a draw.',
  pieces: '6 robot cards (HP 3, 4, or 5, one power each), one 42-card deck (Attack 1 x10, Attack 2 x8, Attack 3 x5, Repair 1 x6, Repair 2 x4, Block x9), and a pencil to tick off HP.',
  // Number ranges per type — plain words on purpose. Tighten these when your skill drifts.
  ranges: 'Robot cards: HP 3-5. Attack cards: 1-3. Repair cards: 1-2. Block: no number.',

  // What each piece family is called in YOUR game — the gallery section headers.
  families: { card: 'Deck Cards', token: 'Robot Cards', tile: 'Arena Tiles' },
};
