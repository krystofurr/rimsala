import * as Phaser from 'phaser';
import config from './rmsl_config.js';

const game = new Phaser.Game(config);

window.addEventListener('resize', () => {
    game.scale.resize(window.innerWidth, window.innerHeight);
});
