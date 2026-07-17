/* =========================================================================
   ANIMATIONS.JS — small premium touches: page fade-out transitions,
   hero spotlight tilt on mouse move.
   ========================================================================= */

/* Smooth fade-out before navigating to another internal page */
document.addEventListener("click", (e)=>{
  const a = e.target.closest("a[href]");
  if(!a) return;
  const href = a.getAttribute("href");
  if(!href || href.startsWith("#") || href.startsWith("http") || a.target === "_blank") return;
  if(href.endsWith(".html") || href.includes(".html?")){
    e.preventDefault();
    document.body.classList.remove("page-ready");
    setTimeout(()=>{ window.location.href = href; }, 220);
  }
});

/* Hero spotlight subtle tilt */
window.addEventListener("DOMContentLoaded", ()=>{
  const spotlight = document.querySelector(".hero-spotlight");
  if(!spotlight) return;
  spotlight.addEventListener("mousemove", (e)=>{
    const rect = spotlight.getBoundingClientRect();
    const x = (e.clientX - rect.left)/rect.width - 0.5;
    const y = (e.clientY - rect.top)/rect.height - 0.5;
    spotlight.style.transform = `perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`;
  });
  spotlight.addEventListener("mouseleave", ()=>{
    spotlight.style.transform = "none";
  });

  const nav = document.querySelector(".nav");
  if(nav){
    window.addEventListener("scroll", ()=>{
      nav.style.boxShadow = window.scrollY>10 ? "0 8px 24px rgba(0,0,0,.35)" : "none";
    });
  }
});
