import * as Phaser from 'phaser';
import LayoutHelper from '../utils/LayoutHelper.js';

export class TtlPhaser extends Phaser.Scene {
    constructor() {
        super('TtlPhaser');
    }

    preload() {
        this.load.image('background', 'assets/space.png');
        this.load.image('logo', 'assets/phaser.png');

        //  The ship sprite is CC0 from https://ansimuz.itch.io - check out his other work!
        this.load.spritesheet('ship', 'assets/spaceship.png', { frameWidth: 176, frameHeight: 96 });
    }

    create() {
        this.layout = new LayoutHelper(this);

        this.background = this.add.tileSprite(0, 0, 1280, 720, 'background');
        this.layout.add(this.background, 'center');

        const logo = this.add.image(0, 0, 'logo');
        this.layout.add(logo, 'center');

        const ship = this.add.sprite(640, 360, 'ship');

        ship.anims.create({
            key: 'fly',
            frames: this.anims.generateFrameNumbers('ship', { start: 0, end: 2 }),
            frameRate: 15,
            repeat: -1,
        });

        ship.play('fly');

        this.tweens.add({
            targets: logo,
            y: 400,
            duration: 1500,
            ease: 'Sine.inOut',
            yoyo: true,
            loop: -1,
        });

        // Listen for resize
        this.scale.on('resize', (gameSize) => {
            const { width, height } = gameSize;
            this.layout.resize(width, height);
        });

        // Generate random RGB values
        const r = Phaser.Math.Between(0, 255);
        const g = Phaser.Math.Between(0, 255);
        const b = Phaser.Math.Between(0, 255);

        // Trigger fade-out after 3 seconds
        this.time.delayedCall(3000, () => {
            this.cameras.main.fadeOut(1000, r, g, b);
        });

        // When fade-out completes, switch scenes
        this.cameras.main.once('camerafadeoutcomplete', () => {
            this.scene.start('TtlRimsala');
        });
    }

    update() {
        this.background.tilePositionX += 2;
    }
}
