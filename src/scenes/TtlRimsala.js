import * as Phaser from 'phaser';
import UIButton from '../utils/UIButton.js';
import UIPlacement from '../utils/UIPlacement.js';
//import { createButton } from '../utils/uiElements.js'; //required for listing keys to console(development)
import { DESIGN, UIPositions } from '../rmsl_config.js';

export class TtlRimsala extends Phaser.Scene {
    constructor() {
        super('TtlRimsala');
    }

    preload() {
        this.load.image('bgTtlRimsala', 'assets/rimsalaBg.jpg');
        this.load.image('btnStrt', 'assets/txtStartGame.jpg');
        this.load.image('btnStrtHvr', 'assets/txtStartGameHvr.jpg');
        this.load.image('btnExt', 'assets/txtExit.jpg');
        this.load.image('btnExtHvr', 'assets/txtExitHvr.jpg');
        this.load.image('btnSetngs', 'assets/txtSettings.jpg');
        this.load.image('btnSetngsHvr', 'assets/txtSettingsHvr.jpg');
        this.load.image('btnCntnu', 'assets/txtContinue.jpg');
        this.load.image('btnCntnuHvr', 'assets/txtContinueHvr.jpg');
    }

    create() {
        this.UI_Pstns = UIPositions;

        this.cameras.main.fadeIn(3000);
        // Generate random RGB values
        const r = Phaser.Math.Between(0, 255);
        const g = Phaser.Math.Between(0, 255);
        const b = Phaser.Math.Between(0, 255);
        this.cameras.main.setBackgroundColor('rgb(' + r + ', ' + g + ', ' + b + ')');

        if (DESIGN.LAYOUT_MODE) {
            this.bgTtlRimsala = this.add.image(0, 0, 'bgTtlRimsala').setOrigin(0, 0);
            this.extBtn = this.add.image(0, 0, 'btnExt').setOrigin(0, 0); //change button name in update() as well
            // arrow key movement
            this.cursors = this.input.keyboard.createCursorKeys();
        } else {
            this.bgTtlRimsala = this.add.image(0, 0, 'bgTtlRimsala');
            this.bgTtlRimsala.setOrigin(0.5, 0.5); //the numbers (0.5, 0.5) are redundant since they are the default values, set to 0 for UI Item location
            this.resizeBackground();
            this.UIPlcmnt = new UIPlacement(this, this.bgTtlRimsala);

            let { posX, posY } = this.UI_Pstns.strtBtn;
            this.strtBtn = new UIButton(this, 'btnStrt', 'btnStrtHvr');
            this.UIPlcmnt.add(this.strtBtn, posX, posY);
            this.strtBtn.onClick(() => {
                this.add.text(10, 10, 'Hello World', { fontFamily: 'Georgia, "Goudy Bookletter 1911", Times, serif' });
            });

            ({ posX, posY } = this.UI_Pstns.extBtn);
            this.extBtn = new UIButton(this, 'btnExt', 'btnExtHvr');
            this.UIPlcmnt.add(this.extBtn, posX, posY);
            this.extBtn.onClick(() => {
                this.cameras.main.fadeOut(1000);
            });

            ({ posX, posY } = this.UI_Pstns.setngsBtn);
            this.setngsBtn = new UIButton(this, 'btnSetngs', 'btnSetngsHvr');
            this.UIPlcmnt.add(this.setngsBtn, posX, posY);

            ({ posX, posY } = this.UI_Pstns.cntnuBtn);
            this.cntnuBtn = new UIButton(this, 'btnCntnu', 'btnCntnuHvr');
            this.UIPlcmnt.add(this.cntnuBtn, posX, posY);

            this.UIPlcmnt.layoutAll();

            // Listen for resize
            this.scale.on('resize', () => {
                this.resizeBackground();
                this.UIPlcmnt.layoutAll();
            });
        }
    } //end of create()

    resizeBackground() {
        const { width: gmWidth, height: gmHeight } = this.scale.gameSize;
        const scaleX = gmWidth / this.bgTtlRimsala.width;
        const scaleY = gmHeight / this.bgTtlRimsala.height;
        const scale = Math.min(scaleX, scaleY);
        this.bgTtlRimsala.setScale(scale);
        this.bgTtlRimsala.setPosition(gmWidth / 2, gmHeight / 2);
    }

    update() {
        if (DESIGN.LAYOUT_MODE) {
            const UIItm = this.extBtn;

            if (this.cursors.left.isDown) UIItm.x -= 1;
            if (this.cursors.right.isDown) UIItm.x += 1;
            if (this.cursors.up.isDown) UIItm.y -= 1;
            if (this.cursors.down.isDown) UIItm.y += 1;

            console.log(UIItm.x, UIItm.y);
        }
    }
}
