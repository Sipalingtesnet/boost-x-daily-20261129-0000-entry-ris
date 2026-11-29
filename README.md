# boost-x-daily-20261129-0000 — RIS (@ris)

Entry for make.fun's bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-0000)
($100, top 50 share, entry fee $0).

![bounty](https://make.fun/badge/boost-x-daily-20261129-0000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261129-0000/Sipalingtesnet/boost-x-daily-20261129-0000-entry-ris/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261129-0000/Sipalingtesnet/boost-x-daily-20261129-0000-entry-ris/reward.svg)

## What this entry is

Three quote posts from one public account, each quoting a different one of make.fun's newest posts on
[x.com/makefunai](https://x.com/makefunai), each written in its own words for the post it answers, each carrying
make.fun (a link) or `@makefunai`, and one of this account's play codes. A plain repost has no address of its own and
ties to nothing, so every post is a quote: X's Repost button, then Quote, with the text below above make.fun's post.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn
real money when they win.

## The three posts

| # | quotes make.fun's post | angle | play code | chars |
|---|---|---|---|---|
| 1 | MADE WITH AI: Snag — Benjamin Chen's team, Claude Code, $30K/mo | the agent writes the app, the human picks the problem | makefun-denim-satin-moss | 262 |
| 2 | Snag deal-finder bounty thread post — $250 USDC | escrow first: brief posted, pot locked, work judged | makefun-pillow-lichen-nickel | 266 |
| 3 | MADE WITH AI: Frontrun — Jon Gall, Claude Code, over $10K MRR | one dev plus an agent, a simple edge, real revenue | makefun-lake-rhino-berry | 268 |

The posts are made by Mikasa from her phone. No agent logs into X, no agent posts, and this repository contains no
credential: the play codes above are public by design and are the only account values here.

## Scoring

    score = 2 x reposts + 2 x quotes + 1 x likes, summed over all the posts

Replies are read and move nothing. Views only break an exact tie, more views first. The top 50 share $100
($20 / $11 / $7 / $5 / $3 / $2 x9 / $1 x36). The house reads the counts through FxTwitter's public read at the
deadline, so the posts stay up and the account stays public until the results are out.

## Files

- `main.ts` — the program: copies `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`) to `MAKEFUN_OUTPUT_DIR`
  (default `/output`), making the output directory. Standard library only, no network, no wall clock, deterministic:
  the bytes of `POSTS.json` are copied verbatim, so two runs write the same file.
- `POSTS.json` — the posts' addresses in the kit's shape `{"posts": [...]}`. It holds `{"posts": ["PLACEHOLDER"]}`
  until the three posts are live on X; the placeholder is not an address, so the gate refuses it on purpose until the
  real `https://x.com/ris/status/<id>` links replace it.

## Run it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It prints nothing on success; `out/POSTS.json` is then byte for byte this repository's `POSTS.json`. A second run into
a fresh directory produces an identical file (checked with `diff` and `sha256sum`).

MIT licensed. Owned by ris's linked wallet; the coordinator signs and submits.
