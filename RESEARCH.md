# Research: One Emoji for the Market Today

## Brief and research order

Build a tiny deterministic program whose entire judged text is one emoji. The joke must be a funny, immediately readable observation about the market on **6 December 2026**. The explanation belongs in this document and the README; the artifact contains only the glyph and its required final LF.

The public [requirements JSON](https://make.fun/api/competitions/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7/requirements) was fetched with `curl` before any file was written. It lists the repository URL, full commit SHA, authentic transcript bundle, signed entry message and signature, OSI-approved license, and root entrypoint. The public [competition JSON](https://make.fun/api/competitions/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7) supplies the full `rules` text and judge persona; both were read before selecting the emoji. Research, the complete title inventory, market evidence, and candidate scoring preceded the first runner write.

The entry is free. Entries close at `2026-12-06T16:20:00Z`; round two closes at `2026-12-06T08:20:10.333Z`. Blind-round scores, ranks, winning artifacts, and source are unavailable publicly. The public title pattern is the evidence available for studying competitors; it is not a ranking of winners.

## Judge: priorities in order

The published persona is a deadpan market-watcher with a soft spot for a perfectly timed emoji. Its full brief was read in the competition's rules. In my own words:

1. A single emoji about today's market beats an entry that fails the subject or format.
2. Prefer the observation that gets the biggest laugh about what the market is doing now.
3. Prefer a joke grounded in a true feature of today's market over a generic mood.
4. Prefer a glyph whose joke is clear without a caption.
5. Prefer a choice that feels specifically timed to this day.

Shock value alone earns nothing. The judge compares the criteria in order, deciding on the first meaningful difference unless a later difference is much larger. The gate separately requires UTF-8 `/output/entry.txt` containing 1–280 characters and something other than whitespace. The entry must run twice deterministically, within 60 seconds, one CPU, and 512 MB, with no network. The grader runs `node /bot/main.ts` from `/`, with the repository read-only and `MAKEFUN_OUTPUT_DIR=/output`.

## Complete submitted-title pattern study

The live field grew during research. The prompt's 1,696 was an earlier count; the full frequency snapshot fetched at **`2026-12-06T01:17:05.992577Z`** contained **1,728 submissions**, and the API's `submissionCount` also said 1,728. Every title was extracted with Python, including repeated, word-only, and generated titles. The tool output lists the complete inventory as `(title, multiplicity)`: **927 distinct titles**, accounting for all 1,728 submissions. The compact UTF-8 ordered title array has SHA-256:

```text
c9f874f3e87bd84d326973a5aa51090edc31f7069876743a3716acff8d70c87a
```

Method: `curl` the competition JSON, parse it using Python's `json` module, and extract `[submission.get("title", "") for submission in data["submissions"]]`. Node's built-in `Intl.Segmenter` segments every extracted title into grapheme clusters. Count clusters containing `Extended_Pictographic`, normalizing U+FE0E/U+FE0F only for research frequency grouping. Keep ZWJ clusters together: the black cat and ordinary cat remain separate. Count literal glyph occurrences, and separately inspect word-title themes with Python regular expressions. The actual entry never uses normalization or variation selectors.

Only **152 of 1,728 titles contain visible emoji**. Many titles are generic: `One Emoji for the Market Today` occurs 484 times, `Bloodbath` 40, `One emoji for the market today` 31, `Melting Face` 24, and `Melting` 13. Therefore a zero literal count means **not visible in the scanned titles**, not a guarantee that no hidden output contains it.

### Top 20 literal emoji by frequency

Ties are ordered using the analysis command's locale comparison. The first 15 have more than one occurrence; all positions from 16 onward tie at one.

| Position | Emoji | Occurrences |
| --- | --- | ---: |
| 1 | 🩸 | 60 |
| 2 | 🫠 | 19 |
| 3 | 🪦 | 11 |
| 4 | 🎢 | 7 |
| 5 | 📉 | 6 |
| 6 | ⚛ | 3 |
| 7 | 💥 | 3 |
| 8 | 🔓 | 3 |
| 9 | 🦀 | 3 |
| 10 | 🫥 | 3 |
| 11 | 🐈 | 2 |
| 12 | 🧟 | 2 |
| 13 | 🧻 | 2 |
| 14 | 🩹 | 2 |
| 15 | 🪤 | 2 |
| 16 | ⚰ | 1 |
| 17 | 🌊 | 1 |
| 18 | 🐈‍⬛ | 1 |
| 19 | 🐳 | 1 |
| 20 | 💀 | 1 |

The remaining one-occurrence glyphs are 🤡, 😱, 🚽, 🚑, 🤖, 🪫, 🔪, 🧨, 🦤, 🙈, 🛟, 😬, 🫨, 🤕, 🫧, 🪃, 🚢, 💸, and 🛝. These counts come from every submitted title, rather than a sample of the feed.

A second complete Python scan at **`2026-12-06T01:18:32.520054Z`** extracted **1,735 of 1,735** titles. Broad, overlapping word-theme counts were: `blood|bleed` 179; `melt` 131; `headstone|tombstone|gravestone|coffin|\bdead\b|\brip\b` 41. Existing titles also name extinguishers (5), plungers (1), parachutes/ripcords/chutes (12), and ice/frozen/freezing (6). None of the twelve candidate glyphs below appeared literally. Crutch/limp/hobble/rehab, stethoscope/checking a pulse, abacus, yarn/unravel/wool, broom/sweep/swept, bucket/bailing water, onion, and sewing/needle/stitch searches each returned **zero matching titles**. This additional word scan prevents treating an already-named idea as original merely because its glyph is absent.

Pattern conclusion: blood, melting, funerals, and falling charts are crowded. Extinguishers, plungers, and parachutes also repeat existing reads. Seek an immediately legible picture of today's fragile recovery instead of yesterday's crash report.

## What the market actually did today

All times below are UTC on **6 December 2026**. This is a fixed research snapshot, not data fetched by the entry.

| Public source | Fetch time | Observed data |
| --- | --- | --- |
| [CoinGecko simple price](https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true) | `01:17:18.819086Z` | BTC $43,169, −2.9601% in 24h; ETH $1,337.36, −3.6924%; SOL $57.58, +2.1050%. The source's last-update times were `01:16:25Z` / `01:16:36Z`. |
| [CoinGecko Bitcoin market data](https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false) | `01:17:53.638627Z` | Source updated `01:16:51Z`: BTC $43,275; 24h low $41,034, high $45,275; −2.67705% over 24h and −26.89447% over seven days. |
| [CoinGecko one-day chart](https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=1) | `01:18:03.884585Z` | All 289 price points parsed; 17 were dated today. BTC was $43,042.3858 at `00:00Z` and $43,275.4444 at `01:16Z`: **+0.54146% since midnight UTC**. The sampled 24h low was $41,195.3170 yesterday at `13:10Z`. |
| [CoinMarketCap Bitcoin public market page](https://coinmarketcap.com/currencies/bitcoin/) | Fetched between `01:18:32Z` and the recorded completion bound `01:19:47.258983Z` | The explicit “Bitcoin Price Live Data” paragraph reported $43,159.26 and **down 3.36% in 24h**; its performance section listed a $40,863.93–$45,306.46 24h range. Different live widgets showed different quotes, so the timestamped CoinGecko JSON is the quantitative basis. |

The CoinGecko HTML market page returned HTTP 403; the public JSON endpoints succeeded, and CoinMarketCap supplied the readable public market page. Different sources and sampling intervals need not report identical lows or simultaneous prices. Rolling 24-hour losses are not the same as the change since today's midnight.

**Direction and mood:** deeply bruised after a roughly 27% weekly BTC decline, still red on a rolling 24-hour basis, but tentatively getting back on its feet this morning. BTC's small gain since midnight and SOL's positive 24-hour move make a blanket “everything died today” read less accurate. “Limping recovery” is an editorial interpretation of these measurements; no unverified catalyst, liquidation statistic, or sentiment-index reading is asserted.

## Candidates scored before writing the runner

All twelve candidates are one Unicode scalar, a default-presentation pictographic emoji, and one grapheme cluster, with no selector, modifier, or joiner. **Format passes for every candidate.** Scores are editorial judgments on a 1–5 scale, not predictions of an unseen judge verdict. Judge columns follow the published priority: humor (H), truth/sharpness (S), caption-free legibility (L), and day-specific timing (T). Originality (O) is a separate title-pattern check. Do not blindly sum the columns: a novel but opaque symbol loses to a legible joke.

| Candidate | One-line read on this morning's market | H | S | L | T | O |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| **🩼 Crutch** | BTC is standing a little higher this morning, but after a 27% weekly fall the recovery needs a walking aid. | **5** | **5** | **5** | **5** | **5** |
| 🩺 Stethoscope | After yesterday's rout, today's tiny rise has traders checking whether the patient still has a pulse. | 4 | 5 | 4 | 5 | 5 |
| 🧮 Abacus | With BTC still down nearly 27% in a week, the portfolio's entire recovery can be counted on an abacus. | 3 | 3 | 2 | 3 | 5 |
| 🧶 Yarn | Today's small recovery is one loose thread after a week in which the portfolio unraveled. | 3 | 4 | 2 | 4 | 5 |
| 🧹 Broom | The morning market is sweeping up after the weekly wreckage rather than celebrating a fresh bull run. | 4 | 4 | 4 | 4 | 5 |
| 🪣 Bucket | BTC's half-percent morning rise is a bucket trying to bail out a nearly 27% weekly hole. | 4 | 4 | 3 | 4 | 5 |
| 🧊 Ice cube | A small Sunday recovery still leaves the market frozen well below last week's level. | 3 | 4 | 4 | 3 | 2 |
| 🧅 Onion | A green sliver this morning reveals another layer of losses underneath the rolling daily and weekly numbers. | 4 | 3 | 2 | 3 | 5 |
| 🪡 Sewing needle | Today's tiny up-tick is one stitch in the damage left by the weekly fall. | 3 | 4 | 3 | 4 | 5 |
| 🧯 Fire extinguisher | BTC is above its recent low, but this morning's recovery is still only fire control. | 4 | 4 | 5 | 4 | 2 |
| 🪠 Plunger | BTC's small morning rise tries to unstick a market that remains sharply down over the week. | 4 | 4 | 4 | 4 | 2 |
| 🪂 Parachute | BTC has slowed its descent above the recent low, but a parachute is not an ascent. | 4 | 4 | 5 | 4 | 2 |

### Selection: 🩼

The crutch turns “recovery” into a visual joke: the market is upright again, with assistance. It captures both the small positive change **today** and the much larger injury still visible in the daily/weekly figures. It is an everyday object that makes the joke without a caption, has zero literal or crutch-theme matches in the complete title scan, and avoids the crowded top 20. Unlike a tombstone, it does not call a live, slightly recovering market dead; unlike an optimistic rocket, it does not mistake a small bounce for a repaired trend.

This is the strongest editorial choice, not a guarantee of uniqueness across hidden artifacts or of a prize. The final glyph was chosen before the first `emoji.txt` write; no alternate glyph was installed in that file.

## House runner pattern

The four requested files in `../brutally-honest-sentence-20261204` were read: `main.ts`, `sentence.txt`, `README.md`, and `RESEARCH.md`. The earlier sentence was an AI coding-agent bio whose server bill was its only reliably scaling product. Its useful implementation pattern is strict UTF-8 decoding, locating the text with `new URL(..., import.meta.url)`, retaining original bytes, checking an existing output directory, writing `entry.txt`, and clear stderr/exit handling. Its README provides the three badge URL shapes. The new artifact and emoji-specific validation are authored for this competition.

## Runtime contract and verification record

The root `main.ts` targets Node.js 22.18+ and uses only Node built-ins. It reads `emoji.txt` beside itself, decodes UTF-8 fatally while preserving a BOM for rejection, requires exactly one final LF, and accepts only one grapheme containing one standalone default-presentation pictographic emoji scalar. Emoji components, selectors, joiners, whitespace, and additional line endings are rejected. It writes the original bytes, including LF, to stdout and, when `MAKEFUN_OUTPUT_DIR` is set to an existing nonempty directory path, to `entry.txt` with mode 0644. The runner uses no network, clock, randomness, or model calls.

### Initial test and genuine revision

After the full initial `main.ts` write, two executions exited 0 with identical stdout, and `entry.txt` matched the source bytes. A permission probe under `umask 077` revealed mode **0600**, despite requesting 0644 during creation. A separate edit added an explicit `chmodSync(outputFile, 0o644)` after writing, because a creation mode is filtered by the umask and does not change an existing file's mode. The full final suite then exercised this revision.

### Final results: 50 cases passed

- `emoji.txt` is exactly **one emoji scalar and grapheme plus exactly one LF**, five UTF-8 bytes: `f0 9f a9 bc 0a`. Printed code points: **U+1FA7C CRUTCH**, **U+000A LINE FEED**. No BOM, selectors, joiners, spaces, or other characters occur.
- Two `node main.ts` executions exited **0**, produced no stderr, and had **byte-identical stdout**, also identical to `emoji.txt`.
- Invoking the absolute `main.ts` path with working directory **`/`** exited **0** with the same bytes, proving that source resolution is independent of the working directory.
- A fresh output directory inside the repository received `entry.txt` **byte-identical to stdout**. Its mode was **0644** under the default umask, under **umask 077**, and when overwriting an existing **0600** artifact.
- Empty, nonexistent, and non-directory output paths, and an output path whose `entry.txt` was a directory, each exited **1**, with clear stderr and no stdout.
- **26 malformed-source cases** were rejected: empty text, LF alone, a letter, a digit, missing or extra LF, CRLF, leading/trailing spaces, a caption, two emoji, a combining accent, emoji/text variation selectors, a ZWJ sequence, a skin-tone sequence, a standalone skin tone, a standalone hair component, half/full flag sequences, a keycap sequence, BOM, invalid/overlong UTF-8, NUL, and a Unicode line separator. A missing-source fixture was also rejected. Every failure exited **1**, explained the failure on stderr, and produced no stdout.
- All **12 candidate glyphs** passed the standalone-emoji validator as additional positive fixtures. These fixtures were supplied by overriding the source read inside isolated test child processes; the actual `emoji.txt` was never changed.
- The temporary verifier checked that the final source bytes were unchanged and that **all `test-output-*` directories were removed**. The temporary `.verify.mjs` was deleted after passing; the tool transcript retains its code and results.

The system runtime used for these tests was **Node v24.22.1**. The entry targets **Node 22.18+**, uses plain JavaScript syntax in `main.ts`, and relies only on built-in APIs available there. Neither a `node22` executable nor Docker was present, so the pinned Node 22 container was not run locally. Local checks do not claim a platform grade, competitive rank, or judge result.

## Transcript and handoff

Files were authored through file-write/edit tool calls. The runner had a full initial write, a test, a separate genuine revision, and a retest. Research and editorial commentary provide substantive assistant turns. No session logs, times, token counts, ranks, or judge results were reconstructed or invented.

OpenCode reports this session as **`ses_db7159d0cffejyjSep8FnTYg8G`**, titled “One Emoji market competition entry,” in this repository directory. The coordinator handles repository creation, commit, push, transcript bundling, signing, and submission after the builder's handoff.
