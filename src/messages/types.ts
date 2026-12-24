/** Shared shapes for long-form documents (legal pages, help articles). */
export interface DocSection {
  heading: string;
  /** Paragraphs shown before the list. */
  body?: string[];
  list?: string[];
  /** Paragraphs shown after the list. */
  after?: string[];
}

export interface LegalDoc {
  title: string;
  description: string;
  intro: string;
  sections: DocSection[];
}
