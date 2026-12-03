export const BOOKING_URL = "https://cal.com/summit-ledger-books/consultation";
export const ASSESSMENT_URL = "https://cal.com/summit-ledger-books/assessment-setup";
export const GOOGLE_PROFILE_URL = "https://share.google/stdNUiJ9pPhlHABRA";
export const PROADVISOR_URL =
  "https://proadvisor.intuit.com/app/accountant/search?searchId=summitledgerbooks";

/**
 * Published starting prices from the pricing page. Services without a
 * published price are omitted rather than guessed. Catch-up is quoted
 * after the assessment and has no published dollar amount.
 */
export const SERVICE_STARTING_PRICE: Record<string, string> = {
  "portfolio-bookkeeping": "$150 per month",
};
