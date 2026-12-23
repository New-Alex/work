const card = {id:"R17",title:"Automate a stock report"};
const other = {id:"R18",title:"Update a dashboard"};
const buttons = document.querySelectorAll(".choice button");
buttons.forEach((button,i)=>button.onclick=()=>{
  const reason=review(card,i?[other]:[card,other]);
  const ok=reason==="Source matched";
  buttons.forEach((el,j)=>el.setAttribute("aria-pressed",String(i===j)));
  document.querySelector(".source").textContent=ok?"Source page contains R17":"R17 is missing from the source page";
  document.querySelector(".state b").textContent=ok?reason:"Manual review";
  document.querySelector(".state span").textContent=ok?"Continue to shortlist":reason;
});