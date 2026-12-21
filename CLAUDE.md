# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Random-winner boat race picker (Vietnamese UI). No build, no dependencies: open `index.html` directly in a browser.

- Self-check: `node check.mjs` (verifies the winner finishes first, motion never goes backwards, boats cross exactly at their finish time, and the winner distribution is uniform).

## Architecture

- `race.js`: pure logic as a classic script (no modules, so `file://` works). `makeRace(names, duration)` picks the winner uniformly with `crypto` **first**, assigns finish times (the winner's is the smallest), then generates speed curves and normalizes each boat's integrated position table so it reaches 1.0 exactly at its finish time. `sample(table, t)` interpolates. Never let visuals decide the result.
- `index.html`: everything else. There are two screens: `#setup` (name list, durations of 15/25/40/60 s, all persisted in `localStorage` under `dt-*` keys) and `#race` (canvas). Race phases are `ready → racing → done`. Pause is a timestamp (`pauseAt`) and resuming shifts `t0`. The race auto-pauses when the tab is hidden. The canvas world is 3400×600 units, scaled to the viewport height. The camera follows the leader and frames the finish once the winner crosses. Sound comes from the mp3 files in `assets/` and is played through `sfx(name, fallback)`. If a file can't play, it falls back to a WebAudio synth version (`startSynth`, `cheer()`, `fanfare`, `beep`). Licenses are listed in `CREDITS.md`, and the two CC-BY cheer files need attribution, so keep that file up to date when you swap assets. Muting sets `.muted` on every `SFX` element and the master gain node. Images live in `assets/img/` (Kenney CC0) and are loaded through `img(name)`. Every draw checks `ok(img)` and falls back to plain shapes. The spectators and the 3 rowers per boat use `pose(type, cheering, ...)`, which alternates the `cheer0` and `cheer1` frames. The dragon boat itself (hull, head, tail) is drawn in code in `drawBoat()`, so it can take each player's color. Crowd chatter bubbles and floating emoji are drawn on the canvas in `crowd()`, with lines picked by race mood (`wait/early/race/late/win`). The spectators are drawn in `drawWorld()`.
- `.ref/`: downloaded bundle of the original site, kept for reference only. It is not ours, so don't copy its assets, branding or text.
