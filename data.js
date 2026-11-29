// ─────────────────────────────────────────────────────────────
// Игровые данные: классы, навыки, заклинания, оружие, враги, уровни.
// Все числа баланса — здесь.
// ─────────────────────────────────────────────────────────────
import { RARITY, RARITY_ORDER } from './config.js';

// ───────────── Классы ─────────────
export const CLASSES = {
  thief: {
    id: 'thief', name: 'Вор', color: 0xb69cff, acc: 'scarf', accColor: 0xff5d8f,
    hp: 80, speed: 235, jump: 565, doubleJump: true, crit: 0.2, start: 'dagger',
    desc: 'Быстрый и ловкий. Только кинжалы. Двойной прыжок, шанс крита, удар в спину.',
    skills: ['dash', 'knives'],
    bars: { hp: 0.35, spd: 0.95, dmg: 0.5 },
  },
  berserker: {
    id: 'berserker', name: 'Берсерк', color: 0xff8a65, acc: 'horns', accColor: 0xe8e0d0,
    hp: 170, speed: 195, jump: 540, doubleJump: false, crit: 0, start: 'greatsword',
    desc: 'Огромный меч и много здоровья. Чем меньше HP, тем сильнее удары.',
    skills: ['whirl', 'rage'],
    bars: { hp: 1, spd: 0.4, dmg: 1 },
  },
  swordsman: {
    id: 'swordsman', name: 'Мечник', color: 0x4fc3f7, acc: 'cape', accColor: 0xd9534f,
    hp: 120, speed: 205, jump: 545, doubleJump: false, crit: 0, start: 'sword',
    desc: 'Универсальный боец. Каждый 3-й удар серии усилен. Парирует снаряды.',
    skills: ['parry', 'lunge'],
    bars: { hp: 0.65, spd: 0.6, dmg: 0.65 },
  },
  mage: {
    id: 'mage', name: 'Маг', color: 0xb388ff, acc: 'hat', accColor: 0x5b3fb5,
    hp: 70, speed: 200, jump: 545, doubleJump: false, crit: 0, start: 'b_apprentice',
    mana: 100, regen: 6,
    desc: 'Только заклинания. Навыки зависят от книги. Мана: 100, быстро восстанавливается.',
    skills: null, // берутся из книги
    bars: { hp: 0.3, spd: 0.55, dmg: 0.8 },
  },
  archer: {
    id: 'archer', name: 'Лучник', color: 0x8bc34a, acc: 'hood', accColor: 0x3f6b2a, quiver: true,
    hp: 90, speed: 215, jump: 550, doubleJump: false, crit: 0.1, start: 'bow', ranged: true,
    desc: 'Бьёт издалека из лука. Веер стрел и уклонение кувырком назад со встречным выстрелом. Шанс крита.',
    skills: ['multishot', 'evade'],
    bars: { hp: 0.4, spd: 0.75, dmg: 0.7 },
  },
  paladin: {
    id: 'paladin', name: 'Паладин', color: 0xffd966, acc: 'helmet', accColor: 0xc9d3de, shield: true,
    hp: 150, speed: 178, jump: 525, doubleJump: false, crit: 0, start: 'hammer',
    desc: 'Тяжёлый молот и щит. Щит блокирует всё спереди, Святая кара оглушает врагов вокруг и лечит.',
    skills: ['shield', 'smite'],
    bars: { hp: 0.85, spd: 0.35, dmg: 0.8 },
  },
};
export const CLASS_ORDER = ['thief', 'berserker', 'swordsman', 'mage', 'archer', 'paladin'];

// ───────────── Навыки (не-маги) ─────────────
export const SKILLS = {
  dash: { name: 'Теневой рывок', short: 'РЫВОК', cd: 1.4 },
  knives: { name: 'Метание ножей', short: 'НОЖИ', cd: 2.4 },
  whirl: { name: 'Вихрь', short: 'ВИХРЬ', cd: 4.0 },
  rage: { name: 'Ярость', short: 'ЯРОСТЬ', cd: 14 },
  parry: { name: 'Парирование', short: 'ПАРИР.', cd: 2.5 },
  lunge: { name: 'Выпад', short: 'ВЫПАД', cd: 3.0 },
  multishot: { name: 'Веер стрел', short: 'ВЕЕР', cd: 3.0 },
  evade: { name: 'Кувырок назад', short: 'КУВЫРОК', cd: 1.8 },
  shield: { name: 'Щит веры', short: 'ЩИТ', cd: 4.5 },
  smite: { name: 'Святая кара', short: 'КАРА', cd: 6.0 },
};

// ───────────── Заклинания ─────────────
export const SPELLS = {
  bolt: { id: 'bolt', name: 'Магический снаряд', short: 'СНАРЯД', mana: 1, dmg: 5, cd: 0.22, color: 0xff3b3b },
  ice: { id: 'ice', name: 'Ледяной шип', short: 'ЛЁД', mana: 30, dmg: 18, cd: 0.7, element: 'ice' },
  fireball: { id: 'fireball', name: 'Огненный шар', short: 'ШАР', mana: 50, dmg: 30, cd: 1.0, element: 'fire', radius: 56 },
  lightning: { id: 'lightning', name: 'Молния', short: 'МОЛНИЯ', mana: 40, dmg: 24, cd: 0.9, element: 'lightning' },
  heal: { id: 'heal', name: 'Исцеление', short: 'ЛЕЧЕНИЕ', mana: 35, heal: 35, cd: 1.5, element: 'holy' },
  poison: { id: 'poison', name: 'Ядовитое облако', short: 'ЯД', mana: 30, dps: 7, cd: 1.2, element: 'poison' },
  nova: { id: 'nova', name: 'Огненная волна', short: 'ВОЛНА', mana: 45, dmg: 26, cd: 1.4, element: 'fire', radius: 96 },
};

// ───────────── Оружие и книги ─────────────
const w = (o) => ({
  dur: 0.22, hitU: 0.45, element: null, status: null, crit: 0, lifesteal: 0, heal: 0,
  knock: 140, chain: false, ...o,
});

export const WEAPON_LIST = [
  // ─ Вор: кинжалы ─
  w({ id: 'dagger', cls: 'thief', kind: 'dagger', name: 'Кинжал', dmg: 7, range: 30, cd: 0.24, dur: 0.2, rarity: 'common', color: 0xdfe6ee, desc: 'Простой и быстрый.' }),

  // ─ Берсерк: огромные мечи ─
  w({ id: 'greatsword', cls: 'berserker', kind: 'great', name: 'Огромный меч', dmg: 30, range: 54, cd: 0.85, dur: 0.5, hitU: 0.5, knock: 260, rarity: 'common', color: 0xc9d3de, desc: 'Тяжёлый и разрушительный.' }),

  // ─ Мечник: мечи средней длины ─
  w({ id: 'sword', cls: 'swordsman', kind: 'sword', name: 'Меч', dmg: 14, range: 42, cd: 0.42, dur: 0.32, rarity: 'common', color: 0xe8f1ff, desc: 'Надёжный клинок.' }),

  // ─ Лучник: луки ─
  w({ id: 'bow', cls: 'archer', kind: 'bow', name: 'Охотничий лук', dmg: 9, range: 0, cd: 0.42, dur: 0.24, hitU: 0.55, rarity: 'common', color: 0x9a7240, desc: 'Простой и надёжный.' }),

  // ─ Паладин: молоты ─
  w({ id: 'hammer', cls: 'paladin', kind: 'hammer', name: 'Боевой молот', dmg: 22, range: 40, cd: 0.78, dur: 0.46, hitU: 0.55, knock: 230, rarity: 'common', color: 0xb8c2d0, desc: 'Тяжёлый и надёжный.' }),

  // ─ Маг: книги заклинаний ─
  w({ id: 'b_apprentice', cls: 'mage', kind: 'book', name: 'Книга ученика', power: 1.0, skills: ['ice', 'fireball'], rarity: 'common', color: 0x8a6bd8, desc: 'Лёд (30 маны) и Огненный шар (50 маны).' }),
];
export const WEAPONS = Object.fromEntries(WEAPON_LIST.map((x) => [x.id, x]));

/** Выбор случайного оружия класса с учётом редкости и «уровня» источника. */
export function rollWeapon(rng, cls, tier = 1, minRarity = 'common') {
  const pool = WEAPON_LIST.filter((x) => x.cls === cls);
  const minI = RARITY_ORDER.indexOf(minRarity);
  const weights = pool.map((x) => {
    const ri = RARITY_ORDER.indexOf(x.rarity);
    if (ri < minI) return 0;
    let wt = RARITY[x.rarity].weight;
    if (ri >= 2) wt *= 0.3 + 0.5 * tier;
    if (ri === 0) wt *= Math.max(0.3, 1.2 - 0.3 * tier);
    return wt;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) return pool[0];
  let r = rng() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

// ───────────── Враги ─────────────
// k — масштаб стикмена-гуманоида (k=0.32 ≈ рост игрока), coins — [мин, макс], drop — шанс оружия
export const ENEMIES = {
  slime: { sprite: 'slime', name: 'Слизень', hp: 22, w: 22, h: 16, dmg: 8, coins: [1, 2], drop: 0.05, color: 0x58d68d },
  bat: { name: 'Летучая мышь', hp: 12, w: 16, h: 12, dmg: 7, coins: [1, 2], drop: 0.04, fly: true, color: 0x8e6bbf },
  skeleton: { sprite: 'skeleton', name: 'Скелет', hp: 40, w: 16, h: 36, dmg: 10, coins: [2, 4], drop: 0.12, k: 0.32, humanoid: true, color: 0xe8e4d6, weapon: 'sword' },
  archer: { name: 'Лучник', hp: 28, w: 16, h: 36, dmg: 8, coins: [2, 4], drop: 0.10, k: 0.32, humanoid: true, color: 0x9ccc65, weapon: 'bow' },
  wisp: { name: 'Призрак', hp: 26, w: 18, h: 18, dmg: 9, coins: [2, 3], drop: 0.10, fly: true, color: 0x9fd8ff },
  knight: { name: 'Тёмный рыцарь', hp: 100, w: 20, h: 40, dmg: 16, coins: [4, 7], drop: 0.35, k: 0.36, humanoid: true, guard: true, color: 0x8f9bb3, weapon: 'great' },
  // Боссы
  slimeKing: { sprite: 'slimeKing', name: 'Король слизней', boss: true, hp: 380, w: 64, h: 44, dmg: 11, coins: [30, 40], color: 0x3fbf7f },
  golem: { sprite: 'golem', name: 'Каменный голем', boss: true, hp: 620, w: 46, h: 98, dmg: 15, coins: [50, 60], k: 0.78, humanoid: true, color: 0x9a948a, weapon: 'none' },
  darkLord: { sprite: 'darkLord', name: 'Лорд Тьмы', boss: true, hp: 820, w: 24, h: 56, dmg: 11, coins: [80, 90], k: 0.44, humanoid: true, color: 0xb48cff, weapon: 'scythe' },
};

// Варианты боссов: то же поведение (ai) и тот же спрайт (sprite) с другим цветом (tint).
// Если нарисуете отдельный спрайт boss_<id>.png — он будет использован вместо базового.
const variant = (base, o) => ({ ...ENEMIES[base], look: base, ai: base, ...o });
ENEMIES.iceKing = variant('slimeKing', { name: 'Ледяной король', hp: 520, color: 0x7fe3ff, tint: 0x9fe8ff, coins: [45, 55] });
ENEMIES.lavaGolem = variant('golem', { name: 'Лавовый голем', hp: 820, color: 0xd9622b, tint: 0xff7a4a, coins: [60, 70] });
ENEMIES.thornKing = variant('slimeKing', { name: 'Король шипов', hp: 700, color: 0x9b59ff, tint: 0xb98cff, coins: [60, 70] });
ENEMIES.crystalGolem = variant('golem', { name: 'Кристальный голем', hp: 980, color: 0x66e0ff, tint: 0x7fdcff, coins: [75, 85] });
ENEMIES.shadowLord = variant('darkLord', { name: 'Владыка теней', hp: 1100, color: 0x6a7bff, tint: 0x7a8bff, coins: [100, 110] });
ENEMIES.frostLord = variant('darkLord', { name: 'Ледяной лич', hp: 1250, color: 0xbfefff, tint: 0xcfefff, coins: [110, 120] });
ENEMIES.abyssLord = variant('darkLord', { name: 'Повелитель бездны', hp: 1700, color: 0xff4a4a, tint: 0xff5a5a, coins: [200, 220] });

// ───────────── Темы и уровни ─────────────
export const THEMES = {
  forest: {
    skyTop: 0x0d2438, skyBot: 0x3f8a72, far: 0x1d5148, mid: 0x143a34, deco: 'trees',
    solid: 0x4a3626, deep: 0x2a1d14, top: 0x59b85d, plat: 0x9a7240, accent: 0xffe9a0,
  },
  cave: {
    skyTop: 0x0a0a16, skyBot: 0x2b2447, far: 0x241d3b, mid: 0x1a1530, deco: 'stalactites',
    solid: 0x4a4658, deep: 0x23202e, top: 0x7a7494, plat: 0x8b8499, accent: 0x7fe3ff,
  },
  castle: {
    skyTop: 0x14061f, skyBot: 0x5a2a4a, far: 0x2c1530, mid: 0x1e0f26, deco: 'pillars',
    solid: 0x4c3a52, deep: 0x1f1526, top: 0x8a6a96, plat: 0x7a6a8a, accent: 0xff7a5c,
  },
  ice: {
    skyTop: 0x0b1d3a, skyBot: 0x8fd0ea, far: 0x6f9bc4, mid: 0x4a76a3, deco: 'peaks',
    solid: 0x5b7fa6, deep: 0x2c4566, top: 0xe8f6ff, plat: 0xa9d7f0, accent: 0xffffff, slippery: true,
  },
  volcano: {
    skyTop: 0x1a0505, skyBot: 0x8a2a10, far: 0x4a1710, mid: 0x2e0e0a, deco: 'volcano',
    solid: 0x3a2a28, deep: 0x1a1110, top: 0x6a3a2a, plat: 0x7a5040, accent: 0xff9a3a, lava: true,
  },
};

export const LEVELS = [
  { id: 1, name: 'Тёмный лес', theme: 'forest', length: 96, seed: 1101, diff: 1, tier: 1, enemies: ['slime', 'slime', 'bat', 'skeleton'], boss: 'slimeKing' },
  { id: 2, name: 'Пещеры эха', theme: 'cave', length: 110, seed: 2202, diff: 2, tier: 1, enemies: ['skeleton', 'bat', 'archer', 'slime'], boss: 'golem' },
  { id: 3, name: 'Замок тьмы', theme: 'castle', length: 124, seed: 3303, diff: 2, tier: 2, enemies: ['skeleton', 'archer', 'wisp', 'knight'], boss: 'darkLord' },
  { id: 4, name: 'Ледяные пики', theme: 'ice', length: 134, seed: 4404, diff: 3, tier: 2, enemies: ['skeleton', 'archer', 'bat', 'wisp'], boss: 'iceKing', slippery: true },
  { id: 5, name: 'Вулканический кратер', theme: 'volcano', length: 144, seed: 5505, diff: 3, tier: 2, enemies: ['knight', 'wisp', 'bat', 'archer'], boss: 'lavaGolem' },
  { id: 6, name: 'Проклятая чаща', theme: 'forest', length: 150, seed: 6606, diff: 4, tier: 3, enemies: ['slime', 'bat', 'skeleton', 'archer', 'knight'], boss: 'thornKing' },
  { id: 7, name: 'Кристальные гроты', theme: 'cave', length: 160, seed: 7707, diff: 4, tier: 3, enemies: ['skeleton', 'bat', 'wisp', 'knight', 'archer'], boss: 'crystalGolem' },
  { id: 8, name: 'Крепость теней', theme: 'castle', length: 170, seed: 8808, diff: 5, tier: 3, enemies: ['knight', 'wisp', 'archer', 'skeleton', 'knight'], boss: 'shadowLord' },
  { id: 9, name: 'Ледяная цитадель', theme: 'ice', length: 180, seed: 9909, diff: 5, tier: 4, enemies: ['knight', 'wisp', 'bat', 'archer', 'skeleton'], boss: 'frostLord', slippery: true },
  { id: 10, name: 'Огненный трон', theme: 'volcano', length: 190, seed: 11010, diff: 6, tier: 4, enemies: ['knight', 'knight', 'wisp', 'archer', 'skeleton', 'bat'], boss: 'abyssLord' },
];
for (const L of LEVELS) L.bossName = ENEMIES[L.boss].name;
