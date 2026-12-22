/** Styles for the festival look (scoped by class, since the script moves it to the top of <body>); `--wbf-c` / `--wbf-a` are the festival's colours, `--wbf-ink` the ribbon text. */
export const FESTIVAL_CSS = `
.wbf-root [hidden]{display:none!important}
.wbf-ribbon{position:relative;z-index:2147481000;display:flex;align-items:center;justify-content:center;gap:6px 14px;flex-wrap:wrap;padding:9px 48px;background:var(--wbf-c);background-image:linear-gradient(90deg,transparent,rgba(255,255,255,.14),transparent);color:var(--wbf-ink);font-family:var(--wb-font-body,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif);text-align:center;line-height:1.35;box-shadow:inset 0 -3px 0 var(--wbf-a)}
.wbf-greet{font-family:var(--wb-font-heading,inherit);font-size:16px;font-weight:800;letter-spacing:.01em}
.wbf-greet:before,.wbf-greet:after{content:"\\2726";margin:0 .5em;color:var(--wbf-a);font-size:.8em;vertical-align:.1em}
.wbf-r-gradient{background:linear-gradient(90deg,var(--wbf-c),color-mix(in srgb,var(--wbf-c) 60%,var(--wbf-a)),var(--wbf-c))}
.wbf-r-soft{background:color-mix(in srgb,var(--wbf-c) 13%,#fff);color:#111827;box-shadow:inset 0 -2px 0 var(--wbf-c)}
.wbf-r-soft .wbf-greet:before,.wbf-r-soft .wbf-greet:after{color:var(--wbf-c)}
.wbf-r-dark{background:#0f172a;background-image:radial-gradient(circle at 20% 50%,color-mix(in srgb,var(--wbf-c) 35%,transparent),transparent 45%),radial-gradient(circle at 80% 50%,color-mix(in srgb,var(--wbf-a) 30%,transparent),transparent 45%);color:#fff}
.wbf-r-floating{width:fit-content;max-width:calc(100% - 24px);margin:10px auto;border-radius:999px;box-shadow:0 12px 30px -12px rgba(15,23,42,.45),inset 0 0 0 2px var(--wbf-a)}
.wbf-ribbon.wbf-r-floating.wbf-with-deco{padding-top:9px;margin-top:36px}
.wbf-ribbon.wbf-r-floating.wbf-with-deco .wbf-x{top:50%;bottom:auto;margin-top:-15px}
.wbf-msg{font-size:14px;opacity:.92}
.wbf-x{position:absolute;top:50%;right:10px;width:30px;height:30px;margin-top:-15px;display:grid;place-items:center;border:0;border-radius:50%;background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer;opacity:.8}
.wbf-x:hover{opacity:1;background:rgba(255,255,255,.18)}
.wbf-ribbon.wbf-with-deco{padding-top:30px}
.wbf-ribbon.wbf-with-deco .wbf-x{top:auto;bottom:4px;margin-top:0}
.wbf-deco{position:absolute;left:0;right:0;top:0;height:30px;z-index:2147481100;pointer-events:none;background-repeat:repeat-x;background-position:0 0}
.wbf-deco-b{animation:wbf-blink 1.6s steps(2,jump-none) infinite}
.wbf-fall{position:fixed;inset:0;width:100%;height:100%;z-index:2147481200;pointer-events:none}
@keyframes wbf-blink{0%{opacity:1}100%{opacity:0}}
@media (max-width:640px){.wbf-ribbon{padding:8px 42px 8px 12px}.wbf-greet{font-size:15px}.wbf-r-gradient{background:linear-gradient(90deg,var(--wbf-c),color-mix(in srgb,var(--wbf-c) 60%,var(--wbf-a)),var(--wbf-c))}
.wbf-r-soft{background:color-mix(in srgb,var(--wbf-c) 13%,#fff);color:#111827;box-shadow:inset 0 -2px 0 var(--wbf-c)}
.wbf-r-soft .wbf-greet:before,.wbf-r-soft .wbf-greet:after{color:var(--wbf-c)}
.wbf-r-dark{background:#0f172a;background-image:radial-gradient(circle at 20% 50%,color-mix(in srgb,var(--wbf-c) 35%,transparent),transparent 45%),radial-gradient(circle at 80% 50%,color-mix(in srgb,var(--wbf-a) 30%,transparent),transparent 45%);color:#fff}
.wbf-r-floating{width:fit-content;max-width:calc(100% - 24px);margin:10px auto;border-radius:999px;box-shadow:0 12px 30px -12px rgba(15,23,42,.45),inset 0 0 0 2px var(--wbf-a)}
.wbf-ribbon.wbf-r-floating.wbf-with-deco{padding-top:9px;margin-top:36px}
.wbf-ribbon.wbf-r-floating.wbf-with-deco .wbf-x{top:50%;bottom:auto;margin-top:-15px}
.wbf-msg{font-size:13px;flex-basis:100%}.wbf-r-floating{border-radius:18px}}
@media (prefers-reduced-motion:reduce){.wbf-deco-b{animation:none}.wbf-fall{display:none}}
`;

/**
 * Shows the first festival whose dates include now (checked every minute) and hides the rest. A closed greeting
 * stays closed for the visit; decorations and the falling effect stay. Plain ES5 in a template literal: no
 * backslash escapes except the ones doubled on purpose.
 */
export const FESTIVAL_SCRIPT = `(function(){
  var root=document.currentScript&&document.currentScript.parentNode;if(!root)return;
  var items=[].slice.call(root.querySelectorAll("[data-wbf]"));
  var site=document.querySelector(".wb-site");
  // The tags sit at the end of <body>; the festival moves to the top so its greeting is the first thing on the page.
  items.forEach(function(el){
    document.body.insertBefore(el,document.body.firstChild);
    if(site){var css=getComputedStyle(site);["--wb-font-body","--wb-font-heading"].forEach(function(n){var v=css.getPropertyValue(n);if(v)el.style.setProperty(n,v)})}
  });
  var current=null,fall=null,shifted=[];
  function closed(id){try{return sessionStorage.getItem("wbf:x"+id)==="1"}catch(e){return false}}
  // Visible full-width bars pinned to the top (position:fixed). Sticky headers need nothing: the greeting scrolls away above them.
  function fixedHeaders(){
    var found=[];
    [].slice.call(document.querySelectorAll(".wb-site header,.wb-site [class*=header],.wb-site nav")).forEach(function(el){
      var s=getComputedStyle(el),r=el.getBoundingClientRect();
      if(s.position!=="fixed"||parseFloat(s.top)>1||s.visibility==="hidden"||Number(s.opacity)===0)return;
      if(r.height<=0||r.height>240||r.width<window.innerWidth*0.6||r.top>1)return;
      if(!found.some(function(other){return other.contains(el)}))found.push(el);
    });
    return found;
  }
  // The greeting sits at the top of the page and scrolls away; a fixed header is moved below it until it has.
  function place(){
    var ribbon=current&&current.querySelector(".wbf-ribbon");
    var gap=ribbon&&!ribbon.hidden?Math.max(0,Math.round(ribbon.getBoundingClientRect().bottom)):0;
    shifted.forEach(function(el){el.style.top=gap?gap+"px":""});
  }
  function layout(){
    shifted.forEach(function(el){el.style.top=""});
    shifted=current?fixedHeaders():[];
    place();
  }
  function start(el){
    var canvas=el.querySelector(".wbf-fall");
    if(!canvas||!canvas.getContext||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))return null;
    return window.wbfFall(canvas,canvas.getAttribute("data-effect"),[el.getAttribute("data-c"),el.getAttribute("data-a")]);
  }
  function tick(){
    var now=Date.now(),next=null;
    items.forEach(function(el){
      var live=now>=Number(el.getAttribute("data-start"))&&now<Number(el.getAttribute("data-end"));
      if(live&&!next)next=el;
    });
    if(next===current)return;
    if(fall){fall.stop();fall=null}
    items.forEach(function(el){el.hidden=el!==next});
    current=next;
    if(current){
      var ribbon=current.querySelector(".wbf-ribbon");
      if(ribbon&&closed(current.getAttribute("data-wbf-id")))ribbon.hidden=true;
      fall=start(current);
    }
    layout();
  }
  document.addEventListener("click",function(e){
    var x=e.target.closest&&e.target.closest("[data-wbf-close]");if(!x)return;
    var item=x.closest("[data-wbf]");x.parentNode.hidden=true;
    try{sessionStorage.setItem("wbf:x"+item.getAttribute("data-wbf-id"),"1")}catch(err){}
    layout();
  });
  window.addEventListener("resize",layout);
  window.addEventListener("scroll",place,{passive:true});
  tick();
  setTimeout(layout,600);
  setInterval(tick,60000);
})();`;
