 /* ---------- EDIT YOUR CONTENT HERE ---------- */
var WA="2340000000000"; // WhatsApp number (country code, no +)
var PALETTE=[
  {n:"Ink",h:"#0B0B1A",u:"Text, dark backgrounds"},
  {n:"Violet",h:"#6D4AFF",u:"Primary brand colour"},
  {n:"Mint",h:"#2DE2A6",u:"Highlights, buttons"},
  {n:"Cloud",h:"#F4F3FF",u:"Light backgrounds"},
  {n:"Coral",h:"#FF6B6B",u:"Social accents, alerts"}
];
var SERVICES=[
  {n:"Brand Strategy & Naming",d:"Find your positioning, promise and a name worth remembering.",e:"🧭",img:"https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=70"},
  {n:"Logo & Visual Identity",d:"A confident logo, colours and type that work everywhere.",e:"🎨",img:"https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=70"},
  {n:"Website Design & Build",d:"A fast, clear, mobile-first site that turns visitors into customers.",e:"💻",img:"https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=70"},
  {n:"Pitch Deck Design",d:"A story-first deck that helps investors say yes.",e:"📊",img:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=70"},
  {n:"Social Media Kit",d:"Templates, tone and a content plan so your posts always look and sound like you.",e:"📱",img:"https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=70"},
  {n:"Copywriting & Brand Voice",d:"Words that sound like a confident, friendly human.",e:"✍️",img:"https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=70"}
];
var SLIDES=[
  {c:"s-a",k:"NUVO · SEED ROUND",t:"Work, but better.",p:"Simple software for teams who’d rather build than babysit tools."},
  {c:"s-b",k:"THE PROBLEM",t:"Teams lose 9 hours a week to messy tools.",p:"Too many apps, too much noise, not enough done."},
  {c:"s-c",k:"THE SOLUTION",t:"One calm place to plan, track and ship.",p:"Nuvo brings tasks, updates and files together, with zero setup headaches."},
  {c:"s-d",k:"TRACTION",t:"Growing fast, and loved.",nums:[["3×","demo requests"],["1,200","teams onboarded"],["96%","would recommend"]]},
  {c:"s-e",k:"THE ASK",t:"Raising to bring Nuvo to every growing team.",p:"Let’s talk: hello@nuvo.com"}
];
/* Example figures above are placeholders. Replace with your real numbers. */

var $=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

/* ---------- BEFORE / AFTER ---------- */
var BA={
  after:{cls:"after",
    logo:'<svg viewBox="0 0 220 90"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b6bff"/><stop offset="1" stop-color="#2de2a6"/></linearGradient></defs><rect x="14" y="16" width="58" height="58" rx="16" fill="url(#g3)"/><path d="M28 62V32l30 26V30" fill="none" stroke="#0b0b1a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><text x="82" y="62" font-family="Space Grotesk,Inter,sans-serif" font-size="42" font-weight="700" fill="#fff" letter-spacing="-1">nuvo</text></svg>',
    h:"We build software your team actually enjoys.",p:"Clear promise. Friendly voice. A look that’s unmistakably ours.",sw:["#0B0B1A","#6D4AFF","#2DE2A6","#F4F3FF"]},
  before:{cls:"before",
    logo:'<svg viewBox="0 0 220 90"><circle cx="34" cy="45" r="20" fill="#5b7a99"/><text x="62" y="40" font-family="Georgia,serif" font-size="26" fill="#2f4a63">NuvoSoft</text><text x="62" y="62" font-family="Georgia,serif" font-size="13" fill="#5b7a99" letter-spacing="2">SOLUTIONS LTD</text></svg>',
    h:"We provide enterprise-grade solutions leveraging cutting-edge synergies.",p:"Vague promise. Corporate voice. A look that blended in.",sw:["#2F4A63","#5B7A99","#9DB3C8","#E9EDF2"]}
};
function showBA(s){
  var d=BA[s],b=$("ba");b.className="ba "+d.cls;
  b.innerHTML='<div class="bl">'+d.logo+'</div><div><h3>'+esc(d.h)+'</h3><p>'+esc(d.p)+'</p><div class="sw">'+d.sw.map(function(c){return '<i style="background:'+c+'"></i>'}).join("")+'</div></div>';
  document.querySelectorAll("#baTabs button").forEach(function(x){x.classList.toggle("on",x.dataset.s===s)});
}
$("baTabs").addEventListener("click",function(e){if(e.target.dataset.s)showBA(e.target.dataset.s)});
showBA("after");

/* ---------- PALETTE ---------- */
$("pal").innerHTML=PALETTE.map(function(c){return '<button class="sw-b" data-h="'+c.h+'" aria-label="Copy '+c.n+' '+c.h+'"><i style="background:'+c.h+'"></i><div><b>'+c.n+'</b><small>'+c.h+'</small><small>'+c.u+'</small></div></button>'}).join("");
var toast=document.createElement("div");toast.className="toast";document.body.appendChild(toast);
function say(m){toast.textContent=m;toast.classList.add("on");clearTimeout(say.t);say.t=setTimeout(function(){toast.classList.remove("on")},1800)}
$("pal").addEventListener("click",function(e){
  var b=e.target.closest(".sw-b");if(!b)return;var h=b.dataset.h;
  if(navigator.clipboard)navigator.clipboard.writeText(h).then(function(){say("Copied "+h)},function(){say(h)});else say(h);
});

/* ---------- PITCH DECK ---------- */
var cur=0;
$("slides").innerHTML=SLIDES.map(function(s,i){
  var body=s.nums?'<div class="nums">'+s.nums.map(function(n){return '<div><b>'+esc(n[0])+'</b><span>'+esc(n[1])+'</span></div>'}).join("")+'</div>':'<p>'+esc(s.p)+'</p>';
  return '<div class="sl '+s.c+(i===0?' on':'')+'"><small>'+esc(s.k)+'</small><h3>'+esc(s.t)+'</h3>'+body+'</div>';
}).join("");
$("dots").innerHTML=SLIDES.map(function(s,i){return '<i data-i="'+i+'"'+(i===0?' class="on"':'')+'></i>'}).join("");
function goSlide(n){
  cur=(n+SLIDES.length)%SLIDES.length;
  document.querySelectorAll(".sl").forEach(function(s,i){s.classList.toggle("on",i===cur)});
  document.querySelectorAll("#dots i").forEach(function(d,i){d.classList.toggle("on",i===cur)});
}
$("dPrev").onclick=function(){goSlide(cur-1)};$("dNext").onclick=function(){goSlide(cur+1)};
$("dots").addEventListener("click",function(e){if(e.target.dataset.i)goSlide(+e.target.dataset.i)});
document.addEventListener("keydown",function(e){
  if(document.body.dataset.page!=="rebrand"||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
  if(e.key==="ArrowRight")goSlide(cur+1);if(e.key==="ArrowLeft")goSlide(cur-1);
});
var sx=0,sl=$("slides");
sl.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
sl.addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)goSlide(cur+(d<0?1:-1))});

/* ---------- SERVICES + CONTACT ---------- */
$("svcGrid").innerHTML=SERVICES.map(function(s){
  return '<div class="c"><img src="'+s.img+'" alt="'+esc(s.n)+'" loading="lazy" data-e="'+s.e+'"><div class="t"><h3>'+s.e+' '+esc(s.n)+'</h3><p>'+esc(s.d)+'</p></div></div>';
}).join("");
$("cw").innerHTML='<option>What do you need?</option>'+SERVICES.map(function(s){return "<option>"+esc(s.n)+"</option>"}).join("");
$("cs").onclick=function(){
  var msg="Project enquiry\nName: "+$("cn").value+"\nEmail: "+$("cm").value+"\nInterested in: "+$("cw").value+"\n\n"+$("ct").value;
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank");
};

/* ---------- IMAGE FALLBACK ---------- */
document.addEventListener("error",function(e){
  var im=e.target;if(im.tagName!=="IMG"||im.dataset.failed)return;im.dataset.failed=1;
  var em=im.dataset.e||"🚀";
  im.src="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#e3defa"/><text x="200" y="175" font-size="90" text-anchor="middle">'+em+'</text></svg>');
},true);

/* ---------- HAMBURGER + PAGE ROUTING ---------- */
var bg=$("bg"),nav=$("nav");
function closeNav(){nav.classList.remove("open");bg.classList.remove("open");bg.setAttribute("aria-expanded","false")}
bg.onclick=function(){var o=nav.classList.toggle("open");bg.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)};
function route(){
  var p=(location.hash||"#home").slice(1);
  if(["home","rebrand","about","services","contact"].indexOf(p)<0)p="home";
  document.body.dataset.page=p;
  document.querySelectorAll("nav.links a[data-p]").forEach(function(a){a.classList.toggle("on",a.dataset.p===p)});
  closeNav();window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
$("yr").textContent=new Date().getFullYear();
route();