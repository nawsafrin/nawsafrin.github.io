const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
const gallery = document.querySelector("#gallery-grid");
if(gallery){
 const buttons=document.querySelectorAll("#gallery-filters button");
 buttons.forEach(button=>button.addEventListener("click",()=>{
   buttons.forEach(b=>{b.classList.toggle("active",b===button);b.setAttribute("aria-pressed",String(b===button));});
   gallery.querySelectorAll(".event-card").forEach(card=>card.hidden=button.dataset.category!=="all"&&card.dataset.category!==button.dataset.category);
 }));
 const dialog=document.getElementById("photo-dialog");
 const photo=document.getElementById("large-photo");
 document.querySelectorAll(".event-photo").forEach(button=>{
  button.addEventListener("click",()=>{
   if(!button.dataset.photo)return;
   photo.src=button.dataset.photo;
   photo.alt=button.querySelector("img").alt;
   document.getElementById("photo-caption").textContent=button.dataset.caption;
   dialog.showModal();
  });
 });
 document.getElementById("close-photo").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
}
