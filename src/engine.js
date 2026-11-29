'use strict';
const NS='http://www.w3.org/2000/svg';
const $=(s,r=document)=>r.querySelector(s);
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const S=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
const FILM=/[?&]film(&|$)/.test(location.search);
const REDUCED=!FILM&&!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

const SECTIONS=[];
/* g: 1 = Sheet 1 (Checkpoint), 2 = Sheet 2 (worksheet topics), 3 = Sheet 3 (Algebra II parts) */
const sec=(id,n,title,sub,screens)=>SECTIONS.push({id,n,title,sub,screens,g:id==='cp'?1:id[0]==='a'?3:2});
const secName=s=>(s.g===1?'Sheet 1: ':s.g===2?'Topic '+s.n+': ':'Sheet 3, part '+s.n+': ')+s.title;
const GROUPS={1:'Sheet 1: Checkpoint 1 Revision',2:'Sheet 2: Revision Worksheet, Term 1 topics',3:'Sheet 3: Algebra II Revision Sheet'};
const idea=(q,steps,o)=>Object.assign({h:'Idea',k:'idea',q,steps},o||{});
const Q=(n,q,steps,o)=>Object.assign({h:'Q'+n,k:'q',q,steps},o||{});

/* ---------- maths markup -> HTML ----------
   #b{..} coloured piece (b o g v r, x = struck out)   @f{a}{b} fraction   @s{..} square root
   ^ and _ raise / lower the next number, letter or {group}   "words" upright text   ~ wide gap */
function M(src){
  let i=0;const s=String(src);
  const fail=()=>{throw new Error('Bad maths markup: '+src);};
  function grp(){if(s[i]!=='{')fail();i++;const h=seq('}');if(s[i]!=='}')fail();i++;return h;}
  function small(){if(s[i]==='{')return grp();const m=/^[-−]?\d+/.exec(s.slice(i));if(m){i+=m[0].length;return m[0].replace('-','−');}const c=s[i++];return /[a-zA-Z]/.test(c)?'<i>'+c+'</i>':esc(c);}
  function seq(end){let o='';
    while(i<s.length&&s[i]!==end){const c=s[i];
      if(c==='#'){const k=s[i+1];i+=2;o+='<span class="tk c-'+k+'" data-c="'+k+'">'+grp()+'</span>';}
      else if(c==='@'){const k=s[i+1];i+=2;
        if(k==='f'){const a=grp(),b=grp();o+='<span class="fr"><span class="nu">'+a+'</span><span class="de">'+b+'</span></span>';}
        else if(k==='r'){const nn=grp(),bb=grp();o+='<span class="rt"><span class="ri">'+nn+'</span><span class="rs">√</span><span class="rb">'+bb+'</span></span>';}
        else if(k==='s'){o+='<span class="rt"><span class="rs">√</span><span class="rb">'+grp()+'</span></span>';}
        else fail();}
      else if(c==='^'){i++;o+='<sup>'+small()+'</sup>';}
      else if(c==='_'){i++;o+='<sub>'+small()+'</sub>';}
      else if(c==='"'){const j=s.indexOf('"',i+1);if(j<0)fail();o+='<span class="tx">'+esc(s.slice(i+1,j))+'</span>';i=j+1;}
      else if(c==='{'){o+=grp();}
      else if(c==='}'){fail();}
      else if(c==='-'){i++;o+='−';}
      else if(c==='~'){i++;if(end===null){segs.push(o);o='';}else o+='<span class="gap"></span>';}
      else if(c==='✓'){i++;o+='<span class="ok">✓</span>';}
      else if(c==='✗'){i++;o+='<span class="no">✗</span>';}
      else if(/[a-zA-Z]/.test(c)){o+='<i>'+c+'</i>';i++;}
      else{o+=esc(c);i++;}
    }return o;}
  const segs=[];segs.push(seq(null));if(i<s.length)fail();
  /* pieces separated by ~ stay whole when a line has to wrap */
  const h=segs.length>1?segs.map(g=>'<span class="sg">'+g.trim()+'</span>').join('<span class="gap"></span> '):segs[0];
  return '<span class="m">'+h+'</span>';
}
/* prose: `maths` between backticks, *bold* between stars */
function T(src){return String(src).split('`').map((p,k)=>k%2?M(p):esc(p).replace(/\*(.+?)\*/g,'<b>$1</b>')).join('');}

/* ---------- pictures ---------- */
let UID=0;const AUDIT=[];
const hit=(a,b,p)=>a.x-p<b.x+b.w&&a.x+a.w+p>b.x&&a.y-p<b.y+b.h&&a.y+a.h+p>b.y;
const fadeIn=(nd,ms,delay)=>nd.animate([{opacity:0},{opacity:1}],{duration:ms||900,delay:delay||0,easing:'ease-out',fill:'backwards'});

function Graph(spec,host,ctx){
  const nl=!!spec.nl,x0=spec.g[0],x1=spec.g[1],y0=nl?-1:spec.g[2],y1=nl?1:spec.g[3];
  const W=400,H=nl?112:(spec.h||330);
  const mL=nl?22:(x0>=0?42:16),mR=24,mT=nl?0:22,mB=nl?0:(y0>=0?30:16);
  const X=x=>mL+(x-x0)/(x1-x0)*(W-mL-mR);
  const Y=nl?()=>50:y=>H-mB-(y-y0)/(y1-y0)*(H-mT-mB);
  const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  const svg=S('svg',{viewBox:'0 0 '+W+' '+H,class:'graph',role:'img','aria-label':spec.alt||'Graph'},host);
  const cid='cp'+(++UID);
  S('rect',{x:mL,y:mT,width:W-mL-mR,height:nl?H:H-mT-mB},S('clipPath',{id:cid},S('defs',{},svg)));
  const gGrid=S('g',{},svg),gBand=S('g',{'clip-path':'url(#'+cid+')'},svg),gAx=S('g',{},svg),gCv=S('g',{'clip-path':'url(#'+cid+')'},svg),gTop=S('g',{},svg),gTxt=S('g',{},svg);
  const tk=spec.tick||[1,1],lb=spec.lab||tk;
  const ax=cl(0,x0,x1),ay=nl?0:cl(0,y0,y1);
  const fmt=v=>{const r=Math.round(v*1000)/1000;return (r<0?'−':'')+Math.abs(r);};
  const ticks=[];
  if(!nl){
    for(let k=Math.ceil(x0/tk[0]-1e-9);k*tk[0]<=x1+1e-9;k++)S('line',{x1:X(k*tk[0]),x2:X(k*tk[0]),y1:mT,y2:H-mB,class:'grid'},gGrid);
    for(let k=Math.ceil(y0/tk[1]-1e-9);k*tk[1]<=y1+1e-9;k++)S('line',{x1:mL,x2:W-mR,y1:Y(k*tk[1]),y2:Y(k*tk[1]),class:'grid'},gGrid);
  }
  S('line',{x1:mL-(nl?10:0),x2:W-mR+(nl?10:0),y1:Y(ay),y2:Y(ay),class:'axis'},gAx);
  if(!nl)S('line',{x1:X(ax),x2:X(ax),y1:mT,y2:H-mB,class:'axis'},gAx);
  for(let k=Math.ceil(x0/lb[0]-1e-9);k*lb[0]<=x1+1e-9;k++){const x=k*lb[0];
    if(!nl&&Math.abs(x-ax)<1e-9)continue;
    S('line',{x1:X(x),x2:X(x),y1:Y(ay)-(nl?6:4),y2:Y(ay)+(nl?6:4),class:'axis'},gAx);
    const t=S('text',{x:X(x),y:Y(ay)+(nl?26:17),'text-anchor':'middle',class:'tl'},gAx);t.textContent=fmt(x);ticks.push(t);}
  if(!nl)for(let k=Math.ceil(y0/lb[1]-1e-9);k*lb[1]<=y1+1e-9;k++){const y=k*lb[1];
    if(Math.abs(y-ay)<1e-9)continue;
    S('line',{x1:X(ax)-4,x2:X(ax)+4,y1:Y(y),y2:Y(y),class:'axis'},gAx);
    const t=S('text',{x:X(ax)-9,y:Y(y)+4.5,'text-anchor':'end',class:'tl'},gAx);t.textContent=fmt(y);ticks.push(t);}
  if(!nl){const nm=spec.ax||['x','y'];
    const a=S('text',{x:W-4,y:Y(ay)-7,'text-anchor':'end',class:'an'},gAx);a.textContent=nm[0];
    const b=S('text',{x:X(ax)+8,y:mT-7,'text-anchor':'start',class:'an'},gAx);b.textContent=nm[1];}

  const head=(xa,ya,xb,yb,sz,cls,par)=>{const a=Math.atan2(yb-ya,xb-xa);const p=[[xb,yb],[xb-sz*Math.cos(a-.42),yb-sz*Math.sin(a-.42)],[xb-sz*Math.cos(a+.42),yb-sz*Math.sin(a+.42)]];return S('polygon',{points:p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' '),class:cls},par);};
  const obs=[],items=[],fixed=[],pend=[];
  const samp=(xa,ya,xb,yb,w)=>{const n=Math.max(1,Math.ceil(Math.hypot(xb-xa,yb-ya)/4));for(let k=0;k<=n;k++)obs.push([xa+(xb-xa)*k/n,ya+(yb-ya)*k/n,w]);};
  samp(mL,Y(ay),W-mR,Y(ay),.3);if(!nl)samp(X(ax),mT,X(ax),H-mB,.3);
  const reg=(it,nodes,draw)=>items.push({at:it.at||0,to:it.to,nodes,draw});

  for(const it of spec.items||[]){const c=it.c||'b';
    if(it.f){const a=it.dom?it.dom[0]:x0,b=it.dom?it.dom[1]:x1,N=260,lo=y0-(y1-y0)*.25,hi=y1+(y1-y0)*.25;let d='',pen=false,qx=0,qy=0;
      for(let k=0;k<=N;k++){const x=a+(b-a)*k/N;let y=it.f(x);if(!isFinite(y)){pen=false;continue;}
        const inside=y>=y0&&y<=y1;y=cl(y,lo,hi);const px=X(x),py=Y(y);
        d+=(pen?'L':'M')+px.toFixed(1)+' '+py.toFixed(1);if(pen&&inside)samp(qx,qy,px,py,1);pen=true;qx=px;qy=py;}
      reg(it,[S('path',{d,class:'cv s-'+c,pathLength:1},gCv)],true);}
    else if(it.p){const px=X(it.p[0]),py=Y(it.p[1]);let nd;
      if(it.x)nd=S('path',{d:'M'+(px-6)+' '+(py-6)+'L'+(px+6)+' '+(py+6)+'M'+(px+6)+' '+(py-6)+'L'+(px-6)+' '+(py+6),class:'xmark s-'+c},gTop);
      else nd=S('circle',{cx:px,cy:py,r:6,class:it.open?'pt open s-'+c:'pt f-'+c},gTop);
      for(let k=0;k<8;k++)obs.push([px+8*Math.cos(k*Math.PI/4),py+8*Math.sin(k*Math.PI/4),2]);obs.push([px,py,2]);
      const nodes=[nd];
      if(it.t){const t=S('text',{class:'lb f-'+c},gTxt);t.textContent=it.t;nodes.push(t);pend.push({t,px,py,d:it.d,off:11});}
      reg(it,nodes);}
    else if(it.l){const xa=X(it.l[0][0]),ya=Y(it.l[0][1]),xb=X(it.l[1][0]),yb=Y(it.l[1][1]);
      const nodes=[S('line',{x1:xa,y1:ya,x2:xb,y2:yb,class:'seg s-'+c+(it.dash?' dash':'')},gTop)];samp(xa,ya,xb,yb,1);
      if(it.t){const t=S('text',{class:'lb f-'+c},gTxt);t.textContent=it.t;nodes.push(t);pend.push({t,px:(xa+xb)/2,py:(ya+yb)/2,d:it.d,off:8});}
      reg(it,nodes);}
    else if(it.ar){const xa=X(it.ar[0][0]),ya=Y(it.ar[0][1]),xb=X(it.ar[1][0]),yb=Y(it.ar[1][1]);
      samp(xa,ya,xb,yb,1);
      reg(it,[S('line',{x1:xa,y1:ya,x2:xb,y2:yb,class:'seg s-'+c,'stroke-width':3},gTop),head(xa,ya,xb,yb,13,'f-'+c,gTop)]);}
    else if(it.xb){const a=X(cl(it.xb[0],x0,x1)),b=X(cl(it.xb[1],x0,x1));
      reg(it,[S('rect',{x:a,y:mT,width:b-a,height:H-mT-mB,class:'band f-'+c},gBand)]);}
    else if(it.xr||it.yr){const v=it.xr||it.yr,inf=[!isFinite(v[0]),!isFinite(v[1])];let xa,ya,xb,yb;
      if(it.xr){xa=X(cl(v[0],x0,x1));xb=X(cl(v[1],x0,x1));ya=yb=Y(ay);}else{ya=Y(cl(v[0],y0,y1));yb=Y(cl(v[1],y0,y1));xa=xb=X(ax);}
      const nodes=[S('line',{x1:xa,y1:ya,x2:xb,y2:yb,class:'rng s-'+c},gTop)];samp(xa,ya,xb,yb,1);
      if(inf[0])nodes.push(head(xb,yb,xa,ya,15,'f-'+c,gTop));else if(!nl)nodes.push(S('circle',{cx:xa,cy:ya,r:6,class:'pt f-'+c},gTop));
      if(inf[1])nodes.push(head(xa,ya,xb,yb,15,'f-'+c,gTop));else if(!nl)nodes.push(S('circle',{cx:xb,cy:yb,r:6,class:'pt f-'+c},gTop));
      reg(it,nodes);}
    else if(it.tx){const t=S('text',{x:X(it.tx[0]).toFixed(1),y:Y(it.tx[1]).toFixed(1),'text-anchor':it.an||'start',class:'lb f-'+c+(it.big?' big':'')},gTxt);t.textContent=it.s;fixed.push(t);reg(it,[t]);}
  }

  /* place the point labels where nothing is in the way, then check every label */
  const box=t=>{const b=t.getBBox();return {x:b.x,y:b.y,w:b.width,h:b.height};};
  const placed=fixed.map(t=>({b:box(t),t}));
  const tickB=ticks.map(t=>({t,b:box(t)}));
  const DIR={n:[0,-1],ne:[1,-1],e:[1,0],se:[1,1],s:[0,1],sw:[-1,1],w:[-1,0],nw:[-1,-1]};
  const cost=b=>{let s=0;
    for(const o of obs)if(o[0]>b.x-3&&o[0]<b.x+b.w+3&&o[1]>b.y-3&&o[1]<b.y+b.h+3)s+=o[2];
    for(const p of placed)if(hit(b,p.b,3))s+=100;
    for(const k of tickB)if(hit(b,k.b,1))s+=1.5;
    if(b.x<3||b.x+b.w>W-3||b.y<3||b.y+b.h>H-3)s+=1000;return s;};
  for(const p of pend){const w=p.t.getComputedTextLength();let best=null;
    [1,2,3.2].forEach((far,ring)=>[p.d||'ne','ne','nw','se','sw','n','s','e','w'].forEach((d,rank)=>{const dx=DIR[d][0],dy=DIR[d][1];
      const an=dx>0?'start':dx<0?'end':'middle',o=p.off*far*(dx&&dy?.8:1);
      const tx=p.px+dx*o,base=dy<0?p.py-o:dy>0?p.py+o+11:p.py+5;
      const b={x:an==='start'?tx:an==='end'?tx-w:tx-w/2,y:base-12,w,h:16};
      const sc=cost(b)+rank*.01+ring*.2;if(!best||sc<best.sc)best={sc,tx,base,an,b};}));
    p.t.setAttribute('x',best.tx.toFixed(1));p.t.setAttribute('y',best.base.toFixed(1));p.t.setAttribute('text-anchor',best.an);
    placed.push({b:best.b,t:p.t});}
  for(const k of tickB)if(placed.some(p=>hit(k.b,p.b,2)))k.t.remove();
  placed.forEach((p,i)=>{let s=0;
    for(const o of obs)if(o[2]>=1&&o[0]>p.b.x&&o[0]<p.b.x+p.b.w&&o[1]>p.b.y+1&&o[1]<p.b.y+p.b.h-1)s++;
    let lab=false;placed.forEach((q,j)=>{if(j>i&&hit(p.b,q.b,0))lab=true;});
    const out=p.b.x<1||p.b.x+p.b.w>W-1||p.b.y<1||p.b.y+p.b.h>H-1;
    if(s||lab||out)AUDIT.push(ctx+': "'+p.t.textContent+'" '+(lab?'overlaps another label ':'')+(out?'leaves the picture ':'')+(s?'crosses '+s+' drawn points':''));});

  return {set(n,anim){for(const it of items){const vis=n>=it.at&&(it.to==null||n<it.to);
    for(const nd of it.nodes){nd.style.display=vis?'':'none';
      if(vis&&anim&&n===it.at&&!REDUCED){
        if(it.draw)nd.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:2000,easing:'ease-in-out'});
        else fadeIn(nd,900);}}}}};
}

function Wheel(spec,host){
  const svg=S('svg',{viewBox:'0 0 400 292',class:'graph',role:'img','aria-label':'The powers of i go round four values: i, −1, −i and 1'},host);
  const cx=200,cy=146,r=70;
  S('circle',{cx,cy,r,class:'ring'},svg);
  const arm=S('g',{},svg);
  S('line',{x1:cx,y1:cy,x2:cx,y2:cy-r+34,class:'armline'},arm);
  S('polygon',{points:(cx-9)+','+(cy-r+38)+' '+(cx+9)+','+(cy-r+38)+' '+cx+','+(cy-r+22),class:'armhub'},arm);
  S('circle',{cx,cy,r:7,class:'armhub'},svg);
  [['1','remainder 0'],['i','remainder 1'],['−1','remainder 2'],['−i','remainder 3']].forEach((st,k)=>{
    const a=k*Math.PI/2,x=cx+r*Math.sin(a),y=cy-r*Math.cos(a);
    S('circle',{cx:x,cy:y,r:22,class:'stn'},svg);
    const t=S('text',{x,y:y+7,'text-anchor':'middle',class:'stv'},svg);t.textContent=st[0];
    const p=[[cx,y-32,'middle'],[x+32,y+5,'start'],[cx,y+44,'middle'],[x-32,y+5,'end']][k];
    const l=S('text',{x:p[0],y:p[1],'text-anchor':p[2],class:'lb f-k'},svg);l.textContent=st[1];});
  arm.style.transformOrigin=cx+'px '+cy+'px';
  return {set(n,anim){const q=spec.pos[Math.min(n,spec.pos.length-1)]||0;
    arm.style.transition=anim&&!REDUCED?'transform 1.5s cubic-bezier(.45,0,.25,1)':'none';
    arm.style.transform='rotate('+(q*90)+'deg)';}};
}

function Box(spec,host){
  const wrap=el('div','boxwrap'),t=el('table','boxm'),tr0=el('tr');
  tr0.append(el('th','',spec.corner?M(spec.corner):'×'));spec.top.forEach(h=>tr0.append(el('th','',M(h))));t.append(tr0);
  const cells=[];
  spec.side.forEach((h,r)=>{const tr=el('tr');tr.append(el('th','',M(h)));
    spec.cells[r].forEach((v,c)=>{const td=el('td',spec.c?'c-'+spec.c[r][c]:'',M(v));tr.append(td);cells.push({nd:td.firstChild,at:spec.at?spec.at[r][c]:1});});
    t.append(tr);});
  wrap.append(t);host.append(wrap);
  return {set(n,anim){let k=0;for(const c of cells){const vis=n>=c.at;c.nd.style.visibility=vis?'visible':'hidden';
    if(vis&&anim&&n===c.at&&!REDUCED){fadeIn(c.nd,800,k*550);k++;}}}};
}

function Bars(spec,host){
  const W=400,H=290,n=spec.vals.length,base=236,bw=58,gap=(W-56-n*bw)/(n-1),mx=Math.max.apply(null,spec.vals),c=spec.c||'b';
  const svg=S('svg',{viewBox:'0 0 '+W+' '+H,class:'graph',role:'img','aria-label':spec.alt||'Bar chart of the amount after each period'},host);
  S('line',{x1:14,x2:W-14,y1:base,y2:base,class:'axis'},svg);
  const fmtv=v=>{const r=Math.round(v*100)/100;return (Math.abs(r-v)>1e-9?'≈ ':'')+r.toLocaleString('en-US');};
  const bars=[];
  spec.vals.forEach((v,k)=>{const h=v/mx*138,x=28+k*(bw+gap),xc=x+bw/2,nodes=[];
    const r=S('rect',{x,y:base-h,width:bw,height:h,class:'bar f-'+c},svg);r.style.transformBox='fill-box';r.style.transformOrigin='50% 100%';
    const lv=S('text',{x:xc,y:base-h-8,'text-anchor':'middle',class:'lb f-k'},svg);lv.textContent=fmtv(v);
    const lt=S('text',{x:xc,y:base+22,'text-anchor':'middle',class:'tl'},svg);lt.textContent=spec.t[k];
    nodes.push(lv,lt);
    if(k>0){const hp=spec.vals[k-1]/mx*138,xp=xc-(bw+gap),ya=base-Math.max(h,hp)-30;
      nodes.push(S('path',{d:'M'+(xp+8)+' '+(ya)+'Q'+((xp+xc)/2)+' '+(ya-20)+' '+(xc-10)+' '+(ya-2),class:'seg s-o',fill:'none'},svg));
      nodes.push(S('polygon',{points:(xc-4)+','+(ya+3)+' '+(xc-15)+','+(ya-1)+' '+(xc-9)+','+(ya-11),class:'f-o'},svg));
      const lm=S('text',{x:(xp+xc)/2,y:ya-18,'text-anchor':'middle',class:'lb f-o'},svg);lm.textContent=spec.mult;nodes.push(lm);}
    bars.push({r,nodes,at:spec.at?spec.at[k]:1});});
  return {set(m,anim){let k=0;for(const b of bars){const vis=m>=b.at;[b.r].concat(b.nodes).forEach(nd=>nd.style.display=vis?'':'none');
    if(vis&&anim&&m===b.at&&!REDUCED){const d=k*900;
      b.r.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:1000,delay:d,easing:'ease-out',fill:'backwards'});
      b.nodes.forEach(nd=>fadeIn(nd,700,d+500));k++;}}}};
}

function makeViz(v,host,ctx){
  let z;
  if(v.g)z=Graph(v,host,ctx);else if(v.wheel)z=Wheel(v.wheel,host);else if(v.box)z=Box(v.box,host);else if(v.bars)z=Bars(v.bars,host);
  if(v.cap)host.append(el('p','vcap',T(v.cap)));
  return z;
}

/* ---------- pieces that travel from one line to the next ---------- */
function fly(prev,now){
  const olds={},news={};
  prev.querySelectorAll('.tk').forEach(e=>(olds[e.dataset.c]=olds[e.dataset.c]||[]).push(e));
  now.querySelectorAll('.tk').forEach(e=>(news[e.dataset.c]=news[e.dataset.c]||[]).push(e));
  for(const c in news){const O=olds[c],N=news[c];if(!O)continue;
    const cnt=Math.max(O.length,N.length);
    for(let k=0;k<cnt;k++){const o=O[Math.min(k,O.length-1)],t=N[Math.min(k,N.length-1)];
      const a=o.getBoundingClientRect(),b=t.getBoundingClientRect();
      const g=o.cloneNode(true);g.classList.add('ghost');
      g.style.left=a.left+'px';g.style.top=a.top+'px';g.style.fontSize=getComputedStyle(o).fontSize;g.style.lineHeight=a.height+'px';
      document.body.appendChild(g);
      const mv='translate('+(b.left+b.width/2-a.left-a.width/2)+'px,'+(b.top+b.height/2-a.top-a.height/2)+'px)';
      /* the piece travels, then melts into the new piece while that one appears */
      g.animate([{transform:'translate(0,0)',opacity:1},{transform:mv,opacity:1,offset:.62},{transform:mv,opacity:0,offset:.9},{transform:mv,opacity:0}],{duration:1500,easing:'cubic-bezier(.45,0,.3,1)'}).onfinish=()=>g.remove();
      if(!FILM)setTimeout(()=>g.remove(),1900);
      if(k<N.length)t.animate([{opacity:0},{opacity:0,offset:.6},{opacity:1,offset:.92},{opacity:1}],{duration:1500});
    }}
}

/* ---------- the player ---------- */
const stage=$('#stage'),chips=$('#chips'),where=$('#where'),nextB=$('#next'),backB=$('#back'),dots=$('#dots');
let si=-1,ki=0,n=0,viz=null,rowsEl=null,rows2El=null,splitAt=null,ansEl=null,mathLog=[];
let done={};try{done=JSON.parse(localStorage.getItem('g11rev')||'{}')||{};}catch(e){done={};}
const save=()=>{try{localStorage.setItem('g11rev',JSON.stringify(done));}catch(e){}};
const cur=()=>SECTIONS[si].screens[ki];
const setHash=h=>{try{history.replaceState(null,'','#'+h);}catch(e){}};

function home(){
  si=-1;viz=null;document.body.classList.add('athome');where.textContent='Grade 11 Maths Final Revision';
  stage.innerHTML='';stage.scrollTop=0;
  const w=el('div','homew');
  const total=SECTIONS.reduce((a,s)=>a+s.screens.filter(x=>x.k==='q').length,0);
  w.append(el('h1','','Every revision question, solved one step at a time'));
  w.append(el('p','lead','All three revision sheets are here: '+total+' questions. Pick a topic, read the question and try it on paper. Then press <b>Next</b> to see each step with its reason. Going through everything takes about four hours.'));
  let grid=null;
  SECTIONS.forEach((sc,s)=>{
    if(s===0||sc.g!==SECTIONS[s-1].g){w.append(el('h2','grp',GROUPS[sc.g]));grid=el('div','cards');w.append(grid);}
    const nq=sc.screens.filter(x=>x.k==='q').length,dn=sc.screens.filter((x,k)=>done[sc.id+'-'+k]).length;
    const b=el('button','card');b.type='button';
    b.innerHTML='<span class="cn">'+esc(sc.n)+'</span><span class="ct">'+esc(sc.title)+'</span><span class="cs">'+esc(sc.sub)+'</span><span class="cpg">'+nq+' questions'+(dn?' · '+dn+' of '+sc.screens.length+' screens done':'')+'</span>';
    b.onclick=()=>show(s,0,false,true);grid.append(b);});
  stage.append(w);setHash('home');
}

function show(s,k,full,animate){
  si=s;ki=k;const sc0=SECTIONS[s],sc=sc0.screens[k];
  document.body.classList.remove('athome');
  document.querySelectorAll('.ghost').forEach(g=>g.remove());
  where.textContent=secName(sc0);
  $('#qlab').textContent=sc.k==='idea'?'The idea':'Question '+sc.h.slice(1)+' of '+sc0.screens.filter(x=>x.k==='q').length;
  stage.innerHTML='';stage.scrollTop=0;
  const scr=el('div','screen'+(sc.viz?' hasviz':''));
  const q=el('div','q'),nq=sc0.screens.filter(x=>x.k==='q').length;
  q.append(el('div','tag',sc.k==='idea'?'The idea':'Question '+sc.h.slice(1)+' of '+nq));
  const qt=el('h2','qtext',T(sc.q));if(FILM&&sc.q.replace(/[`*]/g,'').length>150)qt.classList.add('long');q.append(qt);
  if(sc.opts){const ul=el('ul','opts');sc.opts.forEach(o=>ul.append(el('li','',T(o))));q.append(ul);}
  mathLog=[];
  if(sc.start){const st=el('div','start',M(sc.start));q.append(st);mathLog.push(st);}
  scr.append(q);
  let vh=null;if(sc.viz){vh=el('div','viz');scr.append(vh);}
  rows2El=null;splitAt=null;
  const rw=el('div','rowsw');rowsEl=el('ol','rows');ansEl=el('div','ans');ansEl.hidden=true;rw.append(rowsEl,ansEl);scr.append(rw);
  stage.append(scr);
  viz=sc.viz?makeViz(sc.viz,vh,sc0.id+'-'+(k+1)):null;
  if(FILM)filmApply(scr,sc0.id+'-'+k);
  n=0;const upto=full?sc.steps.length:(sc.k==='idea'?1:0);
  while(n<upto)addRow(false);
  if(viz)viz.set(n,false);
  if(animate&&!REDUCED)scr.animate([{opacity:0},{opacity:1}],{duration:450,easing:'ease-out'});
  setHash(sc0.id+'-'+(k+1));refresh();
}

function addRow(anim){
  const sc=cur(),st=sc.steps[n];n++;
  let m=st[0];const w=st[1],fresh=m&&m[0]==='!';if(fresh)m=m.slice(1);
  const li=el('li','row');li.append(el('span','num',String(n)));
  const b=el('div','rbody');let me=null;
  if(m){me=el('div','rm',M(m));b.append(me);}
  if(w)b.append(el('div','rw',T(w)));
  li.append(b);
  stage.querySelectorAll('.row.cur').forEach(e=>e.classList.remove('cur'));li.classList.add('cur');(rows2El&&splitAt!=null&&n>splitAt?rows2El:rowsEl).append(li);
  const last=n===sc.steps.length;
  if(last&&sc.ans){ansEl.innerHTML='<span class="anst">Answer</span>'+T(sc.ans);ansEl.hidden=false;}
  if(anim){
    if(!FILM)(last&&sc.ans?ansEl:li).scrollIntoView({block:'nearest'});
    if(!REDUCED){
      li.animate([{opacity:0},{opacity:1}],{duration:700,easing:'ease-out'});
      if(me&&!fresh){let src=null;for(let k=mathLog.length-1;k>=0&&!src;k--)if(mathLog[k].querySelector('.tk'))src=mathLog[k];if(src)fly(src,me);}
      if(last&&sc.ans)ansEl.animate([{opacity:0},{opacity:0,offset:.55},{opacity:1}],{duration:1600});
    }
  }
  if(me)mathLog.push(me);
  if(last){done[SECTIONS[si].id+'-'+ki]=1;save();}
}

function next(){
  if(si<0)return;const sc=cur();
  if(n<sc.steps.length){addRow(true);if(viz)viz.set(n,true);refresh();}
  else if(ki+1<SECTIONS[si].screens.length)show(si,ki+1,false,true);
  else if(si+1<SECTIONS.length)show(si+1,0,false,true);
  else home();
}
function back(){
  if(si<0)return;const sc=cur(),min=sc.k==='idea'?1:0;
  if(n>min){const t=n-1;show(si,ki,false,false);while(n<t)addRow(false);if(viz)viz.set(n,false);refresh();}
  else if(ki>0)show(si,ki-1,true,true);
  else home();
}
function refresh(){
  const sc0=SECTIONS[si],sc=cur(),N=sc.steps.length;
  chips.innerHTML='';
  sc0.screens.forEach((x,k)=>{const c=el('button','chip'+(k===ki?' on':done[sc0.id+'-'+k]?' done':''),esc(x.h));c.type='button';c.onclick=()=>show(si,k,false,true);chips.append(c);if(k===ki&&!FILM)setTimeout(()=>c.scrollIntoView({block:'nearest',inline:'nearest'}),0);});
  dots.innerHTML='';for(let k=0;k<N;k++)dots.append(el('span','dot'+(k<n?' f':'')));
  let t;
  if(n<N)t=n===0?'Show step 1':'Next step';
  else if(ki+1<sc0.screens.length)t=sc0.screens[ki+1].k==='q'?'Next question':'Next idea';
  else t=si+1<SECTIONS.length?'Next topic':'All topics';
  nextB.textContent=t;
}

nextB.onclick=next;backB.onclick=back;$('#homeb').onclick=home;
document.addEventListener('keydown',e=>{
  if(si<0||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();next();}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();back();}
  else if((e.key===' '||e.key==='Enter')&&e.target.tagName!=='BUTTON'){e.preventDefault();next();}
});
function route(){
  const m=/^#([a-z0-9]+)-(\d+)$/.exec(location.hash||'');
  if(m){const s=SECTIONS.findIndex(x=>x.id===m[1]),k=+m[2]-1;if(s>=0&&SECTIONS[s].screens[k]){if(s!==si||k!==ki)show(s,k,false,false);return;}}
  if(si!==-1||!stage.firstChild)home();
}
window.addEventListener('hashchange',route);


/* ---------- film mode (index.html?film): each screen is laid out to fill one 16:9 slide, and the
   animations can be stepped frame by frame so they can be recorded as video clips ---------- */
const FIT={},FMIN=13,FMAX=21;let FA=[];
const FRATIO={A1:1.2,A2:1.6,A3:2.1,T:1.2};
/* layout T: the first k steps sit beside the picture, the rest continue under it */
function filmSplit(scr,k){
  const rw=scr.querySelector('.rowsw');let r2=scr.querySelector('.rows2w');
  if(k==null){if(r2){[...rows2El.children].forEach(li=>rowsEl.append(li));rw.append(ansEl);r2.remove();}rows2El=null;splitAt=null;return;}
  if(!r2){r2=el('div','rows2w');rows2El=el('ol','rows');r2.append(rows2El);scr.append(r2);}
  r2.append(ansEl);
  const all=[...rowsEl.children,...rows2El.children];
  all.forEach((li,i)=>(i<k?rowsEl:rows2El).append(li));
  splitAt=k;
}
function filmLayout(scr,mode,k){
  const H=stage.clientHeight-32,W=stage.clientWidth-80,rem=parseFloat(getComputedStyle(document.documentElement).fontSize);
  const q=scr.querySelector('.q'),rw=scr.querySelector('.rowsw'),vz=scr.querySelector('.viz'),svg=scr.querySelector('.viz svg');
  filmSplit(scr,mode==='T'?k:null);
  scr.classList.toggle('two',mode==='C'||mode==='S');
  scr.classList.toggle('stack',mode==='S');
  scr.classList.toggle('tee',mode==='T');
  scr.style.width=(mode==='B'?Math.min(W,58*rem):W)+'px';
  scr.style.gridTemplateColumns=FRATIO[mode]?'minmax(0,'+FRATIO[mode]+'fr) minmax(0,1fr)':'';
  scr.style.gridTemplateRows='';
  if(svg)svg.style.maxHeight=(mode==='T'?Math.round(H*.52):H-8)+'px';
  if(mode==='T')scr.style.gridTemplateRows='auto '+Math.max(0,vz.offsetHeight-q.offsetHeight-16)+'px auto';
  rw.style.height=mode==='C'?Math.max(60,H-q.offsetHeight-16)+'px':mode==='S'?Math.max(60,H-q.offsetHeight-vz.offsetHeight-32)+'px':'';
  return H;
}
function filmFits(scr,mode,f){
  document.documentElement.style.fontSize=f+'px';
  if(mode==='T'){            /* try every place to break the steps; keep the first that fits */
    const N=cur().steps.length,H=stage.clientHeight-32;
    for(let k=N-1;k>=1;k--){filmLayout(scr,'T',k);if(scr.offsetHeight<=H){filmFits.k=k;return true;}}
    return false;}
  const H=filmLayout(scr,mode),rw=scr.querySelector('.rowsw');
  return (mode==='C'||mode==='S')?(rw.scrollWidth<=rw.clientWidth+1&&rw.offsetHeight>H*.3):scr.offsetHeight<=H;
}
function filmApply(scr,key){const fit=FIT[key];if(!fit)return;document.documentElement.style.fontSize=fit.f+'px';filmLayout(scr,fit.mode,fit.k);}
const plain=t=>String(t||'').replace(/@f\{([^{}]*)\}\{([^{}]*)\}/g,'($1)/($2)').replace(/@s\{([^{}]*)\}/g,'√($1)').replace(/@r\{([^{}]*)\}\{([^{}]*)\}/g,'root $1 of ($2)').replace(/#[a-z]\{([^{}]*)\}/g,'$1').replace(/[`*"~!]/g,' ').replace(/\s+/g,' ').trim();
window.__film={
  list:()=>SECTIONS.map((s,a)=>s.screens.map((sc,b)=>({s:a,k:b,id:s.id+'-'+(b+1),sec:secName(s),h:sc.h}))).flat(),
  open(s,k){
    const key=SECTIONS[s].id+'-'+k;delete FIT[key];show(s,k,true,false);
    const scr=stage.firstChild,sc=cur();let best=null;const got={};
    const fitOf=m=>{
      if(filmFits(scr,m,FMAX))return FMAX;
      if(!filmFits(scr,m,FMIN))return null;
      let lo=FMIN,hi=FMAX;for(let i=0;i<8;i++){const mid=(lo+hi)/2;if(filmFits(scr,m,mid))lo=mid;else hi=mid;}
      return Math.floor(lo*4)/4;};
    if(sc.viz){
      /* give the picture less room only when that makes the words clearly bigger */
      for(const m of (sc.viz.nl?['A1','A2','A3','S']:['A1','A2','A3'])){const f=got[m]=fitOf(m);if(f!=null&&(!best||f>best.f+.75))best={mode:m,f};}
      if(!best)best={mode:'A3',f:FMIN,over:true};
      if(best.f<17&&cur().steps.length>=4){const t=got.T=fitOf('T');if(t!=null&&t>best.f+1){filmFits(scr,'T',t);best={mode:'T',f:t,k:filmFits.k};}}
    }else{
      const b=fitOf('B'),c=fitOf('C');got.B=b;got.C=c;
      /* one column when it is big enough to read easily, two columns only when one would be small */
      if(b!=null&&(b>=17.5||c==null||c<=b+.5))best={mode:'B',f:b};
      else if(c!=null)best={mode:'C',f:c};
      else best={mode:'C',f:FMIN,over:true};
    }
    best.tried=got;
    FIT[key]=best;show(s,k,false,false);
    return {id:SECTIONS[s].id+'-'+(k+1),n0:n,steps:sc.steps.length,fit:best,head:where.textContent+' | '+$('#qlab').textContent,
      note:plain(sc.q)+(sc.start?'  '+plain(sc.start):'')+(sc.ans?'\nAnswer: '+plain(sc.ans):'')};
  },
  step(){
    next();void document.body.offsetHeight;
    FA=document.getAnimations();let D=0;
    FA.forEach(a=>{a.pause();a._end=a.effect.getComputedTiming().endTime;if(a._end>D)D=a._end;});
    FA.forEach(a=>{a.currentTime=0;});return D;
  },
  seek(t){FA.forEach(a=>{
    if(t>=a._end){const g=a.effect&&a.effect.target;if(a.playState!=='finished'){try{a.finish();}catch(e){}}if(g&&g.classList&&g.classList.contains('ghost'))g.remove();}
    else a.currentTime=t;});return 1;},
  settle(){FA.forEach(a=>{try{a.finish();}catch(e){}});document.querySelectorAll('.ghost').forEach(g=>g.remove());FA=[];return n;}
};
if(FILM){document.body.classList.add('film');document.documentElement.setAttribute('data-theme','light');}

/* checks used while building: every screen opens, nothing is wider than its column, no label sits on a line */
window.__test=()=>{const errs=[];AUDIT.length=0;
  SECTIONS.forEach((s,a)=>s.screens.forEach((sc,b)=>{const id=s.id+'-'+(b+1);
    try{show(a,b,true,false);
      if(stage.scrollWidth>stage.clientWidth+1)errs.push(id+': page wider than the screen');
      stage.querySelectorAll('.rm,.start,.qtext,.rw,.ans').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)errs.push(id+': a line is wider than its column');});
    }catch(e){errs.push(id+': '+e.message);}}));
  home();return {screens:SECTIONS.reduce((a,s)=>a+s.screens.length,0),questions:SECTIONS.reduce((a,s)=>a+s.screens.filter(x=>x.k==='q').length,0),errs,audit:AUDIT.slice()};};
window.__sheet=(from,to)=>{document.body.classList.add('athome');stage.innerHTML='';const g=el('div','');g.style.cssText='display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px';stage.append(g);let c=0;
  SECTIONS.forEach(s=>s.screens.forEach((sc,b)=>{if(!sc.viz)return;c++;if(c<from||c>to)return;const d=el('div','');d.append(el('div','',s.id+'-'+(b+1)));g.append(d);makeViz(sc.viz,d,'x').set(99,false);}));return c;};
