# Architecture

How the code in this folder fits together. For setup and status, see [README.md](README.md).

## Startup

```
index.html
  -> src/index.js           creates Phaser.Game
       -> rmsl_config.js    settings and scene list
            -> TtlPhaser    first scene, starts automatically
            -> TtlRimsala   started by TtlPhaser
```

Phaser draws into the `#game-container` element. Files that need Phaser use `import * as Phaser from 'phaser'`. The version is pinned in `package.json`.

## Build

Vite+ serves the files in development and bundles them for publishing. Images are in `public/assets`, which is copied into the build unchanged, so scenes load them with paths like `'assets/space.png'`. `base: "./"` in `vite.config.ts` keeps paths relative, so the game can be hosted from any folder.

## Scenes

### TtlPhaser (splash)

1. Shows the scrolling background, bouncing logo and ship animation.
2. After 3 seconds, fades out over 1 second to a random color.
3. When the fade completes, starts `TtlRimsala`.

Uses `LayoutHelper` to center the background and logo.

### TtlRimsala (title menu)

1. Fades in over 3 seconds. The area around the artwork gets a random color.
2. Scales the background to fit the window, keeping its proportions.
3. Creates four `UIButton`s and places them with `UIPlacement`.
4. Repeats the scaling and placement whenever the window is resized.

## Helpers (`src/utils`)

| File              | Anchors to           | Use it for                                    |
| ----------------- | -------------------- | --------------------------------------------- |
| `LayoutHelper.js` | The screen           | HUD, logos, corner or edge items              |
| `UIPlacement.js`  | The background image | Items that must stay on a spot in the artwork |
| `UIButton.js`     | -                    | A button with normal and hover images         |

**LayoutHelper**: `add(object, anchor)` places an object and remembers it, and `resize(width, height)` places everything again. Anchors: `center`, `centerX`, `centerY`, `top`, `bottom`, `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right`. Its math assumes objects use the default centered origin. `scaleBackgroundToFit()` isn't used at the moment.

**UIPlacement**: `add(object, x, y)` registers an object and `layoutAll()` places everything. It handles both `UIButton`s and ordinary Phaser objects. It assumes the background has a centered origin and the same scale in both directions.

**UIButton**: creates both images with a top-left origin. `onClick(callback)` runs on mouse release. Only the normal image receives input, so it must stay visible: Phaser ignores input on hidden objects. Hovering shows the hover image on top of it.

## Menu coordinates

Positions are in `UIPositions` in `rmsl_config.js`. They are **pixels from the top-left of `rimsalaBg.jpg` at its original size (933x738)**, not screen pixels and not the 1920x1080 in `DESIGN`.

```
screen position = background's top-left + (design position x background scale)
```

If the background is replaced with one of a different size, these positions must be measured again.

### Finding a position with LAYOUT_MODE

1. Set `LAYOUT_MODE: true` in `rmsl_config.js`.
2. Open the game and wait for the title screen. The background is drawn at original size from the top-left corner.
3. Move the item with the arrow keys. Its position prints to the browser console.
4. Copy the numbers into `UIPositions`, then set `LAYOUT_MODE` back to `false`.

It moves the Exit button. To position something else, change the image in `create()` and the reference in `update()`, both in `TtlRimsala.js`.

## Resizing

The game uses Phaser's `RESIZE` mode, and `index.js` also resizes it on the window's `resize` event. Each scene listens for Phaser's `resize` event and lays itself out again. Those listeners are on the game-wide scale manager, so they outlive the scene unless removed on shutdown. Neither scene removes them yet.

## Adding things

**A scene:** create it in `src/scenes`, add it to the `scene` list in `rmsl_config.js`, and start it with `this.scene.start('SceneName')`.

**An image:** put it in `public/assets` and load it in a scene's `preload()`.

**A menu button:** load both images in `preload()`, add its position to `UIPositions`, then create a `UIButton` and register it with `UIPlacement` before `layoutAll()` runs.

## Good to know

- `rmsl_config.js` and `TtlRimsala.js` import each other. This works because the scene only uses the config values after everything has loaded. Moving `DESIGN` and `UIPositions` to their own file would remove the loop.
- `public/assets/enemies.png` isn't loaded by any scene yet.
- `pixelArt: true` turns off image smoothing, so the JPG title artwork can look jagged when scaled.
