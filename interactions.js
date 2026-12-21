const showQuick = () =>
        $("#quick").classList.toggle("on", $("#home").getBoundingClientRect().bottom < (document.body.classList.contains("offerPage") ? 0 : 85));
      addEventListener("scroll", showQuick, { passive: true });
      addEventListener("resize", showQuick);
      showQuick();
      const reveal = new IntersectionObserver((entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("entering");
            reveal.unobserve(e.target);
          }
        }),
      );
      all("#over figure,.grid button,#brands").forEach((el) => reveal.observe(el));

      const toggles=all('.serviceToggle')
function closePanels(){
 toggles.forEach(t=>{t.setAttribute('aria-expanded','false');t.nextElementSibling.hidden=true})
}
all('.featuredBath img').forEach(img=>img.src=img.dataset.preview || $('#cover').src)
toggles.forEach(t=>{
 t.onclick=()=>{
 const open=t.getAttribute('aria-expanded')==='false'
 closePanels()
 if(open){
 t.nextElementSibling.hidden=false
 t.setAttribute('aria-expanded','true')
 }
 }
 t.onkeydown=e=>{
 if(e.key==='ArrowDown'){e.preventDefault();if(t.nextElementSibling.hidden)t.click();t.nextElementSibling.querySelector('a').focus()}
 }
 t.nextElementSibling.addEventListener('click',e=>{if(e.target.closest('a'))closePanels()})
})
document.addEventListener('click',e=>{
 if(!e.target.closest('.serviceNav'))closePanels()
 if(!e.target.closest('header, #quick') && $('#nav').classList.contains('open'))menu(false)
})
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.serviceNav'))closePanels()
 if(!e.target.closest('header') && $('#nav').classList.contains('open'))menu(false)
})
matchMedia('(max-width:900px)').addEventListener('change',()=>menu(false))
new MutationObserver(()=>{closePanels();menu(false)}).observe($('#quick'),{attributeFilter:['class']})

const consult = $("#consult"), consultButton = $("#consultToggle"), consultLinks = $("#consultLinks");
function setConsult(open) {
  consultButton.setAttribute("aria-expanded", String(open));
  consultLinks.hidden = !open;
}
consultButton.onclick = () => setConsult(consultLinks.hidden);
consult.addEventListener("keydown", event => {
  if (event.key === "Escape" && !consultLinks.hidden) {
    setConsult(false);
    consultButton.focus({preventScroll:true});
  }
});
document.addEventListener("click", event => {
  if (!consultLinks.hidden && !consultButton.contains(event.target)) setConsult(false);
});
document.addEventListener("focusin", event => {
  if (!consultLinks.hidden && !consult.contains(event.target)) setConsult(false);
});
const mobileBar = matchMedia("(max-width:760px)");
function updateConsult(){
  const hide = mobileBar.matches || $("#home").getBoundingClientRect().bottom > 0 ||
    $("#contact").getBoundingClientRect().top <= window.innerHeight;
  if (hide === consult.hidden) return;
  if (hide) setConsult(false);
  consult.hidden = hide;
}
addEventListener("scroll",updateConsult,{passive:true});
addEventListener("resize",updateConsult);
new ResizeObserver(updateConsult).observe(document.body);
updateConsult();

      function menu(open) {
        if(!open)closePanels();
        $("#nav").classList.toggle("open", open);
        $(".menu").setAttribute("aria-expanded", open);
        $(".menu use").setAttribute("href", open ? "#close" : "#hamburger");
        $(".menu").setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
      }
      $(".menu").onclick = () => menu(!$("#nav").classList.contains("open"));
      $("#nav").onclick=e=>{if(e.target.closest("a,.quote"))menu(false)}
      document.addEventListener("keydown",e=>{
        if(e.key!=="Escape")return
        const active=$('.serviceToggle[aria-expanded=true]')
        if(active){closePanels();active.focus()}
        else if($("#nav").classList.contains("open")){menu(false);$(".menu").focus()}
      })
