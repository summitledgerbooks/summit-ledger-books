/**
 * Repair or improvement calculator: questions, result copy and the rules.
 * Numbers and tests follow IRS Publication 527 and the tangible property
 * regulations FAQ, the same sources as the repairs vs. improvements post.
 */

export const DE_MINIMIS_LIMIT = 2500;
export const SMALL_TAXPAYER_BASIS_CAP = 1_000_000;
export const SMALL_TAXPAYER_DOLLAR_CAP = 10_000;
export const SMALL_TAXPAYER_RATE = 0.02;

const YES_NO_UNSURE = [
  { id: "no", label: "No" },
  { id: "yes", label: "Yes" },
  { id: "unsure", label: "Not sure" },
];

export const QUESTIONS = [
  {
    id: "status",
    prompt: "What kind of property is the bill for?",
    options: [
      { id: "rental", label: "A rental that already has a tenant or is listed for rent" },
      { id: "preservice", label: "A rental I bought and am still getting ready to rent" },
      { id: "flip", label: "A house I'm fixing up to sell" },
    ],
  },
  {
    id: "betterment",
    prompt: "Betterment: did the work fix a problem that was there when you bought the place, add on to it, or make it bigger, stronger or better than before?",
    help: "Examples: a new deck, a larger water heater, upgraded wiring, fixing a foundation defect the seller left.",
    options: YES_NO_UNSURE,
  },
  {
    id: "restoration",
    prompt: "Restoration: did the work replace a major part or a whole system, or rebuild something to like-new condition?",
    help: "Examples: a full roof, a furnace, all the flooring. Patching part of a roof or swapping one broken part is not this.",
    options: YES_NO_UNSURE,
  },
  {
    id: "adaptation",
    prompt: "Adaptation: did the work change the property to a different use than when you first rented it?",
    help: "Example: turning a single-family rental into office space.",
    options: YES_NO_UNSURE,
  },
  {
    id: "recurring",
    prompt: "Is this upkeep you expect to do more than once in 10 years?",
    help: "Examples: yearly HVAC service, gutter cleaning, pest control.",
    options: [
      { id: "no", label: "No" },
      { id: "yes", label: "Yes" },
    ],
  },
];

export const VERDICTS = {
  repair: {
    title: "This looks like a repair.",
    body: "None of the three improvement tests fit, so the cost is generally a repair you deduct this year.",
    code: "In QuickBooks, code it to Repairs and Maintenance. Tag the property and write what was done in the memo.",
  },
  improvement: {
    title: "This looks like an improvement.",
    body: "At least one of the three tests fits, so the cost is generally capitalized and depreciated over time.",
    code: "In QuickBooks, code it to your improvements fixed asset account for that property. Attach the invoice and note which system the work touched.",
  },
  unsure: {
    title: "This one needs your CPA.",
    body: "Nothing you answered points to an improvement for sure, but at least one test is unclear. The rules ask for judgment on your own facts.",
    code: "Code it to the improvements account for now, attach the invoice, and write a memo on what was done. Moving it to repairs later is easy once your CPA decides.",
  },
  preservice: {
    title: "This is likely part of the cost of the property.",
    body: "Work done before a rental is placed in service is generally capitalized as part of getting it ready, even when the bill is small. The safe harbors below usually don't help here.",
    code: "Code it to the property's fixed asset or make-ready account and ask your CPA how to treat it.",
  },
  flip: {
    title: "This is neither. A flip is inventory.",
    body: "A house you're fixing up to sell isn't a rental, so rehab costs don't go to repairs or to a rental improvements account. They add to the cost of the house until it sells.",
    code: "Code it to a flips-in-progress asset account for that property.",
  },
};

function amount(value) {
  const n = typeof value === "number" ? value : Number(String(value ?? "").replace(/[$,\s]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Lesser of $10,000 or 2% of the building's unadjusted basis. */
export function smallTaxpayerLimit(basis) {
  return Math.min(SMALL_TAXPAYER_DOLLAR_CAP, amount(basis) * SMALL_TAXPAYER_RATE);
}

export function assess(input) {
  const source = input && typeof input === "object" ? input : {};
  const answered = (question) => question.options.some((option) => option.id === source[question.id]);
  const cost = amount(source.cost);
  if (!cost || !answered(QUESTIONS[0])) return null;

  // Flips and rentals not yet in service don't go through the three tests.
  if (source.status !== "rental") return { verdict: source.status, cost, safeHarbors: null };
  if (!QUESTIONS.every(answered)) return null;

  const tests = [source.betterment, source.restoration, source.adaptation];
  const verdict = tests.includes("yes") ? "improvement" : tests.includes("unsure") ? "unsure" : "repair";
  if (verdict === "repair") return { verdict, cost, safeHarbors: null };

  const basis = amount(source.basis);
  const yearTotal = amount(source.yearTotal);
  let smallTaxpayer = null;
  if (basis && yearTotal) {
    const limit = smallTaxpayerLimit(basis);
    const basisOk = basis <= SMALL_TAXPAYER_BASIS_CAP;
    smallTaxpayer = { limit, basisOk, within: basisOk && yearTotal <= limit };
  }
  return {
    verdict,
    cost,
    safeHarbors: {
      deMinimis: cost <= DE_MINIMIS_LIMIT,
      // The routine maintenance safe harbor doesn't cover betterments or adaptations.
      routine: source.recurring === "yes" && source.betterment !== "yes" && source.adaptation !== "yes",
      smallTaxpayer,
    },
  };
}

export function dollars(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function harborLines(safeHarbors) {
  if (!safeHarbors) return [];
  return [
    safeHarbors.deMinimis
      ? "De minimis safe harbor: may apply. The bill is $2,500 or less. Your CPA has to make the election, and you need an expensing policy in place at the start of the year."
      : "De minimis safe harbor: likely not, since the bill is over $2,500. It can still apply if the invoice lists separate items that are each $2,500 or less.",
    safeHarbors.routine
      ? "Routine maintenance safe harbor: may apply, since you expect to do this work more than once in 10 years."
      : "Routine maintenance safe harbor: doesn't fit your answers. It covers recurring upkeep, and it doesn't cover betterments or adaptations.",
    smallTaxpayerLine(safeHarbors.smallTaxpayer),
  ];
}

export function smallTaxpayerLine(result) {
  if (!result) return "Enter the building's basis and this year's total to check the small taxpayer safe harbor.";
  if (!result.basisOk) return "Small taxpayer safe harbor: not available. The building's unadjusted basis is over $1 million.";
  const limit = dollars(result.limit);
  return result.within
    ? `Small taxpayer safe harbor: may be available. Your limit for this building is ${limit} for the year, and your total is at or under it.`
    : `Small taxpayer safe harbor: not available this year. Your limit for this building is ${limit}, and your total is over it.`;
}
