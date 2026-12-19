const tau = 2 * Math.PI;
const {sin,cos} = Math;
function surface(canvas) {
  const ratio = Math.min(2,devicePixelRatio || 1);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio,ratio);
  ctx.translate(w/2,h/2);
  return {ctx,w,h};
}
function sculpture(canvas) {
  const {ctx,w,h} = surface(canvas);
  const scale = Math.min(w,h)/7.6;
  ctx.rotate(-0.34);
  const dots = [];
  for(let i=0;i<550;i++) {
    const t = i*tau/550;
    const x = sin(t)+2*sin(2*t), y = cos(t)-2*cos(2*t);
    const angle = Math.atan2(-sin(t)+4*sin(2*t),cos(t)+4*cos(2*t));
    for(let j=0;j<100;j++) {
      const a = j*tau/100 + 3*t;
      const radius = .7+.13*cos(3*t+2*a);
      const offset = radius*cos(a);
      const z = sin(3*t)+radius*sin(a);
      dots.push({x:x-offset*sin(angle),y:y+offset*cos(angle),z,light:sin(a+angle+.6)});
    }
  }
  dots.sort((a,b)=>a.z-b.z);
  for(const dot of dots) {
    ctx.fillStyle='hsla('+(248+13*dot.light)+',85%,'+(47+17*dot.light+6*dot.z)+'%,.74)';
    ctx.beginPath();
    ctx.arc(dot.x*scale,dot.y*scale,scale*(.016+.003*dot.z),0,tau);
    ctx.fill();
  }
}
function panel(canvas,road) {
  const {ctx,w,h} = surface(canvas);
  ctx.fillStyle=road?'#0c2529':'#171134';
  ctx.fillRect(-w/2,-h/2,w,h);
  ctx.scale(w/600,h/250);
  if(road) {
    for(let i=1;i<100;i++) {
      const t=i/100, y=180*t*t-48;
      const center=50*sin(5*t);
      ctx.fillStyle='rgba(109,255,219,'+(.2+.7*t)+')';
      for(let j=-40;j<=40;j++) {
        if(Math.abs(j)<13 && j!==0) continue;
        const x=center+j*17*t*t;
        ctx.fillRect(x,y-((Math.abs(j)-13)**2)*t*t*.15,1+2*t,1.4);
      }
      if(i%12<7) ctx.fillRect(center,y,5*t,4*t);
    }
  } else {
    for(let i=0;i<100;i++) {
      ctx.beginPath();
      ctx.strokeStyle='hsla('+(220+i*.7)+',100%,77%,.55)';
      for(let x=-300;x<301;x+=2) {
        const amplitude=95*Math.exp(-x*x/23000);
        ctx.lineTo(x,amplitude*sin(x/43+i*.036)*cos(i*.024)+.28*i-14);
      }
      ctx.stroke();
    }
  }
}
const observer=new ResizeObserver(entries=>{
  for(const {target} of entries) {
    if(target.id==='knot') sculpture(target);
    else panel(target,target===document.querySelectorAll('article canvas')[1]);
  }
});
document.querySelectorAll('canvas').forEach(canvas=>observer.observe(canvas));
