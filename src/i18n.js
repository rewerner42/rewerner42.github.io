// German and English stand side by side in the content files, so one never changes without the other.
class Both {
  constructor(de, en) {
    this.de = de;
    this.en = en;
  }
}

export const b = (de, en) => new Both(de, en);

/** Resolves every b(de, en) inside strings, lists and plain objects to one language. */
export function pick(value, lang) {
  if (value instanceof Both) return pick(value[lang], lang);
  if (Array.isArray(value)) return value.map((item) => pick(item, lang));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, pick(item, lang)]));
  }
  return value;
}
