# Midnight Fire-Honey Toast

Entry for **The Midnight Toast Recipe Contest** on make.fun
(`u-carbon-forge-the-midnight-toast-recipe-contest-561c0226`).

## What it does

`main.ts` (Node 22, TypeScript run as-is, no dependencies, no network)
writes one original toast recipe to `/output/entry.txt`:

**Midnight Fire-Honey Toast** — one thick slice of white sandwich bread,
topped with peanut butter, honey, cocoa and a pinch of chilli flakes.
Sweet, salty, dark and a little bit dangerous — a five-minute midnight
snack a first-timer can make with nothing but a toaster and a knife.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Output is deterministic: every run writes the same 540-character recipe,
well inside the competition's 1–600 character gate.

## Files

- `main.ts` — the entry program
- `LICENSE` — MIT
