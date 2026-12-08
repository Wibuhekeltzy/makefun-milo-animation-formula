import { mkdirSync, writeFileSync } from "node:fs";

const entry = `LOCK (verbatim): 'Milo, same small orange tabby, round head, cream muzzle/chest/paws, 3 forehead stripes, green eyes, teal collar+brass bell, chibi 2-head body, soft 2D storybook, ink outline, teal/amber; same dented brass rain lantern, warm core.' Attach sheet (ref 0.75)+prior last frame; never text-only.
TEMPLATE: [LOCK]+[action]+[lens/move]+[light]+neg 'morphing, extra limbs, new markings, text, style shift'.
CHAIN: Flux/Midjourney sheet (front/side/expressions, fixed seed)->approved stills->Kling/Runway img2vid 5s,16:9,24fps,motion 3/10,creativity 0.3,seed locked->1080p upscale->match-cut bell/lantern->QC vs sheet, regen drift.
SOUND: same rain -18dB, lantern 220Hz hum+chime at glow, felt-piano 3-note motif, same chirp, no dialogue.
SCENES:1 rainy street 24mm, shakes rain;2 alley 35mm track, finds lantern;3 50mm close, paw taps glass, hum starts;4 puddle reflection, glow spreads;5 steps, rain eases, lantern lights path;6 wide warm window, motif resolves. Teal/amber LUT, grain 12%.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log(`\n[${entry.length} chars]`);
