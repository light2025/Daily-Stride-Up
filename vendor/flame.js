// Flames for the streaks, drawn for this app. Nothing here knows about the app itself.
// A shape is a ring of points [x, y, r] in a 240 box, standing on y=218. r rounds that corner, so no tip is ever sharp.
// The three bodies have 10 points in the same order (tip first, then clockwise), so any one can melt into another.
const FLAMES=[
  {body:[[136,24,17],[158,56,30],[186,98,40],[206,134,18],[202,218,80],[38,218,80],[34,134,18],[40,56,15],[86,82,13],[108,58,18]],
   mid:[[134,42,15],[154,72,30],[180,112,36],[196,140,16],[186,200,66],[54,200,66],[44,140,16],[48,78,13],[86,98,13],[108,74,16]],
   core:[[120,122,13],[146,154,24],[160,182,12],[154,218,32],[86,218,32],[80,182,12],[94,154,24]],gloss:[152,84,170,112,17]},
  {body:[[116,16,17],[140,56,22],[176,92,40],[208,134,20],[200,218,82],[40,218,82],[28,136,18],[32,66,14],[64,80,12],[88,50,18]],
   mid:[[132,70,14],[154,96,24],[176,122,26],[186,148,12],[178,214,62],[66,214,62],[56,152,12],[62,104,12],[88,116,11],[108,94,14]],
   core:[[120,116,13],[142,144,24],[158,170,12],[150,214,36],[90,214,36],[82,170,12],[98,144,24]],gloss:[74,122,92,134,14]},
  {body:[[104,18,17],[136,62,34],[154,74,12],[184,52,14],[208,132,24],[202,218,82],[38,218,82],[32,142,24],[52,88,40],[82,54,24]],
   mid:[[112,62,14],[136,98,26],[150,106,10],[168,94,11],[186,146,18],[180,210,64],[60,210,64],[54,150,18],[68,114,26],[92,90,18]],
   core:[[120,112,14],[148,150,26],[164,178,12],[158,216,36],[82,216,36],[76,178,12],[92,150,26]],gloss:[88,78,74,104,14]}
];
const EMBER=[[120,150,20],[138,154,14],[150,164,14],[156,180,14],[150,214,28],[90,214,28],[84,180,14],[90,164,14],[102,154,14],[111,151,10]];
const flMix=(a,b,k)=>a.map((p,i)=>p.map((v,j)=>v+(b[i][j]-v)*k));
// closed outline: straight edges, every corner a true arc that starts r before it. Neighbours share the edge between them
function flPath(p){
  const n=p.length,L=p.map((a,i)=>{const b=p[(i+1)%n];return Math.hypot(b[0]-a[0],b[1]-a[1])||1}),f=v=>v.toFixed(1);let s='';
  for(let i=0;i<n;i++){
    const a=p[i],b=p[(i+1)%n],c=p[(i+n-1)%n],lb=L[i],lc=L[(i+n-1)%n],q=Math.min(a[2],lb*a[2]/(a[2]+b[2]||1),lc*a[2]/(a[2]+c[2]||1));
    const ux=(c[0]-a[0])/lc,uy=(c[1]-a[1])/lc,vx=(b[0]-a[0])/lb,vy=(b[1]-a[1])/lb,w=Math.acos(Math.max(-1,Math.min(1,ux*vx+uy*vy)));
    const h=q-(w>3.1?q*2/3:Math.min(q,4/3*Math.tan((Math.PI-w)/4)*q*Math.tan(w/2)));
    s+=`${i?'L':'M'}${f(a[0]+ux*q)} ${f(a[1]+uy*q)}C${f(a[0]+ux*h)} ${f(a[1]+uy*h)} ${f(a[0]+vx*h)} ${f(a[1]+vy*h)} ${f(a[0]+vx*q)} ${f(a[1]+vy*q)}`}
  return s+'Z';
}
// how one layer burns: its own pace, side and timing, so no two layers or flames ever move together
const flSeed=(side=Math.random()<.5?-1:1)=>({d:side,v:2.1+Math.random()*1.3,o:Math.random()*99,j:Array.from({length:12},()=>Math.random()*2-1)});
// the shape at time t (seconds). Waves climb from the base to the tips; now and then one tip licks up on its own. k: how wild
function flLive(base,s,t,k=1){
  const T=t*s.v+s.o;
  return base.map(([x,y,r],i)=>{
    const h=Math.max(0,(218-y)/200),w=h**1.35*k,a=y*.026,j=s.j[i%12];
    const lick=Math.max(0,Math.sin(T*(.62+.13*j)+i*2.1+j*3))**10*20;
    return[x+w*s.d*(9*Math.sin(T*1.5+a+j)+5*Math.sin(T*2.9+a*1.7+j*2)),y-w*(6*Math.sin(T*1.9+a+j*2.4)+3.5*Math.sin(T*3.7+j*5)+(y<110?lick:0)),r];
  });
}
// sparks on a canvas. One list, one clear and draw per frame
function fxMake(cv){
  const g=cv.getContext('2d'),l=[];let W=0,H=0,k=1;
  const o={l,wipe:null,
    fit(){k=Math.min(2,window.devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*k;cv.height=H*k;o.W=W;o.H=H},
    add(p){if(l.length<420)l.push({vx:0,vy:0,g:0,dr:.6,t:0,life:1,s:4,c:'#fff',k:'dot',tw:0,a:Math.random()*6.3,va:(Math.random()-.5)*6,...p})},
    step(dt,now){
      g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);if(o.wipe)o.wipe(g,W,H,now);
      for(let i=l.length;i--;){const p=l[i];p.t+=dt;if(p.t>=p.life){p.end?.(p);l.splice(i,1);continue}
        if(p.at)p.at(p,p.t/p.life);
        else{const f=Math.exp(-p.dr*dt);p.vx=p.vx*f+(p.tw?Math.sin(now*5+p.a*9)*p.tw*dt:0);p.vy=p.vy*f+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
        if(p.t<0)continue;p.a+=p.va*dt;
        const q=p.t/p.life,m=Math.min(1,q*8)*Math.min(1,(1-q)*2.2),s=p.s*(p.k==='dot'?.35+.65*(1-q):m);g.globalAlpha=m;g.fillStyle=g.strokeStyle=p.c;
        if(p.k==='dot'){g.beginPath();g.arc(p.x,p.y,s,0,7);g.fill();if(p.s>2.4){g.globalAlpha=m*.2;g.beginPath();g.arc(p.x,p.y,s*2.3,0,7);g.fill()}}
        else{g.save();g.translate(p.x,p.y);g.rotate(p.k==='star'?Math.sin(p.a)*.4:p.a);g.lineJoin='round';g.lineWidth=s*.34;g.beginPath();
          if(p.k==='star')for(let n=0;n<4;n++){const b=n*Math.PI/2,x=Math.cos(b)*s,y=Math.sin(b)*s,e=b+Math.PI/2;n?0:g.moveTo(x,y);g.quadraticCurveTo(Math.cos(b+.785)*s*.18,Math.sin(b+.785)*s*.18,Math.cos(e)*s,Math.sin(e)*s)}
          else{g.moveTo(0,-s);g.lineTo(s*.8,0);g.lineTo(0,s);g.lineTo(-s*.8,0)}
          g.closePath();g.fill();g.stroke();g.restore()}
      }g.globalAlpha=1}
  };o.fit();return o;
}
