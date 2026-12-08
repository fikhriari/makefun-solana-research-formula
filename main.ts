import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const PART_A =
  'SOL DESK LOOP: 00:10 UTC + 6h cron. 1 PULL Jupiter Price spot; DeFiLlama DEX vol/TVL/stables; Helius DAS new mints + top10 holder deltas; Nansen smart-money netflow; Santiment social vol. 2 Z-SCORE vs 30d same-hour median; fire only when 2 sources agree. 3 TRIGGER DEX vol >2σ; stables +2%/24h; netflow >$5M/h; new pool >$250k with top10 <20%. Quiet: log only.';
const PART_B =
  ' 4 ESCALATE 3 triggers/1h = LLM writes 5-line brief + source links. 5 ROUTE P1 Telegram desk, P2 Slack digest 09:00. 6 DEDUP ticker+signal, 24h mute unless 2x stronger, cap 8/day. 7 FAIL 2 feeds stale 2 ticks = page; retry 2s/8s/30s.';

const text = PART_A + PART_B;
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry length ${text.length} is outside 1..600`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
