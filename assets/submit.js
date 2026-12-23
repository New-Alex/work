function submit(orders, id, item, quantity) {
  if (!id || !item ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1) {
    throw Error("Incomplete order");
  }
  const saved = orders.get(id);
  if (saved) {
    if (saved.item !== item ||
        saved.quantity !== quantity) {
      throw Error("Start a new order");
    }
    return { saved, created: false };
  }
  const row = { id, item, quantity };
  orders.set(id, row);
  return { saved: row, created: true };
}