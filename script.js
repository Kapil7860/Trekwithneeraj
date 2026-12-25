const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
if(menuToggle&&mainNav){menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}))}
document.getElementById("year").textContent=new Date().getFullYear();
const filters=document.querySelectorAll(".filter");
const cards=document.querySelectorAll(".trek-card");
filters.forEach(btn=>btn.addEventListener("click",()=>{filters.forEach(b=>b.classList.remove("active"));btn.classList.add("active");const f=btn.dataset.filter;cards.forEach(card=>{card.classList.toggle("hidden",f!=="all"&&card.dataset.level!==f)})}));
const trekSelect=document.getElementById("trekSelect");
document.querySelectorAll(".enquire-trek").forEach(btn=>btn.addEventListener("click",()=>{trekSelect.value=btn.dataset.trek;document.getElementById("contact").scrollIntoView({behavior:"smooth"});setTimeout(()=>document.querySelector('[name="name"]').focus(),500)}));
const form=document.getElementById("bookingForm");
if(form){form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const lines=["Hello Trek With Neeraj, I would like to enquire about a trek.","","Name: "+d.get("name"),"My phone: "+d.get("phone"),"Trek: "+d.get("trek"),"Number of people: "+d.get("people"),"Preferred date: "+(d.get("date")||"Flexible"),"Message: "+(d.get("message")||"Not specified"),"","Please share availability, itinerary, inclusions and pricing."];const url="https://wa.me/919711329375?text="+encodeURIComponent(lines.join("\n"));document.getElementById("formStatus").textContent="Opening WhatsApp. Review your enquiry and press Send there.";window.open(url,"_blank","noopener,noreferrer")})}
