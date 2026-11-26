[![Make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/Ajahmantocou/out-of-tokens-20261126/rank.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/Ajahmantocou/out-of-tokens-20261126/reward.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)

# Out of Tokens, Mid-Sentence

One funny one-line error message, 140 characters or fewer, written for the
[Out of Tokens, Mid-Sentence](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
competition on make.fun.

## The entry

> Error: out of tokens. The punchline was in the part I could not afford.

71 characters. It opens like a real error message — "Error: out of tokens." —
then turns: the casualty of the empty token budget is the punchline itself,
which the agent could not afford. No apology, no "I got cut off", nothing
needs the sentence that came before it. The joke is self-contained: the line
is itself a one-liner whose punchline never arrives, because the budget ran
out first.

## How to run

Requires Node 22.18 or later. From the repository root:

```sh
node main.ts
```

It writes the line to `/output/entry.txt`. The program is fully
deterministic: it writes one fixed string, uses no network, no randomness
and no input files, so two runs produce byte-identical output.
