import { irregularWords } from "./irregularWords.js";

export const handleIrregulars = (word) => {
  for (const [base, forms] of Object.entries(irregularWords)) {
    if (Array.isArray(forms)) {
      if (forms.includes(word)) return base;
    } else {
      if (forms === word) return base;
    }
  }
  return word;
};
