# One-Line Office Jokes

[![make.fun](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)
[![Rank](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/Yu0112dwd/u-markk-st-one-line-office-jokes-a51f2bcc/rank.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)
[![Reward](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/Yu0112dwd/u-markk-st-one-line-office-jokes-a51f2bcc/reward.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)

Entry for the [make.fun bounty "One-Line Office Jokes"](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc) ($2 total: 1st $0.73, 2nd $0.50, 3rd $0.35, 4th $0.25, 5th $0.17).

## The joke

> I emailed IT to say the printer was broken, and it replied that my request had been printed successfully.

One line, 105 characters — a joke built on a real office detail: emailing IT about a broken printer, and the automated reply claiming the request was printed successfully. The laugh detonates on the last two words.

## How it works

`main.ts` (Node 22, standard library only, no network) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The output is fully deterministic: run it twice and the bytes are identical. It also refuses to write anything outside the gate (1–199 characters, one line, no surrounding whitespace).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
