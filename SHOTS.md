# Screenshots — how to capture them

The game cannot take its own screenshots from this session (no browser here).
Capture them in desktop Chrome at **1280 × 720** (the canvas is exactly that
size; set the browser window so the canvas fills it, or screenshot the
element). Serve the game first:

```
cd ~/workspace/makefun/point-and-click-game-20261206/game-build
node serve.ts        # http://localhost:8080
```

Then open each URL and screenshot the canvas. The `?shot=` parameter stages
a deterministic scene — the same seed always paints the same frame, so the
screenshots are real renders of the game's own code:

| File | URL | What it shows |
| --- | --- | --- |
| `1-start.png` | http://localhost:8080/?shot=start&seed=1 | Dusk cliff, lighthouse dark, Maren by the cottage, Pip mid-scene, dialogue from Maren asking for help, inventory strip with **Oil can** and **Brass key** |
| `2-play.png` | http://localhost:8080/?shot=play&seed=1 | Pip at the lighthouse, lamp oiled and wicked, Maren's line about striking the match, inventory strip with **Matches** and **Captain's letter** |
| `3-end.png` | http://localhost:8080/?shot=end&seed=1 | Lamp lit, golden beam over the sea, "The Gull is safe!" banner, inventory strip with **Matches** and **Captain's letter** |

Each shot shows the painted scene with a character (Pip, red scarf, and
Maren), the glowing ✦ hotspot markers, a dialogue line, and an inventory
strip holding two objects. Save the files into `screenshots/` in this
directory (PNG, each under 256 KiB, long side at most 1280 px, short side at
least 480 px), then run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
to build the dossier.
