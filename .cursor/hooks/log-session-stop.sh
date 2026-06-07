#!/bin/bash
# Appends session metadata when an agent run completes.
# Token counts are NOT available to hooks — fill them via: npm run log:tokens

set -euo pipefail

INPUT=$(cat)
TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
LOG_FILE=".cursor/token-sessions.jsonl"

mkdir -p .cursor

# Extract fields if present (hook payload varies by Cursor version)
CONV_ID=$(echo "$INPUT" | node -e "
  let d='';
  process.stdin.on('data',c=>d+=c);
  process.stdin.on('end',()=>{
    try {
      const j=JSON.parse(d||'{}');
      const id=j.conversation_id||j.conversationId||j.session_id||j.sessionId||'unknown';
      process.stdout.write(String(id));
    } catch { process.stdout.write('unknown'); }
  });
" 2>/dev/null || echo "unknown")

echo "{\"timestamp\":\"$TIMESTAMP\",\"conversation_id\":\"$CONV_ID\",\"tokens\":\"fill via npm run log:tokens\"}" >> "$LOG_FILE"

exit 0
