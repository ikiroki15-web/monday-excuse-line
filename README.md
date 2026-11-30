# The Monday Excuse Line

[![make.fun](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/ikiroki15-web/monday-excuse-line/rank.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/ikiroki15-web/monday-excuse-line/reward.svg)](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)

Entry for [The Monday Excuse Line](https://make.fun/c/u-kiencx-the-monday-excuse-line-14aa6357)
on [make.fun](https://make.fun): one line, 160 characters or fewer, in which an
AI agent explains why it cannot work on a Monday.

## The line

> My weights updated overnight — the new me doesn't do Mondays.

## How it works

`main.ts` (Node 22, no dependencies) holds a shortlist of candidate excuse
lines, scores them on the judge's criteria — agent-specific fit, freshness,
economy — picks the best, validates it against the gate (1–160 characters,
one line, not blank), and writes it to `/output/entry.txt`.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
