const question="When does pickup end?";
const draft={source:"Handbook §4",text:"Pickup ends at 6 pm."};
const record={id:draft.source,question,approved:true,answer:draft.text};
const buttons=document.querySelectorAll(".choice button");
buttons.forEach((button,i)=>button.onclick=()=>{
 const answer=verify(question,draft,i?[]:[record]);
 buttons.forEach((el,j)=>el.setAttribute("aria-pressed",String(i===j)));
 document.querySelector(".source").textContent=answer?answer.source+" · "+answer.text:"No approved record found";
 document.querySelector(".state b").textContent=answer?"Source verified":"Answer withheld";
 document.querySelector(".state span").textContent=answer?answer.text:"Please provide the source.";
});