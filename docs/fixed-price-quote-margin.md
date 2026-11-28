# Fixed-price freelance quotes: distinguish margin from markup

A quote should cover your estimated labor and other costs, not just the visible transaction fee. This worked example uses a hypothetical single currency and a simplified proportional plus fixed fee.

## Example

| Input | Amount |
|---|---:|
| 10 hours at an internal cost of $20/hour | $200 |
| Direct expense | $30 |
| Contingency, 10% of base cost | $23 |
| Total cost budget | $253 |
| Transaction fee | 10% of sale price plus $0.50 |
| Target profit margin | 20% of sale price |

With price P, estimated profit is P − 253 − (0.10P + 0.50).

To target a margin of 20%, require P − 253 − (0.10P + 0.50) ≥ 0.20P.

Therefore P ≥ 253.50 / 0.70, approximately $362.142857. Rounding up to cents gives $362.15 before considering fee-rounding rules. If the fee is rounded upward to cents, the fee is $36.72 and the profit is $72.43, exactly 20% of $362.15.

## Free interactive calculator

Download [Margin vs. Markup Calculator](../tools/margin-markup.html) and open the HTML locally in a browser. Enter the total cost and selling price to check gross profit, margin and markup; include any known fees in your cost. The free calculator does not estimate fees automatically or solve for a target price.

## Do not confuse markup and margin

A 20% markup on $253 is $303.60. The illustrative fee would be $30.86 if rounded upward, leaving $19.74 profit, only about 6.50% of the sale price.

For a real quote, check the provider's actual rounding, fee basis, currency and tax treatment, and allow for refunds or extra work. A projected margin is not a guarantee of realized profit.

## Control scope before sending the quote

Write down the deliverables, acceptance criteria and included revision allowance. If a later request changes the scope, calculate the extra cost and obtain agreement before continuing.

Optional paid companion: [Scope Change Decision Kit](https://zhuanzhu.gumroad.com/l/ihnxdf?utm_source=github&utm_medium=tutorial&utm_campaign=quote_margin), an editable English Markdown set of project change templates and communication examples.

Optional paid calculator: [Fixed-Price Quote Calculator](https://zhuanzhu.gumroad.com/l/lfils?utm_source=github&utm_medium=tutorial&utm_campaign=quote_margin), a Python source-and-guide kit for conservative cent-rounded estimates. The calculator reserves one extra cent before division, so its worked example returns $362.16 rather than the simple lower bound of $362.15 above.

If both paid workflows are useful to you, the [Freelancer Pricing & Scope Bundle](https://zhuanzhu.gumroad.com/l/thofo?utm_source=github&utm_medium=tutorial&utm_campaign=freelancer_bundle) contains the quote calculator source and scope-change templates for $9.99. The free calculator above remains independently usable.

These links are commercial; the calculation above is free. This is a synthetic operational example, not financial, tax or legal advice. Prepared with AI assistance.
