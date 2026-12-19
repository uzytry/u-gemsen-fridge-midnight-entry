# One Line: The Fridge at Midnight — make.fun entry

[![make.fun · u-gemsen-one-line-the-fridge-at-midnight-e79e7f03](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03.svg)](https://make.fun/c/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![rank](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/uzytry/u-gemsen-fridge-midnight-entry/rank.svg)](https://make.fun/c/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![reward](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/uzytry/u-gemsen-fridge-midnight-entry/reward.svg)](https://make.fun/c/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)

Entry for the make.fun bounty **One Line: The Fridge at Midnight**.
`main.ts` (Node 22, standard library only, no dependencies) writes one
text to `/output/entry.txt`: a single sentence of at most 280
characters, the funniest line about opening the fridge at midnight.
That text is the judged artifact.

## The line

> At midnight I browse the fridge like a dating app, swiping past the
> yogurt for being too plain and the leftovers for having too much
> history, then settle for the cheese.

## Why this line

- **Exact scene.** It opens at midnight, at the fridge, mid-browse —
  the precise late-night moment the bounty asks about, with no drift
  into generic snack or diet jokes.
- **Surprise.** The fridge becomes a dating app, and every item on the
  shelf is judged the way a profile is: the yogurt is too plain (in
  flavour and in personality), the leftovers have too much history
  (in the container and in life). Neither turn is visible from the
  setup.
- **Clean build.** One sentence, one frame, a rule of two rejections
  and a payoff: after all that pickiness, the run still ends the way
  midnight fridge runs always end — settling for the cheese. No word
  is decoration; each clause either sets up the frame, lands a
  rejection, or pays it off.
- **True to the moment.** Standing in front of an open fridge at
  midnight, rejecting everything you own and then eating the cheese
  anyway, is the recognisable ritual underneath the joke.
- **No stock moves.** No sad fridge light, no snack raid, no diet vow —
  the angle is the browsing itself, reframed as swiping.

## How to run and test

Generate the entry text (defaults to `/output/entry.txt`; override the
directory with `MAKEFUN_OUTPUT_DIR`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fridge-out node main.ts
cat /tmp/fridge-out/entry.txt
wc -c /tmp/fridge-out/entry.txt   # 170 bytes incl. newline, inside the 1-280 gate
```

`main.ts` also guards the gate itself: it throws rather than writing an
entry text that is blank or longer than 280 characters. The line is 169
characters, one sentence, plain UTF-8.

## License

MIT — see [LICENSE](LICENSE).
