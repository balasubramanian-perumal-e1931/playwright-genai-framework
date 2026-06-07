#!/usr/bin/env node
/**
 * Append or update token counts in TOKEN_CONSUMPTION.md
 *
 * Usage:
 *   node scripts/log-token-session.js --input 120000 --output 45000 --notes "Phase 1"
 *   node scripts/log-token-session.js --recalculate
 *   node scripts/log-token-session.js --fill-last --input 50000 --output 12000
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LOG_FILE = path.join(ROOT, 'TOKEN_CONSUMPTION.md');

function parseArgs(argv) {
  const args = {
    input: null,
    output: null,
    notes: '',
    recalculate: false,
    fillLast: false,
    phase: 'Session',
    activity: 'Manual token entry',
  };

  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--recalculate') args.recalculate = true;
    else if (arg === '--fill-last') args.fillLast = true;
    else if (arg === '-i' || arg === '--input') args.input = Number(argv[++i]);
    else if (arg === '-o' || arg === '--output') args.output = Number(argv[++i]);
    else if (arg === '-n' || arg === '--notes') args.notes = argv[++i] ?? '';
    else if (arg === '--phase') args.phase = argv[++i] ?? args.phase;
    else if (arg === '--activity') args.activity = argv[++i] ?? args.activity;
  }

  return args;
}

function formatNumber(n) {
  return n.toLocaleString('en-US');
}

function parseTokenCell(cell) {
  const trimmed = cell.trim();
  if (!trimmed || trimmed === '—' || trimmed.startsWith('_')) return null;
  const num = Number(trimmed.replace(/,/g, ''));
  return Number.isFinite(num) ? num : null;
}

function recalculateTotals(content) {
  const tableStart = content.indexOf('## Session log');
  if (tableStart === -1) return content;

  const section = content.slice(tableStart);
  const lines = section.split('\n');
  let totalIn = 0;
  let totalOut = 0;
  let sessions = 0;

  for (const line of lines) {
    if (!line.startsWith('|') || line.includes('Date |') || line.includes('------')) continue;
    const cols = line.split('|').map((c) => c.trim());
    if (cols.length < 8) continue;
    const input = parseTokenCell(cols[4]);
    const output = parseTokenCell(cols[5]);
    if (input !== null && output !== null) {
      totalIn += input;
      totalOut += output;
      sessions += 1;
    }
  }

  const grand = totalIn + totalOut;
  const totalsBlock = `- **Total Input Tokens:** ${sessions ? formatNumber(totalIn) : '—'}
- **Total Output Tokens:** ${sessions ? formatNumber(totalOut) : '—'}
- **Grand Total:** ${sessions ? formatNumber(grand) : '—'}`;

  return content.replace(
    /- \*\*Total Input Tokens:\*\*[^\n]*\n- \*\*Total Output Tokens:\*\*[^\n]*\n- \*\*Grand Total:\*\*[^\n]*/,
    totalsBlock,
  );
}

function fillLastPendingRow(content, input, output, notes) {
  const total = input + output;
  const lines = content.split('\n');
  let filled = false;

  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i];
    if (!line.startsWith('|') || line.includes('Date |') || line.includes('------')) continue;
    if (line.includes('_paste from Usage_')) {
      const cols = line.split('|');
      cols[4] = ` ${formatNumber(input)} `;
      cols[5] = ` ${formatNumber(output)} `;
      cols[6] = ` ${formatNumber(total)} `;
      if (notes) cols[7] = ` ${notes} `;
      lines[i] = cols.join('|');
      filled = true;
      break;
    }
  }

  if (!filled) {
    console.error('No row with "_paste from Usage_" found. Use --input/--output without --fill-last to append.');
    process.exit(1);
  }

  return lines.join('\n');
}

function appendRow(content, args) {
  const date = new Date().toISOString().slice(0, 10);
  const total = args.input + args.output;
  const row = `| ${date} | ${args.phase} | ${args.activity} | ${formatNumber(args.input)} | ${formatNumber(args.output)} | ${formatNumber(total)} | ${args.notes || '—'} |`;

  const marker = '### Auto-logged sessions';
  const idx = content.indexOf(marker);
  if (idx === -1) {
    return content + `\n${row}\n`;
  }
  return content.slice(0, idx) + `${row}\n\n` + content.slice(idx);
}

function main() {
  if (!fs.existsSync(LOG_FILE)) {
    console.error(`Missing ${LOG_FILE}`);
    process.exit(1);
  }

  const args = parseArgs(process.argv);
  let content = fs.readFileSync(LOG_FILE, 'utf-8');

  if (args.recalculate) {
    content = recalculateTotals(content);
    fs.writeFileSync(LOG_FILE, content);
    console.log('Recalculated running totals in TOKEN_CONSUMPTION.md');
    return;
  }

  if (args.input === null || args.output === null || !Number.isFinite(args.input) || !Number.isFinite(args.output)) {
    console.error('Provide --input (-i) and --output (-o) token counts, or use --recalculate');
    process.exit(1);
  }

  content = args.fillLast
    ? fillLastPendingRow(content, args.input, args.output, args.notes)
    : appendRow(content, args);

  content = recalculateTotals(content);
  fs.writeFileSync(LOG_FILE, content);
  console.log(`Logged ${formatNumber(args.input)} input + ${formatNumber(args.output)} output tokens.`);
}

main();
