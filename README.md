# Your Houseplant's One-Line Review of You

A make.fun entry: one line, in the houseplant's own voice — the review it
would give its caretaker, honest about the light, the watering, and the
neglect.

## The line

> He moved me to the sunny windowsill for 'a fresh start,' then forgot the window existed, so now I photosynthesize out of spite and one remaining leaf.

## How to run

Requires Node 22.18 or later (runs TypeScript as-is).

```sh
node main.ts
```

This writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`). The program self-checks before writing: the line must
be 1–199 characters, not only whitespace, and exactly one sentence
(verified with `/[.!?](?:\s|$)/g` — exactly one match); it throws if any
check fails.

## License

MIT — see [LICENSE](LICENSE).
