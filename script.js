// Toggle "scrolled" class on the nav when user scrolls
const nav = document.getElementById('siteNav');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// Smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

// Highlight the nav link for the section currently in view
const sections = document.querySelectorAll('main section[id]');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    const id = entry.target.id;
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (entry.isIntersecting){
      navLinks.forEach(l=>l.classList.remove('active'));
      if (link) link.classList.add('active');
    }
  });
},{root:null,rootMargin:'-40% 0px -40% 0px',threshold:0});

sections.forEach(s=>io.observe(s));
