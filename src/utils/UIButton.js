export default class UIButton {
    constructor(scene, normalKey, hoverKey) {
        this.scene = scene;

        // Create both images at 0,0 (layout engine will position them)
        this.normal = scene.add.image(0, 0, normalKey).setOrigin(0, 0);
        this.hover = scene.add.image(0, 0, hoverKey).setOrigin(0, 0).setVisible(false);

        // Hover is drawn on top of normal. Normal must stay visible, because
        // Phaser ignores input on hidden objects.
        this.normal.setDepth(1);
        this.hover.setDepth(2);

        // Only the normal image handles interaction
        this.normal.setInteractive({ useHandCursor: true });

        // Hover in
        this.normal.on('pointerover', () => {
            this.hover.setVisible(true);
        });

        // Hover out
        this.normal.on('pointerout', () => {
            this.hover.setVisible(false);
        });
    }

    // this.strtBtn.onClick(() => this.startGame());
    onClick(callback) {
        this.normal.on('pointerup', callback);
    }
}
