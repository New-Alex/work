const rates = {
  delivery: 900, fees: 200,
  perCC: { newer: 1.5, older: 2 }
};

function quote(price, age, cc, r = rates) {
  const valid = Number.isSafeInteger;
  if (![price, age, cc].every(valid) ||
      age < 0 || price <= 0 || cc <= 0) {
    throw Error("Check vehicle data");
  }
  const band = age < 3 ? "newer" : "older";
  const lines = {
    price, delivery: r.delivery,
    customs: Math.round(cc * r.perCC[band]),
    fees: r.fees
  };
  const total = Object.values(lines)
    .reduce((sum, amount) => sum + amount, 0);
  if (!valid(total)) throw Error("Check rates");
  return { ...lines, total };
}