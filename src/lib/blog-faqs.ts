import type { FaqPageSchema } from "./faq";
import appfolioFaq from "./schema/blog/appfolio-quickbooks-integration.json";
import ownerDrawFaq from "./schema/blog/owner-draw-rental-property-llc.json";
import softwareComparedFaq from "./schema/blog/property-management-software-compared.json";
import rentRollFaq from "./schema/blog/rent-roll-reconciliation.json";
import repairsVsImprovementsFaq from "./schema/blog/repairs-vs-improvements-rental-property.json";
import securityDepositsFaq from "./schema/blog/security-deposits-bookkeeping.json";

export const blogFaqs: Record<string, FaqPageSchema> = {
  "appfolio-quickbooks-integration": appfolioFaq as FaqPageSchema,
  "owner-draw-rental-property-llc": ownerDrawFaq as FaqPageSchema,
  "property-management-software-compared": softwareComparedFaq as FaqPageSchema,
  "rent-roll-reconciliation": rentRollFaq as FaqPageSchema,
  "repairs-vs-improvements-rental-property": repairsVsImprovementsFaq as FaqPageSchema,
  "security-deposits-bookkeeping": securityDepositsFaq as FaqPageSchema,
};
