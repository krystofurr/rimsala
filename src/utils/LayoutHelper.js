/* Screen‑relative anchoring
These helpers anchor objects to the screen, not the background.
This is perfect for:
HUD elements
logos
footer text
top‑left / bottom‑right UI
anything that should stay in a fixed screen position
*/

export default class LayoutHelper {
    constructor(scene) {
        this.scene = scene;
        this.items = [];
    }

    add(gameObject, anchor) {
        this.items.push({ gameObject, anchor });
        this.applyAnchor(gameObject, anchor);
    }

    applyAnchor(obj, anchor) {
        const w = this.scene.scale.width;
        const h = this.scene.scale.height;

        switch (anchor) {
            case 'bottom':
                obj.y = h - obj.displayHeight / 2;
                break;

            case 'bottom-center':
                obj.setPosition(w / 2, h - obj.displayHeight / 2);
                break;

            case 'bottom-left':
                obj.setPosition(0 + obj.displayWidth / 2, h - obj.displayHeight / 2);
                break;

            case 'bottom-right':
                obj.setPosition(w - obj.displayWidth / 2, h - obj.displayHeight / 2);
                break;

            case 'center':
                obj.setPosition(w / 2, h / 2);
                break;

            case 'centerX':
                obj.x = w / 2;
                break;

            case 'centerY':
                obj.y = h / 2;
                break;

            case 'top':
                obj.y = obj.displayHeight / 2;
                break;

            case 'top-center':
                obj.setPosition(w / 2, obj.displayHeight / 2);
                break;

            case 'top-left':
                obj.setPosition(0 + obj.displayWidth / 2, 0 + obj.displayHeight / 2);
                break;

            case 'top-right':
                obj.setPosition(w - obj.displayWidth / 2, 0 + obj.displayHeight / 2);
                break;
        }
    }

    scaleBackgroundToFit(bg, width, height) {
        if (!bg) {
            console.warn('[LayoutHelper] (scaleBackgroundToFit) bg is null or undefined');
            return;
        }
        if (!width || !height) {
            console.warn(
                '[LayoutHelper] (scaleBackgroundToFit) width or height is null or undefined: width/height = ',
                width,
                height,
            );
            return;
        }

        const scaleX = width / bg.width;
        const scaleY = height / bg.height;
        const scale = Math.max(Math.min(scaleX, scaleY), 0.0001);

        bg.setScale(scale);
        bg.setPosition(width / 2, height / 2);
    }

    resize(width, height) {
        // Ignore bogus resize events
        if (!width || !height) {
            console.warn('[LayoutHelper] (resize) Ignoring resize: width/height = ', width, height);
            return;
        }
        this.items.forEach(({ gameObject, anchor }) => {
            this.applyAnchor(gameObject, anchor);
        });
    }
}
