# Run log — u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee (run2)

## History

- Repo rooted with `makefun init` (beacon root commit holds only
  `.makefun/freshness.json`, then a LICENSE commit). An earlier hand-made
  anchor commit was discarded: this kit requires the init beacon root
  (a hand-made root was refused with freshness_missing on another entry
  in this batch). The discarded attempt lives in
  `u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee-run2-old-anchor`
  and was never pushed.

## Selection

- Brainstormed 16 candidates across 5 angles: AI self-aware, tech/modern life,
  everyday absurd, work/money wordplay, existential.
- Pairwise tournament in 5 groups (both orderings), winners round-robin,
  punch-up, final 3-way round-robin.
- Group winners: smart-fridge/Kelvin, software-updates-moved-buttons,
  plastic-plants-disappointed, Excel-spreadsheet-cry, universe-low-battery.
- Round-robin: Kelvin 4-0, Excel 3-1, low-battery 2-2, plastic plants 1-3,
  updates 0-4. Final 3-way winner: the Kelvin joke (sharpest surprise,
  most inventive twist).
- Eliminated as non-original: the "password is incorrect" joke (well-known)
  and the lemons/lemonade line (cliché). Web-checked the winning line:
  no verbatim match found for "smart fridge ... judges me in Kelvin";
  the classic Kelvin gag ("He's 0K now") is a different joke.

## Winner

> I told my smart fridge I'm on a diet and now it judges me in Kelvin.

- Characters: 68 (limit 280)
- Lines: 1
- Original: yes — original wording and punchline, not a retelling of a known joke.

## Verification

- Ran main.ts twice with node, MAKEFUN_OUTPUT_DIR pointed at two temp dirs.
- Both runs exited cleanly and produced byte-identical entry.txt matching
  the chosen joke exactly (joke + trailing newline).
