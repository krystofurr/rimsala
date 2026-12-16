import * as Phaser from 'phaser';
import { TtlPhaser } from './scenes/TtlPhaser.js';
import { TtlRimsala } from './scenes/TtlRimsala.js';

export const DESIGN = {
    WIDTH: 1920,
    HEIGHT: 1080,
    DEV_MODE: true, // flip to false for production
    LAYOUT_MODE: false, // switch to false for real game mode
};

const config = {
    type: Phaser.AUTO,
    title: 'Arcana - Rise of Rimsala',
    description:
        'This is a game based on the Super Nintendo game cartridge Arcana.  It will take place prior to the events in the original game and uses its story and history as a guide for its own events.  It will be played like an RPG and contain elements and mechanics that RPG games include.',
    parent: 'game-container',
    width: DESIGN.LAYOUT_MODE ? 1920 : window.innerWidth,
    height: DESIGN.LAYOUT_MODE ? 1080 : window.innerHeight,
    backgroundColor: '#000000',
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
            gravity: { y: 500 },
        },
    },
    pixelArt: true,
    scene: [TtlPhaser, TtlRimsala],
    scale: {
        mode: DESIGN.LAYOUT_MODE ? Phaser.Scale.NONE : Phaser.Scale.RESIZE,
        autoCenter: DESIGN.LAYOUT_MODE ? Phaser.Scale.NO_CENTER : Phaser.Scale.CENTER_BOTH,
    },
};

export default config;

export const UIPositions = {
    strtBtn: { posX: 104, posY: 567 },
    extBtn: { posX: 465, posY: 622 },
    setngsBtn: { posX: 104, posY: 622 },
    cntnuBtn: { posX: 465, posY: 567 },
};
