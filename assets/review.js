function review(card, source) {
  if (!Array.isArray(source)) {
    return "Source unavailable";
  }
  const matches = source.filter(
    row => row && card.id && row.id === card.id
  );
  if (matches.length !== 1) {
    return "Check listing ID";
  }
  const clean = s => String(s ?? '').trim()
    .replace(/\s+/g, " ").toLowerCase();
  if (!card.title ||
      !clean(card.title) ||
      clean(matches[0].title) !==
      clean(card.title)) {
    return "Check title";
  }
  return "Source matched";
}