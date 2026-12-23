function verify(question, draft, records) {
  if (!Array.isArray(records) ||
      !question || !draft?.source ||
      !draft.text?.trim()) return null;

  const found = records.filter(row =>
    row?.id === draft.source &&
    row.question === question &&
    row.approved === true
  );
  if (found.length !== 1) return null;
  const record = found[0];
  if (record.answer !== draft.text) {
    return null;
  }
  return {
    text: record.answer, source: record.id
  };
}