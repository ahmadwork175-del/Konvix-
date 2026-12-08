export function getUniqueTags(items) {
  const map = new Map();
  for (const item of items) {
    for (const raw of item.tags ?? []) {
      const tag = raw.trim();
      if (!tag) continue;
      const key = tag.toLowerCase();
      if (!map.has(key)) map.set(key, tag);
    }
  }
  return [...map.values()].sort((a, b) => a.localeCompare(b));
}

export function matchesTag(item, tag) {
  if (tag === "all") return true;
  const key = tag.toLowerCase();
  return (item.tags ?? []).some((t) => t.toLowerCase() === key);
}
