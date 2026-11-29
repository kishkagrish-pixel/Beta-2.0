import Phaser from 'phaser';
import { InputManager } from './input.js';
import { initAudio } from './sfx.js';
import { getSettings } from './storage.js';
import { preloadSprites, SpriteBank } from './sprites.js';

/** Создаёт общий ввод и запускает меню. */
export class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  preload() {
    this.add.text(this.scale.width / 2, this.scale.height / 2, 'Загрузка…', { fontFamily: 'sans-serif', fontSize: Math.round(this.scale.height / 18) + 'px', color: '#9fb0cc' }).setOrigin(0.5);
    preloadSprites(this);
  }

  create() {
    const game = this.game;
    this.registry.set('sprites', new SpriteBank(this));
    getSettings();
    const im = new InputManager(game);
    this.registry.set('input', im);
    const isTouch = (typeof window !== 'undefined') && ('ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0);
    this.registry.set('touch', isTouch);
    game.events.on('prestep', () => im.update());
    this.input.on('pointerdown', (p) => {
      initAudio();
      if (p.wasTouch) this.registry.set('touch', true);
    });
    window.addEventListener('keydown', () => initAudio());
    window.addEventListener('gamepadconnected', () => initAudio());
    this.scene.start('Menu');
  }
}
