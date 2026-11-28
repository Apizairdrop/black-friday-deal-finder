# DealHound — Real Black Friday Deals, Checked by Hand

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Apizairdrop/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Apizairdrop/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal-finder site for Black Friday and Cyber Monday 2026. **57 real deals**,
each checked by hand on 28 Nov 2026: sale price, usual price, discount, the store
link, when it was checked, and an honest verdict on whether it is really a deal.

## What it does

- Search, filter by category / store / discount / verdict, sort by best deal, biggest discount, biggest saving, or price.
- Every deal carries a verdict badge with evidence:
  - **NEW LOW** — lowest price ever tracked for that product (5 deals).
  - **STRONG DEAL** — a deep cut on a known product.
  - **ROUTINE SALE** — a typical seasonal sale; buy it only if you wanted it anyway.
  - **CHECK THE PRICE** — the "was" price looks raised, so the real saving is smaller than the tag claims.
- Same product at two stores is compared on the card ("Also at Walmart for $149").
- Best deals first by default. Phone layout included. No network requests — all local files.

## The research

`research/deals-checked.md` lists every deal with its price, store, source roundup
and check time. Prices were read from named deal roundups (The Shortcut, 9to5Mac,
CNN Underscored, PC Guide, The Gadgeteer, TradingView, Product Bible,
TechResearchOnline, Inksight, PopSci, PhoneArena). Nothing was invented.

Two honest findings are built into the site: no PS5 or Xbox console has an official
price cut this year (both makers raised prices in 2026), and two laptop "deals"
carry inflated reference prices — both are flagged on their cards.

## Run it

```sh
node serve.ts   # http://localhost:8080
```

## Files

- `app/index.html` — page structure
- `app/style.css` — all styling
- `app/app.js` — search, filters, sorting, rendering
- `app/deals.js` — the 57 checked deals (data only)
- `research/deals-checked.md` — the checked-deal log with sources
