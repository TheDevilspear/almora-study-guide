'use strict';
const $=id=>document.getElementById(id), base=location.pathname.includes('/docs/')?'../':'', esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const {lessons:L,atlas:A,cards:C,formulas:F,refs:R,extras:E}=D;
const ids='start almora datasets grid learn models stats clearing hubs results atlas limits scripts viva revision sources'.split(' ');
const old={'overview':'start','architecture':'start','detective':'datasets','benchmarks':'models','joint-operations':'hubs','gallery':'atlas','maps':'grid','ledger':'results','workspace':'scripts','glossary':'sources'};
const num=n=>n.toLocaleString('en-US'),link=(i,label)=>'<a class="btn" href="#'+ids[i-1]+'">'+esc(label||L[i-1].name)+'</a>',eLink=j=>'<a class="btn" href="#atlas/'+j+'">'+A[j].tag+'</a>',button=(label,act,on)=>'<button onclick="'+act+'" '+(on===undefined?'':'aria-pressed="'+on+'"')+'>'+esc(label)+'</button>';
const opts=(arr,i)=>arr.map((v,k)=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+esc(v)+'</option>').join('');
const tiles=items=>'<div class="tiles">'+items.map(([a,b,on])=>'<div class="tile '+(on?'chosen':'')+'"><strong>'+esc(a)+'</strong><small>'+esc(b)+'</small></div>').join('')+'</div>';
const table=rows=>'<div class="scroll" tabindex="0" role="region" aria-label="Scrollable data table"><table>'+rows.map((r,i)=>'<tr>'+r.map(c=>!i||r.length===1?'<th colspan="'+(i?rows[0].length:1)+'">'+esc(c)+'</th>':'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</table></div>';
const extra=k=>E[k].replaceAll('href="outputs','href="'+base+'outputs').replaceAll('href="docs','href="'+base+'docs');
const call=(s,w=false)=>'<aside class="'+(w?'warn':'')+'">'+s+'</aside>';
const downloads='<div class="row"><a class="btn" download href="'+base+'docs/PROJECT_VISUAL_STUDY_GUIDE.md">↓ Study notes · Markdown</a><a class="btn" download href="'+base+'docs/evidence.json">↓ Evidence · JSON</a></div>';
let state={done:[],saved:[],known:[],again:[],dark:matchMedia('(prefers-color-scheme:dark)').matches},persist=true;
try{Object.assign(state,JSON.parse(localStorage.getItem('almoraV2')))}catch{persist=false}
const save=()=>{try{localStorage.setItem('almoraV2',JSON.stringify(state))}catch{persist=false}};
function theme(){document.documentElement.classList.toggle('dark',state.dark);$('theme').setAttribute('aria-pressed',state.dark)}
theme();$('theme').onclick=()=>{state.dark=!state.dark;theme();save()};
function menu(on){$('side').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',on)}
$('menu').onclick=()=>menu(!$('side').classList.contains('open'));
$('side').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
let page=1,sub=0;
function nav(){
 $('side').innerHTML='<strong>'+state.done.length+' / 16 topics complete</strong><progress max="16" value="'+state.done.length+'"></progress>'+L.map((l,i)=>({0:'Learn',7:'Plan & compare',12:'Prepare'}[i]?'<small>'+({0:'Learn',7:'Plan & compare',12:'Prepare'}[i])+'</small>':'')+'<a '+(page===i+1?'aria-current="page"':'')+' href="#'+ids[i]+'"><span>'+(state.done.includes(i+1)?'✓':String(i+1).padStart(2,'0'))+'</span>'+esc(l.name)+'</a>').join('');
}
function toggle(k,i){state[k]=state[k].includes(i)?state[k].filter(x=>x!==i):state[k].concat(i);save()}
function done(){toggle('done',page);nav();$('done').textContent=state.done.includes(page)?'✓ Completed':'Mark complete'}
function lesson(){
 const [key,v]=location.hash.slice(1).split('/');
 if(key==='main'&&$('lab')){$('main').focus();return}
 page=Math.max(1,ids.indexOf(old[key]||key)+1);sub=Number.isInteger(+v)&&+v>=0?+v:0;
 const l=L[page-1];
 document.title=l.name+' · Almora Study Guide V2';menu(false);nav();
 $('main').innerHTML='<div class="label">V5.3 &nbsp; / &nbsp; '+String(page).padStart(2,'0')+' &nbsp; '+l.name+'</div><h1>'+l.title+'</h1><p class="lead">'+l.intro+'</p><div id="lab"></div>'+
 (l.pairs.length?'<h2>Explain it aloud</h2>'+l.pairs.map(([q,a,p,b],i)=>'<details id="pair'+i+'"><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p><aside><b>'+esc(p)+'</b><br>'+esc(b)+'</aside></details>').join(''):'')+
 (page!==11&&A.some(e=>e.topic===page)?'<h3>Find the evidence in V5.3</h3><div class="row">'+A.map((e,i)=>e.topic===page?eLink(i):'').join('')+'</div>':'')+
 '<footer>'+(page>1?link(page-1,'← Back'):'')+'<button id="done" onclick="done()">'+(state.done.includes(page)?'✓ Completed':'Mark complete')+'</button>'+link(page%16+1,page===16?'Start again':'Next · '+L[page].name+' →')+'</footer><p class="fine">'+(persist?'Progress stays in this browser on this device.':'Progress is available during this session only.')+' No account needed.</p>';
 labs[page]();$('main').focus({preventScroll:true});scrollTo(0,0);beginner(v);
 if(v?.startsWith('q')&&$('pair'+v.slice(1))){let el=$('pair'+v.slice(1));el.open=true;el.scrollIntoView({block:'center'})}
 if(key==='maps')$('maps').scrollIntoView({block:'center'});
}
function hill(i){
 $('hill').innerHTML='<span class="label">Try it · invented example · equal cost</span><div class="row">'+button('B1 · More biomass','hill(0)',i===0)+button('Model 2 · More exposure','hill(1)',i===1)+'</div>'+
 '<svg viewBox="0 0 600 188" aria-label="Two imaginary hills. West has more tonnes, east has more predicted days." role="img"><path d="M0 105L80 24 109 45 190 12 320 112 395 52 479 25 600 100V188H0" fill="#235950"/><path d="M0 170Q130 -78 332 178L332 188H0" fill="'+(i?'#428377':'#efd18a')+'"/><path d="M230 188Q465 -105 600 155V188" fill="'+(i?'#efd18a':'#428377')+'"/><g fill="#102e29">'+[55,104,151,181,230,370,437,481,535].map((x,k)=>'<path transform="translate('+x+','+[125,84,75,90,128,125,79,76,121][k]+')" d="M0 -34L-12 -10H-7L-17 6H-2V16H2V6H17L7 -10H12Z"/>').join('')+'</g><g font-family="system-ui" font-size="23" font-weight="700" fill="#0b2824" text-anchor="middle"><text x="146" y="167">West · 24 t/yr</text><text x="461" y="167">East · 16 t/yr</text></g></svg><p>West expects one fire-day per year. East expects three.</p><div class="big">'+(i?'Choose east':'Choose west')+'</div><p>'+(i?'East has the higher predicted rate. You accept eight fewer tonnes each year.':'West supplies eight more tonnes each year. Its predicted fire activity is lower.')+'</p><small>One cell fits. Change the objective above. Real plans also account for costs, roads and processing limits.</small>';
}
let minX=Math.min(...G.map(x=>x[0])),maxY=Math.max(...G.map(x=>x[1])),cols=Math.max(...G.map(x=>x[0]))-minX+1,rows=maxY-Math.min(...G.map(x=>x[1]))+1;
const byPos=new Map(G.map(r=>[(r[0]-minX)+cols*(maxY-r[1]),r]));
function map(mask,results=false){
 const last=+($('cell')?.value||171);
 const cells=G.filter(r=>(r[2]&mask)===mask),days=cells.reduce((t,c)=>t+c[3],0);
 const list=results?[[16,'B1'],[32,'Model 2'],[48,'Shared']]:[[0,'All core'],[1,'Tree-dominated'],[2,'Pine belt'],[4,'Accessible pine'],[8,'Dense alternative']];
 $('district').innerHTML='<div class="label">Almora · 500 m grid · north up</div><div class="row">'+list.map(([k,l])=>button(l,'map('+k+','+results+')',mask===k)).join('')+'</div><canvas id="mesh" width="'+cols*6+'" height="'+rows*6+'" aria-label="Grid map of Almora, selected cells in yellow. Use the cell search below for details."></canvas><small>Yellow shows '+list.find(x=>x[0]===mask)[1]+'. Muted squares show other core cells. Select a square to inspect its record.</small>'+
 tiles([[num(cells.length),'of 12,588 cells'],[num(days),'of 5,292 peak fire-days'],[(100*days/5292).toFixed(2)+'%','core exposure reached']])+
 '<label>Look up a core cell by number<input id="cell" type="number" min="1" max="13013" value="171" oninput="inspectCell(+this.value)"></label><div id="record" aria-live="polite"></div>';
 const cv=$('mesh'),ctx=cv.getContext('2d');
 for(const c of G){ctx.fillStyle='#386962';ctx.fillRect((c[0]-minX)*6,(maxY-c[1])*6,5,5)}
 for(const c of cells){ctx.fillStyle='#ffd078';ctx.fillRect((c[0]-minX)*6,(maxY-c[1])*6,5.6,5.6)}
 const original=ctx.getImageData(0,0,cv.width,cv.height);
 window.inspectCell=n=>{
  ctx.putImageData(original,0,0);
  const c=G.find(r=>r[4]===n);
  $('record').innerHTML=c?'<b>ALM_'+String(n).padStart(5,'0')+'</b> · '+(cells.includes(c)?'In selection':'Outside selection')+'<br>'+c[5]+' m elevation · '+c[6]+'° slope · '+c[7]+' m to road<br>'+c[3]+' observed peak fire-days in 2024–26 · '+(c[8]===null?'No Model 2 score':c[8]+' predicted days/year')+'<br><small>Screen uses unrounded values. White ring marks the inspected cell.</small>':'Enter a retained core cell number, such as 171.';
  if(c){ctx.strokeStyle='white';ctx.lineWidth=2;ctx.beginPath();ctx.arc((c[0]-minX)*6+3,(maxY-c[1])*6+3,10,0,7);ctx.stroke()}
 };
 cv.onclick=e=>{const p=cv.getBoundingClientRect(),c=byPos.get(Math.floor((e.clientX-p.left)*cols/p.width)+cols*Math.floor((e.clientY-p.top)*rows/p.height));if(c){$('cell').value=c[4];inspectCell(c[4])}};$('cell').value=last;inspectCell(last);
}
function formula(i){
 $('math').innerHTML='<label>Formula explorer<select onchange="formula(+this.value)">'+opts(F.map(f=>f[0]),i)+'</select></label><p>'+F[i][1]+'</p><aside><b>'+F[i][2]+'</b></aside><p>'+F[i][3]+'</p><details><summary>'+F[i][4]+'</summary>'+F[i][5]+'</details>';
}
function clearing(){
 const cap=+$('cap').value,m=+$('mult').value,r=A[22].rows.find(x=>+x[0]===cap&&+x[1]===m);
 $('clearResult').innerHTML=tiles([[r[2],'selected cells'],[r[3],'patches'],[r[5],'of 1,581 days'],[r[4],'isolated cells']])+'<b>λ ≈ '+(m*0.1420504).toFixed(5)+'</b> per shared edge · solver gap '+r[6]+'. <p class="fine">Table 5.17 · Model 2, Medium clearing only. Each setting loads a saved plan. No routes or plant constraints here.</p>';
}
function hub(i){
 const rows=i===0?A[24].rows:[A[25].rows[0],...A[25].rows.slice(2+(i-1)*6,7+(i-1)*6)];
 const a=rows[1],b=rows[3];
 $('scenario').innerHTML='<div class="row">'+['7 small · 10%','3 hubs · 10%','5 hubs · 15%','7 hubs · 20%'].map((x,k)=>button(x,'hub('+k+')',k===i)).join('')+tiles([[num([630,6000,10000,14000][i]),'t/year intake limit'],['+'+(b[4]-a[4]),'observed days vs B1'],['+'+(b[3]-a[3]).toFixed(2),'km mean haul vs B1']])+table(rows)+'<small>Saved scenarios · '+(i?'2,000 t/year per regional hub':'90 t/year per small unit')+'. Days count peak cell-days across 2024–26. Core uses 5,292 days. Spend and intake use the scenario budget and capacity. Gap measures solver uncertainty.</small>';
}
function atlas(i){
 const e=A[i]||A[0];$('lab').innerHTML='<label>Choose any of 36 tables and 11 figures<select id="pick" onchange="location.hash=\'atlas/\'+this.value">'+opts(A.map(t=>t.tag+' · '+t.title),i)+'</select></label><div class="row">'+eLink(0)+eLink(36)+eLink(43)+eLink(46)+'</div><article><span class="label">'+e.tag+'</span><h3>'+esc(e.title)+'</h3>'+(e.src?'<a href="'+base+e.src+'" target="_blank"><img src="'+base+e.src+'" alt="'+esc(e.title)+'"></a><small>Open image for full size</small>':table(e.rows))+'<p class="fine">'+esc(e.unit)+'</p><details><summary>'+esc(e.q)+'</summary>'+esc(e.a)+'</details></article><div class="row">'+eLink((i+46)%47)+link(e.topic,'Study this concept')+eLink((i+1)%47)+'</div>'+downloads;
}
let deck=[],pos=0;
function refresh(index){
 deck=C.map((_,j)=>j).filter(j=>(!+$('topic').value||C[j][0]===+$('topic').value)&&(!$('kind').value||C[j][1]===$('kind').value)&&(!$('status').value||($('status').value==='new'?!state.known.includes(j):state[$('status').value].includes(j))));
 pos=Math.max(deck.indexOf(index),0);card();
}
function shuffle(){
 for(let k=deck.length-1;k>0;k--){const n=Math.floor(Math.random()*(k+1));[deck[n],deck[k]]=[deck[k],deck[n]]}
 pos=0;card()
}
function advance(n){pos=(pos+deck.length+n)%deck.length;card()}
function mark(k){
 const id=deck[pos],next=deck[(pos+1)%deck.length];
 for(const key of ['known','again'])state[key]=state[key].filter(x=>x!==id);
 state[k].push(id);save();if($('status').value)refresh(next);else advance(1)
}
function star(){toggle('saved',deck[pos]);$('star').textContent=state.saved.includes(deck[pos])?'★ Saved':'☆ Save';if($('status').value==='saved')refresh()}
function card(){
 $('progress').innerHTML='<b>'+state.known.length+' of 180 confident</b> · '+state.again.length+' to retry · '+state.saved.length+' saved<progress max="180" value="'+state.known.length+'"></progress>';
 const j=deck[pos],c=C[j];
 $('question').innerHTML=c?'<div class="label">'+(pos+1)+' / '+deck.length+' · '+L[c[0]-1].name+' · '+c[1]+'</div><h2>'+esc(c[2])+'</h2><div class="row"><button class="go" onclick="this.hidden=true;$(\'answer\').hidden=false;$(\'answer\').focus()">Reveal answer</button><button id="star" onclick="star()">'+(state.saved.includes(j)?'★ Saved':'☆ Save')+'</button>'+(c.length>6?eLink(c[6]):link(c[0],'Review topic'))+'</div><div id="answer" tabindex="-1" hidden><p>'+esc(c[3])+'</p><aside><strong>'+esc(c[4])+'</strong><br>'+esc(c[5])+'</aside><div class="row">'+button('Try again',"mark('again')")+button('Confident ✓',"mark('known')")+'</div></div><div class="row">'+button('← Previous','advance(-1)')+button('Shuffle','shuffle()')+button('Next →','advance(1)')+'</div>':'No cards match. Try another topic or switch to all cards.';
}
function practice(){
 $('lab').innerHTML='<div class="tiles"><label>Topic<select id="topic" onchange="refresh()"><option value="0">All topics</option>'+L.map((l,i)=>C.some(c=>c[0]===i+1)?'<option value="'+(i+1)+'">'+esc(l.name)+'</option>':'').join('')+'</select></label><label>Difficulty & type<select id="kind" onchange="refresh()"><option value="">All levels</option><option>Basics</option><option>Follow-up</option><option>Evidence</option><option>Formula</option></select></label><label>Review<select id="status" onchange="refresh()"><option value="">All cards</option><option value="new">Still learning</option><option value="saved">Saved</option><option value="again">Retry</option><option value="known">Confident</option></select></label></div><div id="progress"></div><article id="question" aria-live="polite"></article>';
 refresh(sub)
}
function showRef(i){
 const r=R[i];return '<p><b>['+(i+1)+']</b> '+esc(r[0])+' '+r[1].map(u=>'<a target="_blank" rel="noopener" href="'+esc(u)+'">Open source ↗</a>').join(' ')+'</p>'
}
function lab(s){$('lab').innerHTML=s}
const math='<div id="math" class="box"></div>';
const labs={
 1(){lab('<div class="hero" id="hill"></div><h2>Why the names differ</h2>'+table([['Question','Compare','What changes'],['Can we predict exposure?','Model 1a → 1b → 2','Add moisture, then earlier fires'],['What should we collect?','B1 vs Model 2 plan','Prioritise tonnes or predicted exposure under the same limits'],['Where should we start with a fixed area?','Equal-area rankings','Take the same number of cells from each list']])+call('<b>Viva opening</b> · We examined where collecting pine needles could reach places with recurring fire activity. Access left only 1,581 of 5,292 observed peak fire-days within reach. The five-hub exposure plan reached 70 more days than the supply plan, with a longer haul and an uncertain advantage. We did not measure prevention.')+'<div class="row">'+link(4,'Explore the district')+link(10,'Compare real plans')+link(14,'Try 180 questions')+'</div>');hill(0)},
 2(){lab(tiles([['Observed','Satellite detections and mapped cover'],['Estimated','Annual supply from cover and a yield proxy'],['Assumed','Plant capacity and collection cost weights']])+'<article><span class="label">Evidence check · §1.2</span><h2>About 3,830 tonnes</h2><p>For existing units across Uttarakhand in the 2024 forest-fire season. This seasonal quantity cannot tell us the share collected or the recoverable mass in Almora.</p>'+showRef(32)+'</article>'+call('Keep three things separate in your answer. A statewide collection total is historical evidence. The seven-unit announcement is a proposal. Both plant sizes in our analysis are assumptions.',true))},
 3(){lab(extra('datasets')+math);formula(1)},
 4(){lab('<article id="district"></article>'+call('The first four selections narrow the same population. The dense alternative starts again from the core using a separate tree-probability test.')+'<h2 id="maps">Open the field maps</h2>'+extra('maps'));map(4)},
 5(){lab('<article><span class="label">Try a tiny training example</span><h3>How many days do you expect?</h3><p>A made-up group of three similar cells had 0, 1 and 5 peak fire-days over two years. Estimate the annual rate per cell using their average.</p><div class="row">'+[1,2,3].map(n=>button(n+' / year',"$('guess').textContent='"+(n===1?'Yes. Six days divided by three cells and two years gives one. This is a simple average, before boosting.':'Try dividing by both the three cells and the two years.')+"'")).join('')+'</div><p id="guess" aria-live="polite"></p></article>'+math);formula(2)},
 6(){lab('<article><span class="label">Build a feature set</span><div id="models"></div></article>'+call('A prediction tells us how much activity to expect. An objective tells the planner what to maximise. A constraint tells the planner what is allowed.')+table(A[13].rows)+'<small>Table 5.8 · '+A[13].unit+'</small>');model(0)},
 7(){lab('<h2>One question per check</h2>'+table([['Check','Question'],['Chronological holdout','Will it work in later years?'],['Spatial cross-validation','Does it transfer across locations?'],['Spearman ρ','Does the overall order agree?'],['ROC-AUC','Can we rank a cell with detections above one without?'],['Calibration','Do predicted totals match observations?'],['Block bootstrap','How sensitive is a difference to which areas are represented?']])+math+call('For Model 2 minus 1b in Accessible Pine, the AUC gain was 0.0054. Its paired 95% interval was −0.0052 to 0.0162. These values concern ranking. A solver gap concerns optimisation. A field trial would concern actual intervention effects.'));formula(3)},
 8(){lab('<article><span class="label">Clearing only · saved scenarios</span><div class="tiles"><label>Budget share<select id="cap" onchange="clearing()"><option value="10">10%</option><option selected value="20">20%</option></select></label><label>Edge multiplier m<select id="mult" onchange="clearing()"><option>0</option><option>0.05</option><option>0.15</option><option>0.30</option><option>0.50</option></select></label></div><div id="clearResult" aria-live="polite"></div></article>'+math+'<h2>Where the solver lost 21 days</h2>'+table(A[32].rows)+call('Compare the two exclusive groups. Greedy took 99 cells that covered 74 days. The knapsack chose 128 cheaper alternatives that covered 53. The solver did its job on predictions. The predictions missed the realised difference.',true));clearing();formula(10)},
 9(){lab('<article><span class="label">Follow the load</span><h3>Forest floor → road node → plant</h3><p>Clearing pays for slope and road access. Haul pays for driving after the load reaches a network node. The plant cannot accept more than its intake limit.</p><label>Illustration · assumed pine fraction <input id="pine" type="range" min="40" max="80" step="20" value="60" oninput="yieldExample()"></label><p id="mass" aria-live="polite"></p><small>Example with 80% tree cover. The underlying yield is a proxy. The slider does not reroute trucks.</small></article>'+math+'<h2>Compare plant scenarios</h2><div id="scenario"></div>');yieldExample();formula(11);hub(2)},
 10(){lab('<div id="scenario"></div>'+call('<b>Original five-hub comparison only</b> · 286 − 216 = 70 days. Paired 95% spatial interval −21.1 to +163.0 days. A reversal remains possible. Mean haul more than doubles and spend rises from 79.25% to 99.84% of budget.',true)+'<h2>Five hubs · inspect the overlap</h2><article id="district"></article>'+table([['Selection','Cells','Days of 1,581 eligible'],['B1 only',325,144],['Both',117,72],['Model 2 only',345,214]])+'<h2>Add a preference for shared sides</h2>'+table(A[27].rows)+table(A[28].rows)+call('The exploratory route survey candidate has 483 cells, 89 patches and 293 recorded days at m = 0.30. The 480-day example is clearing alone at a different budget. Neither count measures prevented fires.'));hub(2);map(32,true)},
 11(){atlas(sub<47?sub:0)},
 12(){lab('<article><img alt="'+esc(A[45].title)+'" src="'+base+A[45].src+'"><p>'+A[45].title+'</p>'+table(A[29].rows)+'<small>North focuses on the top fifth around ALM_12408. West focuses on cells outside the top 40% around ALM_07220. Both use ranks across Tree-Dominated Land and windows extending 2.5 km in each axis direction.</small></article>'+call('In the western focus, 23 cells had both access and detections. Another 21 had access only, 21 had detections only and 18 had neither. Count each square once.')+'<h2>Would a fairer cost penalty change the story?</h2><p>The original relative penalty was about 53 times larger for B1. Appendix A sets both to 0.00001 of mean benefit. After refining assignments at the original sites, B1 still has shorter haul, 8.02 km against 17.85 km. The paired interval belongs to the original plans only.</p>')},
 13(){lab('<h2>Reproduce the accessible ceiling</h2><p>Run this read-only Python example from the extracted study folder. csv.DictReader makes a dictionary for each row. The filter keeps only eligible rows. The sum adds their observed peak counts.</p><pre>import csv\n\npath = "outputs/stage2/almora_stage2_risk_scores.csv"\nwith open(path, newline="") as source:\n    rows = list(csv.DictReader(source))\n\neligible = [r for r in rows if r["is_acc_pine_primary"] == "True"]\ndef days(group):\n    return sum(int(float(r["peak_fire_days_24_26"])) for r in group)\n\nassert len(rows) == 12588 and len(eligible) == 3967\nprint(days(eligible), days(rows))  # 1581 5292</pre>'+call('In stage2b_risk_model.py follow chronological_training → features → fit_model → predict. In stage4a_milp_core.py compare greedy with solve_milp, then inspect contiguity_metrics. In the hub assignments group by method and cell_id for coverage, and by method and hub_id for mass.')+'<h2>Script and output directory</h2><p>Script names describe the research workspace. The links below open saved public evidence. Earlier stage summaries retain their original labels.</p>'+extra('workspace'))},
 14:practice,
 15(){lab('<article><span class="label">60-second answer</span><p>We wanted to see whether collecting pine needles for fuel could also reach fire-prone hillsides. We joined terrain, vegetation, roads and satellite detections on a 500 m grid. We trained on earlier years and checked later fire-days. Only about three in ten recorded core fire-days were in accessible pine. Both five-hub plans nearly filled their plants. Targeting exposure reached 286 days against 216 for supply, with longer journeys. Spatial uncertainty includes a reversal. I would test routes, yield and ecological effects with a pilot before making prevention claims.</p></article>'+tiles([['2019–23','Baseline · evaluate 2024–26'],['3,967','eligible of 12,588 core cells'],['1,581','eligible of 5,292 core days'],['513','of 1,581 days in top 794'],['494 vs 473','greedy vs knapsack, 20% Medium'],['216 vs 286','B1 vs Model 2, five hubs']])+math+downloads+link(14,'Start a viva round'));formula(sub<F.length?sub:0)},
 16(){lab('<h2>Glossary</h2>'+extra('glossary')+'<h2>V5.3 bibliography</h2>'+R.map((_,i)=>showRef(i)).join('')+downloads)}
};
function model(i){
 $('models').innerHTML='<div class="row">'+['Model 1a','Model 1b','Model 2'].map((x,k)=>button(x,'model('+k+')',i===k)).join('')+'</div><b>Terrain + road distance + canopy + built and shrub features</b>'+(i?'<aside>+ winter NDMI</aside>':'')+(i===2?'<aside>+ earlier fire-day rate, active years and summed peak fire radiative power</aside>':'')+'<p>Each model predicts annual peak fire-days per cell. B1 uses estimated biomass instead.</p>';
}
function yieldExample(){const f=+$('pine').value/100;$('mass').textContent='25 ha × 1.62 t/ha/year × '+f.toFixed(2)+' × 0.80 = '+(25*1.62*f*.8).toFixed(2)+' t/year'}
let index=[];
L.forEach((l,i)=>{index.push([ids[i],l.name,l.title+' '+l.intro]);l.pairs.forEach(([q,a,p,b],j)=>index.push([ids[i]+'/q'+j,q,a+' '+p+' '+b]))});
A.forEach((e,i)=>index.push(['atlas/'+i,e.tag+' · '+e.title,e.unit+' '+e.q+' '+e.a]));
F.forEach((f,i)=>index.push(['revision/'+i,f[0],f.slice(1).join(' ')]));
R.forEach(([r],i)=>index.push(['sources','Reference ['+(i+1)+']',r]));
for(const k of ['glossary','datasets','workspace']){const tmp=document.createElement('div');tmp.innerHTML=E[k];tmp.querySelectorAll('tr').forEach(t=>index.push([k==='workspace'?'scripts':k==='glossary'?'sources':'datasets',t.cells[0].textContent,[...t.cells].slice(1).map(c=>c.textContent).join(' ')]))}
function find(){
 const q=$('query').value.toLowerCase().trim();$('matches').innerHTML=index.filter(([,t,d])=>(t+' '+d).toLowerCase().includes(q)).slice(0,45).map(([u,t,d])=>'<a href="#'+u+'">'+esc(t)+'<br><small>'+esc(d.slice(0,155))+'</small></a>').join('')||'No matches. Try a shorter word.';
}
$('search').onclick=()=>{$('finder').showModal();$('query').focus();find()};
$('query').oninput=find;$('close').onclick=()=>$('finder').close();$('matches').onclick=()=>$('finder').close();
function screenDemo(){
 const d=+$('dist').value,s=+$('angle').value;
 const r=A[12].rows.find(z=>+z[0]===d&&+z[1]===s);
 $('screenStats').innerHTML=tiles([[num(+r[2]),'of 7,225 pine cells'],[num(+r[3]),'of 3,493 pine fire-days'],[r[4]+'×','core days per cell']])+(d===500&&s===30?'This is the main screen used for planning.':'Sensitivity example only. The map above keeps the original access definition.');
}
function areaDemo(){
 const r=A[16].rows[1+Number($('quota').value)],n=Math.ceil(3967*r[0]/100);
 $('areaStats').innerHTML='<h3>'+n+' of 3,967 eligible cells</h3>'+A[16].rows[0].slice(1).map((k,i)=>'<div><b>'+k+' · '+r[i+1]+'</b><progress aria-label="'+k+'" value="'+parseFloat(r[i+1])+'" max="100"></progress></div>').join('')+'<small>Share of 1,581 observed peak days. Random gives the uniform expectation. Biomass uses tree cover only. For tied biomass and fire-history scores we average over possible selections at the cutoff. Continuous scores and the oracle use ascending cell ID for ties.</small>';
}
function sensitivity(i){
 const t=A[26].rows;
 $('sensitivity').innerHTML='<div class="row">'+[0,1,2,3,4].map(j=>button(t[1+3*j][0],'sensitivity('+j+')',i===j)).join('')+'</div>'+table([t[0],...t.slice(2+3*i,4+3*i)])+'<small>Table 5.21 · Five hubs, 15% budget, 10,000 t/year. Baseline pine fraction 0.60 and haul weight 0.40. Change one input at a time. Days count observed exposure and core uses 5,292 days.</small>';
}
function stepThrough(){
 const i=+$('exampleStep').value;
 const descriptions=[
 ['Read the master table','Use the unique ID as a key. Coordinates and grid geometry tell us where the measurements belong. A single column such as elevation cannot identify a place.'],
 ['Check eligibility','Require core area, the primary tree and crop test, pine elevation and both access limits. Passing these thresholds identifies a candidate. No crew has been assigned yet.'],
 ['Read the forecast','A saved annual prediction is a decimal expectation. Compare three times that rate with the recorded three-season count. An individual prediction can miss badly even if the overall order helps.'],
 ['Join to hub assignments','Filter by method first. Multiple delivery rows can represent one cell. Sum their tonnes but use one observed count per selected ID. An eligible cell can be absent from both plans.']
 ];
 const c=G.find(z=>z[4]===171);
 $('example').innerHTML='<b>'+descriptions[i][0]+'</b><p>'+descriptions[i][1]+'</p>'+call(['ALM_00171 · '+c[5]+' m elevation',c[6]+'° slope · '+c[7]+' m to road · '+(c[2]&4?'eligible':'excluded'),c[8]+' days/year × 3 ≈ '+(3*c[8]).toFixed(3)+' expected vs '+c[3]+' observed days','Original five hubs · B1 '+(c[2]&16?'selected':'skipped')+' · Model 2 '+(c[2]&32?'selected':'skipped')][i]);
}
function extend(n,fn){const prev=labs[n];labs[n]=()=>{prev();fn()}}
extend(4,()=>{
 $('district').insertAdjacentHTML('afterend','<article><span class="label">Table 5.7 · Try a different access rule</span><div class="tiles"><label>Road limit (m)<select id="dist" onchange="screenDemo()"><option>250</option><option selected>500</option><option>1000</option></select></label><label>Slope limit (degrees)<select id="angle" onchange="screenDemo()"><option>20</option><option>25</option><option selected>30</option></select></label></div><div id="screenStats" aria-live="polite"></div></article>');screenDemo()
});
extend(6,()=>{
 $('lab').insertAdjacentHTML('beforeend','<h2>Which comparison is fair?</h2>'+table([['Comparator','How to describe it'],['History alone','Rank by the earlier annual peak fire-day rate.'],['Terrain alone','A regularised Poisson regression uses elevation, centred squared elevation, slope and the fraction facing south.'],['Models 1a and 1b','Fit on 2019–23 outcomes. Environmental composites overlap the training period, so historical checks are retrospective.'],['Model 2','Use 2019–20 fire history for the 2021–23 response. Give the frozen model five years of history for later evaluation.'],['Other model families','The Poisson GLM uses regularisation 0.01. The random forest uses 200 trees, depth 8 and leaves containing at least 20 cells.']])+call('Fitting used 10,015 Tree-Dominated Land cells. We evaluate the same scores in narrower domains. Biophysical and history-based fits span different response years, which also matters when interpreting a small difference.'))
});
extend(7,()=>{$('lab').insertAdjacentHTML('beforeend','<h2>Read two apparently conflicting results</h2><p>For Model 1b on Tree-Dominated Land, shuffling winter NDMI lowered rank correlation by 0.0926 on average across ten permutations. Adding NDMI during fitting improved correlation by only 0.0042. The tests ask different questions. Shuffling breaks an existing rule. A new fit can choose another vegetation feature.</p><p>On Accessible Pine, Model 2’s historical pooled rank correlation was 0.2346 with random folds and 0.2163 with spatial folds. Grouping nearby cells makes the test harder here. A fire can still cross tile boundaries.</p>')});
extend(9,()=>{$('lab').insertAdjacentHTML('beforeend','<h2>How much do assumptions matter?</h2><article id="sensitivity"></article>');sensitivity(0)});
extend(10,()=>{$('lab').insertAdjacentHTML('beforeend','<h2>Now hold area fixed</h2><article><label>Table 5.11 · Area quota<select id="quota" onchange="areaDemo()">'+opts(A[16].rows.slice(1).map(x=>x[0]+'%'),3)+'</select></label><div id="areaStats" aria-live="polite"></div></article>');areaDemo()});
extend(13,()=>{$('lab').insertAdjacentHTML('afterbegin','<article><label>Follow ALM_00171<select id="exampleStep" onchange="stepThrough()">'+opts(['1 · Stage 1 master','2 · Access test','3 · Stage 2 scores','4 · Stage 4B assignments'],0)+'</select></label><div id="example" aria-live="polite"></div></article>');stepThrough()});

// The same examples and definitions also ship in the Markdown notes.
const {topics,terms}=D.beginner;
const fields=topics[3].flat().find(p=>p.fields).fields;
function fieldList(query=''){
 const rows=fields.slice(1).filter(r=>r.join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 $('fieldCount').textContent=rows.length+' of '+(fields.length-1)+' fields · ALM_00171';
 $('fieldRows').innerHTML=rows.map(([k,v,u,s,d])=>'<div class="field"><code>'+esc(k)+'</code><div><strong>'+esc(v)+'</strong> · '+esc(u)+'<br><small>'+esc(s)+'</small><br>'+esc(d)+'</div></div>').join('')||'<p>Try a shorter name, such as road.</p>';
}
function reflectance(){
 const red=+$('redBand').value/100,nir=+$('nirBand').value/100,swir=+$('swirBand').value/100;
 for(const [k,v] of Object.entries({redBand:red,nirBand:nir,swirBand:swir}))$(k+'Value').textContent=v.toFixed(2);
 $('bandsOut').innerHTML=tiles([[( (nir-red)/(nir+red)).toFixed(2),'NDVI · greenness'],[((nir-swir)/(nir+swir)).toFixed(2),'NDMI · moisture']]);
 $('bounce').setAttribute('stroke-width',2+nir*12);
}
function optics(){
 return `<div class="optics"><svg viewBox="0 0 360 174" role="img" aria-label="Sunlight hits leaves. A satellite measures reflected near-infrared light. The arrow widens with reflectance.">
 <defs><marker id="tip" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse"><path fill="#ffcd65" d="M0 0L10 5L0 10Z"/></marker></defs>
 <rect width="360" height="174" rx="14" fill="#153f40"/><circle cx="49" cy="32" r="17" fill="#ffcd65"/>
 <path d="M72 46L163 120" stroke="#ffcd65" stroke-width="6" marker-end="url(#tip)"/>
 <path id="bounce" d="M197 120L281 49" stroke="#ffcd65" marker-end="url(#tip)"/>
 <g transform="translate(305 30) rotate(28)" fill="#85bdd6" stroke="white"><rect x="-34" y="-7" width="68" height="14"/><rect x="-9" y="-13" width="18" height="26" fill="#f9eaca"/></g>
 <path fill="#89d69b" d="M180 145Q144 150 139 123Q174 122 180 145Q186 122 221 123Q216 150 180 145"/>
 <g fill="white" font-size="13" text-anchor="middle"><text x="50" y="83">Sunlight</text><text x="291" y="91">Reflected NIR</text><text x="180" y="164">Leaf canopy</text></g></svg>
 <h3>Change the reflected fraction</h3><p>Increase SWIR alone. Which index falls? Watch the two values below.</p>`+
 [['redBand','Red · B4',20],['nirBand','NIR · B8',60],['swirBand','SWIR · B11',40]].map(([id,name,v])=>`<label>${name} <output id="${id}Value"></output><input type="range" min="1" max="100" id="${id}" value="${v}" oninput="reflectance()"></label>`).join('')+
 '<div id="bandsOut" aria-live="polite"></div><small>Only NDMI falls. SWIR appears in its formula, while NDVI uses red and NIR.</small></div>';
}
function partHTML(p){
 if(typeof p==='string')return '<p>'+esc(p)+'</p>';
 if(Array.isArray(p)){
  if(page!==10)return table(p);
  return table(p.slice(0,-1))+'<details><summary>Reveal the 2024–26 observations</summary>'+table([p[0],p.at(-1)])+'<p>'+esc(topics[10][0][3])+'</p></details>';
 }
 if(p.code)return '<pre tabindex="0"><code>'+esc(p.code)+'</code></pre>';
 if(p.fields)return '<label>Find a field by name, source or meaning<input type="search" id="fieldQuery" placeholder="Try slope or FIRMS" oninput="fieldList(this.value)"></label><small id="fieldCount" aria-live="polite"></small><div id="fieldRows"></div>';
 if(p.pixels)return '<div class="pixels">'+p.pixels.flat().map(v=>'<span style="background:rgba(23,158,105,'+Math.min(+v*.75,.6)+')">'+v+'</span>').join('')+'</div>';
}
function beginner(v){
 const blocks=topics[page]||[], words=terms[page];
 const local=words?'<details class="terms"><summary>Words in this lesson · '+words.map(r=>esc(r[0])).join(' / ')+'</summary>'+words.map(([k,d])=>'<p><strong>'+esc(k)+'</strong> · '+esc(d)+'</p>').join('')+'</details>':'';
 $('lab').insertAdjacentHTML('beforebegin',local+blocks.map(([title,...parts],i)=>{
  let html=parts.map((p,j)=>page===10&&j===2?'':partHTML(p)).join('');
  if(page===3&&i===0)html+=optics();
  if(page===1)html+='<div class="row">'+link(3,'Explore the data')+link(5,'Learn the maths')+link(10,'Compare both squares')+'</div>';
  return '<details class="primer" id="primer'+i+'" '+(i===0&&[1,3,5,10].includes(page)?'open':'')+'><summary>'+esc(title)+'</summary>'+html+'</details>';
 }).join(''));
 if(page===3){fieldList();reflectance()}
 if(v?.startsWith('intro')){
  const target=$('primer'+Number(v.slice(5)));
  if(target){target.open=true;target.scrollIntoView()}
 }
 if(page===3&&v?.startsWith('field-')){
  $('primer2').open=true;$('fieldQuery').value=v.slice(6);fieldList(v.slice(6));$('primer2').scrollIntoView();
 }
}
for(const [n,blocks] of Object.entries(topics))blocks.forEach(([t,...ps],i)=>index.push([ids[n-1]+'/intro'+i,t,ps.filter(p=>typeof p==='string').join(' ')]));
for(const [k,,unit,source,desc] of fields.slice(1))index.unshift(['datasets/field-'+k,k,source+' · '+unit+' · '+desc]);

addEventListener('hashchange',lesson);lesson();
