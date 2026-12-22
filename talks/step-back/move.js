/* The buttons, keys and camera. You do not need to open this file. */
{
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const steps=$$('#words section'), names=steps.map(s=>s.dataset.step), pic=$('#picture'), still=matchMedia('(prefers-reduced-motion:reduce)');

// Where the camera stands at each step: left, top, width, height in the drawing.
const VIEW={cover:[-20,1470,940,560,.85],cup:[138,1794,82,70],table:[50,1684,310,240],payslip:[244,1836,116,96],counter:[372,1570,246,330],
  surveyor:[-40,1470,980,560,.8],wages:[-40,390,1420,1640],guess:[-40,390,1420,1640],both:[-60,190,2220,1840],bill:[210,466,520,1000],
  notices:[612,1586,290,300],absent:[-275,1775,230,240],closer:[138,1794,82,70],sources:[138,1794,82,70]};

pic.innerHTML=DRAWING.svg; const svg=pic.firstChild;
$$('[data-figure]').forEach(n=>{const v=FIGURES[n.dataset.figure]; n.textContent=v===undefined?'?':n.dataset.figure.startsWith('minimum')?v:v.toFixed(1)});

/* labels on the drawing keep the same size however far the camera is */
const tags=[]; const tag=(set,x,y,html)=>{const d=document.createElement('div');d.className='tag';d.innerHTML=html;pic.append(d);tags.push({d,set,x,y})};
[['richest tenth','Richest tenth',492],['middle 40','Middle 40 per cent',735],['poorer half','Poorer half',1190]].forEach(([k,n,y])=>tag('one',925,y,`<b data-share="${k}"></b>${n}`));
tag('two',0,200,`<b>Wages</b>Richest tenth: ${FIGURES['wages, richest tenth, 2024'].toFixed(1)}`);
tag('two',1180,200,`<b>Capital income</b>Richest tenth: ${FIGURES['capital, richest tenth, 2024'].toFixed(1)}`);

let at=0,cam=null,raf=0,year=2024,guessed=false;
function show(v){cam=v;const W=pic.clientWidth,H=pic.clientHeight;if(!W||!H)return;const k=Math.min(W/v[2],H/v[3]),w=W/k,h=H/k,x=v[0]-(w-v[2])/2,y=v[1]-(h-v[3])*(v[4]??.5);
  svg.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);tags.forEach(t=>t.d.style.transform=`translate(${(t.x-x)*k}px,${(t.y-y)*k}px)`)}
function travel(to){cancelAnimationFrame(raf);if(!cam||still.matches)return show(to);const from=cam,start=performance.now(),far=Math.abs(Math.log(to[3]/from[3])),ms=900+far*550;
  const tick=now=>{const u=Math.min(1,(now-start)/ms),q=u<.5?4*u*u*u:1-(-2*u+2)**3/2,zoom=Math.abs(to[3]/from[3]-1)<.02?q:((to[3]/from[3])**q-1)/(to[3]/from[3]-1);
    // the size changes evenly for the eye, and the position follows the size
    const w=from[2]*(to[2]/from[2])**q,h=from[3]*(to[3]/from[3])**q,cx=(from[0]+from[2]/2)+((to[0]+to[2]/2)-(from[0]+from[2]/2))*zoom,cy=(from[1]+from[3]/2)+((to[1]+to[3]/2)-(from[1]+from[3]/2))*zoom;
    show([cx-w/2,cy-h/2,w,h,(from[4]??.5)+((to[4]??.5)-(from[4]??.5))*q]);if(u<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}

function light(){const s=names[at],kind=s=='guess'?'capital':'wages',on=s=='wages'||(s=='guess'&&guessed)||s=='both';
  DRAWING.lamps('a',on?kind:null,s=='both'?2024:year);DRAWING.lamps('b',s=='both'?'capital':null,2024);
  $$('[data-share]').forEach(n=>n.textContent=FIGURES[`${kind}, ${n.dataset.share}, ${year}`].toFixed(1));
  tags.forEach(t=>t.d.classList.toggle('on',t.set=='one'?on&&s!='both':s=='both'));
  $$('.years button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.year==year))}
function reveal(){guessed=true;year=2024;const real=FIGURES['capital, richest tenth, 2024'],g=+$('#guess').value,d=Math.round(real)-g;
  $('#verdict').innerHTML=(Math.abs(d)<=2?`You said ${g}, and you were right.`:`You said ${g}.`)+` It was <b>${real.toFixed(1)}</b>`+'.';
  $('.before').hidden=true;$('.after').hidden=false;$('#next').textContent='Step back';light()}

function go(i,jump){at=Math.max(0,Math.min(steps.length-1,i));const s=names[at];
  steps.forEach((n,j)=>{n.classList.toggle('on',j==at);n.inert=j!=at});steps[at].scrollTop=0;
  if(s=='wages')year=2014;if(s=='guess')year=2024;
  document.body.classList.toggle('reading',s=='sources');
  $('#second').style.opacity=s=='both'?1:0;$('#surveyor').style.opacity=['table','payslip','counter','notices','cup'].includes(s)?0:1;
  $('#receipt').style.transform=s=='bill'?'none':'translateY(-1010px)';
  light();jump?(cancelAnimationFrame(raf),show(VIEW[s])):travel(VIEW[s]);
  $('#back').disabled=!at;document.body.classList.toggle('long',s=='notices');
  $('#next').textContent=s=='cover'?'Begin':s=='guess'&&!guessed?'Show me':s=='absent'?'Step closer':s=='closer'?'Sources':s=='sources'?'From the start':['bill','notices'].includes(s)?'Next':s=='both'?'Next':'Step back';
  $('#trail').innerHTML=`<i style="width:${100*at/(steps.length-1)}%"></i>`;$('#trail').setAttribute('aria-label',at?`Step ${at} of ${steps.length-1}`:'Cover');
  try{history.replaceState(null,'','#'+s)}catch(x){}}
const next=()=>names[at]=='guess'&&!guessed?reveal():go(at==steps.length-1?0:at+1);
$('#next').onclick=next;$('#back').onclick=()=>go(at-1);$('#light').onclick=reveal;
$('#guess').oninput=x=>$('#guessed').textContent=x.target.value;
$$('.years button').forEach(b=>b.onclick=()=>{year=+b.dataset.year;light()});
addEventListener('keydown',x=>{if(x.target.matches('input')||x.ctrlKey||x.metaKey||x.altKey)return;if(['ArrowRight','PageDown'].includes(x.key)){x.preventDefault();next()}if(['ArrowLeft','PageUp'].includes(x.key)){x.preventDefault();go(at-1)}});
let sx=0,sy=0;addEventListener('touchstart',x=>{sx=x.target.matches('input')?null:x.touches[0].clientX;sy=x.touches[0].clientY},{passive:true});
addEventListener('touchend',x=>{if(sx===null)return;const dx=x.changedTouches[0].clientX-sx,dy=x.changedTouches[0].clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))dx<0?next():go(at-1)},{passive:true});
new ResizeObserver(()=>cam&&show(cam)).observe(pic);
addEventListener('hashchange',()=>{const i=names.indexOf(location.hash.slice(1));if(i>=0&&i!=at)go(i)});
go(Math.max(0,names.indexOf(location.hash.slice(1))),true);
}
