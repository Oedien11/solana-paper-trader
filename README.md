# 6-Hour Solana Paper Trader

[![make.fun](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/c/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/Oedien11/solana-paper-trader/rank.svg)](https://make.fun/c/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/Oedien11/solana-paper-trader/reward.svg)](https://make.fun/c/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)

A paper-trading bot for the [$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot](https://make.fun/c/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7) competition on [make.fun](https://make.fun). It trades 10 SOL of paper money on a 6-hour replay of Solana memecoin (pump.fun bonding-curve) data. Nothing is traded for real.

Referral code: `y6wk6ap4`

## Strategy

A selective early sniper, tuned on the kit's dev window (1,222 coins, 126,801 trades):

- **Entry:** a young coin whose recent tape shows broad buy flow — at least 30 distinct buyers and positive net SOL inflow over the last 60 slots — with real SOL reserves between 1 and 100 SOL. The strict buyer filter is the whole edge: loose entries lose ~-0.37 SOL over ~650 trips on the dev window, while requiring 30 distinct buyers cuts that to ~-0.06 over ~200 trips.
- **Size:** 0.01 SOL per coin (the 1%-of-real-reserve order cap binds first), added to only while the price stays above the last buy, up to 0.01 SOL total per coin — small stakes, because every round trip pays ~1.25% curve fees per side plus a fixed tx fee.
- **Exit:** sell the whole position on the first of take-profit +25% vs cost, stop-loss -5% vs cost, a 30% trailing stop from the peak value once armed at +20%, strong outflow, or a 150-slot max hold.
- **Guardrails:** tiny 0.01 SOL probe round trips keep the run above 20 coins and 120 fills if the main entries ever lag the pace; max 5 open positions; max drawdown on the dev window is under 1%.

## Layout

- `main.ts` — entrypoint: runs the strategy through the SDK shim.
- `strategy.ts` — the strategy (see `DEFAULT_PARAMS` for the tuned settings).
- `vendor/makefun-bot.ts` — the kit's `sdk/ts/makefun-bot.ts`, vendored byte for byte.

## Run

The grader runs `node /bot/main.ts` (Node 22.18+). To grade locally with the kit:

```sh
node cli/makefun.mjs grade-local --kit . --bot <this repo> --driver process
```

## License

MIT — see [LICENSE](LICENSE).
