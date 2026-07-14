import { split, toLower, map, pipe, uniq, flatten } from "ramda";
import { handleSuffixes } from "./helpers/handleSuffixes.js";
import { handleIrregulars } from "./helpers/handleIrregulars.js";
import { keywordCategories } from "./helpers/keywordCategories.js";

const getCategoriesFromWords = (baseWords) => {
  const counts = {};

  for (const word of baseWords) {
    for (const [category, keywords] of Object.entries(keywordCategories)) {
      if (keywords.includes(word)) {
        counts[category] = (counts[category] || 0) + 1;
      }
    }
  }

  const totalMatches = Object.values(counts).reduce(
    (sum, count) => sum + count,
    0
  );

  if (totalMatches === 0) return [];

  return Object.entries(counts)
    .map(([category, count]) => ({
      category,
      percent: ((count / totalMatches) * 100).toFixed(2),
    }))
    .sort((a, b) => b.percent - a.percent);
};

export const categorizeArticle = async (text) => {
  const words = split(/\s+/, text);
  const baseWords = map(pipe(toLower, handleSuffixes, handleIrregulars))(words);

  const matchedCategories = getCategoriesFromWords(baseWords);

  return matchedCategories;
};
