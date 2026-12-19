---
name: deploy
description: Safar AI'ni serverga (Railway) chiqarish tartibi. Kod o'zgarishi tayyor bo'lganda, «chiqar», «deploy», «serverga yubor» deyilganda ishlatiladi.
---
# Safar AI'ni chiqarish

1. Tekshiruv: `npm run typecheck && npm run build` (xatosiz bo'lishi shart). Sinov fayllari (`*test.html`, kadrlar) repoda qolmasin.
2. Commit va push: `git push origin main` (oxirida egasining trailer qatorlari).
3. GitHub Actions'dagi «Safar AI image» ishini kuting:
   `gh api "repos/xadjibayev88/safar-ai/actions/runs?head_sha=$(git rev-parse HEAD)" --jq '.workflow_runs[] | select(.name=="Safar AI image") | .status+" "+(.conclusion//"")'` → `completed success`.
4. Railway (1-akkaunt, `mcp__Railway__set-variables`): project `c50378ef-7b83-4f71-8a97-3cb9905f8e35`, env `41bc716f-7877-4824-9ccd-506ebb97b3f6`, service `afae31cf-bdc6-4190-bd37-dd0f38643ac1`, `DEPLOY_REV=<commit sha 7 belgi>`. Bu yangi image'ni tortib, qayta ishga tushiradi.
5. Egasiga: Telegram mini ilovani yopib, qayta ochishni ayting.
