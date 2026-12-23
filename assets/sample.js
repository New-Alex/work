const examples = [[12400,2,1400],[15300,3,1350]];
const options = document.querySelectorAll(".choice button");
function showCar(which) {
  const car = examples[which];
  const amounts = Object.values(quote(...car));
  options.forEach((button, i) => button.setAttribute("aria-pressed", String(i === which)));
  document.querySelector(".spec").textContent = car[1]+" years old · "+car[2].toLocaleString("en-US")+" cc";
  document.querySelectorAll(".demo dd").forEach((row, i) => {
    row.textContent = "$" + amounts[i].toLocaleString("en-US");
  });
  document.querySelector(".demo").classList.toggle("sedan", which === 1);
}
options.forEach((button, i) => button.addEventListener("click", () => showCar(i)));
showCar(0);