/* The drawing, buttons and keys. You do not need to open this file. */
{
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const steps=$$('#words section'), names=steps.map(s=>s.dataset.step), chart=$('#chart'), named=$('#named');
const LANES=['Double Economy','Café Neon','Power','Memory','Islands','Commons','Portraits','Other'];
const day=s=>Date.parse(s)/864e5;
// The last year holds most of the articles, so it gets most of the width.
const KNOTS=[['2023-06-01',0],['2025-01-01',.19],['2026-01-01',.37],['2027-01-01',1]].map(([d,x])=>[day(d),x]);
const at_=d=>{const t=day(d);for(let i=1;i<KNOTS.length;i++){const[a,x]=KNOTS[i-1],[b,y]=KNOTS[i];if(t<=b)return x+(y-x)*(t-a)/(b-a)}return 1};
const by=Object.fromEntries(PIECES.map((p,i)=>[p[0],i]));
const id=k=>{const i=PIECES.findIndex(p=>p[0].slice(11).startsWith(k));if(i<0)throw new Error('no article '+k);return i};

// The line of the question: one article or more for each stage.
const STAGE={question:['the-success','greeces-remarkable'],cafe:['cafe-neon'],name:['greeces-dual','the-anatomy','cafe-neon-revisited'],
  proposal:['greece-before-the-vote-ii'],commons:['living-well','commons-seeds'],drawing:['a-recovery-but-for']};
const ORDER=Object.keys(STAGE);
const DOORS={economy:{lanes:[0,1],pieces:['a-recovery-but-for','the-receipt','greece-before-the-vote-ii']},
  power:{lanes:[2],pieces:['from-the-memoranda','the-witnesses','why-the-counter']},
  memory:{lanes:[3],pieces:['the-200','the-kaisariani','is-there-an-expiry']},
  commons:{lanes:[4,5],pieces:['where-women','living-well','commons-seeds']},
  portraits:{lanes:[6],pieces:['cavafys','alekos','paola']}};
const READERS=['cafe-neon-revisited','from-the-memoranda','the-anatomy','a-recovery-but-for','greece-before-the-vote-ii','greece-before-the-winter','real-lives','the-witnesses'];

const NS='http://www.w3.org/2000/svg';
const el=(n,a,to)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);to&&to.append(e);return e};
const svg=el('svg',{role:'group','aria-label':'The articles by date and series. Each dot is one article.'},chart);
let dots=[],pos=[],picked=null,at=0,door=null;

function draw(){const W=chart.clientWidth,H=chart.clientHeight;if(!W||!H)return;const small=W<560;
  svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const left=small?92:132,right=10,top=8,bottom=24,lh=(H-top-bottom)/LANES.length,r=Math.max(3,Math.min(small?3.6:6.5,lh/5));
  const X=d=>left+r+at_(d)*(W-left-right-2*r);
  LANES.forEach((n,i)=>{const y=top+lh*(i+.5);el('line',{x1:left,x2:W-right,y1:y,y2:y,stroke:'#ffffff1f'},svg);
    el('text',{x:left-8,y:y+4,'text-anchor':'end',class:'lane'},svg).textContent=small&&n=='Double Economy'?'Double Econ.':n});
  [['2023-06-01','2023','start'],['2025-01-01','2025','middle'],['2026-01-01','2026','middle'],['2027-01-01','2027','end']].forEach(([d,n,a])=>
    el('text',{x:X(d),y:H-7,'text-anchor':a},svg).textContent=n);
  // dots that would sit on each other move a little up or down
  const used=LANES.map(()=>[]);
  pos=PIECES.map(p=>{const l=p[3][0],x=X(p[1]),y0=top+lh*(l+.5);let y=y0;
    for(const o of [0,-1,1,-2,2,-3,3]){y=y0+o*r*1.7;if(!used[l].some(q=>Math.hypot(q[0]-x,q[1]-y)<r*1.9))break}
    used[l].push([x,y]);return[x,y]});
  el('path',{id:'thread'},svg);
  dots=PIECES.map((p,i)=>{const c=el('circle',{cx:pos[i][0],cy:pos[i][1],r,class:'dot',tabindex:0,role:'button','aria-label':p[2]},svg);
    el('title',{},c).textContent=p[2];const pick=()=>{picked=i;tell(i);paint()};c.onclick=pick;
    c.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();e.stopPropagation();pick()}};return c});
  paint()}

const href=i=>`../../posts/${PIECES[i][0]}/index.html`;
const when=d=>new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
function tell(i){named.textContent='';if(i===null){named.textContent='Each dot is one article. Choose one to see its title.';return}
  const a=document.createElement('a');a.href=href(i);a.textContent=PIECES[i][2];named.append(a,` · ${when(PIECES[i][1])}`)}

function paint(){const s=names[at],n=ORDER.indexOf(s);let lit=[],seen=()=>false,line=[];
  if(n>=0){lit=STAGE[s].map(id);const until=PIECES[Math.max(...lit)][1];seen=p=>p[1]<=until;line=ORDER.slice(0,n+1).flatMap(k=>STAGE[k].map(id))}
  else if(s=='beside'){seen=p=>p[3].some(l=>[2,3,4,6].includes(l))}
  else if(s=='doors'&&door){seen=p=>p[3].some(l=>DOORS[door].lanes.includes(l));lit=DOORS[door].pieces.map(id);line=lit}
  else if(s=='readers'){seen=()=>false;lit=READERS.map(id)}
  else if(s=='next'){seen=()=>true;lit=ORDER.flatMap(k=>STAGE[k].map(id));line=lit}
  else seen=()=>true;
  dots.forEach((c,i)=>{c.classList.toggle('seen',seen(PIECES[i]));c.classList.toggle('lit',lit.includes(i));c.classList.toggle('picked',picked===i)});
  const path=line.slice().sort((a,b)=>PIECES[a][1]<PIECES[b][1]?-1:1);
  $('#thread').setAttribute('d',path.map((i,j)=>(j?'L':'M')+pos[i].join(' ')).join(''))}

// article links in the words
$$('[data-piece]').forEach(a=>{const i=id(a.dataset.piece);a.href=href(i);if(!a.textContent)a.textContent=PIECES[i][2]});

function go(i){at=Math.max(0,Math.min(steps.length-1,i));const s=names[at];picked=null;tell(null);
  steps.forEach((n,j)=>{n.classList.toggle('on',j==at);n.inert=j!=at});steps[at].scrollTop=0;paint();
  $('#back').disabled=!at;document.body.classList.toggle('long',['doors','readers','next','not','beside'].includes(s));$('#next').textContent=s=='cover'?'Begin':s=='next'?'From the start':'Next';
  $('#trail').innerHTML=`<i style="width:${100*at/(steps.length-1)}%"></i>`;$('#trail').setAttribute('aria-label',at?`Step ${at} of ${steps.length-1}`:'Cover');
  try{history.replaceState(null,'','#'+s)}catch(x){}}
const next=()=>go(at==steps.length-1?0:at+1);
$('#next').onclick=next;$('#back').onclick=()=>go(at-1);
$$('.doors button').forEach(b=>b.onclick=()=>{door=b.dataset.door;picked=null;tell(null);
  $$('.doors button').forEach(x=>x.setAttribute('aria-pressed',x==b));
  $$('[data-room]').forEach(r=>r.hidden=r.dataset.room!=door);paint()});
addEventListener('keydown',x=>{if(x.ctrlKey||x.metaKey||x.altKey)return;if(['ArrowRight','PageDown'].includes(x.key)){x.preventDefault();next()}if(['ArrowLeft','PageUp'].includes(x.key)){x.preventDefault();go(at-1)}});
let sx=null,sy=0;addEventListener('touchstart',x=>{sx=x.touches[0].clientX;sy=x.touches[0].clientY},{passive:true});
addEventListener('touchend',x=>{if(sx===null)return;const dx=x.changedTouches[0].clientX-sx,dy=x.changedTouches[0].clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))dx<0?next():go(at-1)},{passive:true});
addEventListener('hashchange',()=>{const i=names.indexOf(location.hash.slice(1));if(i>=0&&i!=at)go(i)});
new ResizeObserver(draw).observe(chart);
draw();go(Math.max(0,names.indexOf(location.hash.slice(1))));
}
