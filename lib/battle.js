export function simulateBattle(char1, char2) {
  let h1 = char1.health;
  let h2 = char2.health;
  let turns = 0;

  let attacker = char1.speed >= char2.speed ? char1 : char2;
  let defender = char1.speed >= char2.speed ? char2 : char1;

  while (h1 > 0 && h2 > 0) {
    turns++;
    const damage = Math.max(1, attacker.attack - (defender.defense * 0.5));
    if (defender.id === char1.id) h1 -= damage;
    else h2 -= damage;
    if (h1 <= 0 || h2 <= 0) break;
    [attacker, defender] = [defender, attacker];
  }

  return { winner_id: h1 > 0 ? char1.id : char2.id, turns: turns };
}