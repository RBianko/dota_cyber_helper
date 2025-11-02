export const kDota2Events = [
  'game_state_changed',
  'match_state_changed',
  'match_detected',
  'daytime_changed',
  'clock_time_changed',
  'ward_purchase_cooldown_changed',
  'match_ended',
  'kill',
  'assist',
  'death',
  'cs',
  'xpm',
  'gpm',
  'gold',
  'hero_leveled_up',
  'hero_respawned',
  'hero_buyback_info_changed',
  'hero_boughtback',
  'hero_health_mana_info',
  'hero_status_effect_changed',
  'hero_attributes_skilled',
  'hero_ability_skilled',
  'hero_ability_used',
  'hero_ability_cooldown_changed',
  'hero_ability_changed',
  'hero_item_cooldown_changed',
  'hero_item_changed',
  'hero_item_used',
  'hero_item_consumed',
  'hero_item_charged',
  'match_info',
  'roster',
  'party',
  'error',
  'hero_pool',
  'me',
  'game',
];

export const kTimeConstants = {
  gameStart: 0,

  // RUNES
  runeSpawn: 120,
  timeBeforeRuneAnnounce: 15,

  // STACK
  creepsSpawn: 60,
  announceStackMaxTime: 1800,
  timeBeforeStackAnnounce: 10,

  // LOTUS
  lotusSpawn: 180,
  announceLotusMaxTime: 520,
  timeBeforeLotusAnnounce: 18,

  // ROSHAN
  timeBeforeRoshanRespawn: 20,
  roshanRespawnStart: 480,
  roshanRespawnEnd: 680,

  // FORTIFICATIONh
  fortificationCooldown: 300,

  // CATAPOULT
  announceCatapultMaxTime: 2100,
  catapultSpawn: 300,

  // MIND RUNES
  timeBeforeMindRuneAnnounce: 25,
  mindRuneSpawn: 420,

  // NEUTRAL TIERS
  t1Announce: 360,
  t2Announce: 720,
  t3Announce: 1080,
  t4Announce: 1440,
  t5Announce: 1800,
};

export const kAnnounceType = {
  rune: 'rune',
  lotus: 'lotus',
  stack: 'stack',
  catapult: 'catapult',
  mindRune: 'mindRune',
  roshan: 'roshan',
  t1: 't1',
  t2: 't2',
  t3: 't3',
  t4: 't4',
  t5: 't5',
};

export const kAnnounceText = {
  rune: 'runes',
  lotus: 'lotus',
  stack: 'stack',
  catapult: 'catapult',
  mindRune: 'mind rune',
  roshan: 'roshan',
  t1: 'tier 1 items',
  t2: 'tier 2 items',
  t3: 'tier 3 items',
  t4: 'tier 4 items',
  t5: 'tier 5 items',
};

export const kAnnounceKeyboardKey = {
  stack: 'numpad1',
  rune: 'numpad2',
  lotus: 'numpad3',
  catapult: 'numpad4',
  mindRune: 'numpad5',
  roshan: 'numpad6',
  t1: 'numpad7',
  t2: 'numpad7',
  t3: 'numpad7',
  t4: 'numpad7',
  t5: 'numpad7',
};