export default class UIPlacement {
    constructor(scene, bg) {
        this.scene = scene;
        this.bg = bg;
        this.items = []; // { obj, designX, designY }
    }

    add(obj, designX, designY) {
        this.items.push({ obj, designX, designY });
    }

    layoutAll() {
        const scale = this.bg.scaleX; // background scale, same for X and Y
        const bgScaledW = this.bg.displayWidth; //same as this.scene.scale.gameSize.width  / this.bg.width;
        const bgScaledH = this.bg.displayHeight;

        // background top-left corner
        const bgLeft = this.bg.x - bgScaledW / 2;
        const bgTop = this.bg.y - bgScaledH / 2;

        for (const item of this.items) {
            const { obj, designX, designY } = item;

            const x = bgLeft + designX * scale;
            const y = bgTop + designY * scale;

            // Detect if it's a UIButton (has normal + hover images)
            if (obj.normal && obj.hover) {
                obj.normal.setScale(scale).setPosition(x, y);
                obj.hover.setScale(scale).setPosition(x, y);
            } else {
                // Plain image, text, sprite, etc.
                obj.setScale(scale).setPosition(x, y);
            }
        }
    }
}
