/* rotating wireframe on a grid floor, behind the portrait */
(()=>{
const frame=document.querySelector('.rframe.person');
if(!frame)return;
const c=document.createElement('canvas'),x=c.getContext('2d');
c.className='vp-canvas';c.setAttribute('aria-hidden','true');
const hud=document.createElement('span');
hud.className='vp-hud';hud.textContent='Perspective · Wireframe';
frame.prepend(c);frame.append(hud);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const U=120,V=10,pts=[],rx=-.35;let ry=0;
const knot=t=>{const r=2+Math.cos(3*t);return[r*Math.cos(2*t),r*Math.sin(2*t),Math.sin(3*t)*1.3]};
const norm=a=>{const l=Math.hypot(...a);return a.map(n=>n/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for(let i=0;i<U;i++){
  const t=i/U*Math.PI*2,p=knot(t),q=knot(t+.01),T=norm(q.map((n,k)=>n-p[k])),N=norm(cross(T,p)),B=cross(T,N);
  pts.push([...Array(V)].map((_,j)=>{const a=j/V*Math.PI*2;return p.map((n,k)=>n+.45*(Math.cos(a)*N[k]+Math.sin(a)*B[k]))}));
}
function draw(){
  const w=c.clientWidth,h=c.clientHeight;
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  x.clearRect(0,0,w,h);
  const s=Math.min(w,h)*1.5;
  const P=([X,Y,Z])=>{
    let a=X*Math.cos(ry)+Z*Math.sin(ry),d=Z*Math.cos(ry)-X*Math.sin(ry);
    const b=Y*Math.cos(rx)-d*Math.sin(rx);d=Y*Math.sin(rx)+d*Math.cos(rx);
    const f=s/(11+d);return[w/2+a*f,h*.4+b*f,d];
  };
  const line=(a,b,col)=>{x.strokeStyle=col;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()};
  for(let g=-6;g<=6;g++){
    line(P([g,4,-6]),P([g,4,6]),g?'#ffffff14':'#4d8dff66');
    line(P([-6,4,g]),P([6,4,g]),g?'#ffffff14':'#ff4d4d66');
  }
  for(let i=0;i<U;i++)for(let j=0;j<V;j++){
    const a=P(pts[i][j]),col='rgba(255,157,46,'+Math.max(.08,.5-a[2]*.13)+')';
    line(a,P(pts[(i+1)%U][j]),col);line(a,P(pts[i][(j+1)%V]),col);
  }
  if(!still){ry+=.004;requestAnimationFrame(draw)}
}
draw();
if(still)addEventListener('resize',draw);
})();
