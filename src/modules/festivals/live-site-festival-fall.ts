/**
 * The falling (or rising) effect for festivals, drawn on one canvas: window.wbfFall(canvas, effect, [colour, accent])
 * returns { stop }. Sparse on purpose (about one piece per 45px of width) and paused by the browser in hidden tabs.
 * Plain ES5 inside a template literal: no backslash escapes.
 */
export const FESTIVAL_FALL_SCRIPT = `window.wbfFall=window.wbfFall||function(canvas,effect,colors){
  var ctx=canvas.getContext("2d"),dpr=Math.min(window.devicePixelRatio||1,2),w=0,h=0,pieces=[],raf=0,last=0;
  var warm=["#ff7a00","#ffb400","#ffd23f","#e8463a","#f472b6"];
  var palette={petals:colors.concat(warm),konna:["#ffd400","#ffc300","#ffe14d"],snow:["#ffffff"],confetti:colors.concat(["#22c55e","#3b82f6","#f59e0b","#ec4899"]),stars:["#fbbf24","#fde68a",colors[1]],diyas:["#ffb300","#ff7a00","#ffe08a"],lanterns:["#ff7a00","#e8463a","#ffb400"],hearts:["#e11d48","#f43f5e","#fb7185",colors[0]],balloons:colors.concat(["#3b82f6","#22c55e","#f59e0b","#ec4899"]),fireworks:["#ef4444","#f59e0b","#16a34a","#2563eb","#9333ea","#db2777",colors[0],colors[1]]}[effect]||colors;
  var rising=effect==="diyas"||effect==="lanterns"||effect==="balloons",burst=effect==="fireworks";
  function rand(a,b){return a+Math.random()*(b-a)}
  function size(){w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  function make(anywhere){
    if(burst)return {x:rand(w*.1,w*.9),y:rand(h*.08,h*.55),s:rand(45,85),c:palette[Math.floor(Math.random()*palette.length)],vy:0,vx:0,r:0,vr:0,sw:0,life:anywhere?rand(0,1.6):1.6};
    var s=effect==="balloons"?rand(11,17):effect==="lanterns"?rand(14,22):effect==="snow"?rand(2,5):effect==="diyas"?rand(1.5,3.5):rand(6,12);
    return {x:rand(0,w),y:anywhere?rand(0,h):(rising?h+20:-20),s:s,c:palette[Math.floor(Math.random()*palette.length)],
      vy:(rising?-1:1)*(effect==="snow"?rand(25,60):effect==="lanterns"||effect==="balloons"?rand(18,34):effect==="diyas"?rand(30,70):rand(35,75)),
      vx:rand(-15,15),r:rand(0,6.28),vr:rand(-2,2),sw:rand(0,6.28),life:rand(.4,1)};
  }
  function petal(p){ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,p.s,p.s*.45,0,0,6.283);ctx.fill();ctx.fillStyle="rgba(255,255,255,.35)";ctx.beginPath();ctx.ellipse(-p.s*.2,0,p.s*.45,p.s*.15,0,0,6.283);ctx.fill()}
  function flower(p){ctx.rotate(p.r);ctx.fillStyle=p.c;for(var i=0;i<5;i++){ctx.rotate(1.2566);ctx.beginPath();ctx.ellipse(p.s*.45,0,p.s*.45,p.s*.25,0,0,6.283);ctx.fill()}ctx.fillStyle="#c2410c";ctx.beginPath();ctx.arc(0,0,p.s*.18,0,6.283);ctx.fill()}
  function star(p){ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.globalAlpha=.55+.45*Math.abs(Math.sin(p.sw*2));ctx.beginPath();for(var i=0;i<10;i++){var rr=i%2?p.s*.42:p.s;ctx.lineTo(Math.cos(i*.6283-1.571)*rr,Math.sin(i*.6283-1.571)*rr)}ctx.closePath();ctx.fill()}
  function snow(p){ctx.fillStyle="#fff";ctx.strokeStyle="rgba(100,116,139,.35)";ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,p.s,0,6.283);ctx.fill();ctx.stroke()}
  function confetti(p){ctx.rotate(p.r);ctx.scale(1,Math.cos(p.sw*3));ctx.fillStyle=p.c;ctx.fillRect(-p.s*.5,-p.s*.3,p.s,p.s*.6)}
  function spark(p){ctx.globalAlpha=p.life;var g=ctx.createRadialGradient(0,0,0,0,0,p.s*3);g.addColorStop(0,"#fff7d6");g.addColorStop(.35,p.c);g.addColorStop(1,"rgba(255,160,0,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,p.s*3,0,6.283);ctx.fill()}
  function lantern(p){var s=p.s;ctx.rotate(Math.sin(p.sw)*.12);var g=ctx.createRadialGradient(0,s*.1,0,0,s*.1,s*1.6);g.addColorStop(0,"rgba(255,200,80,.55)");g.addColorStop(1,"rgba(255,140,0,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,s*.1,s*1.6,0,6.283);ctx.fill();ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(-s*.45,-s*.6);ctx.lineTo(s*.45,-s*.6);ctx.lineTo(s*.6,s*.55);ctx.lineTo(-s*.6,s*.55);ctx.closePath();ctx.fill();ctx.fillStyle="#ffe7a3";ctx.fillRect(-s*.18,s*.2,s*.36,s*.3)}
  function heart(p){ctx.rotate(p.r*.3);ctx.fillStyle=p.c;var s=p.s;ctx.beginPath();ctx.moveTo(0,s*.35);ctx.bezierCurveTo(-s*1.1,-s*.35,-s*.45,-s*1.05,0,-s*.45);ctx.bezierCurveTo(s*.45,-s*1.05,s*1.1,-s*.35,0,s*.35);ctx.fill()}
  function balloon(p){var s=p.s;ctx.rotate(Math.sin(p.sw)*.1);ctx.strokeStyle="rgba(71,85,105,.55)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,s*1.25);ctx.quadraticCurveTo(s*.3,s*1.9,0,s*2.6);ctx.stroke();ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,s*.85,s*1.1,0,0,6.283);ctx.fill();ctx.beginPath();ctx.moveTo(-s*.18,s*1.25);ctx.lineTo(s*.18,s*1.25);ctx.lineTo(0,s*1.05);ctx.fill();ctx.fillStyle="rgba(255,255,255,.45)";ctx.beginPath();ctx.ellipse(-s*.32,-s*.4,s*.16,s*.3,-.5,0,6.283);ctx.fill()}
  function firework(p){if(p.life>1)return;var t=1-p.life,rr=p.s*Math.sqrt(t);ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.c;for(var i=0;i<14;i++){var a=i*.4488;ctx.beginPath();ctx.arc(Math.cos(a)*rr,Math.sin(a)*rr+t*t*18,3.2*(1-t*.45),0,6.283);ctx.fill();ctx.beginPath();ctx.arc(Math.cos(a)*rr*.72,Math.sin(a)*rr*.72+t*t*14,1.6,0,6.283);ctx.fill()}ctx.fillStyle="#fff";ctx.globalAlpha=Math.max(0,p.life-.6);ctx.beginPath();ctx.arc(0,0,3,0,6.283);ctx.fill()}
  var draw={petals:petal,konna:flower,stars:star,snow:snow,confetti:confetti,diyas:spark,lanterns:lantern,hearts:heart,balloons:balloon,fireworks:firework}[effect]||petal;
  function frame(t){
    var dt=Math.min(.05,(t-(last||t))/1000);last=t;
    ctx.clearRect(0,0,w,h);
    for(var i=0;i<pieces.length;i++){
      var p=pieces[i];p.sw+=dt*1.5;p.r+=p.vr*dt;p.y+=p.vy*dt;if(!burst)p.x+=(p.vx+Math.sin(p.sw)*18)*dt;
      if(effect==="diyas")p.life-=dt*.25;if(burst)p.life-=dt*.7;
      if(p.y>h+30||p.y<-40||p.x<-40||p.x>w+40||p.life<=0)pieces[i]=make(false);
      ctx.save();ctx.translate(p.x,p.y);draw(p);ctx.restore();
    }
    raf=requestAnimationFrame(frame);
  }
  size();
  var count=Math.max(10,Math.min(40,Math.round(w/45)));if(burst)count=Math.max(4,Math.round(count/4));if(effect==="balloons")count=Math.max(8,Math.round(count*.6));
  for(var i=0;i<count;i++)pieces.push(make(true));
  window.addEventListener("resize",size);
  raf=requestAnimationFrame(frame);
  return {stop:function(){cancelAnimationFrame(raf);window.removeEventListener("resize",size);ctx.clearRect(0,0,w,h)}};
};`;
