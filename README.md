# Arcana - Rise of Rimsala

A browser RPG inspired by the Super Nintendo game _Arcana_. It is set before the events of the original and uses that game's story and history as a guide.

Built with [Phaser 3](https://phaser.io), plain JavaScript modules and [Vite+](https://viteplus.dev).

## Status

Early development. Working so far:

- Splash screen with a scrolling background, logo and animated ship
- Fade into the title screen
- Title menu that scales with the window

| Menu button | What it does now                  |
| ----------- | --------------------------------- |
| Start Game  | Placeholder: prints "Hello World" |
| Continue    | Nothing yet                       |
| Settings    | Nothing yet                       |
| Exit        | Fades the screen to black         |

There is no gameplay yet.

## Running it

Install Vite+ once. It manages Node.js for you.

- macOS or Linux: `curl -fsSL https://vite.plus | bash`
- Windows: see the [Vite+ guide](https://viteplus.dev/guide/)

Then, in this folder:

| Command      | What it does                                                              |
| ------------ | ------------------------------------------------------------------------- |
| `vp install` | Downloads Phaser and the tools into `node_modules`. Run this first        |
| `vp dev`     | Starts the game locally and prints the address to open                    |
| `vp build`   | Makes the version to publish, in `dist`                                   |
| `vp preview` | Serves the built version so you can try it                                |
| `vp check`   | Checks formatting and common mistakes. `vp check --fix` fixes what it can |

Keep the working copy outside any synced folder such as Google Drive. `node_modules` contains thousands of small files.

To publish, upload the contents of `dist` to a web server. It works from any folder on the server.

## Settings

In `src/rmsl_config.js`, under `DESIGN`:

| Setting           | Now        | Purpose                                                                                      |
| ----------------- | ---------- | -------------------------------------------------------------------------------------------- |
| `LAYOUT_MODE`     | `false`    | `true` turns on the tool for positioning menu items (see [ARCHITECTURE.md](ARCHITECTURE.md)) |
| `DEV_MODE`        | `true`     | Meant for development features. No code reads it at the moment                               |
| `WIDTH`, `HEIGHT` | 1920, 1080 | Not read by any code at the moment                                                           |

## Folders

```
index.html          Page that hosts the game
package.json        Commands and dependencies
vite.config.ts      Vite+ settings
public/             Copied as is into the build
  favicon.svg
  thumbnail.png
  assets/           Images
src/
  index.js          Starts the game
  rmsl_config.js    Phaser settings and menu positions
  scenes/           One file per screen
  utils/            Button and layout helpers
```

## Known issues

- **Splash screen uses fixed positions.** The ship, the logo bounce and the 1280x720 background don't adapt to other screen sizes.
- **Start Game and Settings overlap** by about 15px of image height.
- **Resize listeners are never removed** when a scene ends.
- **Gravity is set to 500**, which will pull down any physics sprites added later.

These come from reading the code, not from running the game.

## Credits

- Ship sprite: CC0, from [ansimuz](https://ansimuz.itch.io)
