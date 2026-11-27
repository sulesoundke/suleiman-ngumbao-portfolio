const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(toggle && nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}));}
const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
const bookingForm=document.getElementById("bookingForm");
if(bookingForm){bookingForm.addEventListener("submit",(event)=>{event.preventDefault();if(!bookingForm.reportValidity())return;const data=new FormData(bookingForm);const lines=["Hello Suleiman, I would like to make a booking inquiry.","",`Name: ${data.get("name")}`,`Email: ${data.get("email")||"Not provided"}`,`Inquiry type: ${data.get("service")}`,`Project details: ${data.get("details")}`,`Preferred date / timeline: ${data.get("date")||"Not specified"}`,`Estimated budget: ${data.get("budget")||"Not specified"}`,"","Please let me know about your availability and next steps."];const url="https://wa.me/254705799681?text="+encodeURIComponent(lines.join("\n"));window.open(url,"_blank","noopener,noreferrer");});}


/* Selected work filters */
const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-grid .project");
if (projectFilters.length && projectCards.length) {
  projectFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      projectFilters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      projectCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
      });
    });
  });
}
