export interface FaqAnswer {
  "@type": "Answer";
  text: string;
}

export interface FaqQuestion {
  "@type": "Question";
  name: string;
  acceptedAnswer: FaqAnswer;
}

export interface FaqPageSchema {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  mainEntity: FaqQuestion[];
}
