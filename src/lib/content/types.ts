export type ContentSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Faq = {
  question: string;
  answer: string;
};

export type PageContent = {
  sections: ContentSection[];
  faqs: Faq[];
};
