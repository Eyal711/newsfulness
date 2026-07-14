export const handleSuffixes = (word) => {
  const suffixes = ["ing", "ed", "ly", "es", "s", "ment", "ness"];
  for (let suffix of suffixes) {
    if (word.endsWith(suffix) && word.length > suffix.length + 2) {
      return word.slice(0, -suffix.length);
    }
  }
  return word;
};
