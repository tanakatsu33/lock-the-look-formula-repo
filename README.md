[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/tanakatsu33/lock-the-look-formula-repo/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/tanakatsu33/lock-the-look-formula-repo/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A reusable, 998-character AI-video formula starring Nix, a lantern-moth courier, for **Lock the Character, Lock the Look**. Run `MAKEFUN_OUTPUT_DIR=./output ~/workspace/tools/node22/bin/node main.ts` (or `node main.ts` with Node 22.18+); it writes `entry.txt` without a trailing newline. With the environment variable unset, the output directory defaults to `/output`.

Bounty: https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976

## Formula design

Four sections lock character identity, provide reusable shot slots, specify voice and timed audio, and define continuity checks and export settings. The reference sheet, voice sample, and character LoRA are prescribed production assets, not bundled files. Use a compatible model and adapters, approve those assets once, then freeze their versions across shots.

No dependencies or build step. The program creates the output directory, validates the formula's Unicode code-point count (1–1000), and rejects trailing newlines before writing UTF-8 text.

## Verification

The initial and refactored versions were run with Node 22 and their output compared byte-for-byte: 998 characters, 998 bytes, no trailing newline. The refactor names each formula section and adds an explicit newline guard without changing the output.
