const screens=document.querySelectorAll(".screen"), nav=document.querySelectorAll("[data-screen]"), title=document.getElementById("pageTitle");
const names={home:"Good evening 👋",create:"Create flashcards",decks:"My decks",progress:"Your progress",study:"Review cards"};
function showScreen(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));nav.forEach(n=>n.classList.toggle("active",n.dataset.screen===id));if(title)title.textContent=names[id]||"FlashForge";window.scrollTo({top:0,behavior:"smooth"})}
nav.forEach(n=>n.addEventListener("click",()=>showScreen(n.dataset.screen)));

const fileInput=document.getElementById("fileInput"),fileName=document.getElementById("fileName");
fileInput?.addEventListener("change",()=>{fileName.textContent=fileInput.files[0]?`Selected: ${fileInput.files[0].name}`:""});
const drop=document.getElementById("dropzone");
["dragover","dragenter"].forEach(e=>drop?.addEventListener(e,x=>{x.preventDefault();drop.style.borderColor="#6c63ff"}));
["dragleave","drop"].forEach(e=>drop?.addEventListener(e,x=>{x.preventDefault();drop.style.borderColor="#bfc7c1"}));

const decks={
 biology:[
  ["What is photosynthesis?","The process by which plants convert light energy into chemical energy stored in glucose."],
  ["Where does photosynthesis occur?","Mainly in chloroplasts, using chlorophyll to capture light energy."],
  ["What are the raw materials?","Carbon dioxide and water, with light energy driving the process."]
 ],
 dbms:[
  ["What is normalization?","A database design technique that reduces redundancy and improves data integrity."],
  ["What does 1NF require?","Atomic values and no repeating groups in each row."],
  ["What is 2NF?","A table in 1NF where every non-key attribute fully depends on the whole primary key."]
 ],
 javascript:[
  ["What is a Promise?","An object representing the eventual completion or failure of an asynchronous operation."],
  ["What are the three Promise states?","Pending, fulfilled, and rejected."],
  ["What does async do?","It makes a function return a Promise and allows await inside the function."]
 ]};
let current=decks.biology,index=0;
const flash=document.getElementById("flashcard"),q=document.getElementById("question"),a=document.getElementById("answer"),count=document.getElementById("studyCount"),deckLabel=document.getElementById("studyDeck");
function loadCard(){let c=current[index];q.textContent=c[0];a.textContent=c[1];count.textContent=`${index+1} / ${current.length}`;flash.classList.remove("flipped")}
flash?.addEventListener("click",()=>flash.classList.toggle("flipped"));
document.getElementById("easyBtn")?.addEventListener("click",()=>nextCard("Got it ✓"));
document.getElementById("hardBtn")?.addEventListener("click",()=>nextCard("Marked for revision"));
function nextCard(msg){toast(msg);index=(index+1)%current.length;setTimeout(loadCard,180)}
document.querySelectorAll("[data-open-deck]").forEach(b=>b.addEventListener("click",()=>{const key=b.dataset.openDeck;current=decks[key]||decks.biology;index=0;deckLabel.textContent=key.toUpperCase();showScreen("study");loadCard()}));

document.getElementById("generateBtn")?.addEventListener("click",()=>{
 const btn=document.getElementById("generateBtn"),old=btn.textContent;btn.disabled=true;btn.textContent="Generating… ✨";
 setTimeout(()=>{current=decks.biology;index=0;showScreen("study");loadCard();btn.disabled=false;btn.textContent=old;toast("Demo flashcards generated!");},1200);
});
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
