/* FUTURE_DS_01 — data loading, analytics, charts, charts.
   Libraries (CDN): Chart.js 4.4.1, SheetJS 0.18.5 */
const $=s=>document.querySelector(s),side=$('#side');
const fm=n=>{const a=Math.abs(n);return(n<0?'-':'')+'$'+(a>=1e6?(a/1e6).toFixed(2)+'M':a>=1e4?(a/1e3).toFixed(1)+'K':Math.round(a).toLocaleString('en-US'))},f0=n=>Math.round(n).toLocaleString('en-US'),pc=n=>n.toFixed(1)+'%';
const NAV=[['dataset','Dataset','M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6'],['overview','Executive Overview','M3 12l9-9 9 9M5 10v10h14V10'],['sales','Sales Performance','M3 17l6-6 4 4 8-8'],['products','Product Intelligence','M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8'],['regions','Regional Performance','M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4'],['profit','Profitability','M4 20V10M10 20V4M16 20v-8M22 20H2'],['insights','Strategic Insights','M9 18h6M10 21h4M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z']];
const HEAD={dataset:['Dataset','The data behind every page.'],overview:['Executive overview','Revenue, profit and demand at a glance, calculated from the loaded dataset.'],sales:['Sales performance','How revenue, orders and order value move over time and across customer segments.'],products:['Product intelligence','Which products and sub-categories earn their place, and which do not.'],regions:['Regional performance','Where sales are strongest and where profit needs attention.'],profit:['Profitability analysis','Margins, discount impact and loss-making products. Negative records are kept on purpose.'],insights:['Strategic business insights','Recommendations derived directly from the loaded data.']};
const SRC={default:{file:'data/superstore.xls'}};
let autoDone=false,cur=null,info=null,loading=false,loadErr='';
let D=[],demo=true,page='dataset',charts=[],cnt=[],sk='s',sd=-1,meta='';
/* ---------- helpers ---------- */
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum=(a,f)=>a.reduce((x,r)=>x+f(r),0);
function grp(k){const m={};D.forEach(r=>{const g=typeof k=='function'?k(r):r[k];const x=m[g]??={n:g,s:0,p:0,q:0,o:new Set,c:0};x.s+=r.sales;x.p+=r.profit;x.q+=r.qty;x.o.add(r.oid);x.c++});return Object.values(m).map(x=>({...x,o:x.o.size,m:x.s?x.p/x.s*100:0,aov:x.o.size?x.s/x.o.size:0}))}
function T(){const s=sum(D,r=>r.sales),p=sum(D,r=>r.profit),o=new Set(D.map(r=>r.oid)).size;return{s,p,q:sum(D,r=>r.qty),o,aov:o?s/o:0,m:s?p/s*100:0}}
const mon=()=>grp(r=>r.date.getFullYear()+'-'+String(r.date.getMonth()+1).padStart(2,'0')).sort((a,b)=>a.n<b.n?-1:1);
const by=(a,k,d=-1)=>[...a].sort((x,y)=>(x[k]-y[k])*d);
const isDark=()=>matchMedia('(prefers-color-scheme:dark)').matches&&document.documentElement.dataset.theme!='light'||document.documentElement.dataset.theme=='dark';
function ch(id,cfg){const tc=getComputedStyle(document.documentElement).getPropertyValue('--mut').trim(),gc=getComputedStyle(document.documentElement).getPropertyValue('--line').trim();cfg.options=Object.assign({responsive:true,maintainAspectRatio:false,animation:{duration:300},plugins:{legend:{display:false}}},cfg.options||{});
if(cfg.type!='doughnut'){const sc=cfg.options.scales??={};['x','y'].forEach(a=>{sc[a]=Object.assign({ticks:{color:tc},grid:{color:gc}},sc[a]||{});sc[a].ticks=Object.assign({color:tc},sc[a].ticks||{});sc[a].grid=Object.assign({color:gc},sc[a].grid||{})})}
else cfg.options.plugins.legend={position:'bottom',labels:{color:tc,boxWidth:12}};charts.push(new Chart(document.getElementById(id),cfg))}
let NV,K2,K3,K4,K5,K6,BAD,CARD,PAL;
function readTheme(){const g=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();NV=g('--c1');K2=g('--c2');K3=g('--c3');K4=g('--c4');K5=g('--c5');K6=g('--c6');BAD=g('--bad');CARD=g('--card');PAL=[NV,K2,K3,K4,K5,K6]}
readTheme();
const clr=(a,f)=>a.map(x=>f(x)?BAD:NV);
const ttip=f=>({plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>' '+f(c.parsed.y??c.parsed.x??c.parsed)}}}});
const kpi=(l,v,f,n,hi)=>{cnt.push({v,f});return`<div class="kpi ${hi?'hi':''}"><div class="card"><div class="l">${l}</div><div class="v" data-i="${cnt.length-1}">${f(v)}</div><div class="n">${n||''}</div></div></div>`};
const cvs=(id,c='')=>`<div class="cv ${c}"><canvas id="${id}"></canvas></div>`,card=(t,s,b)=>`<div class="card"><h3>${t}</h3><div class="sub">${s}</div>${b}</div>`;
const cl=v=>v<0?'neg':'pos';
function derive(){const t=T(),cats=by(grp('cat'),'s'),subs=grp('sub'),prods=grp('prod'),regs=by(grp('reg'),'s'),ms=mon();
const lo=D.filter(r=>r.disc>=.3),hiD=sum(lo,r=>r.profit),loss=prods.filter(p=>p.p<0),negSub=subs.filter(x=>x.p<0);
const bestReg=regs[0],worstM=by(regs,'m',1)[0],topProf=by(prods,'p')[0],topCat=cats[0];
const med=[...subs].sort((a,b)=>a.s-b.s)[Math.floor(subs.length/2)]?.s||0,opp=by(subs.filter(x=>x.m>t.m&&x.s<=med),'m');
return{t,cats,subs,prods,regs,ms,lo,hiD,loss,negSub,bestReg,worstM,topProf,topCat,opp}}
/* ---------- pages ---------- */
const cell=v=>v instanceof Date?v.getFullYear()+'-'+String(v.getMonth()+1).padStart(2,'0')+'-'+String(v.getDate()).padStart(2,'0'):v??'';
const P={
dataset(){
const i=info,on=!!ALL.length;
if(loading)return`<div class="card empty">Loading dataset…</div>`;
if(loadErr)return`<div class="card empty"><b class="neg">Could not load the dataset.</b><br>${esc(loadErr)}</div>`;
if(!on)return`<div class="card empty">No dataset loaded.</div>`;
const facts=[[f0(i.rows),'Records'],[f0(i.cols),'Columns'],[f0(i.orders),'Orders'],[i.from+' to '+i.to,'Order dates']];
return`<div class="card"><div class="dshead"><div><h3>${esc(i.label)}</h3></div><div class="dsact">${cur=='default'?'':'<button class="btn ghost" data-src="default">Use default dataset</button>'}<button class="btn" onclick="go('overview')">View dashboard</button></div></div>
<div class="facts">${facts.map(x=>`<div class="fact${x[1]=='Order dates'?' wide':''}"><b>${esc(x[0])}</b><span>${x[1]}</span></div>`).join('')}</div>
<div class="tw mt"><table class="static"><thead><tr>${i.colsList.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${i.preview.map(r=>`<tr>${i.colsList.map(c=>`<td>${esc(cell(r[c]))}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`},
overview(d){const{t}=d;const tag=demo?' (demo)':'';
return hero(d)+`<div class="grid k6">${kpi('Total revenue',t.s,fm,'Sum of Sales'+tag,1)}${kpi('Total profit',t.p,fm,'Sum of Profit')}${kpi('Quantity sold',t.q,f0,'Units')}${kpi('Unique orders',t.o,f0,'Distinct Order IDs')}${kpi('Average order value',t.aov,v=>'$'+v.toFixed(2),'Sales ÷ unique orders')}${kpi('Profit margin',t.m,pc,'Profit ÷ Sales')}</div>
<div class="grid two mt">${card('Monthly revenue trend','Revenue by order month',cvs('c1'))}${card('Revenue contribution','Share of revenue by category',cvs('c2'))}</div>
<div class="grid two mt">${card('Sales by category','Revenue and profit',cvs('c3','s'))}${card('Business performance summary','Calculated from the data',`<ul class="ins">${sumList(d).map(x=>`<li>${x}</li>`).join('')}</ul>`)}</div>`},
sales(d){const g=d.ms,last=g.at(-1),prev=g.at(-2),gr=prev&&prev.s?(last.s-prev.s)/prev.s*100:0,best=by(g,'s')[0];
return`<div class="grid k6">${kpi('Total orders',d.t.o,f0,'Distinct Order IDs',1)}${kpi('Average order value',d.t.aov,v=>'$'+v.toFixed(2),'Sales ÷ orders')}${kpi('Latest month growth',gr,pc,last?last.n+' vs '+(prev?prev.n:'n/a'):'')}${kpi('Best month',best.s,fm,best.n)}</div>
<div class="grid two mt">${card('Monthly revenue','Line chart of Sales by month',cvs('c1'))}${card('Month-on-month growth','Percent change in revenue',cvs('c2'))}</div>
<div class="grid two mt">${card('Sales by customer segment','Revenue per segment',cvs('c3','s'))}${card('Segment comparison','Orders, revenue and order value',tbl(['Segment','Orders','Revenue','AOV'],by(grp('seg'),'s').map(x=>[x.n,f0(x.o),fm(x.s),'$'+x.aov.toFixed(0)])))}</div>`},
products(d){const rows=by(d.prods,sk,sd).slice(0,40),H=[['n','Product'],['s','Revenue'],['p','Profit'],['m','Margin'],['q','Qty']];
return`<div class="grid two">${card('Top 10 products by revenue','Highest earning products',cvs('c1','t'))}${card('Sales by sub-category','Revenue ranking',cvs('c2','t'))}</div>
<div class="grid two mt">${card('Sales by category','Revenue per category',cvs('c3','s'))}${card('Quantity sold by sub-category','Units moved',cvs('c4','s'))}</div>
<div class="card mt"><h3>Product performance ranking</h3><div class="sub">Click a column header to sort. Showing top 40 of ${f0(d.prods.length)}.</div><div class="tw" style="max-height:480px"><table><thead><tr>${H.map(h=>`<th onclick="srt('${h[0]}')">${h[1]}${sk==h[0]?(sd<0?' ▾':' ▴'):''}</th>`).join('')}</tr></thead><tbody>${rows.map(x=>`<tr><td>${esc(x.n)}</td><td>${fm(x.s)}</td><td class="${cl(x.p)}">${fm(x.p)}</td><td>${pc(x.m)}</td><td>${f0(x.q)}</td></tr>`).join('')}</tbody></table></div></div>`},
regions(d){const R=d.regs,tot=d.t.s;
return`<div class="grid k6">${kpi('Best-performing region',d.bestReg.s,fm,d.bestReg.n+' · '+pc(d.bestReg.s/tot*100)+' of revenue',1)}${kpi('Needs attention',d.worstM.m,pc,d.worstM.n+' has the lowest margin')}</div>
<div class="grid two mt">${card('Revenue and profit by region','Side-by-side comparison',cvs('c1'))}${card('Regional sales contribution','Share of total revenue',cvs('c2'))}</div>
<div class="card mt"><h3>Regional performance table</h3><div class="sub">Sorted by revenue</div>${tbl(['Region','Revenue','Profit','Margin','Orders','Share'],R.map(x=>[x.n,fm(x.s),`<span class="${cl(x.p)}">${fm(x.p)}</span>`,pc(x.m),f0(x.o),pc(x.s/tot*100)]))}</div>`},
profit(d){const dk=[['0%',r=>r.disc==0],['1–20%',r=>r.disc>0&&r.disc<=.2],['21–40%',r=>r.disc>.2&&r.disc<=.4],['Over 40%',r=>r.disc>.4]].map(([n,f])=>{const a=D.filter(f);return{n,p:a.length?sum(a,r=>r.profit)/a.length:0}});d.dk=dk;
const neg=by(d.loss,'p',1).slice(0,12);
return`<div class="grid k6">${kpi('Total profit',d.t.p,fm,'Sum of Profit',1)}${kpi('Profit margin',d.t.m,pc,'Profit ÷ Sales')}${kpi('Loss-making products',d.loss.length,f0,'Products with negative total profit')}${kpi('Loss-making sub-categories',d.negSub.length,f0,'Negative total profit')}</div>
<div class="grid two mt">${card('Profit by category','Total profit',cvs('c1','s'))}${card('Discount versus profit','Average profit per line item by discount band',cvs('c2','s'))}</div>
<div class="grid two mt">${card('Profit by sub-category','Red bars are loss-making',cvs('c3','t'))}${card('Negative-profit products','Largest losses first',tbl(['Product','Revenue','Profit'],neg.length?neg.map(x=>[x.n,fm(x.s),`<span class="neg">${fm(x.p)}</span>`]):[['No loss-making products found','','']]))}</div>`},
insights(d){const{t}=d,R=[];
R.push(['Revenue drivers',`${d.topCat.n} leads revenue with ${fm(d.topCat.s)} (${pc(d.topCat.s/t.s*100)} of total).`,'Protect stock and marketing for this category before testing new lines.']);
R.push(['Profit leaders',`${esc(d.topProf.n)} is the most profitable product at ${fm(d.topProf.p)}.`,'Feature it in bundles and make sure it never runs out.']);
R.push(['Regional performance',`${d.bestReg.n} is the largest region by revenue (${pc(d.bestReg.s/t.s*100)}). ${d.worstM.n} has the lowest margin at ${pc(d.worstM.m)}.`,`Review pricing and discount approvals in ${d.worstM.n}.`]);
R.push(['Negative profit',d.negSub.length?`Loss-making sub-categories: ${d.negSub.map(x=>esc(x.n)+' ('+fm(x.p)+')').join(', ')}. ${d.loss.length} products lose money overall.`:`No sub-category has negative total profit. ${d.loss.length} individual products do.`,'Reprice, renegotiate supplier cost or phase out the worst offenders.']);
R.push(['Discount impact',d.lo.length?`Line items discounted 30% or more total ${fm(d.hiD)} profit across ${f0(d.lo.length)} rows (${pc(d.lo.length/D.length*100)} of lines).`:'No line items carry discounts of 30% or more.',d.hiD<0?'Cap discounts at a level where margin stays positive and require approval above it.':'Keep monitoring deep discounts; they are not currently loss-making in aggregate.']);
R.push(['Opportunities to investigate',d.opp.length?`${d.opp.slice(0,3).map(x=>esc(x.n)+' ('+pc(x.m)+' margin)').join(', ')} earn above-average margin on below-median sales.`:'No sub-category combines above-average margin with below-median sales.','Test targeted promotion or cross-selling for these sub-categories.']);
return`<div class="grid two">${R.map(r=>`<div class="card rec"><h3>${r[0]}</h3><p>${r[1]}</p><div class="do">${r[2]}</div></div>`).join('')}</div><p class="sub mt">All statements are computed from the loaded dataset.</p>`}};
function sumList(d){const{t}=d,g=d.ms,L=[`Revenue of <b>${fm(t.s)}</b> from <b>${f0(t.o)}</b> orders at a <b>${pc(t.m)}</b> margin.`,`<b>${d.topCat.n}</b> contributes the most revenue (${pc(d.topCat.s/t.s*100)}).`,`<b>${d.bestReg.n}</b> is the top region; <b>${d.worstM.n}</b> has the thinnest margin.`];
if(d.negSub.length)L.push(`Loss-making sub-categories: <b>${d.negSub.map(x=>esc(x.n)).join(', ')}</b>.`);if(g.length>1)L.push(`Peak month: <b>${by(g,'s')[0].n}</b> (${fm(by(g,'s')[0].s)}).`);return L}
const tbl=(h,r)=>`<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(a=>`<tr>${a.map(c=>`<td>${typeof c=='string'&&c.startsWith('<span')?c:esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const L={
overview(d){const m=d.ms;ch('c1',{type:'line',data:{labels:m.map(x=>x.n),datasets:[{data:m.map(x=>x.s),borderColor:NV,backgroundColor:NV+'33',fill:true,tension:.3,pointRadius:2}]},options:ttip(fm)});
ch('c2',{type:'doughnut',data:{labels:d.cats.map(x=>x.n),datasets:[{data:d.cats.map(x=>x.s),backgroundColor:[NV,K2,K3],borderWidth:2,borderColor:CARD}]},options:{cutout:'62%'}});
ch('c3',{type:'bar',data:{labels:d.cats.map(x=>x.n),datasets:[{label:'Revenue',data:d.cats.map(x=>x.s),backgroundColor:NV},{label:'Profit',data:d.cats.map(x=>x.p),backgroundColor:K2}]},options:{plugins:{legend:{display:true}}}})},
sales(d){const m=d.ms;ch('c1',{type:'line',data:{labels:m.map(x=>x.n),datasets:[{data:m.map(x=>x.s),borderColor:NV,tension:.3,pointBackgroundColor:K2,pointBorderColor:NV,pointRadius:3}]},options:ttip(fm)});
const gr=m.map((x,i)=>i?(m[i-1].s?(x.s-m[i-1].s)/m[i-1].s*100:0):null);ch('c2',{type:'bar',data:{labels:m.map(x=>x.n),datasets:[{data:gr,backgroundColor:gr.map(v=>v<0?BAD:K5)}]},options:ttip(pc)});
const sg=by(grp('seg'),'s');ch('c3',{type:'bar',data:{labels:sg.map(x=>x.n),datasets:[{data:sg.map(x=>x.s),backgroundColor:[NV,K3,K2]}]},options:ttip(fm)})},
products(d){const t=by(d.prods,'s').slice(0,10),s=by(d.subs,'s');ch('c1',{type:'bar',data:{labels:t.map(x=>x.n),datasets:[{data:t.map(x=>x.s),backgroundColor:t.map((x,i)=>i?NV:K2),borderColor:NV,borderWidth:1}]},options:{indexAxis:'y',...ttip(fm)}});
ch('c2',{type:'bar',data:{labels:s.map(x=>x.n),datasets:[{data:s.map(x=>x.s),backgroundColor:NV}]},options:{indexAxis:'y',...ttip(fm)}});
ch('c3',{type:'bar',data:{labels:d.cats.map(x=>x.n),datasets:[{data:d.cats.map(x=>x.s),backgroundColor:K3}]},options:ttip(fm)});
const q=by(d.subs,'q');ch('c4',{type:'bar',data:{labels:q.map(x=>x.n),datasets:[{data:q.map(x=>x.q),backgroundColor:K5}]},options:ttip(f0)})},
regions(d){const R=d.regs;ch('c1',{type:'bar',data:{labels:R.map(x=>x.n),datasets:[{label:'Revenue',data:R.map(x=>x.s),backgroundColor:NV},{label:'Profit',data:R.map(x=>x.p),backgroundColor:K2}]},options:{plugins:{legend:{display:true}}}});
ch('c2',{type:'doughnut',data:{labels:R.map(x=>x.n),datasets:[{data:R.map(x=>x.s),backgroundColor:PAL,borderWidth:2,borderColor:CARD}]},options:{cutout:'58%'}})},
profit(d){ch('c1',{type:'bar',data:{labels:d.cats.map(x=>x.n),datasets:[{data:d.cats.map(x=>x.p),backgroundColor:clr(d.cats,x=>x.p<0)}]},options:ttip(fm)});
ch('c2',{type:'bar',data:{labels:d.dk.map(x=>x.n),datasets:[{data:d.dk.map(x=>x.p),backgroundColor:clr(d.dk,x=>x.p<0)}]},options:ttip(fm)});
const s=by(d.subs,'p');ch('c3',{type:'bar',data:{labels:s.map(x=>x.n),datasets:[{data:s.map(x=>x.p),backgroundColor:clr(s,x=>x.p<0)}]},options:{indexAxis:'y',...ttip(fm)}})},
insights(){}};
/* ---------- engine ---------- */
function hero(d){const m=d.ms.slice(-6),mx=Math.max(...m.map(x=>x.s),1);
const bars=m.map((x,i)=>`<div class="bx" style="--h:${Math.max(14,x.s/mx*150)}px;left:${(i-(m.length-1)/2)*54-17}px;animation-delay:${i*.12}s" title="${esc(x.n)}: ${fm(x.s)}"><i class="f a"></i><i class="f b"></i><i class="f c"></i><i class="f d"></i><i class="f t"></i></div>`).join('');
return`<section class="hero" id="hero"><div class="px" style="--sp:.06;--dx:-8;--dy:-5"><h2>Revenue skyline</h2><p>The last ${m.length} months of revenue as a rotating 3D model. <b>${fm(d.t.s)}</b> in total sales, led by <b>${esc(d.topCat.n)}</b>. Calculated from your dataset.</p></div><div class="scene px" style="--sp:.16;--dx:14;--dy:10" aria-hidden="true"><div class="world"><div class="gnd"></div>${bars}</div></div></section>`}
function draw(){charts.forEach(c=>c.destroy());charts=[];cnt=[];readTheme();const v=$('#view');$('#flt').style.display=page=='dataset'?'none':'';
if(page=='dataset'){$('#ttl').textContent=HEAD.dataset[0];$('#sub').textContent=HEAD.dataset[1];v.innerHTML=P.dataset();return}
if(!D.length){$('#ttl').textContent=HEAD[page][0];$('#sub').textContent=HEAD[page][1];v.innerHTML='<div class="card"><h3>Load your Superstore data</h3><div class="sub">Open the Dataset page or upload a file.</div></div>';return}
const d=derive(),h=HEAD[page];$('#ttl').textContent=h[0];$('#sub').textContent=h[1];v.innerHTML=P[page](d);L[page](d);tilt()}
function go(p){page=p;sk='s';sd=-1;location.hash=p;side.classList.remove('open');document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('on',n.dataset.p==p));draw();scrollTo(0,0)}
function srt(k){sd=sk==k?-sd:(k=='n'?1:-1);sk=k;const y=scrollY;draw();scrollTo(0,y)}
$('#nav').innerHTML=NAV.map(n=>`<button class="nav" data-p="${n[0]}" onclick="go('${n[0]}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${n[2]}"/></svg>${n[1]}</button>`).join('');
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',6000)};
function status(){const s=$('#stat'),on=!!ALL.length;s.className='pill '+(on?'live':'demo');s.textContent=on?info.label+' · '+f0(info.rows)+' rows':(loading?'Loading data…':'No data loaded')}
const key=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
function parseDate(v){if(v instanceof Date)return isNaN(v)?null:v;if(typeof v=='number')return new Date(Math.round((v-25569)*864e5)+new Date().getTimezoneOffset()*6e4);if(!v)return null;const d=new Date(v);return isNaN(d)?null:d}
const num=v=>{const n=typeof v=='number'?v:parseFloat(String(v).replace(/[$,%\s,]/g,''));return isFinite(n)?n:null};
function ingest(buf,name,ty,srcKey){$('#load').classList.add('on');setTimeout(()=>{try{
const wb=XLSX.read(buf,{type:ty||'array',cellDates:true}),ws=wb.Sheets[wb.SheetNames[0]],raw=XLSX.utils.sheet_to_json(ws,{defval:null});if(!raw.length)throw Error('The first sheet is empty.');
const cols=Object.keys(raw[0]),idx={};cols.forEach(c=>idx[key(c)]=c);const need={oid:['orderid'],date:['orderdate'],seg:['segment'],reg:['region'],cat:['category'],sub:['subcategory'],prod:['productname'],sales:['sales'],qty:['quantity'],disc:['discount'],profit:['profit']},m={},miss=[];
for(const k in need){const h=need[k].find(x=>idx[x]);if(h)m[k]=idx[h];else miss.push(k)}
const must=['oid','date','sales','profit'];if(must.some(k=>miss.includes(k)))throw Error('Missing required columns: '+must.filter(k=>miss.includes(k)).map(k=>need[k][0]).join(', ')+'. Found: '+cols.slice(0,8).join(', '));
let nullc=0,bad=0,seen=new Set,dup=0;const out=[];
raw.forEach(r=>{const j=JSON.stringify(r);if(seen.has(j))dup++;seen.add(j);nullc+=Object.values(r).filter(v=>v===null||v==='').length;
const dt=parseDate(r[m.date]),s=num(r[m.sales]),p=num(r[m.profit]);if(!dt||s===null||p===null||!r[m.oid]){bad++;return}
out.push({oid:String(r[m.oid]),date:dt,seg:m.seg?r[m.seg]||'Unknown':'All',reg:m.reg?r[m.reg]||'Unknown':'All',cat:m.cat?r[m.cat]||'Unknown':'All',sub:m.sub?r[m.sub]||'Unknown':'All',prod:m.prod?r[m.prod]||'Unknown':'Unknown',sales:s,qty:m.qty?num(r[m.qty])||0:0,disc:m.disc?num(r[m.disc])||0:0,profit:p})});
if(!out.length)throw Error('No valid rows after cleaning.');ALL=out;fillF();applyF();demo=false;cur=srcKey||'upload';loadErr='';
const ds=out.map(r=>r.date).sort((a,b)=>a-b),ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
info={label:cur=='default'?'Superstore dataset':name,rows:raw.length,cols:cols.length,orders:new Set(out.map(r=>r.oid)).size,from:ymd(ds[0]),to:ymd(ds.at(-1)),nullc,dup,bad,colsList:cols,preview:raw.slice(0,6)};
loading=false;status();draw();if(cur!='default'||autoDone)toast('Loaded '+info.label+'.');autoDone=true}catch(err){loading=false;toast('Could not read file. '+err.message);status();draw()}$('#load').classList.remove('on')},60)}
function readFile(f){if(!f)return;if(!/\.(csv|xls|xlsx)$/i.test(f.name)){toast('Please choose a .csv, .xls or .xlsx file.');return}const rd=new FileReader();rd.onload=()=>ingest(rd.result,f.name,null,'upload');rd.readAsArrayBuffer(f)}
document.addEventListener('change',e=>{if(e.target.id=='file'){readFile(e.target.files[0]);e.target.value=''}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-src]');if(b)loadSource(b.dataset.src)});
['dragover','drop'].forEach(t=>document.addEventListener(t,e=>{e.preventDefault();if(t=='drop')readFile(e.dataTransfer.files[0])}));
$('#up').onclick=()=>$('#file').click();
document.addEventListener('themechange',()=>draw());
function tilt(){document.querySelectorAll('.kpi').forEach(k=>{const c=k.firstElementChild;k.onmousemove=e=>{const b=k.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform=`rotateY(${x*8}deg) rotateX(${-y*8}deg)`;c.style.boxShadow=`${-x*16}px ${14-y*10}px 28px -14px rgba(0,0,0,.45)`};k.onmouseleave=()=>{c.style.transform='';c.style.boxShadow=''}})}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{document.documentElement.style.setProperty('--sy',scrollY);tk=0})},{passive:true});
addEventListener('mousemove',e=>{const h=document.getElementById('hero');if(!h)return;const b=h.getBoundingClientRect(),o=e.clientY<b.top-80||e.clientY>b.bottom+80;h.style.setProperty('--mx',o?0:((e.clientX-b.left)/b.width-.5).toFixed(3));h.style.setProperty('--my',o?0:((e.clientY-b.top)/b.height-.5).toFixed(3))})}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(HEAD[h]&&h!=page)go(h)});
let ALL=[];
function fillF(){const o=(id,l,k)=>{const a=[...new Set(ALL.map(k))].sort();$(id).innerHTML=`<option value="">${l}</option>`+a.map(x=>`<option>${x}</option>`).join('')};o('#fy','All years',r=>r.date.getFullYear());o('#fr','All regions',r=>r.reg);o('#fc','All categories',r=>r.cat)}
function applyF(){const y=$('#fy').value,g=$('#fr').value,c=$('#fc').value;D=ALL.filter(r=>(!y||r.date.getFullYear()==y)&&(!g||r.reg==g)&&(!c||r.cat==c))}
['#fy','#fr','#fc'].forEach(s=>$(s).onchange=()=>{applyF();draw()});
$('#prn').onclick=()=>window.print();
$('#csv').onclick=()=>{if(!D.length)return;const d=derive(),q=c=>'"'+String(c).replace(/"/g,'""')+'"',rows=[['Product','Revenue','Profit','Margin %','Quantity'],...by(d.prods,'s').map(x=>[x.n,x.s.toFixed(2),x.p.toFixed(2),x.m.toFixed(2),x.q])],a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'}));a.download='superstore-products.csv';a.click()};
ALL=[];fillF();applyF();status();go(HEAD[location.hash.slice(1)]?location.hash.slice(1):'dataset');
async function loadSource(k){const c=SRC[k];if(!c)return;loading=true;loadErr='';status();if(page=='dataset')draw();
try{if(k=='default'&&window.DEFAULT_DATA){ingest(DEFAULT_DATA.csv,DEFAULT_DATA.name,'string',k);return}let f=c.file,r=await fetch(f);if(!r.ok&&c.fallback){f=c.fallback;r=await fetch(f)}if(!r.ok)throw Error(f+' was not found ('+r.status+').');ingest(await r.arrayBuffer(),f.split('/').pop(),null,k)}
catch(e){loading=false;loadErr=location.protocol=='file:'?'Browsers block reading data files when the page is opened straight from disk. Run a local server (python3 -m http.server) or use Your own dataset to upload a file.':e.message;status();draw()}}
loadSource('default');
