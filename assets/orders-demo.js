const orders = new Map();
const state = document.querySelector(".state");
document.querySelector(".submit").onclick = () => {
  const { created } = submit(orders,"A17","House blend",2);
  state.querySelector("b").textContent = created ? "Order received · A17" : "Already received · A17";
  state.querySelector("span").textContent = "Saved orders · "+orders.size;
};
document.querySelector(".reset").onclick = () => {
  orders.clear();
  state.querySelector("b").textContent="Ready to send";
  state.querySelector("span").textContent="Saved orders · 0";
};