const collapse = (value) => String(value || "").trim().replace(/\s+/g, " ");

// Groups consecutive items that share the same key (case- and whitespace-insensitive).
// Items with an empty key are never grouped. Order of items is preserved.
export const groupConsecutive = (items, getKey) => {
  if (!Array.isArray(items) || items.length === 0) return [];
  const groups = [];
  items.forEach((item) => {
    const label = collapse(getKey(item));
    const key = label.toLowerCase();
    const last = groups[groups.length - 1];
    if (key && last && last.key === key) {
      last.items.push(item);
    } else {
      groups.push({ key, label, items: [item] });
    }
  });
  return groups.map(({ label, items: groupItems }) => ({ label, items: groupItems }));
};
