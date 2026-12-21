import type { FaqPageSchema } from "./faq";
import exchange1031Faq from "./schema/blog/1031-exchange-bookkeeping-journal-entries.json";
import contractors1099Faq from "./schema/blog/1099-contractors-rental-property-2026-threshold.json";
import allocateLandBuildingFaq from "./schema/blog/allocate-land-vs-building-rental-property.json";
import appfolioFaq from "./schema/blog/appfolio-quickbooks-integration.json";
import agentsFaq from "./schema/blog/bookkeeping-for-real-estate-agents.json";
import catchUpCostFaq from "./schema/blog/catch-up-bookkeeping-cost-landlords.json";
import softCostsFaq from "./schema/blog/construction-soft-costs-tracking.json";
import jobCostFlipFaq from "./schema/blog/job-cost-house-flip-quickbooks.json";
import ownerDrawFaq from "./schema/blog/owner-draw-rental-property-llc.json";
import softwareComparedFaq from "./schema/blog/property-management-software-compared.json";
import recordRentalPurchaseFaq from "./schema/blog/record-rental-property-purchase-quickbooks.json";
import rentRollFaq from "./schema/blog/rent-roll-reconciliation.json";
import repairsVsImprovementsFaq from "./schema/blog/repairs-vs-improvements-rental-property.json";
import scheduleEFaq from "./schema/blog/schedule-e-expense-categories-quickbooks.json";
import securityDepositsFaq from "./schema/blog/security-deposits-bookkeeping.json";
import trustAccountFaq from "./schema/blog/utah-property-management-trust-account-rules.json";
import strTaxesFaq from "./schema/blog/utah-short-term-rental-taxes-bookkeeping.json";
import taxSeasonTipsFaq from "./schema/blog/tax-season-tips.json";

export const blogFaqs: Record<string, FaqPageSchema> = {
  "1031-exchange-bookkeeping-journal-entries": exchange1031Faq as FaqPageSchema,
  "1099-contractors-rental-property-2026-threshold": contractors1099Faq as FaqPageSchema,
  "allocate-land-vs-building-rental-property": allocateLandBuildingFaq as FaqPageSchema,
  "appfolio-quickbooks-integration": appfolioFaq as FaqPageSchema,
  "bookkeeping-for-real-estate-agents": agentsFaq as FaqPageSchema,
  "catch-up-bookkeeping-cost-landlords": catchUpCostFaq as FaqPageSchema,
  "construction-soft-costs-tracking": softCostsFaq as FaqPageSchema,
  "job-cost-house-flip-quickbooks": jobCostFlipFaq as FaqPageSchema,
  "owner-draw-rental-property-llc": ownerDrawFaq as FaqPageSchema,
  "property-management-software-compared": softwareComparedFaq as FaqPageSchema,
  "record-rental-property-purchase-quickbooks": recordRentalPurchaseFaq as FaqPageSchema,
  "rent-roll-reconciliation": rentRollFaq as FaqPageSchema,
  "repairs-vs-improvements-rental-property": repairsVsImprovementsFaq as FaqPageSchema,
  "schedule-e-expense-categories-quickbooks": scheduleEFaq as FaqPageSchema,
  "security-deposits-bookkeeping": securityDepositsFaq as FaqPageSchema,
  "tax-season-tips": taxSeasonTipsFaq as FaqPageSchema,
  "utah-property-management-trust-account-rules": trustAccountFaq as FaqPageSchema,
  "utah-short-term-rental-taxes-bookkeeping": strTaxesFaq as FaqPageSchema,
};
