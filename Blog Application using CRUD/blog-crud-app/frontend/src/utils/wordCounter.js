export const getWordCount = (text) => {
  if (!text) return 0;
  const words = text.trim().match(/\S+/g);
  return words ? words.length : 0;
};

export const getReadingTime = (text) => {
  const words = getWordCount(text);
  const minutes = Math.max(1, Math.ceil(words / 210));
  return minutes;
};

export const getExcerpt = (text, maxWords = 24) => {
  if (!text) return '';
  const cleaned = text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s+/gm, '')
    .replace(/[*_`]/g, '')
    .trim();
  const words = cleaned.split(/\s+/);
  if (words.length <= maxWords) return cleaned;
  return words.slice(0, maxWords).join(' ') + '...';
};
