import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Keep identity, shot controls, audio, and finishing independently reviewable.
const bible = `Bible: Nix the lantern-moth courier; 3 heads tall, oval face, wide-set amber eyes, left white forelock, twin antennae; #25344A coat, #F6C65B wings, #F3E9D2 face; red satchel RIGHT hip. Freeze nix-sheet.png (front/side/back+6 faces), nix-voice.wav, seed 731942, model/version, Nix LoRA .65+IP-Adapter Plus .80. Paste bible verbatim per shot; no redesign, mirrored marks or wardrobe swaps.`;
const shot = `Shot: [place][action/pose][emotion][camera][seconds][line][SFX@time]; ref sheet+last approved frame; carry prop/wing state, light and screen direction across cuts; never chain an unapproved frame.`;
const voice = `Voice: clone nix-voice.wav, one voice ID every line; warm alto, median F0 196Hz, 150wpm; speech first, 200ms handles; lip-sync <=40ms. Room tone; SFX on contact; music -12dB under speech; -14 LUFS.`;
const finish = `QC: start/mid/end vs sheet: hex ΔE<=3, eye gap ±5%, F0 ±5%; drift=>re-anchor, not new seed; mouth=>resync; flicker=>deflicker; hands=>inpaint. 2x upscale; 12->24fps, recheck mouths; 1080x1920 H.264 15Mbps, AAC 48kHz.`;

// Explicit separators preserve the original bytes; no final separator is added.
const formula = [bible, shot, voice, finish].join("\n");
// Count Unicode code points rather than UTF-8 bytes or UTF-16 code units.
const length = Array.from(formula).length;
if (length < 1 || length > 1000) {
  throw new Error(`Formula must contain 1–1000 characters; got ${length}`);
}

if (/[\r\n]$/.test(formula)) {
  throw new Error("Formula must not end with a newline");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), formula, "utf8");
