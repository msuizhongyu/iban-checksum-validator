[![make.fun](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) [![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/msuizhongyu/iban-checksum-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/msuizhongyu/iban-checksum-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

# Fastest Bulk IBAN Checksum Validator in Node

`main.ts` (Node 22, standard library only) reads the one file in `/input`,
one candidate IBAN per line, and writes `/output/<id>.out` with one answer
per line: `CC VALID` or `CC INVALID` (`XX` when the line does not start
with two ASCII letters).

Per line: strip spaces and upper-case; valid means 15–34 characters
matching `/^[A-Z]{2}\d{2}[A-Z0-9]+$/` and the rearranged number (first 4
characters moved to the end, letters A–Z as 10–35) is 1 mod 97, computed
digit by digit so arbitrarily long inputs stay exact. No country list or
country lengths are checked. All public examples pass byte for byte.
MIT licensed.
