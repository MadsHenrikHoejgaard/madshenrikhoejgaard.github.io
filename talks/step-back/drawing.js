/* The café, the people and the building. You do not need to open this file.
   The whole story is one drawing. The street is at y = 2000, the café fills
   the ground floor, and ten floors stand above it, one for each tenth of
   the population. */

const DRAWING = (() => {
  // Warm colours are fiction. Blue, chalk and gold are data.
  const C = {ochre:'#D39A4A', wall:'#C4853A', brown:'#6B3A22', dark:'#3B2016', red:'#9C4A2F', skin:'#D9A06B', skin2:'#C98B58',
             blue:'#5F86A8', cream:'#F1E3C6', wood:'#8A4F2B', marble:'#E9DDC8', board:'#000549', front:'#17237A', pane:'#0A1260', line:'#4A5AB0', chalk:'#EEEBE3', gold:'#FFD27A'};
  const r = (x,y,w,h,f,o='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
  const c = (x,y,q,f,o='') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const e = (x,y,a,b,f,o='') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const p = (d,f,o='') => `<path d="${d}" fill="${f}" ${o}/>`;
  const l = (d,s,w,o='') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const t = (x,y,s,f,txt,o='') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" ${o}>${txt}</text>`;
  const didot = 'font-family="GFS Didot,Didot,Georgia,serif"', mid = 'text-anchor="middle"';

  /* ---- people ---- */
  const pensioner = () =>
    p('M66 2000 L70 1880 Q72 1800 112 1796 Q156 1796 160 1846 L166 2000Z', C.dark) +             // coat
    p('M100 1797 L113 1842 L126 1797Z', C.cream) + p('M109 1803 L113 1838 L118 1803Z', C.red) +
    r(103,1772,20,30,C.skin2) + e(113,1752,24,29,C.skin) +                                      // head
    p('M86 1745 Q84 1716 114 1714 Q142 1715 142 1740 L152 1745 Q150 1750 138 1748 Q112 1740 86 1745Z', C.brown) + // cap
    p('M89 1746 Q86 1764 94 1772 L95 1748Z', C.cream) +                                         // side hair
    l('M104 1753 h7 M122 1753 h7', C.dark, 2.4) + l('M102 1746 q5 -3 10 -1 M120 1745 q5 -2 10 1', C.cream, 3) +
    l('M117 1753 q5 9 -1 11', C.skin2, 2.6) + p('M103 1769 Q115 1762 128 1769 Q116 1776 103 1769Z', C.cream) +
    p('M140 1812 Q168 1826 166 1846 L146 1852 Q142 1838 126 1830Z', C.dark) + e(160,1849,9,6,C.skin); // arm resting by the cup

  const cup = () =>
    e(178,1850.5,17,3.6,C.cream) + e(178,1849.6,11,2,'#D8C6A2') +
    p('M166 1830 H190 Q190 1848 183 1849.5 H173 Q166 1848 166 1830Z', C.cream) + p('M184 1830 H190 Q190 1848 183 1849.5 H179 Q185 1845 184 1830Z', '#DCC9A4') +
    l('M190 1833 q8 -1 7 5 q-1 6 -9 5.5', C.cream, 2.4) + e(178,1830,12,2.9,'#E4D3B0') + e(178,1830.4,10.4,2.2,'#3A1C10') + e(175,1830,5,1,'#8A5630') +
    l('M166.6 1836 H189.4', C.blue, 1.2) +
    `<g opacity=".55">${l('M174 1822 q-4 -6 0 -11 q4 -5 0 -11','#FFF1D6',1.3)}${l('M182 1823 q-4 -5 0 -10 q4 -4 1 -9','#FFF1D6',1.1)}</g>` +
    p('M196 1849 l13 -1.4 1.5 1.8 -13 2z', '#C9C2B4');                                          // spoon

  const eleni = () =>
    r(268,1952,16,48,C.dark) + r(296,1952,16,48,C.dark) +
    p('M250 1962 L258 1846 Q256 1784 290 1782 Q324 1784 322 1846 L332 1962Z', C.cream) +         // shirt and skirt
    p('M256 1968 L262 1866 H318 L327 1968Z', C.blue) + p('M274 1806 H306 L309 1870 H271Z', C.blue) + // apron
    l('M274 1808 L280 1786 M306 1808 L300 1786', C.blue, 4) +
    r(281,1762,18,26,C.skin2) + p('M264 1742 Q258 1704 292 1702 Q322 1704 318 1746 L312 1762 H272Z', C.dark) + // hair
    e(291,1744,20,26,C.skin) + p('M270 1740 Q274 1714 293 1715 Q310 1716 313 1738 Q298 1722 286 1726 Q276 1730 270 1740Z', C.dark) + c(306,1700,13,C.dark) +
    l('M279 1744 h7 M297 1744 h7', C.dark, 2.4) + l('M277 1737 q5 -3 10 -1 M295 1736 q5 -2 10 1', C.dark, 2) + l('M291 1745 q-5 9 1 11', C.skin2, 2.4) + l('M285 1762 q6 3 11 0', C.red, 2.6) +
    p('M262 1796 Q242 1796 226 1804 L214 1796 L208 1804 L228 1822 Q252 1824 268 1826Z', C.cream) + e(210,1799,8,6,C.skin) +
    e(194,1790,34,5,'#B98B43') + e(194,1788,34,5,'#DDB061') + r(186,1760,12,27,'#E9F0EE','opacity=".8" rx="2"') + e(192,1760.5,6,1.6,'#fff','opacity=".7"') + // tray and glass
    // pay envelope, held at the apron
    `<g transform="rotate(-7 300 1893)">${r(274,1876,54,36,C.marble,'rx="1.5"')}${l('M274 1877 L301 1896 L328 1877','#B9A988',1.4)}${t(301,1907,8.5,C.brown,'PAY',`${didot} ${mid} letter-spacing="1"`)}</g>` +
    p('M314 1798 Q338 1814 340 1846 Q340 1870 326 1886 L314 1878 Q324 1862 321 1846 Q318 1830 306 1822Z', C.cream) +
    p('M326 1876 Q336 1886 330 1898 Q322 1905 315 1900 L313 1892 Q318 1880 326 1876Z', C.skin) + l('M316 1893 l9 -2 M317 1897 l9 -2', C.skin2, 1.4);

  const nikos = () =>
    p('M446 1900 L450 1800 Q452 1762 492 1760 Q532 1762 534 1800 L538 1900Z', C.cream) +
    p('M462 1764 L488 1812 V1900 H452 L456 1790Z M522 1764 L496 1812 V1900 H532 L528 1790Z', C.red) + c(492,1836,2.4,C.gold) + c(492,1854,2.4,C.gold) +
    r(481,1738,22,28,C.skin2) + e(492,1716,26,31,C.skin) +
    p('M465 1716 Q462 1682 492 1681 Q522 1682 519 1716 Q515 1700 504 1697 Q480 1699 465 1716Z', '#5A5148') +
    l('M478 1714 h8 M499 1714 h8', C.dark, 2.6) + l('M475 1705 q6 -4 12 -1 M498 1704 q6 -3 12 1', C.dark, 3.4) + l('M493 1715 q7 11 -1 13', C.skin2, 2.8) +
    p('M474 1733 Q492 1721 511 1733 Q493 1743 474 1733Z', C.dark) +
    p('M530 1782 Q552 1800 548 1830 L532 1852 L522 1842 Q532 1824 520 1812Z', C.cream) + e(528,1850,9,7,C.skin);

  const surveyor = () =>
    r(668,1950,16,50,C.dark) + r(694,1950,16,50,C.dark) +
    p('M648 1960 L656 1820 Q660 1782 690 1780 Q722 1782 726 1820 L732 1960Z', '#75675A') + l('M690 1800 V1956', '#5B5046', 2) +
    r(681,1760,18,26,C.skin2) + e(688,1744,21,27,C.skin) + p('M660 1734 Q688 1722 720 1733 L718 1738 Q688 1730 661 1739Z M668 1732 L672 1708 Q690 1702 708 1708 L712 1732Z', C.dark) +
    l('M676 1746 h7 M692 1746 h7', C.dark, 2.4) + c(679.5,1746,7,'none',`stroke="${C.dark}" stroke-width="1.6"`) + c(695.5,1746,7,'none',`stroke="${C.dark}" stroke-width="1.6"`) + l('M682 1763 h11', C.brown, 2.2) +
    `<g transform="rotate(8 664 1850)">${r(636,1822,46,60,C.wood,'rx="3"')}${r(640,1828,38,50,C.cream)}${r(652,1819,14,6,'#C9C2B4')}${[0,1,2,3].map(i=>l(`M646 ${1838+i*9} v6 M650 ${1838+i*9} v6 M654 ${1838+i*9} v6 M658 ${1838+i*9} v6 M644 ${1844+i*9} l16 -5`,C.brown,1.1)).join('')}</g>` +
    p('M718 1802 Q738 1830 716 1858 L686 1864 L684 1852 L706 1842 Q714 1828 704 1812Z', '#75675A') + e(684,1858,7,6,C.skin);

  const chair = (x,s=1) => `<g transform="translate(${x} 2000) scale(${s} 1)">` +
    l('M0 0 L6 -150 M58 0 L54 -72 M6 -72 H54 M8 0 L10 -72', C.wood, 6) + l('M6 -150 Q26 -158 46 -150 M7 -126 H45 M46 -150 L44 -72', C.wood, 6) + r(2,-78,58,9,'#B9824A','rx="3"') + '</g>';
  const table = x => r(x-3,1857,6,140,C.dark) + e(x,1998,34,5,C.dark) + e(x,1860,66,9,'#B8A88C') + e(x,1856,66,9,C.marble);

  /* ---- the café ---- */
  const cafe = () => {
    let s = r(0,1480,900,520,C.red) + r(24,1556,592,444,C.wall);
    s += r(24,1860,592,140,C.brown) + r(24,1852,592,8,C.dark);                                   // panelling
    for (let x=40;x<600;x+=56) s += r(x,1876,40,100,'none',`stroke="#83492C" stroke-width="3"`);
    s += r(24,1984,592,16,C.dark);
    s += r(52,1604,150,96,'#A66C2C') + r(60,1612,134,80,'#8FB0B8') + p('M60 1692 L130 1612 H152 L82 1692Z','#A9C6CA'); // mirror
    s += [250,420].map(x=>l(`M${x} 1556 v34`,C.dark,3)+p(`M${x-26} 1612 Q${x-24} 1588 ${x} 1588 Q${x+24} 1588 ${x+26} 1612Z`,C.dark)+e(x,1612,26,4,C.gold)+p(`M${x-26} 1613 L${x-92} 1850 H${x+92} L${x+26} 1613Z`,'#FFE9B0','opacity=".14"')).join('');
    s += r(462,1622,140,7,C.wood) + r(462,1668,140,7,C.wood) + [470,486,502,520,540,558,578].map((x,i)=>r(x,1590+(i%3)*5,11,32-(i%3)*5,[C.dark,C.blue,'#7A8B4A',C.cream][i%4],'rx="2"')+r(x+3,1582+(i%3)*5,5,10,C.dark)).join('') + [472,492,512,552,574].map((x,i)=>r(x,1648,14,20,[C.cream,C.blue,C.cream][i%3],'rx="3"')).join('');
    s += nikos();
    s += r(386,1880,230,120,C.wood) + r(378,1868,238,14,C.marble) + [400,456,512,568].map(x=>r(x,1896,44,90,'none',`stroke="${C.dark}" stroke-width="2.5"`)).join('');
    s += r(556,1818,50,50,C.dark,'rx="4"') + r(562,1806,38,18,C.board) + t(581,1819,11,C.gold,'2.50',`${mid} ${didot}`) + [0,1,2].map(i=>[0,1,2].map(j=>r(564+j*13,1832+i*10,9,6,C.cream)).join('')).join(''); // till
    s += p('M392 1868 V1812 H440 V1868Z','#B7B0A3') + r(386,1804,60,10,'#8E877B') + r(402,1824,28,7,C.dark) + l('M408 1838 v8 M424 1838 v8',C.dark,3); // coffee machine
    s += pensioner() + table(150) + cup() + eleni();
    // front: awning, frame, sign, door, plaque
    s += r(24,1556,592,444,'none',`stroke="${C.dark}" stroke-width="9"`);
    s += r(616,1480,284,520,'#8A4028') + r(630,1640,110,360,C.dark) + r(638,1648,94,352,'#D9A657') + r(638,1880,94,6,C.dark) + c(724,1850,5,C.gold) + p('M638 1648 H732 V1790 Q685 1830 638 1790Z','#FFE9B0','opacity=".28"');
    s += r(0,1480,900,76,C.dark) + t(320,1536,60,C.gold,'Café NEON',`${didot} ${mid} letter-spacing="6"`);
    s += r(632,1598,106,28,'#B07B33','rx="2"') + r(635,1601,100,22,'none','stroke="#6E4A1C" stroke-width="1"') + t(685,1616.5,11.5,C.dark,'Investment Grade',`${didot} ${mid}`);
    s += ['2011','2012','2015','2019'].map((y,i)=>{const X=764+(i%2)*62,Y=1690+(i>>1)*86;return `<g transform="rotate(${[-2,1.5,1,-1.5][i]} ${X+26} ${Y+35})">${r(X,Y,52,70,C.cream)}${c(X+26,Y+5,2.4,C.red)}${t(X+26,Y+27,19,C.board,y,`${didot} ${mid}`)}${[38,45,52,59].map((q,k)=>l(`M${X+8} ${Y+q} H${X+(k==3?30:44)}`,'#8D93B8',1.6)).join('')}</g>`}).join('');
    return s;
  };

  // The pavement table outside: an empty chair, and a letter for someone abroad.
  const outside = () => chair(-240) + table(-150) +
    `<g transform="rotate(-4 -150 1836)">${r(-190,1812,80,48,C.cream)}${l('M-190 1813 h80','#CDBB93',1.2)}${r(-126,1816,12,15,C.blue)}${t(-182,1836,8.5,C.board,'The Owner',didot)}${t(-182,1847,8.5,C.board,'Abroad',didot)}</g>`;

  /* ---- the building above ---- */
  const upper = id => {
    let s = r(0,480,900,1000,C.front) + r(-12,466,924,16,C.line);
    for (let f=0;f<10;f++) { const y=480+f*100;
      s += r(0,y+96,900,4,C.line);
      for (let i=0;i<9;i++) s += r(18+i*98,y+16,80,70,C.pane);
    }
    s += l('M700 466 V400 M680 414 H720 M686 426 H714',C.line,4) + r(130,420,120,46,C.front);
    return s + `<g id="lamps-${id}"></g>`;
  };
  const other = () => `<g transform="translate(1180 0)">${r(0,1480,900,520,'#0D1766')}${r(60,1600,300,400,C.pane)}${r(420,1640,110,360,C.pane)}${r(590,1600,250,400,C.pane)}${upper('b')}</g>`;

  const receipt = () => `<g clip-path="url(#front)"><g id="receipt" style="transform:translateY(-1010px)">` +
    p('M250 480 H690 V1440 l-22 14 -22 -14 -22 14 -22 -14 -22 14 -22 -14 -22 14 -22 -14 -22 14 -22 -14 -22 14 -22 -14 -22 14 -22 -14 -22 14 -22 -14 -22 14 -22 -14 -22 14 -22 -14Z', C.chalk) +
    t(470,560,46,C.board,'The bill',`${didot} ${mid}`) + l('M285 590 H655',C.board,2,'stroke-dasharray="6 8"') +
    [['Tax on labour',FIGURES['tax on labour, 2024']],['Tax on capital',FIGURES['tax on capital, 2024']]].map(([n,v],i)=>{const y=660+i*240;return t(290,y,38,C.board,n,didot)+t(290,y+92,88,C.board,v.toFixed(1)+'%',didot)+r(290,y+114,360*v/50,26,i?'#1F7A8C':C.board)}).join('') +
    l('M285 1130 H655',C.board,2,'stroke-dasharray="6 8"') + t(290,1195,38,C.board,'VAT, share of taxes',didot) + t(290,1287,88,C.board,'+'+FIGURES['vat share, change'].toFixed(1),didot) + t(290,1335,36,C.board,'points since 2014',didot) +
    '</g></g>';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="front"><rect x="0" y="480" width="900" height="1000"/></clipPath></defs>` +
    r(-6000,-4000,14000,6000,C.board) + r(-6000,2000,14000,4000,'#00032E') + r(-6000,2000,14000,10,'#2A347F') +
    `<g id="second" style="opacity:0;transition:opacity 1s">${other()}</g>` +
    upper('a') + receipt() + cafe() + `<g id="surveyor" style="transition:opacity .6s">${surveyor()}</g>` + outside() + '</svg>';

  /* ---- a hundred lamps ---- */
  function share(kind, year) {                          // per cent -> whole lamps that add up to 100
    const v = ['richest tenth','middle 40','poorer half'].map(g => FIGURES[`${kind}, ${g}, ${year}`]);
    const n = v.map(Math.floor); let left = 100 - n.reduce((a,b)=>a+b);
    v.map((x,i)=>[x-n[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,left).forEach(q=>n[q[1]]++);
    return n;
  }
  function floors([top,middle,lower]) {
    const f=[top]; for(let i=0;i<4;i++) f.push(Math.floor(middle/4)+(i<middle%4?1:0));
    for(let i=0;i<5;i++) f.push(Math.floor(lower/5)+(i<lower%5?1:0)); return f;
  }
  function spots(per) {
    const out=[]; per.forEach((n,f)=>{ const rows=Math.max(1,Math.ceil(n/18)); let k=0;
      for(let q=0;q<rows;q++){ const m=Math.floor(n/rows)+(q<n%rows?1:0);
        for(let i=0;i<m;i++,k++) out.push([900*(i+.5)/m, 480+f*100+16+70*(q+.5)/rows]); } });
    return out;
  }
  function lamps(id, kind, year) {
    const g=document.getElementById('lamps-'+id);
    if(!g.firstChild) g.innerHTML=Array.from({length:100},()=>`<g class="lamp" style="opacity:0;transform:translate(450px,900px)"><circle r="21" fill="#FFD27A" opacity=".2"/><circle r="10.5" fill="#FFD27A"/></g>`).join('');
    const at = kind ? spots(floors(share(kind,year))) : null;
    [...g.children].forEach((n,i)=>{ if(at) n.style.transform=`translate(${at[i][0]}px,${at[i][1]}px)`; n.style.opacity=at?1:0; });
  }
  return {svg, lamps};
})();
