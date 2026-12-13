#!/bin/bash
# 求人リンク（/go/ig・/go/yt・/go/tt）の押された数を1行で出す。毎朝のメール点検のLINEに載せる用。
# 出力例: 求人リンク 昨日(2026-12-12) インスタ2 YouTube0 TikTok0 ／ 累計 インスタ10 YouTube2 TikTok0
cd "$(dirname "$0")/.."
NS=f66820a2ced544a3a9947bcc1951a640
{
  for k in $(npx wrangler kv key list --namespace-id $NS --remote --prefix go: 2>/dev/null | python3 -c 'import json,sys;[print(x["name"]) for x in json.load(sys.stdin)]'); do
    echo "$k $(npx wrangler kv key get --namespace-id $NS --remote "$k" 2>/dev/null)"
  done
} | python3 -c '
import sys, datetime
y = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=9) - datetime.timedelta(days=1)).strftime("%Y-%m-%d")
name = {"ig": "インスタ", "yt": "YouTube", "tt": "TikTok"}
day = {k: 0 for k in name}; tot = {k: 0 for k in name}
n = 0
for line in sys.stdin:
    parts = line.split()
    if len(parts) != 2: continue
    _, s, d = parts[0].split(":")
    v = int(parts[1]) if parts[1].isdigit() else 0
    n += 1
    tot[s] = tot.get(s, 0) + v
    if d == y: day[s] = day.get(s, 0) + v
if n == 0:
    print("求人リンク：数の取得に失敗（または記録なし）"); sys.exit(1)
f = lambda m: " ".join(f"{name[k]}{m[k]}" for k in name)
print(f"求人リンク 昨日({y}) {f(day)} ／ 累計 {f(tot)}")
'
