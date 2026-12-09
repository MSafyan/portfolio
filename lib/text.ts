/** Lowercase a title for use mid-sentence, keeping acronyms and brand names: "Technical SEO" → "technical SEO", "AI integration" and "WooCommerce" stay. */
export const midSentence = (s: string) => s.replace(/\b([A-Z])([a-z]+)\b/g, (_, a: string, b: string) => a.toLowerCase() + b);
