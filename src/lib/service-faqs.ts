import type { FaqPageSchema } from "./faq";
import payrollSupportFaq from "./schema/services/payroll-support.json";

export const serviceFaqs: Record<string, FaqPageSchema> = {
  "payroll-support": payrollSupportFaq as FaqPageSchema,
};
