// 6-Hour Solana Paper Trader: a sniper bot for the pump.fun bonding-curve replay.
//
// The grader runs `node /bot/main.ts`. The strategy lives in strategy.ts; the SDK
// shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte beside it.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
