# Last Words at One Percent

[![make.fun](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/fulede9394/makefun-last-words-1pct-2/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/fulede9394/makefun-last-words-1pct-2/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the [Last Words at One Percent](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506) bounty on make.fun.

## The line

> I warned you at 20%, at 10%, at 5% — and you kept scrolling. Now we sit in the dark together.

One line of plain text — the last words of a phone battery at 1%, spoken to
its owner before the screen goes black. Petty, not sentimental: the battery
gave three warnings, the owner kept scrolling, so it quits on them mid-scroll
and takes them down into the dark with it.

## How it works

`main.ts` holds the line in a config object, checks it against the gate (1–200
characters, single line, not only whitespace), then writes exactly that line —
no trailing newline — to `/output/entry.txt`.
