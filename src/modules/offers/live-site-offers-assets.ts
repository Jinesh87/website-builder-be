/** Styles for offer banners and popups; `--wbo-primary` is the website's theme colour. Kept below the chat widget. */
export const OFFERS_CSS = `
.wbo-root{--wbo-ink:#0f172a;font-family:var(--wb-font-body,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif);line-height:1.4;-webkit-font-smoothing:antialiased}
.wbo-root *{box-sizing:border-box}
.wbo-root [hidden]{display:none!important}
.wbo-bar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147482000;width:min(760px,calc(100% - 24px));box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:12px 44px 12px 18px;border-radius:14px;background:var(--wbo-primary);color:#fff;box-shadow:0 18px 40px -12px rgba(15,23,42,.45);animation:wbo-up .35s ease-out}
.wbo-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;line-height:1.35}
.wbo-text strong{font-size:15px;font-weight:700}
.wbo-text span{font-size:13px;opacity:.9}
.wbo-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wbo-tag{display:inline-flex;align-items:center;padding:6px 10px;border-radius:999px;border:1px solid currentColor;font-size:13px;font-weight:700;letter-spacing:.02em;white-space:nowrap}
.wbo-btn{display:inline-flex;align-items:center;padding:8px 14px;border-radius:9px;background:#fff;color:var(--wbo-primary);font-size:13px;font-weight:700;text-decoration:none;white-space:nowrap}
.wbo-btn:hover{filter:brightness(.95)}
.wbo-x{position:absolute;top:8px;right:8px;width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:50%;background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer;opacity:.85}
.wbo-x:hover{opacity:1;background:rgba(255,255,255,.15)}
.wbo-pop{position:fixed;inset:0;z-index:2147482500;display:grid;place-items:center;padding:16px;background:rgba(15,23,42,.55);animation:wbo-fade .25s ease-out}
.wbo-card{position:relative;width:min(440px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:18px;background:#fff;color:var(--wbo-ink);box-shadow:0 30px 60px -20px rgba(15,23,42,.5);animation:wbo-up .3s ease-out}
.wbo-card .wbo-x{background:rgba(255,255,255,.9);color:var(--wbo-ink);z-index:1}
.wbo-img{display:block;width:100%;max-height:260px;object-fit:cover}
.wbo-body{display:flex;flex-direction:column;align-items:center;gap:12px;padding:26px 24px 24px;text-align:center}
.wbo-body h2{margin:0;font-family:var(--wb-font-heading,inherit);font-size:22px;line-height:1.25;font-weight:800;color:var(--wbo-ink)}
.wbo-body p{margin:0;font-size:15px;line-height:1.55;color:#475569}
.wbo-body .wbo-tag{color:var(--wbo-primary)}
.wbo-btn-solid{background:var(--wbo-primary);color:#fff;padding:11px 20px;font-size:14px}
@keyframes wbo-up{from{opacity:0;transform:translate(var(--wbo-x,0),12px)}to{opacity:1;transform:translate(var(--wbo-x,0),0)}}
.wbo-bar{--wbo-x:-50%}
@keyframes wbo-fade{from{opacity:0}to{opacity:1}}
body.wbo-has-bar{padding-bottom:96px}
@media (max-width:640px){
  .wbo-bar{bottom:10px;flex-direction:column;align-items:stretch;gap:10px;padding:12px 40px 12px 14px}
  .wbo-actions .wbo-btn{justify-content:center}
  body.wbo-has-bar{padding-bottom:150px}
}
@media (prefers-reduced-motion:reduce){.wbo-bar,.wbo-pop,.wbo-card{animation:none}}
`;

/**
 * Shows each offer only between its start and end (checked every 30 seconds). One banner at a time; a closed
 * banner stays closed for the visit. Each popup opens once per visitor, a moment after the page loads.
 * Plain ES5 inside a template literal: no backslash escapes.
 */
export const OFFERS_SCRIPT = `(function(){
  var root=document.currentScript&&document.currentScript.parentNode;if(!root)return;
  var items=[].slice.call(root.querySelectorAll("[data-wbo]"));
  var popupsReady=false;
  // Fonts and colours live on the site wrapper; the offers sit outside it, so copy them across.
  var site=document.querySelector(".wb-site");
  if(site){var css=getComputedStyle(site);["--wb-font-body","--wb-font-heading"].forEach(function(name){var value=css.getPropertyValue(name);if(value)root.style.setProperty(name,value)});var primary=css.getPropertyValue("--wb-primary");if(primary)root.style.setProperty("--wbo-primary",primary)}
  function has(store,key){try{return window[store].getItem("wbo:"+key)==="1"}catch(e){return false}}
  function remember(store,key){try{window[store].setItem("wbo:"+key,"1")}catch(e){}}
  function tick(){
    var now=Date.now(),bar=false,pop=false;
    items.forEach(function(el){
      var id=el.getAttribute("data-wbo-id"),kind=el.getAttribute("data-kind");
      var live=now>=Number(el.getAttribute("data-start"))&&now<Number(el.getAttribute("data-end"));
      var show=false;
      if(kind==="popup"){
        if(el.wboOpen){show=true}
        else if(live&&popupsReady&&!pop&&!has("localStorage","p"+id)){el.wboOpen=true;remember("localStorage","p"+id);show=true}
        if(show)pop=true;
      }else if(live&&!bar&&!has("sessionStorage","x"+id)){show=true;bar=true}
      el.hidden=!show;
    });
    document.body.classList.toggle("wbo-has-bar",bar);
  }
  function close(el){
    if(!el)return;
    if(el.getAttribute("data-kind")==="popup"){el.wboOpen=false}else{remember("sessionStorage","x"+el.getAttribute("data-wbo-id"))}
    tick();
  }
  root.addEventListener("click",function(event){
    var target=event.target;
    var closer=target.closest&&target.closest("[data-wbo-close]");
    if(closer){close(closer.closest("[data-wbo]"));return}
    if(target.classList&&target.classList.contains("wbo-pop"))close(target);
  });
  document.addEventListener("keydown",function(event){
    if(event.key!=="Escape")return;
    items.forEach(function(el){if(el.wboOpen)close(el)});
  });
  tick();
  setTimeout(function(){popupsReady=true;tick()},1200);
  setInterval(tick,30000);
})();`;
