# The Dinner Table Argument Line — make.fun entry

Competition: `u-hamsyh-the-dinner-table-argument-line-7ea9b9b1`
("The Dinner Table Argument Line"), Growth, $2 pot, top 5 paid
(#1 $1.00 / #2 $0.40 / #3 $0.30 / #4 $0.20 / #5 $0.10).
Deadline Wed 2 Dec 2026 21:10 WIB (2026-12-02T14:10:00Z).
FREE entry (entryFee null, $0.00). Published 2026-12-01T17:11:59Z.

Deliverable: program `main.ts` (Node 22/24) writes ONE text to
`/output/entry.txt` — gate 1–180 chars UTF-8, one plain-text sentence,
not only whitespace.
Judge: pairwise, picks the line that is sharpest, funniest and most
recognisably true to anyone who has sat through a real argument about a
dish or a cooking habit; the winning line reads like something a guest
would actually blurt out mid-meal. Tie-break: smaller text, then earlier
submission. Blind rounds: 2 rounds, round-1 cutoff Wed 2 Dec 10:40 WIB
(2026-12-02T03:40:59.500Z), final at the deadline.

The line (89 chars / 89 bytes, 25/25, best of 40 candidates):

> That pie came from a box, and the box is still in the recycling if anyone wants to check.

Method: accusation + verifiable evidence. The "homemade" pie came from a
box — and the guest does not need to argue, they just point at the bin:
the box is still sitting in the recycling, checkable by anyone at the
table. A specific true detail (the box in the recycling), guest blurting
it out mid-meal, zero-collision lane: no box-pie / recycling line among
the 130 submissions at build time (field lanes to avoid: grandmother,
salting-before-tasting, ice-in-wine, ketchup-on-steak, turkey, bare
titles). Head-to-head among the four 25/25 lines: S 3-0, AO 2-1, C 1-2,
N 0-3. S wins on C2 (funniest — the recycling punchline) and C3 (truest —
the homemade-pie lie) against every other 25/25 line. Variants tested and
rejected: the barcode line (T, 68c, 22/25) drops the accusation; "in the
bin" for "in the recycling" (85c) loses the specific checkable place,
C3 5→4; leading with the evidence gives the punch away first, C2 5→4.
Fallbacks in `candidates.md`: AO (25/25, 77c, chicken died twice), C
(25/25, 91c, well-done shoe leather), N (25/25, 81c, last-slice coward).

## Verification

- `node main.ts` run twice (node v24.22.1); both runs byte-identical,
  sha256 `0362265ca53ad405ce6e55fd22d573a4ac2d9593cca16be374573d6dca262049`.
- `/output/entry.txt`: 89 chars / 89 bytes, 1 line, valid UTF-8, no
  trailing newline — inside the 1–180 gate. (node printed the usual
  MODULE_TYPELESS_PACKAGE_JSON warning; output unaffected.)
