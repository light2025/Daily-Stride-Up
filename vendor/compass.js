// Skins of the Qibla compass, drawn as SVG in a 300 box around 150,150.
// dial turns with the phone, needle points to the Qibla, over stays still on top. bg fills the card behind it.
// spring: stiffness and damping of the needle, so each compass also moves like what it is made of.
const QSKINS=[['stride','Stride'],['desert','Arab desert'],['london','Old London'],['modern','Modern English']];
const cpR=(n,f)=>Array.from({length:n},(_,i)=>f(i*360/n,i)).join(''),cpT=a=>`transform="rotate(${+a.toFixed(2)} 150 150)"`;
const cpPt=(a,r)=>[150+r*Math.sin(a*Math.PI/180),150-r*Math.cos(a*Math.PI/180)].map(v=>+v.toFixed(1)).join(' ');
// ticks all round as one dashed circle: every `step` degrees, `w` degrees wide
const cpTicks=(r,len,step,w,color)=>`<circle cx="150" cy="150" r="${r}" fill="none" stroke="${color}" stroke-width="${len}" pathLength="360" stroke-dasharray="${w} ${step-w}" stroke-dashoffset="${w/2}"/>`;
const cpGrad=(id,stops,radial)=>radial?`<radialGradient id="${id}">${stops}</radialGradient>`:`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient>`,cpStop=l=>l.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('');
const QART={
  desert(u){
    const star=(r,rot,at)=>`<rect x="${150-r}" y="${150-r}" width="${2*r}" height="${2*r}" rx="7" transform="rotate(${rot} 150 150)" ${at}/>`;
    return{spring:[60,5.4],
    dial:`<defs>${cpGrad(u+'b',cpStop([[0,'#FBE3A0'],[.35,'#B9812F'],[.6,'#F2CE7C'],[1,'#8E5A1D']]))}${cpGrad(u+'s',cpStop([[0,'#FFF3D3'],[.7,'#F6DDA9'],[1,'#E3B873']]),1)}</defs>
      <circle cx="150" cy="150" r="147" fill="url(#${u}b)"/>${cpR(48,a=>`<circle cx="150" cy="8.500" r="2.300" fill="#6E4416" opacity=".55" ${cpT(a)}/>`)}
      <circle cx="150" cy="150" r="136" fill="#7A3E1D"/><circle cx="150" cy="150" r="133" fill="url(#${u}s)"/>
      ${cpR(24,a=>`<path d="M${cpPt(-7.5,131)}Q${cpPt(-6.5,118)} ${cpPt(0,113)}Q${cpPt(6.5,118)} ${cpPt(7.5,131)}Z" fill="${Math.round(a/15)%2?'#1F7F7B':'#B5482A'}" opacity=".92" ${cpT(a)}/>`)}
      ${star(64,0,'fill="#1F7F7B" opacity=".16"')}${star(64,45,'fill="#B5482A" opacity=".16"')}${star(64,0,'fill="none" stroke="#1F7F7B" stroke-width="3"')}${star(64,45,'fill="none" stroke="#B5482A" stroke-width="3"')}
      ${cpR(8,a=>`<path d="M150 63L155 71L150 79L145 71Z" fill="#B9812F" ${cpT(a+22.5)}/>`)}
      ${[['N','\u0634\u0645\u0627\u0644'],['E','\u0634\u0631\u0642'],['S','\u062c\u0646\u0648\u0628'],['W','\u063a\u0631\u0628']].map(([l,ar],i)=>`<g ${cpT(i*90)} text-anchor="middle" fill="${i?'#5A2E12':'#B5301C'}"><circle cx="150" cy="38" r="17" fill="#FFF3D3" stroke="#B9812F" stroke-width="2.500"/><text x="150" y="40" font-size="15" font-weight="700" font-family="Georgia,serif">${l}</text><text x="150" y="50" font-size="9" lang="ar">${ar}</text></g>`).join('')}`,
    needle:`<circle cx="150" cy="150" r="52" fill="#FFF3D3" stroke="url(#${u}b)" stroke-width="7"/><circle cx="150" cy="150" r="46" fill="none" stroke="#1F7F7B" stroke-width="1.500" stroke-dasharray="3 5"/><path d="M150 60Q153 78 168 98Q159 94 150 94Q141 94 132 98Q147 78 150 60Z" fill="#B5301C" stroke="#FFE9B8" stroke-width="3" stroke-linejoin="round"/><circle cx="150" cy="87" r="3.500" fill="#2AA39D" stroke="#FFE9B8"/>`,
    top:`<path class="qb-top" d="M150 8L138 -13Q150 -8 162 -13Z"/>`,over:'',
    bg:`<svg class="qb-bg" viewBox="0 0 340 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${u}k" x2="0" y2="1">${cpStop([[0,'#4B2350'],[.34,'#B24B45'],[.62,'#F0985A'],[.8,'#FFD08A']])}</linearGradient></defs><rect width="340" height="470" fill="url(#${u}k)"/>
      <circle cx="262" cy="330" r="30" fill="#FFE7AE"/>${cpR(14,(a,i)=>`<circle cx="${(i*83)%330+6}" cy="${(i*47)%120+8}" r="${i%3?1.1:1.8}" fill="#FFE9C9" opacity=".75"/>`)}
      <path d="M0 356Q70 318 150 348T340 330V470H0Z" fill="#D9824A"/><g class="qb-cv" fill="#6B2E22">${[0,40,80].map(x=>`<path transform="translate(${x+14} ${324-x*.02}) scale(.86)" d="M3 14Q5 9 9 11Q12 2 17 10Q20 4 24 11Q28 13 30 9L31 3Q32 0 36 1L40 3L39 5L35 5L33 12Q31 17 28 17L29 29H27L25 18H22L22 29H20L19 18H13L12 29H10L10 18H8L6 29H4L5 17Z"/>`).join('')}</g>
      <path d="M0 382Q90 340 190 376T340 366V470H0Z" fill="#B4562F"/><g stroke="#4A1D18" fill="none" stroke-linecap="round" stroke-width="4"><path d="M304 398Q300 366 308 342"/>${[-150,-115,-65,-30,15].map(a=>`<path stroke-width="3.500" d="M308 342q${(15*Math.cos(a*Math.PI/180)).toFixed(1)} ${(15*Math.sin(a*Math.PI/180)-5).toFixed(1)} ${(27*Math.cos(a*Math.PI/180)).toFixed(1)} ${(20*Math.sin(a*Math.PI/180)+8).toFixed(1)}"/>`).join('')}</g>
      <path d="M0 414Q110 380 220 408T340 400V470H0Z" fill="#6E2C20"/></svg>`}},
  london(u){
    const pt=(a,l,w,b)=>`<path d="M150 150L${cpPt(-w,b)}L${cpPt(0,l)}Z" fill="#F8EED6"/><path d="M150 150L${cpPt(w,b)}L${cpPt(0,l)}Z" fill="${l>90?'#8C1D22':'#2A2118'}"/><path d="M150 150L${cpPt(-w,b)}L${cpPt(0,l)}L${cpPt(w,b)}Z" fill="none" stroke="#2A2118" stroke-width="1"/>`,rose=(n,off,l,w,b)=>cpR(n,a=>`<g ${cpT(a+off)}>${pt(a,l,w,b)}</g>`);
    return{spring:[30,2.9],
    dial:`<defs>${cpGrad(u+'b',cpStop([[0,'#F6DE9C'],[.28,'#8C6426'],[.5,'#E9C878'],[.74,'#6F4C1B'],[1,'#D8B061']]))}${cpGrad(u+'f',cpStop([[0,'#FFFAEB'],[.72,'#F3E5C2'],[1,'#CFB27A']]),1)}</defs>
      <circle cx="150" cy="150" r="148" fill="url(#${u}b)"/>${cpTicks(145,6,3,1.1,'rgba(50,30,8,.55)')}<circle cx="150" cy="150" r="138" fill="#33230F"/><circle cx="150" cy="150" r="135" fill="url(#${u}f)"/>
      <circle cx="150" cy="150" r="130" fill="none" stroke="#2A2118"/><circle cx="150" cy="150" r="122" fill="none" stroke="#2A2118"/>${cpTicks(126,8,20,10,'#2A2118')}${cpTicks(118,6,5,.5,'#2A2118')}
      ${cpR(12,(a,i)=>i%3?`<text x="150" y="46" text-anchor="middle" font-size="10.500" font-family="Georgia,'Times New Roman',serif" fill="#2A2118" ${cpT(a)}>${a}</text>`:'')}
      ${rose(8,22.5,66,14,24)}${rose(4,45,80,17,28)}${rose(4,0,92,20,32)}
      ${['N','E','S','W'].map((l,i)=>`<text x="150" y="53" text-anchor="middle" font-size="21" font-weight="700" font-family="Georgia,'Times New Roman',serif" fill="${i?'#2A2118':'#8C1D22'}" stroke="#F8EED6" stroke-width="4" paint-order="stroke" ${cpT(i*90)}>${l}</text>`).join('')}`,
    needle:`<path d="M150 59L155 74Q164 82 157 91Q154 95 154 104H146Q146 95 143 91Q136 82 145 74Z" fill="#1E3F7D" stroke="#F8EED6" stroke-width="2" stroke-linejoin="round"/><circle cx="150" cy="83" r="3.500" fill="#F8EED6"/><path d="M146 200H154L152.500 226Q150 232 147.500 226Z" fill="#1E3F7D" stroke="#F8EED6" stroke-width="1.500"/><circle cx="150" cy="150" r="48" fill="#F8EED6" stroke="url(#${u}b)" stroke-width="8"/><circle cx="150" cy="150" r="43" fill="none" stroke="#2A2118" stroke-width=".8"/>`,
    top:`<g class="qb-crown"><circle cx="150" cy="-22" r="12" fill="none" stroke="url(#${u}b)" stroke-width="5"/><rect x="141" y="-13" width="18" height="15" rx="4" fill="url(#${u}b)" stroke="#5E4015"/></g><path class="qb-top" d="M150 18L143 4H157Z"/>`,
    over:`<path d="M42 118A113 113 0 0 1 172 40Q96 58 62 142Q50 138 42 118Z" fill="#fff" opacity=".2" pointer-events="none"/>`,
    bg:`<svg class="qb-bg" viewBox="0 0 340 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="${u}k" r=".8">${cpStop([[0,'#F4E7C6'],[.7,'#E3CD9C'],[1,'#B9955A']])}</radialGradient></defs><rect width="340" height="470" fill="url(#${u}k)"/>
      <g fill="none" stroke="#9A7A45" stroke-width=".8" opacity=".5">${Array.from({length:9},(_,i)=>`<path d="M${i*46-40} 0L${i*40+30} 470M0 ${i*56+10}Q170 ${i*56-26+(i%3)*22} 340 ${i*56+22}"/>`).join('')}</g><path d="M-10 92Q50 60 92 112T176 126T262 78T350 128" fill="none" stroke="#7FA0A3" stroke-width="15" opacity=".5"/>
      <g fill="#7A5A2C" opacity=".42"><path d="M44 470V352H40V344H44V330L56 296L68 330V344H72V352H68V470Z"/><path d="M128 470V420H120V404H132Q132 372 156 366V354H158V346H162V354H164V366Q188 372 188 404H200V420H192V470Z"/><path d="M226 470V372L231 356L236 372V356L243 340L250 356V372L255 356L260 372V470ZM296 470V372L301 356L306 372V356L313 340L320 356V372L325 356L330 372V470ZM260 392H296V400H260ZM206 436H340V446H206Z"/><path d="M260 376Q278 398 296 376M206 432Q220 420 228 380M330 380Q334 410 340 420" fill="none" stroke="#7A5A2C" stroke-width="3"/><rect x="0" y="446" width="340" height="24"/></g><circle cx="56" cy="350" r="8.500" fill="#F4E7C6" opacity=".9"/><path d="M56 350V344M56 350H60" stroke="#7A5A2C" stroke-width="1.500"/></svg>`}},
  modern(u){
    return{spring:[180,20],
    dial:`<circle cx="150" cy="150" r="146" fill="#fff"/><circle cx="150" cy="150" r="146" fill="none" stroke="#D5DBE8" stroke-width="2"/>${cpTicks(133,8,3,.45,'#9AA6BF')}${cpTicks(130,14,30,1.3,'#0E2250')}
      ${cpR(4,a=>`<path d="M150 66V88" stroke="#0E2250" stroke-width="5" stroke-linecap="round" opacity=".16" ${cpT(a+45)}/>`)}
      ${['N','E','S','W'].map((l,i)=>`<text x="150" y="58" text-anchor="middle" font-size="27" font-weight="600" font-family="Jost,sans-serif" fill="${i?'#0E2250':'#D8142F'}" ${cpT(i*90)}>${l}</text>`).join('')}`,
    needle:`<circle cx="150" cy="150" r="62" fill="none" stroke="#EEF1F7" stroke-width="13"/><circle cx="150" cy="150" r="62" fill="none" stroke="#D8142F" stroke-width="13" stroke-linecap="round" pathLength="360" stroke-dasharray="46 314" transform="rotate(-113 150 150)"/><path d="M150 68L161 86H139Z" fill="#D8142F" stroke="#D8142F" stroke-width="6" stroke-linejoin="round"/>`,
    top:`<path class="qb-top" d="M150 0L141 -13H159Z"/>`,over:'',
    bg:`<svg class="qb-bg" viewBox="0 0 340 470" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="340" height="470" fill="#0E2250"/><g opacity=".5"><path d="M-40 -55L380 525M380 -55L-40 525" stroke="#27407F" stroke-width="66"/><path d="M-52 -55L368 525M368 -55L-52 525" stroke="#8E1B34" stroke-width="20"/><path d="M170 0V470M0 235H340" stroke="#27407F" stroke-width="112"/><path d="M170 0V470M0 235H340" stroke="#8E1B34" stroke-width="58"/></g></svg>`}}
};
