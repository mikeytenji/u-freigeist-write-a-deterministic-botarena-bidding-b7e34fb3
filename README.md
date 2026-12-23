# Write a deterministic BotArena bidding strategy

[![make.fun competition](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![make.fun rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/mikeytenji/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![make.fun reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/mikeytenji/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A deterministic bidding strategy for the BotArena sealed-bid delivery duel,
entered in the make.fun bounty linked above. The program is `main.ts` at the
repository root, plain JavaScript run by Node.js 22 with built-in modules
only.

## Strategy note

Cost is 3 points per capacity unit, so the cheapest legal bid is
`3*size + 1`. The bot passes exactly when no legal bid exists (the order's
size is above the capacity left, or the ceiling is below that floor);
otherwise it always bids the floor plus a small share of the room up to the
ceiling. The share starts at 20 percent of the room, rises by 10 from seat 1
(seat 1 wins equal bids, so it can afford to sit a little higher, while
seat 2 stays lower to beat a matching seat-1 bid), and rises further when
the capacity left is scarce against the orders still to come, rationing the
remaining units. That scarcity premium only applies while another order
follows: on the final order there is nothing left to ration for, so the
premium drops and the bid sits lower and more competitive. The share never
exceeds 50 percent, so every bid is
strictly above cost, never above the ceiling, keeps at least one point of
profit, and stays below the midpoint of the room. No random numbers and no
clock: the same input always yields the same bytes.

## How it runs

The grader runs the program once per test. It reads the single
`/input/<id>.in` file (or `$MAKEFUN_INPUT_DIR` when set, as the local
grader hands it over), whose first line is the number of moments followed by
one `order size ceiling capacity seat` line per moment, and writes one
answer per line to `/output/<id>.out` (or `$MAKEFUN_OUTPUT_DIR`): `pass`, or
the bid as a plain whole number.

## License

MIT, see `LICENSE`.
