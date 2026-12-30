// Pull to refresh, drawn for this app: a liquid that follows the finger, with one of six pictures inside it.
// Needs flame.js (fxMake, flLive, flMix, flPath). Nothing here knows about the app itself.
const PULLS={regular:['drop','flame','wave'],islamic:['moon','lantern','star']};
const pStar=(g,x,y,s)=>{g.beginPath();for(let n=0;n<4;n++){const b=n*Math.PI/2,e=b+Math.PI/2;n?0:g.moveTo(x+Math.cos(b)*s,y+Math.sin(b)*s);g.quadraticCurveTo(x+Math.cos(b+.785)*s*.2,y+Math.sin(b+.785)*s*.2,x+Math.cos(e)*s,y+Math.sin(e)*s)}g.closePath();g.fill()};
const pEase=k=>{k=Math.min(1,Math.max(0,k));return k*k*(3-2*k)};
// o: cx, cy middle of the picture; p height of the pull; k how far it is pulled (1 lets go); r 0 to 1 while refreshing, else null;
// t clock in seconds; dt; vx speed of the finger; A accent, L light, B liquid; m memory of this pull; poke(x,v) hits the liquid; fx sparks
const PDRAW={
  // a drop grows from the top, breaks off and bounces on the liquid
  drop(g,o){
    const {cx,A,L,m}=o,floor=o.cy+27;g.fillStyle=A;
    if(o.r==null){
      const k=Math.min(1.15,o.k),y=Math.max(4,o.cy*k-4),r=7+9*k,n=Math.max(1.6,r*(1.05-.92*k)),w=30-12*k;
      g.beginPath();g.moveTo(cx-w,-2);g.bezierCurveTo(cx-n,2,cx-n,y*.45,cx-n,y*.55);g.bezierCurveTo(cx-n,y*.75,cx-r,y-r*.8,cx-r,y);g.arc(cx,y,r,Math.PI,0,true);g.bezierCurveTo(cx+r,y-r*.8,cx+n,y*.75,cx+n,y*.55);g.bezierCurveTo(cx+n,y*.45,cx+n,2,cx+w,-2);g.fill();
      g.globalAlpha=.7;g.fillStyle=L;g.beginPath();g.arc(cx-r*.35,y-r*.3,r*.2,0,7);g.fill();g.globalAlpha=1;m.y=y;return}
    // first it falls from where it hung, then it bounces a little lower each time
    const T=o.r*4.6,first=T<.55,n=Math.floor(T-.05),ph=first?T/.55:T-.05-n,amp=52*Math.pow(.8,n),y=first?m.y+(floor-10-m.y)*ph*ph:floor-10-amp*4*ph*(1-ph),near=first?(ph>.85?1:0):Math.max(0,1-Math.min(ph,1-ph)*9),sp=first?ph:Math.abs(1-2*ph);
    const hit=first?0:n;if(!first&&m.hit!==hit){m.hit=hit;m.at=o.t;o.poke(cx,300*Math.pow(.85,hit));for(let i=0;i<7;i++)o.fx.add({x:cx+(i-3)*3,y:floor,vx:(i-3)*26+Math.random()*10,vy:-70-Math.random()*90,g:420,s:2.4,c:i%2?A:L,life:.6})}
    if(m.at!=null)for(let i=0;i<2;i++){const q=(o.t-m.at)*1.9-i*.22;if(q>0&&q<1){g.globalAlpha=(1-q)*.8;g.strokeStyle=L;g.lineWidth=2.5*(1-q)+.5;g.beginPath();g.ellipse(cx,floor,12+q*46,4+q*10,0,0,7);g.stroke()}}
    g.globalAlpha=1;g.save();g.translate(cx,y);g.scale(1+near*.26-sp*.08,1-near*.26+sp*.12);g.beginPath();g.arc(0,0,14,0,7);g.fill();g.globalAlpha=.7;g.fillStyle=L;g.beginPath();g.arc(-5,-5,3,0,7);g.fill();g.restore()},
  // an ember that grows into a flame, then burns through the other shapes
  flame(g,o){
    const {m,A,L}=o;if(!m.s){m.i=Math.random()*3|0;m.s=[flSeed(1),flSeed(-1),flSeed(1)]}
    const k=Math.min(1.1,o.k),run=o.r!=null,f=FLAMES[m.i],n=FLAMES[(m.i+1)%3],q=run?pEase((o.r-.25)*2.2):0,mix=x=>q?flMix(f[x],n[x],q):f[x],sc=(.13+.2*pEase(k))*(run?1+.12*Math.sin(Math.min(1,o.r*3)*Math.PI):1),lean=Math.max(-.35,Math.min(.35,-o.vx*.0004));
    const layer=(pts,s,c,a)=>{g.globalAlpha=a;g.fillStyle=c;g.fill(new Path2D(flPath(flLive(pts,s,o.t,run?1.35:.6+.6*k))))};
    g.save();g.translate(o.cx,o.cy+31);g.rotate(lean);g.scale(sc,sc);g.translate(-120,-218);
    layer(flMix(EMBER,mix('body'),pEase(k)),m.s[0],A,1);if(k>.35){const a=pEase((k-.35)*2.5);layer(mix('mid'),m.s[1],L,a*.42);layer(mix('core'),m.s[2],L,a*.9)}g.restore();g.globalAlpha=1;
    if(Math.random()<o.dt*(run?34:9*k))o.fx.add({x:o.cx+(Math.random()-.5)*34*k,y:o.cy+10,vx:(Math.random()-.5)*26,vy:-46-Math.random()*60,g:-30,dr:.8,tw:90,s:1.4+Math.random()*2,c:Math.random()<.4?L:A,life:.6+Math.random()*.5})},
  // a glass that fills up with the pull, sloshes and bubbles over
  wave(g,o){
    const {cx,cy,A,L,m}=o,R=29*Math.min(1,.3+.7*o.k),run=o.r!=null;m.a??=0;m.w??=0;m.w+=(-m.a*90-m.w*3.2+Math.max(-14,Math.min(14,o.vx*.035)))*o.dt;m.a+=m.w*o.dt;
    const lv=Math.min(.6,o.k*.55)+(run?pEase(o.r*2)*.3*(1-pEase((o.r-.8)*5)*.2):0),y0=cy+R-lv*2*R,am=run?4.5*(1-o.r*.5):2.4;
    g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.globalAlpha=.16;g.fillStyle=L;g.fill();g.globalAlpha=1;g.clip();
    for(const[c,al,sp,of]of[[L,.45,2.6,1.7],[A,1,3.4,0]]){g.globalAlpha=al;g.fillStyle=c;g.beginPath();g.moveTo(cx-R-2,cy+R+2);for(let x=-R-2;x<=R+2;x+=4)g.lineTo(cx+x,y0-(of?3:0)+Math.sin(x*.13+o.t*sp+of)*am+x*Math.tan(m.a));g.lineTo(cx+R+2,cy+R+2);g.fill()}
    g.fillStyle=L;for(let i=0;i<7;i++){const q=(o.t*(.45+i*.07)+i*.37)%1,y=cy+R-q*lv*2*R;g.globalAlpha=.75*(1-q);g.beginPath();g.arc(cx+Math.sin(i*2.4+o.t*1.3)*R*.6,y,1.3+(i%3)*.8,0,7);g.fill()}g.restore();
    g.globalAlpha=.4;g.strokeStyle=L;g.lineWidth=4;g.beginPath();g.arc(cx,cy,R+3,0,7);g.stroke();g.globalAlpha=1;g.lineCap='round';g.beginPath();
    const a=run?o.t*5:-Math.PI/2;g.arc(cx,cy,R+3,a,a+(run?1.5+Math.sin(o.t*4)*.7:Math.min(1,o.k)*Math.PI*2));g.stroke();
    if(run&&o.r<.75&&Math.random()<o.dt*16){const s=Math.random()<.5?-1:1;o.fx.add({x:cx+s*8,y:cy-R+4,vx:s*(20+Math.random()*50),vy:-60-Math.random()*70,g:330,s:2.6,c:A,life:.8})}},
  // the new moon grows into a crescent and swings, the stars come out one by one
  moon(g,o){
    const {cx,cy,A,L,m}=o,run=o.r!=null,k=Math.min(1,o.k),R=24;m.a??=0;m.w??=0;if(run&&!m.go){m.go=1;m.w+=5}m.w+=(-m.a*34-m.w*2.1+Math.max(-16,Math.min(16,-o.vx*.03)))*o.dt;m.a+=m.w*o.dt;
    m.st??=Array.from({length:7},(_,i)=>({a:i*.9+Math.random()*.4,d:40+Math.random()*32,s:3+Math.random()*3.4,o:Math.random()*6}));
    g.fillStyle=L;m.st.forEach((s,i)=>{const on=pEase((k-.25-i*.09)*7);if(on<=0)return;const a=s.a+(run?pEase(o.r)*1.9:0),w=.7+.3*Math.sin(o.t*3.4+s.o);g.globalAlpha=on*w;pStar(g,cx+Math.cos(a)*s.d*1.5,cy+Math.sin(a)*s.d*.52,s.s*on*(.8+.2*w))});
    if(run){const q=(o.r-.3)/.34;if(q>0&&q<1){const x=cx+78-q*170,y=cy-34+q*46,h=g.createLinearGradient(x,y,x+44,y-13);h.addColorStop(0,L);h.addColorStop(1,'transparent');g.globalAlpha=Math.sin(q*Math.PI);g.strokeStyle=h;g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+44,y-13);g.stroke();pStar(g,x,y,6)}}
    const D=R*(.1+.52*pEase(k)),f=Math.acos(D/(2*R)),gl=g.createRadialGradient(cx,cy,6,cx,cy,54);gl.addColorStop(0,A);gl.addColorStop(1,'transparent');g.globalAlpha=(run?.36+.1*Math.sin(o.t*5):.2)*k;g.fillStyle=gl;g.fillRect(cx-56,cy-56,112,112);
    g.globalAlpha=1;g.save();g.translate(cx,cy-46);g.rotate(m.a);g.translate(0,46);g.rotate(-.5);g.scale(.6+.4*k,.6+.4*k);g.beginPath();g.arc(0,0,R,f,-f,false);g.arc(D,0,R,-(Math.PI-f),Math.PI-f,true);g.closePath();g.fillStyle=g.strokeStyle=A;g.lineJoin='round';g.lineWidth=3;g.fill();g.stroke();g.restore()},
  // a fanous comes down on its chain, lights up and swings
  lantern(g,o){
    const {cx,A,L,B,m}=o,run=o.r!=null,k=Math.min(1.1,o.k),len=Math.max(8,(o.cy+4)*(.35+.65*k));m.a??=0;m.w??=0;if(run&&!m.go){m.go=1;m.w+=2.6;for(let i=0;i<14;i++){const a=i*.45;o.fx.add({x:cx,y:len,vx:Math.cos(a)*90,vy:Math.sin(a)*70,dr:2.4,k:i%2?'star':'dot',s:i%2?4.5:2.2,c:i%3?A:L,life:.8})}}
    m.w+=(-m.a*30-m.w*1.5+Math.max(-12,Math.min(12,-o.vx*.024)))*o.dt;m.a+=m.w*o.dt;const lit=run?1:pEase((k-.62)*2.7),fl=.86+.14*Math.sin(o.t*11)*Math.sin(o.t*7.3);
    g.save();g.translate(cx,-4);g.rotate(m.a);const y=len+4;
    if(lit){const h=g.createRadialGradient(0,y,4,0,y,run?74:52);h.addColorStop(0,A);h.addColorStop(1,'transparent');g.globalAlpha=lit*.5*fl;g.fillStyle=h;g.fillRect(-76,y-76,152,152)}
    if(run){g.strokeStyle=A;g.lineWidth=3;g.lineCap='round';for(let i=0;i<10;i++){const a=i*Math.PI/5+o.t*.7,q=6*Math.sin(o.t*5+i*2);g.globalAlpha=.55;g.beginPath();g.moveTo(Math.cos(a)*(36+q),y+Math.sin(a)*(36+q));g.lineTo(Math.cos(a)*(43+q),y+Math.sin(a)*(43+q));g.stroke()}}
    g.globalAlpha=.75;g.strokeStyle=L;g.lineWidth=2;g.setLineDash([4,3]);g.beginPath();g.moveTo(0,0);g.lineTo(0,y-31);g.stroke();g.setLineDash([]);g.globalAlpha=1;
    g.strokeStyle=A;g.lineWidth=2.6;g.beginPath();g.arc(0,y-29,4,0,7);g.stroke();g.fillStyle=A;g.lineJoin='round';
    g.beginPath();g.moveTo(-14,y-12);g.quadraticCurveTo(-13,y-21,0,y-26);g.quadraticCurveTo(13,y-21,14,y-12);g.closePath();g.fill();g.stroke();
    const glass=()=>{g.beginPath();g.moveTo(-13,y-10);g.lineTo(-18,y+3);g.lineTo(-11,y+17);g.lineTo(11,y+17);g.lineTo(18,y+3);g.lineTo(13,y-10);g.closePath()};glass();g.fillStyle=L;g.globalAlpha=.2+.72*lit*fl;g.fill();g.globalAlpha=1;g.stroke();
    if(lit){g.fillStyle=A;g.globalAlpha=lit;g.beginPath();const s=1+.12*Math.sin(o.t*13);g.moveTo(0,y-7*s);g.quadraticCurveTo(7,y+3,0,y+11);g.quadraticCurveTo(-7,y+3,0,y-7*s);g.fill();g.globalAlpha=1}
    g.strokeStyle=lit>.5?B:A;g.globalAlpha=.55;g.lineWidth=1.6;g.beginPath();g.moveTo(-6,y-10);g.lineTo(-8,y+3);g.lineTo(-5,y+17);g.moveTo(6,y-10);g.lineTo(8,y+3);g.lineTo(5,y+17);g.stroke();g.globalAlpha=1;
    g.fillStyle=A;g.beginPath();g.roundRect(-13,y+17,26,6,3);g.fill();g.restore()},
  // an eight-point star draws itself, then its two squares turn against each other and petals open
  star(g,o){
    const {cx,cy,A,L}=o,run=o.r!=null,k=Math.min(1,o.k),q=run?pEase(o.r):0,s=21*(.7+.3*k)*(1+(run?.1*Math.sin(o.r*Math.PI*3):0)),per=8*s;
    if(run&&!o.m.go){o.m.go=1;for(let i=0;i<16;i++){const a=i*Math.PI/8;o.fx.add({x:cx+Math.cos(a)*30,y:cy+Math.sin(a)*30,vx:Math.cos(a)*80,vy:Math.sin(a)*56,dr:2,k:i%2?'gem':'dot',s:i%2?4:2.2,c:i%2?A:L,life:.9})}}
    g.save();g.translate(cx,cy);g.lineJoin=g.lineCap='round';
    const open=run?pEase(o.r*3.2)*(1-pEase((o.r-.86)*7)*.4):0;if(open){g.fillStyle=L;for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4+q*Math.PI*.75);g.globalAlpha=.32*open;g.beginPath();g.moveTo(0,-8);g.quadraticCurveTo(13*open,-24,0,-41*open);g.quadraticCurveTo(-13*open,-24,0,-8);g.fill();g.restore()}}
    for(const[c,d]of[[L,-1],[A,1]]){g.save();g.rotate((d>0?0:Math.PI/4)+d*(run?q*Math.PI*1.5:(1-k)*1.3));g.strokeStyle=c;g.lineWidth=4.5;g.setLineDash([per*pEase(k*1.05)+.01,per*2]);g.beginPath();g.moveTo(-s,-s);g.lineTo(s,-s);g.lineTo(s,s);g.lineTo(-s,s);g.closePath();g.stroke();g.restore()}
    g.fillStyle=A;g.globalAlpha=pEase((k-.5)*2);g.rotate(-q*Math.PI*2);for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,-3);g.lineTo(3.6,-9);g.lineTo(0,-14.5);g.lineTo(-3.6,-9);g.closePath();g.fill()}
    g.restore()}
};
// the liquid: two rows of columns on springs that pull their neighbours along. The back row is slower, so the two part when it moves
function pullMake(cv){
  const N=23,fx=fxMake(cv),row=(K,C)=>({K,C,y:new Float32Array(N),v:new Float32Array(N)}),rows=[row(75,7),row(170,8.5)],o={fx,m:{},t:0,vx:0};let left=0;
  o.poke=(x,v)=>{for(const r of rows)for(let i=0;i<N;i++){const d=(x-i*fx.W/(N-1))/26;r.v[i]+=v*Math.exp(-d*d)}};
  const edge=(g,r)=>{const st=fx.W/(N-1);g.beginPath();g.moveTo(-4,-60);g.lineTo(-4,r.y[0]);g.lineTo(0,r.y[0]);for(let i=0;i<N-1;i++)g.quadraticCurveTo(i*st,r.y[i],(i+.5)*st,(r.y[i]+r.y[i+1])/2);g.lineTo(fx.W+4,r.y[N-1]);g.lineTo(fx.W+4,-60);g.closePath()};
  const step=(h,p,x,hold)=>rows.forEach((r,n)=>{const f=Math.min(1,p/34),b=hold?Math.min(30,p*.3):0,roll=o.s.r==null?0:7*Math.sin(Math.PI*Math.min(1,o.s.r*1.05));
    for(let i=0;i<N;i++){const d=(i*fx.W/(N-1)-x)/(fx.W*.24),to=p+f*((n?4:12)+o.s.lap)+b*(Math.exp(-d*d)-.32)*f+roll*Math.sin(i*.52-o.t*(n?6:4.6)+n),a=r.y[Math.max(0,i-1)],c=r.y[Math.min(N-1,i+1)];r.v[i]+=(r.K*(to-r.y[i])-r.C*r.v[i]+620*(a+c-2*r.y[i]))*h}
    for(let i=0;i<N;i++)r.y[i]+=r.v[i]*h});
  fx.wipe=(g,W)=>{const s=o.s,c=s.c;if(c.base){g.fillStyle=c.base;g.fillRect(0,0,W,Math.max(0,s.p))}
    g.fillStyle=c.back;edge(g,rows[0]);g.fill();edge(g,rows[1]);g.fillStyle=c.B;g.fill();g.save();g.clip();
    g.globalAlpha=.16;g.strokeStyle=c.L;g.lineWidth=7;g.stroke();g.globalAlpha=1; // a soft light along the edge
    o.cx=W/2;o.cy=s.safe+(s.p-s.safe-24)/2;o.k=s.k;o.r=s.r;o.p=s.p;Object.assign(o,{A:c.A,L:c.L,B:c.B});PDRAW[s.kind](g,o);
    g.globalAlpha=Math.min(1,Math.max(0,(s.p-s.safe-74)/20))*.9;g.fillStyle=c.L;g.font=`500 13px ${s.font}`;g.textAlign='center';g.fillText(s.label,W/2,s.p-11);g.restore()};
  return{fx,poke:o.poke,
    start(){fx.fit();fx.l.length=0;o.m={};o.vx=0;left=0;for(const r of rows){r.y.fill(0);r.v.fill(0)}},
    // s: p height, k, r, x and vx of the finger, hold while it is down, safe top inset, lap over the page, kind, label, font, colors c
    draw(dt,s){o.s=s;o.dt=dt;o.t+=dt;o.vx+=(s.vx-o.vx)*Math.min(1,dt*12);for(left=Math.min(.05,left+dt);left>=1/120;left-=1/120)step(1/120,s.p,s.x,s.hold);fx.step(dt,o.t)},
    flat:()=>rows.every(r=>r.y.every(y=>Math.abs(y)<1)&&r.v.every(v=>Math.abs(v)<12))};
}
