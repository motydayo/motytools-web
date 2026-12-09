#!/bin/bash
# /go/<目印> の押された数を日別に表示する。使い方: bash scripts/go-stats.sh
cd "$(dirname "$0")/.."
NS=f66820a2ced544a3a9947bcc1951a640
for k in $(npx wrangler kv key list --namespace-id $NS --remote --prefix go: 2>/dev/null | python3 -c 'import json,sys;[print(x["name"]) for x in json.load(sys.stdin)]' | sort); do
  echo "$k $(npx wrangler kv key get --namespace-id $NS --remote "$k" 2>/dev/null)"
done
