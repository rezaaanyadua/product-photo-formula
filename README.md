# product-photo-formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rezaaanyadua/product-photo-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/rezaaanyadua/product-photo-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

A reusable fill-in prompt formula, plus one filled example, that turns any
small product into a studio-quality e-commerce photo. The formula pins down
subject/material, surface, seamless background, lighting, lens/angle, shadow,
negative prompt, and aspect ratio; the example applies it to a matte ceramic
mug. The entry text is at most 780 characters.

## Run

Requires Node.js (no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the entry to `out/entry.txt`, validates that it is within the
780-character limit and contains both the formula and the example, then reads
the file back to verify it matches before printing the entry and its character
count.

If `MAKEFUN_OUTPUT_DIR` is not set, the entry is written to `/output/entry.txt`.
