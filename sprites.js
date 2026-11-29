// ─────────────────────────────────────────────────────────────
// PNG-спрайты. Все файлы лежат в public/sprites/ (см. SPRITES.md).
// Если файла нет — игра рисует этот объект векторным запасным видом, так что
// можно добавлять спрайты по одному. Здесь — единственное место с описанием
// файлов: имена, сетки кадров и размеры на экране (в мировых единицах).
// ─────────────────────────────────────────────────────────────
import { SPRITE_DIR, SPRITE_PIXEL_ART, WORLD_SPRITES } from './config.js';
import { CLASS_ORDER, CLASSES, ENEMIES, THEMES, WEAPON_LIST } from './data.js';

export const SHEET_COLS = 6; // во всех листах анимаций 6 столбцов

// Раскладка листов: имя анимации → [строка, кол-во кадров, кадров/сек (0 — выбор по прогрессу)]
export const LAYOUTS = {
  player: { idle: [0, 4, 6], run: [1, 6, 12], air: [2, 2, 0], attack: [3, 4, 0], skill: [4, 4, 12], hurt: [5, 2, 0] },
  humanoid: { idle: [0, 4, 6], walk: [1, 6, 10], attack: [2, 4, 0], cast: [3, 4, 10], hurt: [4, 2, 0] },
  slime: { idle: [0, 4, 6], hop: [1, 4, 0], summon: [2, 4, 12] },
  fly: { idle: [0, 4, 12] },
};
const rowsOf = (layout) => Math.max(...Object.values(LAYOUTS[layout]).map((a) => a[0])) + 1;

// ─────────── описание всех файлов ───────────
// kind: 'sheet' — лист кадров (cols×rows), 'image' — одиночная картинка.
// dw/dh — размер одного кадра на экране; для листов — квадрат; ноги у нижнего края кадра.
const SIZE = { skeleton: 48, archer: 48, knight: 56, golem: 128, darkLord: 80, slime: 32, slimeKing: 96, bat: 32, wisp: 32 };
const REQUIRED_ENEMY = new Set(['skeleton', 'slime', 'slimeKing', 'golem', 'darkLord']);

export const MANIFEST = [];
const add = (o) => MANIFEST.push({ required: false, ...o });

// игроки
for (const id of CLASS_ORDER) {
  add({
    key: `player_${id}`, file: `player_${id}.png`, kind: 'sheet', layout: 'player', size: 48, hit: [14, 30], required: true,
    group: 'Игрок', title: `Класс «${CLASSES[id].name}» (без оружия в руках!)`,
  });
}
// оружие: по виду (обязательно) + необязательные индивидуальные (weapon_<id>.png)
// len — длина картинки на экране вдоль оружия; origin — где рука (доля высоты сверху)
export const WEAPON_KINDS = {
  dagger: { len: 14, oy: 0.82, title: 'Кинжал (лезвие вверх, рукоять внизу)' },
  sword: { len: 26, oy: 0.86, title: 'Меч (лезвие вверх, рукоять внизу)' },
  great: { len: 44, oy: 0.88, title: 'Огромный меч (лезвие вверх, рукоять внизу)' },
  hammer: { len: 34, oy: 0.88, title: 'Молот (боёк вверху, рукоять внизу)' },
  bow: { len: 30, oy: 0.5, title: 'Лук (смотрит ВПРАВО: тетива слева, дуга выгнута вправо)', aim: true },
  book: { len: 13, oy: 0.5, title: 'Книга заклинаний (вид сбоку/спереди)' },
};
for (const [kind, w] of Object.entries(WEAPON_KINDS)) {
  add({ key: `weapon_${kind}`, file: `weapon_${kind}.png`, kind: 'image', required: true, group: 'Оружие', title: w.title });
}
add({ key: 'shield', file: 'shield.png', kind: 'image', required: true, group: 'Оружие', title: 'Щит паладина (вид сбоку, ~ 12×18 px на экране)' });
for (const w of WEAPON_LIST) {
  add({ key: `weapon_${w.id}`, file: `weapon_${w.id}.png`, kind: 'image', group: 'Оружие (необязательно)', title: `${w.name} — свой вид вместо weapon_${w.kind}.png`, optional: true });
}
// враги и боссы
for (const [k, d] of Object.entries(ENEMIES)) {
  const base = d.look || k;
  const layout = d.look ? null : (k === 'slime' || k === 'slimeKing' ? 'slime' : (d.humanoid ? 'humanoid' : 'fly'));
  if (d.look) {
    add({ key: `boss_${k}`, file: `boss_${k}.png`, kind: 'sheet', layout: ENEMIES[base].humanoid ? 'humanoid' : 'slime', size: SIZE[base], hit: [ENEMIES[base].w, ENEMIES[base].h], group: 'Боссы (необязательно)', title: `${d.name} — свой спрайт вместо босса «${ENEMIES[base].name}» (по умолчанию тот же спрайт с цветом)`, optional: true });
    continue;
  }
  const key = d.boss ? `boss_${k}` : k;
  add({
    key, file: `${key}.png`, kind: 'sheet', layout, size: SIZE[k], hit: [d.w, d.h], required: REQUIRED_ENEMY.has(k),
    group: d.boss ? 'Боссы' : (REQUIRED_ENEMY.has(k) ? 'Враги' : 'Враги (необязательно)'), title: d.name,
    optional: !REQUIRED_ENEMY.has(k),
  });
}
// тайлы и фоны (подключаются флагом WORLD_SPRITES в config.js)
export const THEME_TITLES = { forest: 'Лес', cave: 'Пещера', castle: 'Замок', ice: 'Лёд', volcano: 'Вулкан' };
if (WORLD_SPRITES) {
  for (const th of Object.keys(THEMES)) {
    const t = THEME_TITLES[th] || th;
    add({ key: `tile_${th}_top`, file: `tile_${th}_top.png`, kind: 'image', required: true, group: 'Земля и платформы', title: `${t}: верхний тайл земли 32×32 (с травой/снегом сверху)` });
    add({ key: `tile_${th}_fill`, file: `tile_${th}_fill.png`, kind: 'image', required: true, group: 'Земля и платформы', title: `${t}: внутренний тайл земли 32×32 (бесшовный)` });
    add({ key: `tile_${th}_plat`, file: `tile_${th}_plat.png`, kind: 'image', required: true, group: 'Земля и платформы', title: `${t}: парящая платформа 32×16 (стыкуется по горизонтали)` });
    add({ key: `bg_${th}_sky`, file: `bg_${th}_sky.png`, kind: 'image', required: true, group: 'Фоны', title: `${t}: небо/задняя стена (растягивается на весь экран)` });
    add({ key: `bg_${th}_far`, file: `bg_${th}_far.png`, kind: 'image', required: true, group: 'Фоны', title: `${t}: дальний слой (бесшовно по горизонтали, прозрачный, высота = экран)` });
    add({ key: `bg_${th}_mid`, file: `bg_${th}_mid.png`, kind: 'image', required: true, group: 'Фоны', title: `${t}: ближний слой (бесшовно по горизонтали, прозрачный, высота = экран)` });
  }
  add({ key: 'tile_spike', file: 'tile_spike.png', kind: 'image', required: true, group: 'Земля и платформы', title: 'Шипы 32×32 (общие для всех уровней)' });
  add({ key: 'tile_gate', file: 'tile_gate.png', kind: 'image', required: true, group: 'Земля и платформы', title: 'Ворота арены 32×32 (закрытый тайл решётки)' });
  add({ key: 'mover', file: 'mover.png', kind: 'image', required: true, group: 'Земля и платформы', title: 'Движущаяся платформа 96×16 (растягивается по ширине)' });
}

for (const m of MANIFEST) {
  if (m.kind === 'sheet') { m.cols = SHEET_COLS; m.rows = rowsOf(m.layout); }
}
export const MANIFEST_BY_KEY = Object.fromEntries(MANIFEST.map((m) => [m.key, m]));

// ─────────── загрузка ───────────
export function preloadSprites(scene) {
  scene.load.on('loaderror', () => { /* отсутствующий файл — не ошибка: будет векторный вид */ });
  for (const m of MANIFEST) scene.load.image(m.key, SPRITE_DIR + m.file);
}

/** Банк спрайтов: нарезает загруженные листы на кадры. Создаётся один раз после загрузки. */
export class SpriteBank {
  constructor(scene) {
    this.scene = scene;
    this.info = {};
    for (const m of MANIFEST) {
      if (!scene.textures.exists(m.key)) continue;
      const tex = scene.textures.get(m.key);
      const src = tex.getSourceImage();
      const W = src.width, H = src.height;
      if (!W || !H) continue;
      if (SPRITE_PIXEL_ART && tex.setFilter) tex.setFilter(1); // NEAREST
      const it = { key: m.key, def: m, w: W, h: H, cols: 1, rows: 1, fw: W, fh: H };
      if (m.kind === 'sheet') {
        it.cols = m.cols; it.rows = m.rows;
        it.fw = Math.floor(W / m.cols); it.fh = Math.floor(H / m.rows);
        if (W % m.cols || H % m.rows) console.warn(`[sprites] ${m.file}: размер ${W}×${H} не делится на сетку ${m.cols}×${m.rows}`);
        for (let r = 0; r < it.rows; r++) for (let c = 0; c < it.cols; c++) tex.add(r * it.cols + c, 0, c * it.fw, r * it.fh, it.fw, it.fh);
      }
      this.info[m.key] = it;
    }
  }

  has(key) { return !!this.info[key]; }
  get(key) { return this.info[key] || null; }

  /** Номер кадра анимации. opts: {t — время, p — прогресс 0..1, col — фиксированный столбец} */
  frame(info, anim, opts = {}) {
    const L = LAYOUTS[info.def.layout];
    const a = L[anim] || L.idle;
    const [row, n, fps] = a;
    let col;
    if (opts.col !== undefined) col = Math.min(n - 1, opts.col);
    else if (opts.p !== undefined && opts.p !== null) col = Math.min(n - 1, Math.max(0, Math.floor(opts.p * n)));
    else col = Math.floor((opts.t || 0) * (fps || 6)) % n;
    return row * info.cols + col;
  }
}

/** Пул картинок для объектов, которые пересоздаются каждый кадр (тайлы, враги, оружие). */
export class SpriteStage {
  constructor(scene, depth) {
    this.scene = scene;
    this.depth = depth;
    this.pool = [];
    this.n = 0;
  }

  begin() { this.n = 0; }

  /** Возвращает настроенную по умолчанию картинку; z — доп. порядок отрисовки. */
  img(key, frame = 0, z = 0) {
    const m = MANIFEST_BY_KEY[key];
    if (!m || m.kind !== 'sheet') frame = undefined; // одиночные картинки — без номера кадра
    let im = this.pool[this.n];
    if (!im) {
      im = this.scene.add.image(0, 0, key, frame);
      this.pool.push(im);
    } else {
      im.setTexture(key, frame);
    }
    this.n++;
    im.setVisible(true).setOrigin(0.5, 1).setAlpha(1).setRotation(0).setFlip(false, false).clearTint().setDepth(this.depth + z * 0.0001);
    return im;
  }

  end() { for (let i = this.n; i < this.pool.length; i++) this.pool[i].setVisible(false); }

  destroy() { for (const im of this.pool) im.destroy(); this.pool = []; }
}

/** Картинка героя для меню (ходит по циклу idle). Возвращает null, если спрайта нет. */
export function makeHeroImage(scene, bank, clsId, depth = 12) {
  const info = bank && bank.get(`player_${clsId}`);
  if (!info) return null;
  const im = scene.add.image(0, 0, info.key, 0).setOrigin(0.5, 1).setDepth(depth);
  return {
    im, info,
    put(x, y, h, t, flip = false) {
      const f = bank.frame(info, 'idle', { t });
      im.setFrame(f);
      im.setPosition(x, y).setDisplaySize(h * (info.fw / info.fh), h).setFlipX(flip);
    },
    destroy() { im.destroy(); },
  };
}
