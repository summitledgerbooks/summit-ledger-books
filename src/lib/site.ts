export const BOOKING_URL = "https://cal.com/summit-ledger-books/consultation";
export const ASSESSMENT_URL = "https://cal.com/summit-ledger-books/assessment-setup";
export const GOOGLE_PROFILE_URL = "https://share.google/stdNUiJ9pPhlHABRA";
/** Google review count shown across the site. Update here when a new review lands. */
export const GOOGLE_REVIEW_COUNT = 9;
export const PROADVISOR_URL =
  "https://proadvisor.intuit.com/app/accountant/search?searchId=summitledgerbooks";
export const BBB_PROFILE_URL =
  "https://www.bbb.org/us/ut/kaysville/profile/bookkeeping-services/summit-ledger-books-1126-1000188669";
export const BBB_REVIEW_URL =
  "https://www.bbb.org/pacific-southwest/customer-reviews/bookkeeping-services/summit-ledger-books-in-kaysville-ut-1000188669/add/";

/**
 * Published starting prices from the pricing page. Services without a
 * published price are omitted rather than guessed. Catch-up is quoted
 * after the assessment and has no published dollar amount.
 */
export const SERVICE_STARTING_PRICE: Record<string, string> = {
  "portfolio-bookkeeping": "$150 per month",
};
