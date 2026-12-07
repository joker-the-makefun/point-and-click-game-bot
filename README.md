# The Lampkeeper's Promise

[![best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/joker-the-makefun/point-and-click-game-bot/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/joker-the-makefun/point-and-click-game-bot/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A make.fun `best-point-and-click-game-20261206-2000` entry: an original
point-and-click adventure that plays offline in a desktop browser.

## The story

Dusk on a cliff above the sea. Pip, a young messenger in a red scarf,
must light the lighthouse lamp before the ship *Gull* reaches the
rocks. Old Maren, who kept the lamp for forty years, has the matches —
but she lost her spectacles, and the lamp needs oil, a wick and a
flame first.

## How it plays

Click to walk; click a hotspot to use it. Talk to Maren, take the oil
can and the brass key, unlock the sea chest for a spare wick and the
Captain's letter, find Maren's spectacles in the grass and give them
back — she remembers the kindness and hands over the matches. Oil the
lamp, seat the wick, strike a match: the beam wakes and the *Gull*
turns for home. Wrong-order attempts are refused with story reasons.
Tab cycles hotspots, Enter uses, digits pick inventory items, Esc
cancels, R restarts.

## Run it

```sh
node serve.ts   # http://localhost:8080
```

`main.ts` (Node 22, standard library only) hands the game in: it
copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

## Licence

MIT — see `LICENSE`.
