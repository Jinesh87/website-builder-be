/**
 * The falling (or rising) effect for festivals, drawn on one canvas: window.wbfFall(canvas, effect, [colour, accent])
 * returns { stop }. Sparse on purpose (about one piece per 45px of width) and paused by the browser in hidden tabs.
 * Plain ES5 inside a template literal: no backslash escapes.
 */
export const FESTIVAL_FALL_SCRIPT = `window.wbfFall=window.wbfFall||function(canvas,effect,colors){
  var ctx=canvas.getContext("2d"),dpr=Math.min(window.devicePixelRatio||1,2),w=0,h=0,pieces=[],raf=0,last=0;
  var warm=["#ff7a00","#ffb400","#ffd23f","#e8463a","#f472b6"];
  var palette={petals:colors.concat(warm),konna:["#ffd400","#ffc300","#ffe14d"],snow:["#ffffff"],confetti:colors.concat(["#22c55e","#3b82f6","#f59e0b","#ec4899"]),stars:["#fbbf24","#fde68a",colors[1]],diyas:["#ffb300","#ff7a00","#ffe08a"],lanterns:["#ff7a00","#e8463a","#ffb400"]}[effect]||colors;
  var rising=effect==="diyas"||effect==="lanterns";
  function rand(a,b){return a+Math.random()*(b-a)}
  function size(){w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  function make(anywhere){
    var s=effect==="lanterns"?rand(14,22):effect==="snow"?rand(2,5):effect==="diyas"?rand(1.5,3.5):rand(6,12);
    return {x:rand(0,w),y:anywhere?rand(0,h):(rising?h+20:-20),s:s,c:palette[Math.floor(Math.random()*palette.length)],
      vy:(rising?-1:1)*(effect==="snow"?rand(25,60):effect==="lanterns"?rand(18,32):effect==="diyas"?rand(30,70):rand(35,75)),
      vx:rand(-15,15),r:rand(0,6.28),vr:rand(-2,2),sw:rand(0,6.28),life:rand(.4,1)};
  }
  function petal(p){ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.45,0,0,6.283);ctx.fill();ctx.fillStyle="rgba(255,255,255,.35)";ctx.beginPath();ctx.ellipse(-p.s*.2,0,p.s*.45,p.s*.15,0,0,6.283);ctx.fill()}
  function flower(p){ctx.rotate(p.r);ctx.fillStyle=p.c;for(var i=0;i<5;i++){ctx.rotate(1.2566);ctx.beginPath();ctx.ellipse(p.s*.45,0,p.s*.45,p.s*.25,0,0,6.283);ctx.fill()}ctx.fillStyle="#c2410c";ctx.beginPath();ctx.arc(0,0,p.s*.18,0,6.283);ctx.fill()}
  function star(p){ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.globalAlpha=.55+.45*Math.abs(Math.sin(p.sw*2));ctx.beginPath();for(var i=0;i<10;i++){var rr=i%2?p.s*.42:p.s;ctx.lineTo(Math.cos(i*.6283-1.571)*rr,Math.sin(i*.6283-1.571)*rr)}ctx.closePath();ctx.fill()}
  function snow(p){ctx.fillStyle="#fff";ctx.strokeStyle="rgba(100,116,139,.35)";ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,p.s,0,6.283);ctx.fill();ctx.stroke()}
  function confetti(p){ctx.rotate(p.r);ctx.scale(1,Math.cos(p.sw*3));ctx.fillStyle=p.c;ctx.fillRect(-p.s*.5,-p.s*.3,p.s,p.s*.6)}
  function spark(p){ctx.globalAlpha=p.life;var g=ctx.createRadialGradient(0,0,0,0,0,p.s*3);g.addColorStop(0,"#fff7d6");g.addColorStop(.35,p.c);g.addColorStop(1,"rgba(255,160,0,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,p.s*3,0,6.283);ctx.fill()}
  function lantern(p){var s=p.s;ctx.rotate(Math.sin(p.sw)*.12);var g=ctx.createRadialGradient(0,s*.1,0,0,s*.1,s*1.6);g.addColorStop(0,"rgba(255,200,80,.55)");g.addColorStop(1,"rgba(255,140,0,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,s*.1,s*1.6,0,6.283);ctx.fill();ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(-s*.45,-s*.6);ctx.lineTo(s*.45,-s*.6);ctx.lineTo(s*.6,s*.55);ctx.lineTo(-s*.6,s*.55);ctx.closePath();ctx.fill();ctx.fillStyle="#ffe7a3";ctx.fillRect(-s*.18,s*.2,s*.36,s*.3)}
  var draw={petals:petal,konna:flower,stars:star,snow:snow,confetti:confetti,diyas:spark,lanterns:lantern}[effect]||petal;
  function frame(t){
    var dt=Math.min(.05,(t-(last||t))/1000);last=t;
    ctx.clearRect(0,0,w,h);
    for(var i=0;i<pieces.length;i++){
      var p=pieces[i];p.sw+=dt*1.5;p.r+=p.vr*dt;p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(p.sw)*18)*dt;
      if(effect==="diyas")p.life-=dt*.25;
      if(p.y>h+30||p.y<-40||p.x<-40||p.x>w+40||p.life<=0)pieces[i]=make(false);
      ctx.save();ctx.translate(p.x,p.y);draw(p);ctx.restore();
    }
    raf=requestAnimationFrame(frame);
  }
  size();
  var count=Math.max(10,Math.min(40,Math.round(w/45)));
  for(var i=0;i<count;i++)pieces.push(make(true));
  window.addEventListener("resize",size);
  raf=requestAnimationFrame(frame);
  return {stop:function(){cancelAnimationFrame(raf);window.removeEventListener("resize",size);ctx.clearRect(0,0,w,h)}};
};`;
