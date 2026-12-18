---
title: "How to Split Land and Building Value When You Buy a Rental"
seoTitle: "How to Allocate Land vs Building on a Rental Property"
description: "Split a rental purchase between land and building using IRS rules and county assessor values, then record both accounts cleanly in QuickBooks Online."
date: 2026-12-18
tags: ["rental property", "depreciation", "QuickBooks", "real estate investors", "bookkeeping"]
draft: false
ogImage: "/images/og-images/allocate-land-vs-building-rental-property.webp"
---

When you buy a rental property, your closing statement shows one purchase price. It does not separate what you paid for the dirt from what you paid for the house.

Before your first tax return on that property, you need to allocate land vs building rental property value on your books. Land is never depreciated. The building is. If the whole purchase sits in one combined account in QuickBooks, your balance sheet stays incomplete and your CPA has to pause at tax time to sort it out.

Here is how I handle the split for rental clients in Utah. This is bookkeeping education, and your CPA makes the final call on the allocation and depreciation schedule for your tax return.

## Why the Split Matters

Under [IRS Publication 527](https://www.irs.gov/publications/p527), residential rental buildings are generally depreciated over 27.5 years under the General Depreciation System (GDS). Land does not wear out, so you cannot depreciate it. Its cost stays on your balance sheet until you sell.

That difference matters for two reasons. Putting 100% of the purchase into the building account overstates depreciation and invites trouble if the IRS reviews your return. Guessing too high on land shrinks your building basis and leaves legitimate deductions behind for the next 27.5 years.

Splitting the cost into Land and Building right after closing keeps QuickBooks aligned with your tax return from day one.

## Start With Your Total Basis

Make sure you are splitting the right total before you do the math. Your starting number is your total property basis from the purchase entry, which is usually higher than the contract price.

If you have not booked the closing statement yet, follow my post on [recording a rental property purchase in QuickBooks](/blog/record-rental-property-purchase-quickbooks/) first.

Under [IRS Publication 551](https://www.irs.gov/publications/p551), your basis includes the purchase price plus settlement fees and closing costs for buying the property. Examples include recording fees, legal and title search fees, surveys, and owner's title insurance, plus seller debts you agreed to pay like back property taxes.

Keep loan costs out of that total. Points, origination fees, and lender appraisals belong in a separate loan costs asset account because Publication 551 treats them as costs of getting the loan, deducted over the loan term. Escrow deposits for future taxes and insurance stay in an escrow asset account.

Capital improvements you make after closing and before the rental is ready and available for rent also add to basis under Publication 527. Those costs belong to the building or specific improvements, so keep them out of land. My post on [repairs vs. improvements on a rental](/blog/repairs-vs-improvements-rental-property/) covers how to separate repairs from capital additions.

## The IRS Rule: Relative Fair Market Value

Both IRS Publication 551 (under "Land and Buildings") and IRS Publication 527 (under "Separating cost of land and buildings") give the same rule for a lump-sum purchase.

Multiply your total basis by a fraction. The numerator is the fair market value of that asset at the time of purchase. The denominator is the fair market value of the whole property at the time of purchase.

Most residential purchase contracts do not list separate fair market values for the lot and the house. Both publications give a practical fallback: if you are not certain of the fair market values, you can divide the cost based on their assessed values for real estate tax purposes.

Publication 527 walks through an example. Suppose you buy a house and land for $200,000, and the latest tax assessment values the property at $160,000 total ($136,000 for the house and $24,000 for the land). The house is 85% ($136,000 divided by $160,000), and the land is 15% ($24,000 divided by $160,000). Applied to your $200,000 price, that gives $170,000 for the house and $30,000 for the land.

Use the county's ratio. Never plug the county's raw dollar amounts straight into QuickBooks, because assessed values rarely match what you paid.

## Utah Walkthrough Using the County Assessor

Pulling the county's land and building breakdown in Utah takes about two minutes.

1. **Look up the parcel.** For Salt Lake County properties, open the [Salt Lake County Assessor's View a Property Valuation](https://www.saltlakecounty.gov/assessor/view-a-property-valuation/) tool and enter the address or parcel number. Davis, Utah, and Weber counties each have their own parcel lookup, and every Utah county prints the split on the annual property tax valuation notice.
2. **Write down the three numbers.** Pull the land value, the building (or improvement) value, and the total valuation for the year you bought the property.
3. **Calculate the percentages.** Divide assessed land value by total assessed value for the land percentage. Divide assessed building value by total assessed value for the building percentage. Both should add up to 100%.
4. **Apply the ratio to your actual basis.** Multiply each percentage by your total capitalized basis from the closing statement.
5. **Save the backup.** Print the assessor page to PDF or take a screenshot and file it with your closing statement so your CPA has the exact record from the year of purchase.

### Worked Example

This is a hypothetical example to show the math. Suppose you buy a Utah single-family rental for $400,000 with $2,000 in buyer closing costs that go into basis (recording fees, title search, and owner's title insurance). Your total basis is $402,000.

You check the county assessor record and see:

- Assessed land value: $100,000
- Assessed building value: $300,000
- Total assessed value: $400,000

Calculate the ratio:

- Land: $100,000 / $400,000 = 25%
- Building: $300,000 / $400,000 = 75%

Apply that ratio to your $402,000 actual basis:

- **Land basis:** $402,000 x 25% = **$100,500**
- **Building basis:** $402,000 x 75% = **$301,500**

Land sits at $100,500 on your balance sheet. Building sits at $301,500, which becomes the starting point for your CPA's 27.5-year depreciation schedule.

![Three-step diagram showing how to apply a county assessor ratio to an example $402,000 rental basis. Example only: assessor values of $100,000 land and $300,000 building give a 25% land and 75% building ratio, which splits the $402,000 actual basis into $100,500 land (not depreciated) and $301,500 building (depreciated over 27.5 years).](/images/blog/allocate-land-vs-building-rental-property/assessor-ratio-walkthrough.webp)

One quick note if you also flip houses. You do not split land and building for depreciation on a flip you plan to sell. For flips, I use the asset method, where the purchase and rehab costs sit in a flips-in-progress asset account and move to cost of goods sold when the house closes.

## How to Record the Split in QuickBooks Online

Intuit's guide to [setting up an asset account in QuickBooks Online](https://quickbooks.intuit.com/learn-support/en-us/help-article/business-assets/set-asset-account-quickbooks-online/L0dQgTiSF_US_en_US) covers creating fixed asset accounts. QuickBooks includes built-in detail types for Land, Buildings, and Accumulated Depreciation.

For each rental, I set up a parent Fixed Asset account named by street address with three sub-accounts underneath:

- **123 Main St** (Fixed Asset, parent account)
  - **Land** (Fixed Asset, Land detail type)
  - **Building** (Fixed Asset, Buildings detail type)
  - **Accumulated Depreciation** (Fixed Asset, Accumulated Depreciation detail type)

![Diagram showing a QuickBooks Online parent fixed asset account named by street address with three sub-accounts: Land (Land detail type, not depreciated), Building (Buildings detail type, depreciated over 27.5 years), and Accumulated Depreciation (posted yearly from the CPA's tax return).](/images/blog/allocate-land-vs-building-rental-property/quickbooks-property-accounts.webp)

See how those accounts fit into the rest of a landlord's file in my guide to setting up a [chart of accounts for rental properties](/blog/chart-of-accounts-rental-properties/).

In the purchase journal entry, debit **123 Main St:Land** for $100,500 and **123 Main St:Building** for $301,500. If you already booked the whole $402,000 to one combined property account earlier this year, post one reclassification journal entry dated on the closing date:

- Debit **123 Main St:Land** for $100,500
- Debit **123 Main St:Building** for $301,500
- Credit the combined property asset account for $402,000

Tag the property's Class on every line if you track multiple rentals in one QuickBooks file. Attach the assessor PDF and closing statement directly to the journal entry. Leave Accumulated Depreciation alone until your CPA finishes your return, then book the CPA's yearly depreciation entry so your books stay tied to your tax filings.

## When the County Assessor Ratio Is Not Enough

The county assessor ratio is a practical starting point on most single-family rentals and small duplexes. Still, it is one support method among several.

[KBKG's guide on allocating land vs. building values](https://www.kbkg.com/tax-insight/how-to-allocate-land-vs-building-values-for-investment-property) notes that convenience alone does not prove an assessor ratio reflects true market conditions at acquisition. County assessments can lag behind the market, or a mass-appraisal model can put more weight on land than an independent appraiser would.

Ask your CPA about another method when:

- **The purchase price is large** and a 5% or 10% shift in land changes your annual depreciation by thousands of dollars.
- **The assessor ratio looks clearly off**, such as a county record showing 60% land on a heavily renovated house where the structure drives most of the value.
- **You already have a lender appraisal** that includes a separate land valuation or cost approach section.
- **You plan to order a cost segregation study.** Cost segregation separates qualifying building components and site improvements into 5-, 7-, and 15-year recovery periods under Publication 527, and the study usually reviews the land allocation as part of its work.

Your CPA can tell you whether the assessor ratio is enough for the deal or whether a separate land appraisal makes financial sense.

## FAQ

**Can I use the county assessor's dollar amounts instead of the percentage?**
No. Assessed values rarely match your actual purchase price. IRS Publication 551 and Publication 527 have you apply the ratio of land value to total assessed value against your actual basis.

**Do closing costs get split between land and building too?**
Yes, for closing costs that go into property basis under Publication 551 (recording fees, title search, legal fees, and owner's title insurance). Loan fees and escrow deposits stay in their own accounts and are left out of the split.

**What if I bought a condo or townhome with shared land?**
Check the county assessor record first. Many Utah townhomes and condos still show a land value for the unit's share of the common lot, while some condos show little or none. Confirm the right treatment with your CPA before booking zero land value.

**What if I bought a rental years ago and never split land from building in QuickBooks?**
Check the depreciation schedule on your prior tax returns first. Your CPA may already have separated land and building on Form 4562 even if QuickBooks still shows one combined asset. If the return has the split, your bookkeeper can reclassify QuickBooks to match. If the tax return itself never separated land, ask your CPA how to fix it.

## Need Your Rental Books Set Up Cleanly?

Purchase entries, land-to-building splits, and fixed asset accounts are part of the monthly [bookkeeping services](/services/) I offer for Utah landlords, flippers, and contractors. You can see our starting packages on the [pricing page](/pricing/), with every final quote set after we look at your actual books.

If you have a rental purchase sitting in one combined account, or a closing statement you still need recorded, [book a free books assessment](https://cal.com/summit-ledger-books/assessment-setup). We will review your setup and map out what it takes to get it clean. The assessment is free whether or not you hire me.
