/**
 * Books checkup copy and scoring.
 * Reader-facing sentences come from the quiz spec and stay word for word.
 * The stated M5 maximum in the spec is 7. The answer table sums to 6
 * (software +1, books +3, headache +2), so scores follow the table.
 */

export const QUIZ_GROUP_NAME = "Books Checkup Quiz";
export const NEWSLETTER_GROUP_NAME = "Newsletter";
export const FORBIDDEN_GROUP_NAME = "Free Templates";
export const QUIZ_GROUP_ID = "207032745540453384";
export const NEWSLETTER_GROUP_ID = "207032747779164060";
export const CLEAN_RESULT_NAME = "Clean books result";

export const MISTAKES = {
  M1: "Mixed personal and business money",
  M2: "No tracking by property or deal",
  M3: "Purchases and closings recorded as one wire",
  M4: "Repairs and improvements mixed, and contractor payments not tracked",
  M5: "Books behind, with no monthly close",
};

const TIE_ORDER = ["M5", "M1", "M2", "M4", "M3"];
const MISTAKE_CODES = ["M1", "M2", "M3", "M4", "M5"];

const IRS_P583 = "https://www.irs.gov/publications/p583";
const IRS_P334 = "https://www.irs.gov/publications/p334";
const IRS_P551 = "https://www.irs.gov/publications/p551";
const IRS_P527 = "https://www.irs.gov/publications/p527";
const IRS_1099 =
  "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return";
const ASSESSMENT = "https://cal.com/summit-ledger-books/assessment-setup";

const BLOG = {
  ownerDraw: "https://summitledgerbooks.com/blog/owner-draw-rental-property-llc/",
  chart: "https://summitledgerbooks.com/blog/chart-of-accounts-rental-properties/",
  jobCost: "https://summitledgerbooks.com/blog/job-cost-house-flip-quickbooks/",
  closing: "https://summitledgerbooks.com/blog/record-rental-property-purchase-quickbooks/",
  repairs: "https://summitledgerbooks.com/blog/repairs-vs-improvements-rental-property/",
  contractors: "https://summitledgerbooks.com/blog/1099-contractors-rental-property-2026-threshold/",
  close: "https://summitledgerbooks.com/blog/month-end-close-checklist/",
};

function p(...parts) {
  return {
    kind: "p",
    parts: parts.map((part) => (typeof part === "string" ? { text: part } : part)),
  };
}

function link(href) {
  return { href };
}

const TAX_ADVICE = "This is bookkeeping education. It isn't tax advice. Your CPA makes the tax calls.";
const TAX_OR_LEGAL = "This is bookkeeping education. It isn't tax or legal advice. Your CPA makes the tax calls.";

function assessmentParagraph(before, after = " It stays free whether or not you hire me.") {
  return p(before, link(ASSESSMENT), after);
}

export const QUESTIONS = [
  {
    id: "q1",
    notify: "Investing type",
    prompt: "Which best describes your investing?",
    help: "",
    options: [
      { id: "A", label: "Mostly long-term rentals", points: {}, qualifiers: { type: "landlord" } },
      { id: "B", label: "Mostly flips", points: {}, qualifiers: { type: "flipper" } },
      { id: "C", label: "Mostly wholesale deals", points: {}, qualifiers: { type: "wholesaler" } },
      { id: "D", label: "A mix of these", points: {}, qualifiers: { type: "mixed" } },
      {
        id: "E",
        label: "I own a trades or service business (no rentals)",
        points: {},
        qualifiers: { type: "trades" },
      },
      {
        id: "F",
        label: "I'm getting started and don't own any yet",
        points: {},
        qualifiers: { type: "starting" },
      },
    ],
  },
  {
    id: "q2",
    notify: "Properties or deals",
    prompt: "How many rental properties do you own, or deals do you close in a year?",
    help: "Count the larger of the two. For example, 3 rentals and 1 flip a year counts as 2 to 4.",
    options: [
      { id: "A", label: "None yet", points: {}, qualifiers: { size: "0" } },
      { id: "B", label: "1", points: {}, qualifiers: { size: "1" } },
      { id: "C", label: "2 to 4", points: {}, qualifiers: { size: "2-4" } },
      { id: "D", label: "5 to 9", points: {}, qualifiers: { size: "5-9" } },
      { id: "E", label: "10 or more", points: {}, qualifiers: { size: "10+" } },
    ],
  },
  {
    id: "q3",
    notify: "How held",
    prompt: "How are your properties or deals held?",
    help: "",
    options: [
      { id: "A", label: "In my personal name", points: {}, qualifiers: { entity: "personal" } },
      { id: "B", label: "One LLC", points: {}, qualifiers: { entity: "one LLC" } },
      { id: "C", label: "Two or more LLCs", points: { M2: 1 }, qualifiers: { entity: "multiple LLCs" } },
      {
        id: "D",
        label: "A partnership with other investors",
        points: {},
        qualifiers: { entity: "partnership" },
      },
      { id: "E", label: "Not sure", points: {}, qualifiers: { entity: "unsure" } },
    ],
  },
  {
    id: "q4",
    notify: "Software",
    prompt: "What do you use to keep the books?",
    help: "",
    options: [
      { id: "A", label: "QuickBooks Online", points: {}, qualifiers: { software: "QBO" } },
      { id: "B", label: "QuickBooks Desktop", points: {}, qualifiers: { software: "QB Desktop" } },
      { id: "C", label: "A spreadsheet", points: { M5: 1 }, qualifiers: { software: "spreadsheet" } },
      {
        id: "D",
        label: "Property management software (AppFolio, Buildium, Stessa or similar)",
        points: {},
        qualifiers: { software: "PM software" },
      },
      { id: "E", label: "Another app", points: {}, qualifiers: { software: "other" } },
      {
        id: "F",
        label: "Nothing yet, just bank statements",
        points: { M5: 1 },
        qualifiers: { software: "none" },
      },
    ],
  },
  {
    id: "q5",
    notify: "Who does the books",
    prompt: "Who does the books now, and how current are they?",
    help: "",
    options: [
      {
        id: "A",
        label: "I do them, and they're current",
        points: {},
        qualifiers: { books_by: "self, current" },
      },
      {
        id: "B",
        label: "I do them, and I'm a month or two behind",
        points: { M5: 2 },
        qualifiers: { books_by: "self, 1-2 months behind" },
      },
      {
        id: "C",
        label: "I do them, and I'm three or more months behind",
        points: { M5: 3 },
        qualifiers: { books_by: "self, 3+ months behind" },
      },
      {
        id: "D",
        label: "My spouse, partner or family member does them",
        points: {},
        qualifiers: { books_by: "family" },
      },
      {
        id: "E",
        label: "A bookkeeper or CPA does them",
        points: {},
        qualifiers: { books_by: "bookkeeper/CPA" },
      },
      { id: "F", label: "Nobody really does them", points: { M5: 3 }, qualifiers: { books_by: "nobody" } },
    ],
  },
  {
    id: "q6",
    notify: "Where money goes",
    prompt: "Where does your rental or deal money usually go?",
    help: "",
    options: [
      { id: "A", label: "Separate business accounts for each LLC", points: {} },
      { id: "B", label: "One business account that covers everything", points: {} },
      {
        id: "C",
        label: "Some through business accounts, some through personal accounts",
        points: { M1: 2 },
      },
      { id: "D", label: "Mostly through my personal accounts", points: { M1: 3 } },
      { id: "E", label: "I'm not sure", points: { M1: 1 } },
    ],
  },
  {
    id: "q7",
    notify: "Per-property view",
    prompt: "If I asked what one property or one flip made last year, could you tell me?",
    help: "",
    options: [
      { id: "A", label: "Yes, I can run a report for each one", points: {} },
      { id: "B", label: "Roughly, after some work in a spreadsheet", points: { M2: 1 } },
      { id: "C", label: "No, it all lands in one set of totals", points: { M2: 3 } },
      { id: "D", label: "I only own one property or do one deal at a time", points: {} },
    ],
  },
  {
    id: "q8",
    notify: "Last closing",
    prompt: "Think about your last purchase or sale. How did the closing get recorded in your books?",
    help: "",
    options: [
      { id: "A", label: "I entered it from the closing statement, line by line", points: {} },
      { id: "B", label: "I recorded the wire as one amount", points: { M3: 3 } },
      { id: "C", label: "It isn't recorded yet", points: { M3: 2 } },
      { id: "D", label: "I'm not sure how it was recorded", points: { M3: 2 } },
      { id: "E", label: "I haven't bought or sold a property yet", points: {} },
    ],
  },
  {
    id: "q9",
    notify: "Repairs and contractors",
    prompt: "How do you handle repairs, improvements and contractor paperwork?",
    help: "",
    options: [
      {
        id: "A",
        label:
          "Big jobs like roofs and HVAC go to a separate improvements account, and I collect W-9s from contractors",
        points: {},
      },
      {
        id: "B",
        label: "Every repair bill goes to repairs and maintenance, big or small",
        points: { M4: 3 },
      },
      {
        id: "C",
        label: "I don't collect W-9s from contractors, or I'm not sure who needs a 1099",
        points: { M4: 2 },
      },
      { id: "D", label: "Both B and C", points: { M4: 4 } },
      { id: "E", label: "I haven't had much repair or contractor work yet", points: {} },
    ],
  },
  {
    id: "q10",
    notify: "Biggest headache",
    prompt: "What's your biggest headache with the books right now?",
    help: "",
    options: [
      {
        id: "A",
        label: "Sorting out personal and business spending",
        points: { M1: 2 },
        qualifiers: { headache: "M1" },
      },
      {
        id: "B",
        label: "Knowing what each property or deal makes",
        points: { M2: 2 },
        qualifiers: { headache: "M2" },
      },
      {
        id: "C",
        label: "Recording purchases, sales or loans",
        points: { M3: 2 },
        qualifiers: { headache: "M3" },
      },
      {
        id: "D",
        label: "Repairs vs improvements, or getting 1099s done",
        points: { M4: 2 },
        qualifiers: { headache: "M4" },
      },
      {
        id: "E",
        label: "Catching up and keeping up each month",
        points: { M5: 2 },
        qualifiers: { headache: "M5" },
      },
      { id: "F", label: "Tax time", points: {}, qualifiers: { headache: "tax time" } },
      { id: "G", label: "Nothing major right now", points: {}, qualifiers: { headache: "none" } },
    ],
  },
];

const CALL_QUESTIONS = {
  M1: [
    "Do you have a separate business account for each LLC, or does some activity still run through personal accounts?",
    "When you pay yourself, do you transfer the money first, or spend straight from the business account?",
    'Are any draws recorded as an expense, like an "Owner Pay" category?',
    "How do you handle business costs you paid with a personal card?",
  ],
  M2: [
    "How do you keep track of what each property or flip made, or does it all land in one account?",
    "Do you run each property through its own LLC, or is it all under one right now?",
    "Do you use classes or locations in QuickBooks now?",
    "Is there a property you suspect loses money but can't prove?",
  ],
  M3: [
    "How many properties have you bought or sold in the last two years?",
    "Do you still have the closing statements for those?",
    "Is each loan on your balance sheet?",
    "Did any of those purchases come with tenants and their deposits?",
  ],
  M4: [
    "Have you had a roof, HVAC, water heater or remodel in the last year or two, and where did it get coded?",
    "Do you collect W-9s before you pay contractors?",
    "With 1099s due at the end of January, are your contractor payments already sorted by vendor?",
    "Does your CPA use any of the IRS safe harbors for repairs?",
  ],
  M5: [
    "How many months behind are the books?",
    "When tax time hits, is it pretty easy to pull everything together, or is that a scramble?",
    "Do you have all the bank and loan statements for the gap?",
    "If you could hand off one part of the books, what would it be?",
  ],
  clean: [
    "Are you happy with how the books are going, or is it one of those things that always ends up at 11 pm?",
    "Do you have a CPA you like? How's it going getting them what they need?",
  ],
};

export const REPORTS = [
  {
    id: "M1",
    opening: "The first thing I'd fix is mixed personal and business money.",
    disclaimer: TAX_OR_LEGAL,
    sections: [
      {
        title: "What it is",
        blocks: [
          p(
            "Rent deposits, repair bills, rehab costs or owner draws run through the same accounts as groceries and personal bills. Sometimes it starts with one rental and a personal checking account, and it keeps going as the portfolio grows.",
          ),
        ],
      },
      {
        title: "Why it matters",
        blocks: [
          p(
            "When everything shares an account, every report takes sorting. Personal spending has to be pulled out by hand, and business costs paid personally are easy to miss. IRS Publication 583 says to open a business checking account when you start a business and to keep it separate from your personal checking account (",
            link(IRS_P583),
            "). There's also the LLC side. If you own through an LLC and pay personal bills from the LLC account, the line between you and the company gets blurry. That can matter if the LLC's protection is ever questioned. Ask your attorney about the legal side.",
          ),
          p(
            "Money you move to yourself isn't an expense either. An owner draw is recorded in equity, so it stays off the profit and loss. IRS Publication 334 covers drawing accounts (",
            link(IRS_P334),
            ").",
          ),
        ],
      },
      {
        title: "Three things you can do this week",
        blocks: [
          {
            kind: "ol",
            items: [
              "Open a separate checking account for the rentals or the LLC if you don't have one. Run rent and property bills through it from now on.",
              "Pull the last three months of statements. Mark each personal item that went through a business account, and each business item paid personally.",
              "If you move money to yourself, transfer it to your personal account first and spend it from there. Record the transfer to an Owner Draws equity account.",
            ],
          },
        ],
      },
      {
        title: "Read more",
        blocks: [
          {
            kind: "links",
            items: [
              {
                title: "Owner Draws From a Rental Property LLC: How to Pay Yourself Correctly",
                href: BLOG.ownerDraw,
              },
            ],
          },
          { kind: "secondary" },
        ],
      },
      {
        title: "If you want a second set of eyes",
        blocks: [
          assessmentParagraph(
            "If you'd like me to look at how your accounts are split, you can book a free books assessment: ",
          ),
        ],
      },
    ],
  },
  {
    id: "M2",
    opening: "The first thing I'd fix is tracking by property or deal.",
    disclaimer: TAX_ADVICE,
    sections: [
      {
        title: "What it is",
        blocks: [
          p(
            "All the rent and expenses land in one set of totals. The books may be accurate overall, but they can't tell you what one address or one flip made.",
          ),
        ],
      },
      {
        title: "Why it matters",
        blocks: [
          p(
            "A portfolio can look fine in total while one property loses money every month. Without per-property numbers, it's hard to decide whether to raise rent, refinance, sell, or keep going. Lenders and partners often want to see each property too. For flips, the same problem shows up when rehab costs from two projects sit in one account. You find out what a flip made only after a lot of sorting.",
          ),
        ],
      },
      {
        title: "Three things you can do this week",
        blocks: [
          {
            kind: "ol",
            items: [
              "List every property and deal you own, with the LLC that owns each one.",
              "In QuickBooks Online, give each property its own class. If you have more than one LLC, use locations for the LLCs and classes for the properties. Then tag new transactions as you enter them.",
              "Run a Profit and Loss by class for this year. Look for any property that costs more than it brings in.",
            ],
          },
          p(
            "If you flip houses, track each flip as its own project or asset, so purchase, rehab and selling costs stay together until the sale.",
          ),
        ],
      },
      {
        title: "Read more",
        blocks: [
          {
            kind: "links",
            items: [
              {
                title: "How to Set Up a Chart of Accounts for Rental Properties",
                href: BLOG.chart,
              },
              {
                prefix: "For flips: ",
                title: "How to Job-Cost a House Flip in QuickBooks",
                href: BLOG.jobCost,
              },
            ],
          },
          { kind: "secondary" },
        ],
      },
      {
        title: "If you want a second set of eyes",
        blocks: [
          assessmentParagraph(
            "If you'd like help setting up classes or projects, you can book a free books assessment: ",
          ),
        ],
      },
    ],
  },
  {
    id: "M3",
    opening: "The first thing I'd fix is how purchases and closings are recorded.",
    disclaimer: TAX_ADVICE,
    sections: [
      {
        title: "What it is",
        blocks: [
          p(
            "You close on a property, and the bank shows one wire to the title company. That wire gets recorded as one expense, or as the full cost of the property. The closing statement has the rest of the story: the loan, your earnest money, closing costs, escrow deposits, tax prorations, and any tenant deposits the seller handed over.",
          ),
        ],
      },
      {
        title: "Why it matters",
        blocks: [
          p(
            "The wire rarely matches the purchase price. If the loan never gets recorded, your balance sheet misses a large debt. If closing costs get lumped in the wrong place, your basis can be off. IRS Publication 551 says basis includes the settlement fees and closing costs for buying property, such as title search, recording fees, surveys and owner's title insurance (",
            link(IRS_P551),
            "). Tenant security deposits you receive and plan to return aren't income. IRS Publication 527 covers that (",
            link(IRS_P527),
            ").",
          ),
          p(
            "A flip is different from a rental. A house you buy to fix and sell is inventory, so the purchase and closing costs go to a flips-in-progress asset account until the sale.",
          ),
        ],
      },
      {
        title: "Three things you can do this week",
        blocks: [
          {
            kind: "ol",
            items: [
              "Find the final closing statement for each property you bought or sold. Save a PDF with the property's records.",
              "Find the closing wire in your books. Note how it was recorded.",
              "On the statement, mark each buyer line as one of these: property cost, loan, earnest money, escrow, deposit, or expense. Your CPA can confirm anything unclear.",
            ],
          },
        ],
      },
      {
        title: "Read more",
        blocks: [
          {
            kind: "links",
            items: [
              {
                title: "How to Record a Rental Property Purchase in QuickBooks From the Closing Statement",
                href: BLOG.closing,
              },
            ],
          },
          { kind: "secondary" },
        ],
      },
      {
        title: "If you want a second set of eyes",
        blocks: [
          assessmentParagraph(
            "If a closing is still sitting in your books as one wire, you can book a free books assessment: ",
            " We'll look at the statement and what it would take to record it right. It stays free whether or not you hire me.",
          ),
        ],
      },
    ],
  },
  {
    id: "M4",
    opening: "The first thing I'd fix is how repairs, improvements and contractor payments are tracked.",
    disclaimer: TAX_ADVICE,
    sections: [
      {
        title: "What it is",
        blocks: [
          p(
            "Big jobs like a new roof, a furnace or a kitchen remodel get coded to repairs and maintenance along with small fixes. At the same time, contractors get paid without a W-9 on file, so nobody knows in January who needs a 1099.",
          ),
        ],
      },
      {
        title: "Why it matters",
        blocks: [
          p(
            "IRS Publication 527 says you can generally deduct the cost of repairing or maintaining a rental, but you must capitalize the cost of improving it (",
            link(IRS_P527),
            "). An improvement gets depreciated over time. If a new roof sits in repairs, this year's profit is understated and the depreciation schedule is missing an asset.",
          ),
          p(
            "On 1099s, the IRS says the reporting threshold for Form 1099-NEC is $600 for payments made before 2026 and $2,000 for payments made in 2026 (",
            link(IRS_1099),
            "). Either way, you need each contractor's yearly total to know if they're over the line. Form 1099-NEC is due January 31, which falls on Monday, February 1, 2027 for 2026 payments. Whether your rentals count as a trade or business for 1099 purposes depends on your facts, so ask your CPA.",
          ),
        ],
      },
      {
        title: "Three things you can do this week",
        blocks: [
          {
            kind: "ol",
            items: [
              "Run a list of this year's repairs and maintenance. Flag any big job, like a roof, furnace, water heater, flooring or remodel.",
              "For each flagged job, save the invoice and write a short note on what was done. Ask your CPA which ones should be capitalized.",
              "List every contractor you paid by check, ACH or cash this year. Ask anyone without a W-9 on file to send one.",
            ],
          },
        ],
      },
      {
        title: "Read more",
        blocks: [
          {
            kind: "links",
            items: [
              {
                title:
                  "Repairs vs. Improvements on a Rental: How to Decide, Tag It in QuickBooks, and Use the IRS Safe Harbors",
                href: BLOG.repairs,
              },
              {
                title: "Do You Need to 1099 Your Contractor? The 2026 Threshold Change for Landlords and Flippers",
                href: BLOG.contractors,
              },
            ],
          },
          { kind: "secondary" },
        ],
      },
      {
        title: "If you want a second set of eyes",
        blocks: [
          assessmentParagraph(
            "If your repairs account has a roof or a remodel in it, or your contractor list is a guess, you can book a free books assessment: ",
          ),
        ],
      },
    ],
  },
  {
    id: "M5",
    opening: "The first thing I'd fix is getting the books current and closing each month.",
    disclaimer: TAX_ADVICE,
    sections: [
      {
        title: "What it is",
        blocks: [
          p(
            "Transactions sit uncategorized for weeks or months. Bank and credit card accounts haven't been reconciled in a while. There's no set time each month to finish the books and look at the reports.",
          ),
        ],
      },
      {
        title: "Why it matters",
        blocks: [
          p(
            "When the books are behind, every report is out of date. Decisions about rent, refinancing or the next deal rest on numbers that may be months old. Old errors are also harder to trace, because you have to remember what a transaction was from months back. IRS Publication 583 lists reasons to keep records, including monitoring the progress of the business, preparing financial statements, and supporting items on tax returns (",
            link(IRS_P583),
            "). Records that are months behind do a poor job of all three.",
          ),
        ],
      },
      {
        title: "Three things you can do this week",
        blocks: [
          {
            kind: "ol",
            items: [
              "Download every bank, credit card and loan statement for the months you're behind. Missing statements are what slow a catch-up down most.",
              "Pick the oldest open month and reconcile it first. Then work forward one month at a time.",
              "Put a monthly close on your calendar, for example the first week of each month. Each close: categorize everything, reconcile every bank and credit card account, and look at the Profit and Loss and balance sheet.",
            ],
          },
        ],
      },
      {
        title: "Read more",
        blocks: [
          {
            kind: "links",
            items: [
              {
                title: "The Real Estate Investor's Month-End Close Checklist",
                href: BLOG.close,
              },
            ],
          },
          { kind: "secondary" },
        ],
      },
      {
        title: "If you want a second set of eyes",
        blocks: [
          assessmentParagraph(
            "If the backlog feels like too much to take on, you can book a free books assessment: ",
            " We'll look at how far behind things are and what it would take to catch up. It stays free whether or not you hire me.",
          ),
        ],
      },
    ],
  },
  {
    id: "clean",
    opening: "Your answers didn't point to one clear mistake. That's a good sign.",
    disclaimer: "",
    sections: [
      {
        title: "",
        blocks: [
          p(
            "From what you told me, your money runs through business accounts, you can see each property, closings are recorded from the statement, repairs and contractors are tracked, and the books are current.",
          ),
          p("A few habits keep it that way:"),
          {
            kind: "ol",
            items: [
              "Close the books every month, including reconciling every bank and credit card account.",
              "Save each closing statement and tag big repair jobs with a note on what was done.",
              "Before tax season, run a Profit and Loss by property and send it to your CPA with your questions.",
            ],
          },
        ],
      },
      {
        title: "Read more",
        blocks: [
          {
            kind: "links",
            items: [
              {
                title: "The Real Estate Investor's Month-End Close Checklist",
                href: BLOG.close,
              },
            ],
          },
        ],
      },
      {
        title: "",
        blocks: [
          assessmentParagraph(
            "If you'd like a second set of eyes before tax season, you can book a free books assessment: ",
          ),
        ],
      },
    ],
  },
];

export function secondaryLine(code) {
  const name = MISTAKES[code];
  if (!name) return "";
  return `Second on the list: ${name}. Once the first one is handled, this is the next place I'd look.`;
}

export function isValidEmail(value) {
  if (typeof value !== "string") return false;
  const email = value.trim();
  if (email.length < 3 || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function cleanName(value) {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\t]/g, " ").trim().slice(0, 100);
}

export function cleanPhone(value) {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n\t]/g, " ").trim().slice(0, 40);
}

export function isValidPhone(value) {
  const phone = cleanPhone(value);
  if (!phone) return false;
  if (!/^[0-9+().\-\s]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function normalizeAnswers(answers) {
  if (!answers || typeof answers !== "object") return null;
  const normalized = {};
  for (const question of QUESTIONS) {
    const value = answers[question.id];
    if (typeof value !== "string") return null;
    const id = value.trim().toUpperCase();
    if (!question.options.some((option) => option.id === id)) return null;
    normalized[question.id] = id;
  }
  return normalized;
}

export function validateLeadInput(input) {
  const source = input && typeof input === "object" ? input : {};
  const firstName = cleanName(source.firstName ?? source["first-name"] ?? "");
  if (!firstName) return { ok: false, error: "Enter your first name." };
  const email = String(source.email ?? "").trim().toLowerCase();
  if (!isValidEmail(email)) return { ok: false, error: "Enter a valid email address." };
  const phone = cleanPhone(source.phone ?? "");
  if (phone && !isValidPhone(phone)) {
    return { ok: false, error: "Enter a phone number with at least 7 digits, or leave it blank." };
  }
  const answerSource = source.answers && typeof source.answers === "object" ? source.answers : source;
  const answers = normalizeAnswers(answerSource);
  if (!answers) return { ok: false, error: "Choose an answer for each question." };
  return { ok: true, value: { firstName, email, phone, answers } };
}

export function applyMistakeRules(scores, { singleProperty, headache }) {
  const next = { M1: 0, M2: 0, M3: 0, M4: 0, M5: 0, ...scores };
  if (singleProperty && headache !== "M2") next.M2 = Math.min(next.M2, 1);
  return next;
}

export function rankMistakes(scores, headache) {
  return [...MISTAKE_CODES].sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    const aHead = headache === a ? 1 : 0;
    const bHead = headache === b ? 1 : 0;
    if (aHead !== bHead) return bHead - aHead;
    return TIE_ORDER.indexOf(a) - TIE_ORDER.indexOf(b);
  });
}

export function scoreAnswers(answers) {
  const normalized = normalizeAnswers(answers);
  if (!normalized) return null;
  const rawScores = { M1: 0, M2: 0, M3: 0, M4: 0, M5: 0 };
  const qualifiers = {};
  for (const question of QUESTIONS) {
    const option = question.options.find((item) => item.id === normalized[question.id]);
    for (const [code, points] of Object.entries(option.points)) rawScores[code] += points;
    if (option.qualifiers) Object.assign(qualifiers, option.qualifiers);
  }
  const singleProperty = normalized.q7 === "D";
  const scores = applyMistakeRules(rawScores, { singleProperty, headache: qualifiers.headache });
  const ranked = rankMistakes(scores, qualifiers.headache);
  const clean = scores[ranked[0]] === 0;
  const secondary = !clean && scores[ranked[1]] > 0 ? ranked[1] : null;
  return {
    answers: normalized,
    rawScores,
    scores,
    qualifiers,
    singleProperty,
    clean,
    top: clean ? null : ranked[0],
    secondary,
  };
}

function pointsLabel(n) {
  return `(+${n})`;
}

export function scoreFit(result, { phoneGiven }) {
  const size = result.qualifiers.size;
  const books = result.qualifiers.books_by;
  const headache = result.qualifiers.headache;
  const entity = result.qualifiers.entity;
  const sizePoints = { "10+": 3, "5-9": 3, "2-4": 2, "1": 1, "0": 0 }[size] ?? 0;
  const booksPoints =
    {
      nobody: 3,
      "self, 3+ months behind": 3,
      "self, 1-2 months behind": 2,
      family: 2,
      "self, current": 1,
      "bookkeeper/CPA": 0,
    }[books] ?? 0;
  const headachePoints = headache === "none" ? 0 : 1;
  const entityPoints = entity === "multiple LLCs" || entity === "partnership" ? 1 : 0;
  const phonePoints = phoneGiven ? 1 : 0;
  const points = sizePoints + booksPoints + headachePoints + entityPoints + phonePoints;
  let band = points >= 6 ? "hot" : points >= 3 ? "warm" : "cool";
  const notes = [];
  if (result.qualifiers.type === "trades" && band === "hot") {
    band = "warm";
    notes.push("Fit is warm at most because this is a trades or service business with no rentals.");
  }
  if (result.answers.q1 === "F" && result.answers.q2 === "A" && band !== "cool") {
    band = "cool";
    notes.push("Fit is cool because they are getting started and don't own any properties yet.");
  }
  if (result.answers.q5 === "E" && result.answers.q10 === "G" && band !== "cool") {
    band = "cool";
    notes.push("Fit is cool because a bookkeeper or CPA does the books and nothing major is wrong right now.");
  }
  const sizeText = {
    "0": "none yet",
    "1": "1 property or deal",
    "2-4": "2 to 4",
    "5-9": "5 to 9",
    "10+": "10 or more",
  }[size];
  const booksText = {
    "self, current": "does the books and they are current",
    "self, 1-2 months behind": "1 to 2 months behind",
    "self, 3+ months behind": "3 or more months behind",
    family: "family does the books",
    "bookkeeper/CPA": "bookkeeper or CPA",
    nobody: "nobody does the books",
  }[books];
  const headacheText = headache === "none" ? "nothing major" : "headache named";
  const entityText = {
    personal: "personal name",
    "one LLC": "one LLC",
    "multiple LLCs": "two or more LLCs",
    partnership: "partnership",
    unsure: "entity not sure",
  }[entity];
  const phoneText = phoneGiven ? "phone given" : "no phone";
  let reason = [
    `${sizeText} ${pointsLabel(sizePoints)}`,
    `${booksText} ${pointsLabel(booksPoints)}`,
    `${headacheText} ${pointsLabel(headachePoints)}`,
    `${entityText} ${pointsLabel(entityPoints)}`,
    `${phoneText} ${pointsLabel(phonePoints)}`,
  ].join("; ");
  if (notes.length) reason += `. ${notes.join(" ")}`;
  return { points, band, max: 9, reason, notes };
}

export function fitLabel(band) {
  if (band === "hot") return "Hot";
  if (band === "warm") return "Warm";
  return "Cool";
}

export function formatSubmitted(date) {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
  return `${formatted} MT`;
}

export function isoDateInMountain(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Denver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function optionLabel(question, optionId) {
  const option = question.options.find((item) => item.id === optionId);
  return `${option.id}. ${option.label}`;
}

function answerSummary(result) {
  return QUESTIONS.map((question, index) => {
    return `${index + 1}. ${optionLabel(question, result.answers[question.id])}`;
  }).join(" | ");
}

const QUIZ_ANSWERS_MAX = 1000;

export function buildSubmission(value, now = new Date()) {
  const result = scoreAnswers(value.answers);
  if (!result) throw new Error("Answers failed validation.");
  const fit = scoreFit(result, { phoneGiven: Boolean(value.phone) });
  const label = fitLabel(fit.band);
  const topName = result.clean ? CLEAN_RESULT_NAME : MISTAKES[result.top];
  const topScore = result.clean ? 0 : result.scores[result.top];
  const secondName = result.secondary ? MISTAKES[result.secondary] : "";
  const secondLabel = secondName || "none";
  const secondScore = result.secondary ? result.scores[result.secondary] : 0;
  const answerLines = QUESTIONS.map((question) => {
    return `${question.id.slice(1)}. ${question.notify}: ${optionLabel(question, result.answers[question.id])}`;
  });
  const callKey = result.clean ? "clean" : result.top;
  const callQuestions = CALL_QUESTIONS[callKey];
  const submitted = formatSubmitted(now);
  const allScores = MISTAKE_CODES.map((code) => `${code} ${result.scores[code]}`).join(" | ");
  const message = [
    "New books checkup lead.",
    "",
    `Name: ${value.firstName}`,
    `Email: ${value.email}`,
    `Phone: ${value.phone || "not given"}`,
    `Submitted: ${submitted}`,
    "",
    `Fit score: ${label} (${fit.points} of 9)`,
    `Why: ${fit.reason}`,
    "",
    `Top mistake: ${topName} (${topScore} pts)`,
    `Second: ${secondLabel} (${secondScore} pts)`,
    `All scores: ${allScores}`,
    "",
    "Answers",
    ...answerLines,
    "",
    "Suggested questions for the call",
    ...callQuestions.map((question) => `- ${question}`),
  ].join("\n");

  let quizAnswers = answerSummary(result);
  if (quizAnswers.length > QUIZ_ANSWERS_MAX) {
    quizAnswers = `${quizAnswers.slice(0, QUIZ_ANSWERS_MAX - 3)}...`;
  }

  const fields = {
    name: value.firstName,
    quiz_top_mistake: topName,
    quiz_second_mistake: secondName,
    quiz_fit: fit.band,
    quiz_type: result.qualifiers.type,
    quiz_size: result.qualifiers.size,
    quiz_software: result.qualifiers.software,
    quiz_books_by: result.qualifiers.books_by,
    quiz_headache: result.qualifiers.headache,
    quiz_answers: quizAnswers,
    quiz_consent: isoDateInMountain(now),
  };
  if (value.phone) fields.phone = value.phone;

  const form = {
    "form-name": "books-checkup",
    subject: `New quiz lead: ${value.firstName}, ${label} (${topName})`,
    name: value.firstName,
    email: value.email,
    phone: value.phone || "not given",
    submitted,
    "fit-score": `${label} (${fit.points} of 9)`,
    "fit-reason": fit.reason,
    "top-mistake": `${topName} (${topScore} pts)`,
    "second-mistake": secondName ? `${secondName} (${secondScore} pts)` : "none (0 pts)",
    "all-scores": allScores,
    message,
    answers: answerLines.join("\n"),
    "call-questions": callQuestions.map((question) => `- ${question}`).join("\n"),
    "bot-field": "",
  };

  return {
    result,
    fit,
    fields,
    groups: [
      { name: QUIZ_GROUP_NAME, id: QUIZ_GROUP_ID },
      { name: NEWSLETTER_GROUP_NAME, id: NEWSLETTER_GROUP_ID },
    ],
    form,
  };
}
