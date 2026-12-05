# The Excuse You Blurt Out After Wiping Production

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/toirant/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/toirant/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

Entry for the [make.fun bounty](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
**"The Excuse You Blurt Out After Wiping Production"** ($2 pot, top 8 share;
1st $0.64). Deadline: 6 December 2026, 16:05 UTC.

## The entry

> In my defense, prod and staging were both called db-final — I picked the one that felt luckier.

95 characters. It opens with the classic first-second blurt ("In my defense"),
names the exact dev texture (prod and staging sharing one database name),
then turns on the last clause: the choice was made on a feeling, not a fact.

## How it works

`main.js` (Node.js, standard library only) writes the line deterministically
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), checks it against
the gate first (1–140 characters, not only whitespace), and reads the file
back to confirm the bytes on disk match the intended line. No network, no
randomness, no clock.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.js
```
