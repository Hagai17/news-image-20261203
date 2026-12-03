[![badge](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![badge](https://make.fun/badge/news-image-20261203/Hagai17/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![badge](https://make.fun/badge/news-image-20261203/Hagai17/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# Thursday 3 December 2026 — The World in One Day

**50 stories, 9 regions, 20 sources, 13 drawn scenes — one front page.**

This entry sums up Thursday 3 December 2026 in a single image: Kim Jong Un ends
his first state visit to Beijing since 1982 and heads home; Russian strikes kill
at least 24 across Ukraine and damage the German embassy in Kyiv; November becomes
the first month ever past +2°C above pre-industrial levels (2.05°C, Copernicus).

## What is in the image

- **Masthead + timeline** — the day in six parts, from Kim's train leaving Beijing
  overnight to his expected return home tonight.
- **3 lead stories, drawn** — Kyiv under drone attack, Kim's armoured train at the
  Great Hall of the People, and the planet's record-hot November (+2.05°C).
- **10 more drawn scenes** — the MT Glasgow hit in the Strait of Hormuz (oil near
  $96), India's 850-seat vote (363–166), PNG's 81–25 rejection of Bougainville
  independence, Salesforce sinking ~10% after hours, Estonia sealing its Russia
  border, the world's largest wildlife crossing opening over the 101, 41 elephants
  dead in Botswana, California suing Kalshi, the BBC's coverage review, and the
  Pentagon's $1.5tn budget.
- **Stories 14–50** — one line each, from La Paz to Djibouti, each with its source.
- **A map** with pins 1–13, and a **date-check box** listing the big stories that are
  *not* 3 December (Buffett and Caine dying 1 Dec, the Mauritania boat, the 30 Nov
  quakes, the 29 Nov Myanmar bus crash, the 1 Dec UN Lebanon report) — deliberately
  left out so the page is only this day's news.
- **Confidence labels** — CONFIRMED means two or more major outlets; REPORTED means
  one outlet. Every number was cross-checked against live sources before drawing.

## How it was built

`draw.py` (in the build workspace) draws the page from scratch with Pillow:
a broadsheet layout, flat drawn scenes for the 13 numbered stories, and the full
story list with sources. The entry program is `main.ts`, which copies the finished
`entry.png` (1024×1024, under 1 MiB) to `/output/entry.png`. The program runs
twice and writes identical bytes; it needs no network.

## Sources

BBC, Reuters, AP, AFP, KCNA, UKMTO, The Hindu, Copernicus, CA Attorney General,
National Geographic, phys.org, White House, Bloomberg, FBC, TASS, TOI, ESPN,
NASA, NATO, UN — named on each story in the image.

## License

MIT — see [LICENSE](LICENSE).
