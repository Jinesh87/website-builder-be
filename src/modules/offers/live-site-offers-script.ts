/**
 * Shows each offer only between its start and end (checked every 30 seconds). One banner at a time; a closed
 * banner stays closed for the visit. Each popup opens once per visitor, a moment after the page loads.
 * A banner for the top moves to the start of the page and scrolls away with it. Countdowns tick every second.
 * Plain ES5 inside a template literal: no backslash escapes.
 */
export const OFFERS_SCRIPT = `(function(){
  var root=document.currentScript&&document.currentScript.parentNode;if(!root)return;
  var items=[].slice.call(root.querySelectorAll("[data-wbo]"));
  var popupsReady=false;
  // Fonts and colours live on the site wrapper; the offers sit outside it, so copy them across.
  var site=document.querySelector(".wb-site");
  if(site){var css=getComputedStyle(site);["--wb-font-body","--wb-font-heading"].forEach(function(name){var value=css.getPropertyValue(name);if(value)root.style.setProperty(name,value)});var primary=css.getPropertyValue("--wb-primary");if(primary)root.style.setProperty("--wbo-primary",primary);
    items.forEach(function(el){if(el.getAttribute("data-place")==="top")["--wb-font-body","--wb-font-heading","--wbo-primary"].forEach(function(n){var v=root.style.getPropertyValue(n);if(v)el.style.setProperty(n,v)})})}
  var tops=items.filter(function(el){return el.getAttribute("data-place")==="top"}),shifted=[];
  // Below a festival greeting, above everything else.
  var first=document.body.firstElementChild;while(first&&first.hasAttribute("data-wbf"))first=first.nextElementSibling;
  tops.forEach(function(el){document.body.insertBefore(el,first)});
  // A header pinned to the top (position:fixed) sits below the banner until the banner has scrolled away.
  function gap(){var g=0;[].slice.call(document.querySelectorAll(".wbf-ribbon,.wbo-top")).forEach(function(el){if(el.offsetHeight)g=Math.max(g,el.getBoundingClientRect().bottom)});return g}
  function place(){var g=gap();shifted.forEach(function(el){el.style.top=g>0?g+"px":""})}
  function layout(){
    if(!tops.length)return;
    shifted=[];
    [].slice.call(document.querySelectorAll(".wb-site header,.wb-site [class*=header],.wb-site nav")).forEach(function(el){
      if(getComputedStyle(el).position!=="fixed")return;
      var before=el.style.top;el.style.top="";
      var r=el.getBoundingClientRect(),s=getComputedStyle(el);
      if(parseFloat(s.top)>1||s.visibility==="hidden"||r.height<=0||r.height>240||r.width<window.innerWidth*0.6||shifted.some(function(o){return o.contains(el)})){el.style.top=before;return}
      shifted.push(el);
    });
    var deco=document.querySelector("[data-wbf]:not([hidden]) .wbf-deco"),ribbon=document.querySelector(".wbf-ribbon.wbf-with-deco");
    tops.forEach(function(el){el.classList.toggle("wbo-under-deco",Boolean(deco)&&!(ribbon&&ribbon.offsetHeight))});
    place();
  }
  function two(n){return n<10?"0"+n:String(n)}
  function count(){
    items.forEach(function(el){
      var out=el.hidden?null:el.querySelector("[data-wbo-left]");if(!out)return;
      var s=Math.max(0,Math.floor((Number(el.getAttribute("data-end"))-Date.now())/1000)),d=Math.floor(s/86400);
      out.textContent=(d?d+"d ":"")+two(Math.floor(s%86400/3600))+":"+two(Math.floor(s%3600/60))+":"+two(s%60);
      if(!s)tick();
    });
  }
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
      }else if(live&&!bar&&!has("sessionStorage","x"+id)){show=true;bar=el.getAttribute("data-place")||"bottom"}
      el.hidden=!show;
    });
    document.body.classList.toggle("wbo-has-bar",Boolean(bar)&&bar!=="top");
    count();layout();
  }
  function close(el){
    if(!el)return;
    if(el.getAttribute("data-kind")==="popup"){el.wboOpen=false}else{remember("sessionStorage","x"+el.getAttribute("data-wbo-id"))}
    tick();
  }
  document.addEventListener("click",function(event){
    var target=event.target;
    var closer=target.closest&&target.closest("[data-wbo-close]");
    if(closer){close(closer.closest("[data-wbo]"));return}
    if(target.closest&&target.closest("[data-wbf-close]")){setTimeout(layout,0);return}
    if(target.classList&&target.classList.contains("wbo-pop"))close(target);
  });
  document.addEventListener("keydown",function(event){
    if(event.key!=="Escape")return;
    items.forEach(function(el){if(el.wboOpen)close(el)});
  });
  window.addEventListener("resize",layout);
  if(tops.length)window.addEventListener("scroll",place,{passive:true});
  tick();
  setTimeout(layout,700);
  if(root.querySelector("[data-wbo-left]")||tops.some(function(el){return el.querySelector("[data-wbo-left]")}))setInterval(count,1000);
  setTimeout(function(){popupsReady=true;tick()},1200);
  setInterval(tick,30000);
})();`;
