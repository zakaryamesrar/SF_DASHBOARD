/* ---- block from index.html line 270 ---- */
{
/* ============================================================================
   Short Friend Agency — gestionale (frontend demo)
   [1] utilità  [2] dati mock  [3] store locale  [4] logica (ranking, guadagni)
   [5] api: unico punto che modifica i dati → nello step backend diventa fetch()
   [6] componenti e grafici  [7] viste  [8] render, transizioni, eventi
   ========================================================================== */

/* [1] utilità */
const T0=new Date();T0.setHours(12,0,0,0);
const iso=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
const d=o=>{const x=new Date(T0);x.setDate(x.getDate()+o);return iso(x)};
const P=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c,12)};
const days=(a,b)=>Math.round((P(b)-P(a))/864e5);
const addD=(s,n)=>{const x=P(s);x.setDate(x.getDate()+n);return iso(x)};
const fD=s=>P(s).toLocaleDateString('it-IT',{day:'numeric',month:'short',year:'numeric'});
const fDs=s=>P(s).toLocaleDateString('it-IT',{day:'numeric',month:'short'});
const eur=n=>new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:Number.isInteger(+(+n).toFixed(2))?0:2,minimumFractionDigits:0}).format(n||0);
const num=n=>new Intl.NumberFormat('it-IT').format(Math.round(n||0));
const cmp=n=>new Intl.NumberFormat('it-IT',{notation:'compact',maximumFractionDigits:1}).format(n||0);
const pct=n=>(n*100).toLocaleString('it-IT',{maximumFractionDigits:1})+'%';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const rng=seed=>()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let SEQ=0;const uid=p=>p+Date.now().toString(36).slice(-5)+(++SEQ);
const nowT=()=>new Date().toTimeString().slice(0,5);
const HUES=['#943af2','#0b0a10','#6c3ad6','#c04fd8','#3d2a6e','#a678ff','#5a16c0','#7d4fb8','#24113f','#b05cf0','#4b3a8c','#8a2fe8','#2f2445','#9b6bff'];

/* [2] dati mock */
function seed(){
  const r=rng(41);
  const creators=[['cr1','Giulia Rinaldi','giuliarinaldi',null],['cr2','Matteo Conti','matteo.conti',null],['cr3','Aisha Bello','aishabello',null],['cr4','Tommaso Greco','tommygreco',null],['cr5','Chiara Fontana','chiarafontana',null],
    ['cr6','Leo Marino','leomarino','cr5'],['cr7','Nina Valli','ninavalli','cr5'],['cr8','Pietro Gallo','pietrogallo','cr5'],['cr9','Sara Pozzi','sarapozzi','cr5'],['cr10','Omar Haddad','omarhaddad','cr5'],
    ['cr11','Bea Sorrentino','beasorrentino','cr3'],['cr12','Ivan Costa','ivancosta','cr3'],['cr13','Lia Ferro','liaferro',null],['cr14','Dario Fumagalli','dariofuma',null]]
    .map(([id,name,handle,by],i)=>({id,name,handle,by,joined:d(-220+i*11),color:HUES[i%HUES.length]}));
  const buyers=[{id:'b1',name:'Focus',org:'Management Focus',contact:'Andrea Russo'},{id:'b2',name:'Enzo Drama',org:'Drama Records',contact:'Federica Lodi'},{id:'b3',name:'David',org:'David · indipendente',contact:'David'}];
  const campaigns=[
    {id:'focus2',artist:'Focus',kind:'Rapper',song:'Ultimo giro',lyric:'ultimo giro e poi sparisco',buyer:'b1',pkg:'Scale',price:4900,start:d(-18),end:d(12),target:3000000,orgN:38,saves:5200,c:'#943af2'},
    {id:'enzo',artist:'Enzo Drama',kind:'Artista',song:'Lacrime d\'oro',lyric:'piango lacrime d\'oro',buyer:'b2',pkg:'Growth',price:2900,start:d(-12),end:d(18),target:1500000,orgN:21,saves:2300,c:'#0b0a10'},
    {id:'david',artist:'David',kind:'Cantautore',song:'Mare d\'inverno',lyric:'mare d\'inverno dentro me',buyer:'b3',pkg:'Lancio',price:1900,start:d(-7),end:d(23),target:1000000,orgN:9,saves:640,c:'#6c3ad6'},
    {id:'focus1',artist:'Focus',kind:'Rapper',song:'Strade',lyric:'queste strade non dormono',buyer:'b1',pkg:'Growth',price:2900,start:d(-75),end:d(-45),target:1500000,orgN:55,saves:6100,c:'#3d2a6e'}];
  const plan=[['cr1','focus2',10],['cr1','enzo',1],['cr1','focus1',4],['cr2','enzo',4],['cr2','focus2',1],['cr2','focus1',3],['cr3','david',3],['cr3','focus2',1],['cr4','focus2',2],['cr4','enzo',2],['cr4','david',2],['cr4','focus1',1],
    ['cr5','focus2',2],['cr5','enzo',1],['cr6','focus2',1],['cr7','enzo',1],['cr8','david',1],['cr9','focus2',1],['cr10','enzo',2],['cr11','david',1],['cr13','focus1',5],['cr13','focus2',1],['cr14','enzo',2],['cr14','david',1]];
  const videos=[];let n=0;
  const asOf=k=>k.end<d(0)?k.end:d(0);
  plan.forEach(([cr,kid,cnt])=>{const k=campaigns.find(x=>x.id===kid);const span=Math.max(1,days(k.start,asOf(k)));
    for(let i=0;i<cnt;i++){n++;const id='v'+n;let views=Math.round(2400*Math.exp(r()*5.4));if(kid==='david')views=Math.round(views*.55);
      videos.push({id,campaign:kid,creator:cr,url:`https://www.tiktok.com/@${creators.find(c=>c.id===cr).handle}/video/75${String(hash(id)).padStart(10,'0').slice(0,10)}`,posted:addD(k.start,Math.floor(r()*span)),status:'Verificato',m:metrics(id,views)})}});
  videos.find(v=>v.creator==='cr1'&&v.campaign==='focus2').m=metrics('viral',1120000);
  videos.find(v=>v.creator==='cr4'&&v.campaign==='enzo').m=metrics('v4b',8600);
  [['cr2','enzo'],['cr3','david'],['cr9','focus2']].forEach(([cr,kid])=>{n++;videos.push({id:'v'+n,campaign:kid,creator:cr,url:`https://www.tiktok.com/@${creators.find(c=>c.id===cr).handle}/video/75${String(hash('p'+n)).slice(0,10)}`,posted:d(0),status:'In verifica',m:metrics('',0)})});
  n++;videos.push({id:'v'+n,campaign:'enzo',creator:'cr14',url:'https://www.tiktok.com/@dariofuma/photo/7512',posted:d(-2),status:'Non valido',m:metrics('',0)});
  const POOL=['vale','marti','gio','fede','luca','sofi','ale','bea','nico','teo','gaia','ricky','ludo','mirko','anna','pao','ste','chiara'];
  const TYPES=['Lip sync','Dance','Trend','Edit','Cover','Storytime','POV'];
  const organic=[];campaigns.forEach(k=>{const span=Math.max(1,days(k.start,asOf(k)));for(let i=0;i<k.orgN;i++){const t=Math.floor(span*Math.sqrt(r()));const h=POOL[Math.floor(r()*POOL.length)]+'.'+POOL[Math.floor(r()*POOL.length)]+Math.floor(r()*99);
    organic.push({id:'o'+k.id+i,campaign:k.id,handle:h,type:TYPES[Math.floor(r()*TYPES.length)],views:Math.round(300*Math.exp(r()*6)),posted:addD(k.start,t)})}});
  const TPL=['come si chiama la canzone?','nome della canzone pls','che canzone è??','song?','titolo della canzone??','qualcuno sa che canzone è','shazam non la trova, come si chiama','{a} non sbaglia un colpo','aspettavo {a} su un pezzo così','{a} è tornato fortissimo','da quando ascolto {a} non torno indietro','"{l}" mi ha distrutto','"{l}" in loop da stamattina','il ritornello mi è entrato in testa','il testo è troppo vero','già in playlist',"l'ho cercata subito su spotify",'quando esce intera?','la sto ascoltando a ripetizione','aggiunta alla playlist della palestra','@marta_ ascolta questa','@luca.v questa è per noi','@giorgia ti ricorda qualcuno?','ahahah troppo vera','che outfit','primo','ma dove sei?','video bellissimo','la luce in questo video'];
  const comments=[];campaigns.forEach(k=>{const vs=videos.filter(v=>v.campaign===k.id&&v.status==='Verificato');const N=k.id==='david'?18:k.id==='enzo'?30:42;
    for(let i=0;i<N;i++){const v=vs[Math.floor(r()*vs.length)];comments.push({id:'m'+k.id+i,campaign:k.id,video:v.id,user:POOL[Math.floor(r()*POOL.length)]+'_'+Math.floor(r()*900+100),text:TPL[Math.floor(r()*TPL.length)].replace('{a}',k.artist).replace('{l}',k.lyric),likes:Math.round(Math.exp(r()*6.5)),date:addD(v.posted,Math.floor(r()*Math.max(1,days(v.posted,asOf(k))))),star:false})}});
  const db={rules:{...DEF},creators,buyers,campaigns,videos,organic,comments,payments:[],invites:[{id:'i1',from:'cr3',name:'Marta Leone',status:'Invitata',date:d(-2)},{id:'i2',from:'cr1',name:'Sara Ricci',status:'Iscritta',date:d(-5)},{id:'i3',from:'cr4',name:'Elia Romano',status:'Invitata',date:d(-1)}],notifs:[]};
  /* pagamenti iniziali: campagna chiusa saldata, acconto a Giulia */
  DB=db;creators.forEach(c=>{const e=videos.filter(v=>v.creator===c.id&&v.campaign==='focus1').reduce((s,v)=>s+earnV(v),0);if(e)db.payments.push({id:uid('pay'),creator:c.id,amount:e,date:d(-40),note:'Saldo campagna Focus · Strade'})});
  db.payments.push({id:uid('pay'),creator:'cr1',amount:150,date:d(-6),note:'Acconto Focus · Ultimo giro'});
  const N=(to,text,o,go)=>db.notifs.push({id:uid('n'),to,text,date:d(o),time:'09:'+String(10+db.notifs.length*3).slice(-2),go,read:false});
  N('admin','3 video in attesa di verifica',0,'video');N('admin','Chiara Fontana è Plus grazie a 5 amici che hanno contribuito',-3,'creator');N('admin','Giulia Rinaldi ha raggiunto Ultra (10 video in Focus · Ultimo giro)',-4,'creator');
  N('buyer:b1','«Ultimo giro» ha superato 1 Mln di visualizzazioni',-2,'analitiche');N('buyer:b1','12 nuovi commenti organici chiedono il nome della canzone',-1,'suono');N('buyer:b2','Campagna «Lacrime d\'oro» avviata',-12,'ordini');N('buyer:b3','Primi video pubblicati per «Mare d\'inverno»',-5,'video');
  N('creator:cr4','Ti manca 1 video in una sola campagna per diventare Plus',-1,'ranking');N('creator:cr1','Sei Ultra: guadagni 5 € ogni 10K visualizzazioni',-4,'guadagni');N('creator:cr5','Sei Plus grazie ai tuoi inviti',-3,'ranking');
  return db}
function metrics(id,views){const r=rng(hash(id+'x'));if(!views)return{views:0,likes:0,comments:0,shares:0,saves:0,watch:0,comp:0};
  return{views,likes:Math.round(views*(.07+r()*.06)),comments:Math.round(views*(.003+r()*.005)),shares:Math.round(views*(.006+r()*.01)),saves:Math.round(views*(.005+r()*.009)),watch:+(6+r()*9).toFixed(1),comp:+(.18+r()*.4).toFixed(3)}}
const DEF={thr:10000,unit:10000,Standard:1,Plus:2,Ultra:5,vPlus:3,vUltra:10,iPlus:5,iUltra:15};

/* [3] store locale */
const KEY='sfa-dash-v2';let DB;
try{DB=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){DB=null}
const S={role:'admin',view:'home',param:'',buyer:'b1',creator:'cr4',acamp:'focus2',bcamp:'',sort:'views',rkf:'',cf:'',cmf:'',showAll:false,vm:'views',period:14,hm:'focus2',vsort:'views'};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY+'-ui')||'{}'))}catch(e){}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(DB));localStorage.setItem(KEY+'-ui',JSON.stringify({buyer:S.buyer,creator:S.creator}))}catch(e){}};

/* [4] logica: ranking e guadagni */
const get=(c,id)=>DB[c].find(x=>x.id===id);
const camp=id=>get('campaigns',id);
const asOf=k=>k.end<d(0)?k.end:d(0);
const active=k=>k.end>=d(0);
const ver=v=>v.status==='Verificato';
const vidsOf=cid=>DB.videos.filter(v=>v.creator===cid);
const contributors=cid=>DB.creators.filter(c=>c.by===cid&&DB.videos.some(v=>v.creator===c.id&&ver(v)));
const RK=['Standard','Plus','Ultra'];
function rankInfo(cid){const R=DB.rules;const per={};vidsOf(cid).filter(ver).forEach(v=>per[v.campaign]=(per[v.campaign]||0)+1);
  let best=0,bestK=null;for(const k in per)if(per[k]>best){best=per[k];bestK=k}const inv=contributors(cid).length;
  const byV=best>=R.vUltra?2:best>=R.vPlus?1:0,byI=inv>=R.iUltra?2:inv>=R.iPlus?1:0;return{rank:RK[Math.max(byV,byI)],best,bestK,inv,byV,byI,per}}
const rateOf=rank=>+DB.rules[rank]||0;
function earnV(v,rank){if(!ver(v))return 0;const R=DB.rules;if(v.m.views<R.thr)return 0;rank=rank||rankInfo(v.creator).rank;return Math.floor(v.m.views/R.unit)*rateOf(rank)}
function earnFor(views,rank){const R=DB.rules;return views<R.thr?0:Math.floor(views/R.unit)*rateOf(rank)}
function cStats(cid,kid){const ri=rankInfo(cid);const vs=vidsOf(cid).filter(v=>ver(v)&&(!kid||v.campaign===kid));const views=vs.reduce((s,v)=>s+v.m.views,0);const earned=vs.reduce((s,v)=>s+earnV(v,ri.rank),0);
  const paid=DB.payments.filter(p=>p.creator===cid).reduce((s,p)=>s+p.amount,0);const all=vidsOf(cid).filter(ver).reduce((s,v)=>s+earnV(v,ri.rank),0);
  return{...ri,views,earned,paid:kid?null:paid,due:kid?null:Math.max(0,+(all-paid).toFixed(2)),videos:vs.length,pending:vidsOf(cid).filter(v=>v.status==='In verifica'&&(!kid||v.campaign===kid)).length}}
const sumM=vs=>vs.reduce((a,v)=>{for(const k in v.m)if(k!=='watch'&&k!=='comp')a[k]=(a[k]||0)+v.m[k];return a},{views:0,likes:0,comments:0,shares:0,saves:0});
function kStats(kid){const k=camp(kid),vs=DB.videos.filter(v=>v.campaign===kid&&ver(v)),m=sumM(vs);const cost=vs.reduce((s,v)=>s+earnV(v),0);const org=DB.organic.filter(o=>o.campaign===kid);
  const cms=DB.comments.filter(c=>c.campaign===kid);const orgC=cms.filter(c=>classify(c.text,k)!=='Altro');
  return{k,vs,m,cost,margin:k.price-cost,uses:vs.length+org.length,orgUses:org.length,orgViews:org.reduce((s,o)=>s+o.views,0),saves:k.saves,orgC,cms,er:m.views?(m.likes+m.comments+m.shares+m.saves)/m.views:0,creators:new Set(vs.map(v=>v.creator)).size,pending:DB.videos.filter(v=>v.campaign===kid&&v.status==='In verifica').length}}
const curve=t=>1-Math.exp(-(t+1)/3.4);
function valAt(v,dt,m){if(!ver(v)||!v.m[m])return 0;const end=asOf(camp(v.campaign));const age=days(v.posted,dt);if(age<0)return 0;const T=Math.max(0,days(v.posted,end));return Math.round(v.m[m]*curve(Math.min(age,T))/curve(T))}
function kSeries(kid,m='views'){const k=camp(kid),end=asOf(k),n=days(k.start,end)+1,vs=DB.videos.filter(v=>v.campaign===kid);const labels=[],vals=[];for(let i=0;i<n;i++){const dt=addD(k.start,i);labels.push(dt);vals.push(vs.reduce((s,v)=>s+valAt(v,dt,m),0))}return{labels,vals}}
function vSeries(v,m){const end=asOf(camp(v.campaign)),T=Math.max(0,days(v.posted,end));const labels=[],vals=[];for(let i=0;i<=T;i++){const dt=addD(v.posted,i);labels.push(dt);vals.push(valAt(v,dt,m))}if(labels.length===1){labels.unshift(addD(v.posted,-1));vals.unshift(0)}return{labels,vals}}
function allSeries(n){const labels=[],vals=[];for(let i=n-1;i>=0;i--){const dt=d(-i);labels.push(dt);vals.push(DB.videos.reduce((s,v)=>s+valAt(v,dt,'views'),0))}return{labels,vals}}
function soundSeries(kid){const k=camp(kid),end=asOf(k),n=days(k.start,end)+1;const L=[],a=[],b=[],sv=[];const vs=DB.videos.filter(v=>v.campaign===kid&&ver(v)),og=DB.organic.filter(o=>o.campaign===kid);
  for(let i=0;i<n;i++){const dt=addD(k.start,i);L.push(dt);a.push(vs.filter(v=>v.posted<=dt).length);b.push(og.filter(o=>o.posted<=dt).length);sv.push(Math.round(k.saves*curve(i)/curve(n-1)))}return{labels:L,camp:a,org:b,saves:sv}}
const CT=['Chiede la canzone','Ascolto e streaming','Cita il testo',"Cita l'artista",'Tag a un amico','Altro'];
function classify(t,k){t=String(t);if(/(come si chiama|nome (della )?canzone|che canzone|\bsong\b|titolo|shazam)/i.test(t))return CT[0];if(/(spotify|playlist|apple music|ascolt|stream|esce)/i.test(t))return CT[1];
  if(/["«»]|ritornello|testo/i.test(t))return CT[2];if(k&&new RegExp(k.artist.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(t))return CT[3];if(/@\w/.test(t))return CT[4];return CT[5]}

/* [5] api */
const notify=(to,text,go)=>DB.notifs.unshift({id:uid('n'),to,text,date:d(0),time:nowT(),go,read:false});
const api={
  verify(id,ok){const v=get('videos',id);const before=rankInfo(v.creator).rank;v.status=ok?'Verificato':'Non valido';
    if(ok&&!v.m.views){const r=rng(hash(v.id+v.url));v.m=metrics(v.id,Math.round(6000+Math.exp(r()*11.4)))}
    const after=rankInfo(v.creator).rank,c=get('creators',v.creator);notify('creator:'+v.creator,ok?`Video verificato: ${cmp(v.m.views)} visualizzazioni, ${eur(earnV(v))} maturati`:'Il tuo link non è valido: controllalo e reinseriscilo',ok?'guadagni':'video');
    if(after!==before){notify('creator:'+v.creator,`Sei salit${/a$/.test(c.name.split(' ')[0])?'a':'o'} a ${after}: ora guadagni ${eur(rateOf(after))} ogni ${cmp(DB.rules.unit)} visualizzazioni`,'ranking');notify('admin',`${c.name} è salito a ${after}`,'creator')}
    return{before,after,c}},
  pay(cid){const s=cStats(cid);if(s.due<=0)return 0;DB.payments.unshift({id:uid('pay'),creator:cid,amount:s.due,date:d(0),note:'Pagamento simulato'});notify('creator:'+cid,`Pagamento ricevuto: ${eur(s.due)}`,'guadagni');return s.due},
  payAll(){let t=0;DB.creators.forEach(c=>t+=api.pay(c.id));return t},
  addVideo(cid,kid,url){const v={id:uid('v'),campaign:kid,creator:cid,url,posted:d(0),status:'In verifica',m:metrics('',0)};DB.videos.unshift(v);notify('admin',`Nuovo video da verificare: ${get('creators',cid).name} · ${camp(kid).artist}`,'video');return v},
  invite(from,name){DB.invites.unshift({id:uid('i'),from,name,status:'Invitata',date:d(0)})},
  advInvite(id){const i=get('invites',id);if(i.status==='Invitata'){i.status='Iscritta';return null}
    const before=rankInfo(i.from).rank;const k=DB.campaigns.find(active);const nid=uid('cr');const h=i.name.toLowerCase().replace(/[^a-z]/g,'').slice(0,14)||'creator';
    DB.creators.push({id:nid,name:i.name,handle:h,by:i.from,joined:d(0),color:HUES[DB.creators.length%HUES.length]});
    DB.videos.unshift({id:uid('v'),campaign:k.id,creator:nid,url:`https://www.tiktok.com/@${h}/video/75${String(hash(nid)).slice(0,10)}`,posted:d(0),status:'Verificato',m:metrics(nid,Math.round(8000+rng(hash(nid))()*60000))});
    DB.invites=DB.invites.filter(x=>x.id!==id);const after=rankInfo(i.from).rank;notify('creator:'+i.from,`${i.name} ha pubblicato il primo video: conta per il tuo ranking`,'ranking');if(after!==before)notify('creator:'+i.from,`Sei salit${'o'} a ${after} grazie ai tuoi inviti`,'ranking');return{before,after}},
  star(id){const c=get('comments',id);c.star=!c.star;return c.star},
  rules(p){Object.assign(DB.rules,p)},
  read(id){const n=get('notifs',id);if(n)n.read=true},readAll(to){DB.notifs.forEach(n=>{if(n.to===to)n.read=true})},
  reset(){DB=seed()}
};

/* [6] componenti */
const ini=n=>String(n).split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const avC=c=>c?`<span class="av" style="background:${esc(c.color)}">${esc(ini(c.name))}</span>`:'';
const ent=(cid,sub)=>{const c=get('creators',cid);return c?`<div class="ent">${avC(c)}<div><b>${esc(c.name)}</b><small>${sub??'@'+esc(c.handle)}</small></div></div>`:'—'};
const rk=r=>`<span class="rk ${r}">${r}</span>`;
const stV=s=>`<span class="${{Verificato:'st-ok','In verifica':'st-warn','Non valido':'st-bad'}[s]||'st-m'}">${esc(s)}</span>`;
const stK=k=>active(k)?'<span class="st-v">In corso</span>':'<span class="st-m">Completata</span>';
const IC={grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',play:'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM10 9l5 3-5 3z',trophy:'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4',sliders:'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',receipt:'M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6M9 15h4',chart:'M4 20V11M10 20V4M16 20v-7M22 20H2',music:'M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z',wallet:'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l12-4 2 4M16 13h2',star:'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',heart:'M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z',msg:'M4 5h16v11H8l-4 4z',share:'M4 12v7h16v-7M12 3v12M7 8l5-5 5 5',save:'M6 3h12v18l-6-4-6 4z',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',euro:'M17 6.5A7 7 0 1 0 17 17.5M4 10h9M4 14h9',arrow:'M5 12h14M13 6l6 6-6 6',copy:'M8 8h12v12H8zM4 16V4h12',plus:'M12 5v14M5 12h14',check:'M5 12l5 5L20 7',spark:'M12 2v6M12 16v6M2 12h6M16 12h6',clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2'};
const ic=(k,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const CU={cmp,num,eur,pct,int:n=>num(n)};
const cu=(v,f='num',key)=>`<span class="cu" data-v="${+v||0}" data-f="${f}"${key?` data-k="${esc(key)}"`:''}>${CU[f](v)}</span>`;
const kc=(icon,label,v,f,foot,viz,key,dark)=>`<div class="${dark?'dark':'glass'} kc st">${`<div class="kh"><span class="ki">${ic(icon,16)}</span>${esc(label)}</div>`}${viz?`<div class="viz">${viz}</div>`:''}<div class="kv">${cu(v,f,key)}</div><div class="kf">${foot||'&nbsp;'}</div></div>`;
const mb=vals=>{const mx=Math.max(1,...vals);return`<div class="mb">${vals.map((v,j)=>`<i style="--j:${j};height:${Math.max(6,v/mx*100)}%"></i>`).join('')}</div>`};
const letters=t=>[...t].map((c,i)=>`<span style="--l:${i}">${c===' '?'&nbsp;':esc(c)}</span>`).join('');
const hero=(bold,it,sub,actions='',badge='')=>`<div class="hero st"><div>${badge?`<div class="badge"><b>${badge}</b></div>`:''}<h1>${esc(bold)} <span class="it">${letters(it)}</span></h1>${sub?`<p class="sub">${sub}</p>`:''}</div><div class="row">${actions}</div></div>`;
const empty=t=>`<div class="empty">${esc(t)}</div>`;
const MOCK='<p class="mock">Analitiche dimostrative: in questo step nessun dato arriva da TikTok.</p>';
const hbars=(rows,fmt=cmp)=>{const mx=Math.max(1,...rows.map(r=>r[1]));return rows.map(([lb,v,go])=>`<div class="hb"${go?` data-act="creator" data-id="${esc(go)}" style="cursor:pointer"`:''}><span class="nw" style="overflow:hidden;text-overflow:ellipsis">${esc(lb)}</span><span class="t"><i style="width:${(v/mx*100).toFixed(1)}%"></i></span><b class="nw">${esc(fmt(v))}</b></div>`).join('')};

/* grafici */
const CH={};let chN=0,ANIM=false;
const chRO=new ResizeObserver(es=>es.forEach(e=>draw(e.target)));
const reg=(type,data,h,label)=>{const k='c'+(++chN);CH[k]={type,...data,anim:ANIM};return`<div class="fig" style="min-height:${h||240}px"><svg data-ch="${k}" role="img" aria-label="${esc(label||'Grafico')}"></svg></div>`};
const line=(series,labels,h,label)=>`<div class="legend">${series.map(s=>`<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</div>`+reg('line',{series,labels},h,label);
function nice(raw,t){const mag=10**Math.floor(Math.log10(Math.max(1,raw)/t));const st=[1,2,2.5,5,10].map(k=>k*mag).find(k=>k*t>=raw)||mag*10;return st*t}
function draw(s){const c=CH[s.dataset.ch];if(!c)return;const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;const an=c.anim;c.anim=false;const dark=!!s.closest('.dark');const tx=dark?'rgba(255,255,255,.55)':'var(--mut)',gl=dark?'rgba(255,255,255,.08)':'rgba(30,15,60,.07)';
  if(c.type==='line'){const nw=W<520,l=nw?40:52,r=12,t=16,b=26,iw=W-l-r,ih=H-t-b,n=c.labels.length,ticks=nw?3:4;const max=nice(Math.max(1,...c.series.flatMap(x=>x.vals)),ticks);
    const X=i=>l+(n<2?iw/2:i*iw/(n-1)),Y=v=>t+ih-v/max*ih;let g=`<defs>${c.series.map((se,i)=>`<linearGradient id="g${s.dataset.ch}${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${se.color}" stop-opacity=".28"/><stop offset="1" stop-color="${se.color}" stop-opacity="0"/></linearGradient>`).join('')}</defs>`;
    for(let i=0;i<=ticks;i++){const v=max*i/ticks,y=Y(v);g+=`<line x1="${l}" x2="${W-r}" y1="${y}" y2="${y}" stroke="${gl}" ${i?'stroke-dasharray="3 5"':''}/><text x="${l-8}" y="${y+4}" text-anchor="end" font-size="12" fill="${tx}">${esc(c.fmt?c.fmt(v):cmp(v))}</text>`}
    const step=Math.ceil(n/(nw?4:7));c.labels.forEach((lb,i)=>{if(i%step===0)g+=`<text x="${X(i)}" y="${H-6}" text-anchor="middle" font-size="12" fill="${tx}">${esc(fDs(lb))}</text>`});
    c.series.forEach((se,si)=>{const pts=se.vals.map((v,i)=>[X(i),Y(v)]);let dp='';pts.forEach((p,i)=>{if(!i){dp=`M${p[0]},${p[1]}`;return}const q=pts[i-1],cx=(q[0]+p[0])/2;dp+=` C${cx},${q[1]} ${cx},${p[1]} ${p[0]},${p[1]}`});
      if(se.area!==false&&n>1)g+=`<path d="${dp} L${X(n-1)},${t+ih} L${X(0)},${t+ih}Z" fill="url(#g${s.dataset.ch}${si})" class="${an?'fa':''}"/>`;
      g+=`<path d="${dp}" fill="none" stroke="${se.color}" stroke-width="2.6" stroke-linecap="round" pathLength="1" class="${an?'dr':''}" ${se.dash?'stroke-dasharray="4 5"':''}/>`;
      const lv=se.vals[n-1];g+=`<circle cx="${X(n-1)}" cy="${Y(lv)}" r="5" fill="${se.color}" stroke="${dark?'#0b0a10':'#fff'}" stroke-width="2" class="${an?'fa':''}"/>`;if(si===0)g+=`<text x="${X(n-1)-10}" y="${Y(lv)-12}" text-anchor="end" font-size="13" font-weight="700" fill="${dark?'#fff':'var(--ink)'}" class="${an?'fa':''}">${esc(c.fmt?c.fmt(lv):cmp(lv))}</text>`});
    g+=`<line class="hx" x1="0" x2="0" y1="${t}" y2="${t+ih}" stroke="${dark?'rgba(255,255,255,.3)':'rgba(30,15,60,.2)'}" opacity="0"/><g class="ht" opacity="0"><rect rx="8" height="${22+16*c.series.length}" width="150" fill="${dark?'rgba(255,255,255,.95)':'rgba(11,10,16,.92)'}"/><text class="t0" x="10" y="17" font-size="12" font-weight="700" fill="${dark?'#0b0a10':'#fff'}"></text>${c.series.map((se,i)=>`<text class="t${i+1}" x="10" y="${34+i*16}" font-size="12" fill="${dark?'#0b0a10':'#fff'}"></text>`).join('')}</g>`;
    s.innerHTML=g;s.onpointermove=e=>{const bx=s.getBoundingClientRect(),x=e.clientX-bx.left;const i=Math.max(0,Math.min(n-1,Math.round((x-l)/(iw/Math.max(1,n-1)))));const hx=s.querySelector('.hx'),ht=s.querySelector('.ht');hx.setAttribute('x1',X(i));hx.setAttribute('x2',X(i));hx.setAttribute('opacity',1);
      ht.setAttribute('opacity',1);const tx0=Math.min(X(i)+10,W-160);ht.setAttribute('transform',`translate(${tx0},${t})`);ht.querySelector('.t0').textContent=fD(c.labels[i]);c.series.forEach((se,j)=>ht.querySelector('.t'+(j+1)).textContent=se.name+': '+(c.fmt?c.fmt(se.vals[i]):num(se.vals[i])))};
    s.onpointerleave=()=>{s.querySelector('.hx')?.setAttribute('opacity',0);s.querySelector('.ht')?.setAttribute('opacity',0)}}
  if(c.type==='hist'){const nw=W<520,l=nw?40:52,r=10,t=26,b=34,iw=W-l-r,ih=H-t-b,n=c.items.length,R=DB.rules;if(!n){s.innerHTML='';return}const max=nice(Math.max(R.thr*1.4,...c.items.map(x=>x.views)),4);const Y=v=>t+ih-v/max*ih;
    const bw=Math.min(46,iw/n*.68),gap=iw/n;let g='';for(let i=0;i<=4;i++){const v=max*i/4,y=Y(v);g+=`<line x1="${l}" x2="${W-r}" y1="${y}" y2="${y}" stroke="${gl}" ${i?'stroke-dasharray="3 5"':''}/><text x="${l-8}" y="${y+4}" text-anchor="end" font-size="12" fill="${tx}">${cmp(v)}</text>`}
    c.items.forEach((it,i)=>{const x=l+gap*i+(gap-bw)/2,y=Y(it.views),h=t+ih-y,on=it.earn>0;g+=`<g data-act="video" data-id="${esc(it.id)}" style="cursor:pointer"><title>${esc(fD(it.posted))} · ${num(it.views)} visualizzazioni · ${eur(it.earn)}</title><rect x="${x}" y="${t}" width="${bw}" height="${ih}" fill="transparent"/><rect x="${x}" y="${y}" width="${bw}" height="${Math.max(2,h)}" rx="${Math.min(10,bw/3)}" fill="${on?'url(#hg)':'rgba(30,15,60,.12)'}" class="${an?'gb':''}" style="--j:${i}"/>`+
      (on&&bw>=18?`<text x="${x+bw/2}" y="${y-7}" text-anchor="middle" font-size="${bw<28?10:12}" font-weight="700" fill="var(--vd)" class="${an?'fa':''}">${esc(eur(it.earn))}</text>`:'')+(!nw||i%2===0?`<text x="${x+bw/2}" y="${H-12}" text-anchor="middle" font-size="11" fill="${tx}">${esc(fDs(it.posted))}</text>`:'')+`</g>`});
    const ty=Y(R.thr);g=`<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98cff"/><stop offset="1" stop-color="#943af2"/></linearGradient></defs>`+g+`<line x1="${l}" x2="${W-r}" y1="${ty}" y2="${ty}" stroke="var(--blk)" stroke-width="1.5" stroke-dasharray="6 5"/><rect x="${W-r-118}" y="${ty-22}" width="118" height="18" rx="9" fill="var(--blk)"/><text x="${W-r-59}" y="${ty-9}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Soglia ${cmp(R.thr)} view</text>`;s.innerHTML=g}}
const donut=(parts,center,sub)=>{const tot=parts.reduce((s,p)=>s+p[1],0)||1;let acc=0;const R=52,C=2*Math.PI*R;
  return`<svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label="${esc(parts.map(p=>p[0]+' '+p[1]).join(', '))}"><circle cx="70" cy="70" r="${R}" fill="none" stroke="rgba(30,15,60,.07)" stroke-width="14"/>${parts.map(([n,v,col])=>{const len=v/tot*C;const el=`<circle cx="70" cy="70" r="${R}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${Math.max(0,len-6)} ${C}" stroke-dashoffset="${-acc}" transform="rotate(-90 70 70)" class="${ANIM?'dn':''}"/>`;acc+=len;return el}).join('')}<text x="70" y="72" text-anchor="middle" font-size="30" font-weight="700" fill="var(--ink)">${esc(center)}</text><text x="70" y="92" text-anchor="middle" font-size="11" fill="var(--mut)">${esc(sub)}</text></svg>`};

/* [7] viste */
const NAV={admin:[['home','Panoramica','grid'],['video','Video e campagne','play'],['creator','Creator e guadagni','trophy'],['regole','Regole di guadagno','sliders']],
  buyer:[['ordini','I miei ordini','receipt'],['analitiche','Analitiche','chart'],['video','Video','play'],['suono','Suono e organico','music']],
  creator:[['guadagni','Guadagni','wallet'],['video','I miei video','play'],['ranking','Ranking e inviti','star']]};
const V={admin:{},buyer:{},creator:{}};
const sp=vals=>`<svg viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height="100%"><path d="${vals.map((v,i)=>`${i?'L':'M'}${(i/(vals.length-1)*100).toFixed(1)},${(38-v/Math.max(1,...vals)*34).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--v)" stroke-width="2.2" vector-effect="non-scaling-stroke" pathLength="1" class="${ANIM?'dr':''}"/></svg>`;

/* ---------- ADMIN ---------- */
V.admin.home=()=>{const act=DB.campaigns.filter(active);const all=DB.creators.map(c=>({c,s:cStats(c.id)}));const views=DB.videos.filter(ver).reduce((s,v)=>s+v.m.views,0);
  const due=all.reduce((s,x)=>s+x.s.due,0),earned=all.reduce((s,x)=>s+x.s.earned,0);const margin=DB.campaigns.reduce((s,k)=>s+kStats(k.id).margin,0);const pend=DB.videos.filter(v=>v.status==='In verifica');
  const a14=allSeries(14),a30=allSeries(30);const ser=S.period===30?a30:a14;const perDay=a14.vals.map((v,i)=>i?v-a14.vals[i-1]:0).slice(1);
  const hk=camp(S.hm)&&active(camp(S.hm))?S.hm:act[0]?.id;const ks=hk?kStats(hk):null;const ss=hk?kSeries(hk):null;
  const rc=RK.map(r=>[r,all.filter(x=>x.s.rank===r).length,{Standard:'#c9c6d6',Plus:'#943af2',Ultra:'#0b0a10'}[r]]);
  const top=[...all].sort((a,b)=>b.s.views-a.s.views).slice(0,5);
  return hero('Bentornato,','Admin',`Panoramica al ${fD(d(0))}: ${act.length} campagne attive, ${pend.length} video da verificare e ${eur(due)} da pagare ai creator.`,`<button class="btn" data-go="creator">${ic('euro',16)}Pagamenti</button><button class="btn pri" data-go="video">${ic('check',16)}Verifica video</button>`,`${act.length} campagn${act.length===1?'a':'e'} in corso`)+
  `<div class="grid split"><div class="grid k2x" style="align-content:start">${kc('eye','Visualizzazioni',views,'cmp',`<b>+${cmp(a14.vals.at(-1)-a14.vals[0])}</b> negli ultimi 14 giorni`,sp(a14.vals),'a-views')}${kc('play','Video pubblicati',DB.videos.filter(ver).length,'num',`<b>${pend.length}</b> in verifica`,mb(perDay),'a-vids')}${kc('euro','Da pagare ai creator',due,'eur',`su ${eur(earned)} maturati`,'','a-due')}${kc('wallet','Margine campagne',margin,'eur','pacchetti venduti meno costo creator','','a-mar')}
  <section class="glass st" style="grid-column:1/-1"><div class="ph"><h2>Andamento visualizzazioni</h2><div class="tabs"><button aria-pressed="${S.period===14}" data-act="period" data-p="14">14 giorni</button><button aria-pressed="${S.period===30}" data-act="period" data-p="30">30 giorni</button></div></div>${line([{name:'Visualizzazioni cumulative, tutte le campagne',color:'#943af2',vals:ser.vals}],ser.labels,250,'Visualizzazioni cumulative')}${MOCK}</section></div>
  <div class="grid" style="align-content:start">${ks?`<section class="dark st"><div class="ph"><span class="small" style="color:var(--v2);font-weight:700;letter-spacing:.04em">● LIVE</span><h2 style="color:#fff">Campagna in corso</h2></div><div class="tabs" style="margin-bottom:12px;flex-wrap:wrap">${act.map(k=>`<button aria-pressed="${k.id===hk}" data-act="hm" data-id="${k.id}">${esc(k.artist)}</button>`).join('')}</div>
  <div class="ent" style="margin-bottom:8px"><span class="cov" style="background:${ks.k.c};box-shadow:0 0 0 1px rgba(255,255,255,.2)">${ic('music',18)}</span><div><b>${esc(ks.k.song)}</b><small class="mut">${esc(ks.k.artist)} · pacchetto ${esc(ks.k.pkg)}</small></div></div>
  ${line([{name:'Visualizzazioni',color:'#b98cff',vals:ss.vals}],ss.labels,150,'Visualizzazioni campagna')}
  <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px;margin-top:6px">${[['Video',ks.vs.length,'num'],['Utilizzi suono',ks.uses,'num'],['Commenti organici',ks.orgC.length,'num'],['Costo creator',ks.cost,'eur']].map(([l,v,f])=>`<div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:10px 12px"><div class="small mut">${l}</div><div style="font-size:22px;font-weight:700">${cu(v,f,'hm-'+l)}</div></div>`).join('')}</div>
  <button class="btn" style="width:100%;margin-top:12px;background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.15)" data-act="openCamp" data-id="${ks.k.id}">Apri dashboard campagna ${ic('arrow',16)}</button></section>`:''}
  <section class="glass st"><div class="ph"><h2>Ranking creator</h2></div><div class="row" style="flex-wrap:nowrap;gap:16px">${donut(rc,String(DB.creators.length),'creator')}<div style="flex:1">${rc.map(([n,v,c])=>`<div style="padding:6px 0"><div class="row" style="justify-content:space-between"><span class="row" style="gap:6px"><i style="width:9px;height:9px;border-radius:50%;background:${c};display:inline-block"></i>${n}</span><b>${v}</b></div><div class="prog" style="height:4px;margin-top:5px"><i style="width:${v/DB.creators.length*100}%;background:${c}"></i></div></div>`).join('')}</div></div></section></div></div>
  <div class="grid g2 mt"><section class="glass st"><div class="ph"><h2>Creator più forti</h2><button class="btn sm" data-go="creator">Classifica ${ic('arrow',14)}</button></div>${top.map((x,i)=>`<div class="row" style="justify-content:space-between;padding:8px 0;border-top:${i?'1px solid var(--line)':'0'};cursor:pointer" data-act="creator" data-id="${x.c.id}">${ent(x.c.id,rk(x.s.rank)+' · '+cmp(x.s.views)+' view')}<div style="text-align:right"><b>${eur(x.s.earned)}</b><div class="small muted">${x.s.due?'da pagare '+eur(x.s.due):'saldato'}</div></div></div>`).join('')}</section>
  <section class="glass st"><div class="ph"><h2>Video da verificare</h2><span class="st-warn">${pend.length}</span></div>${pend.length?pend.map((v,i)=>`<div class="row" style="justify-content:space-between;padding:8px 0;border-top:${i?'1px solid var(--line)':'0'}">${ent(v.creator,esc(camp(v.campaign).artist+' · '+camp(v.campaign).song))}<div class="row"><button class="btn sm" data-act="video" data-id="${v.id}">Apri</button><button class="btn sm pri" data-act="verify" data-id="${v.id}" data-ok="1">Verifica</button></div></div>`).join(''):empty('Tutti i video sono verificati.')}</section></div>`};

function campCards(list,sel,act){return`<div class="chips st" role="group" aria-label="Campagne">${list.map(k=>{const s=kStats(k.id);const p=Math.min(1,s.m.views/k.target);
  return`<button class="glass card click camp" aria-pressed="${k.id===sel}" data-act="${act}" data-id="${k.id}"><span class="art"><span class="cov" style="background:${k.c}">${ic('music',18)}</span><span><b style="display:block">${esc(k.artist)}</b><span class="small muted">${esc(k.song)}</span></span><span style="margin-left:auto">${stK(k)}</span></span><span class="row" style="justify-content:space-between"><b style="font-size:20px">${cmp(s.m.views)}</b><span class="small muted">${Math.round(p*100)}% di ${cmp(k.target)}</span></span><span class="prog"><i style="width:${p*100}%"></i></span></button>`}).join('')}</div>`}
V.admin.video=()=>{const k=camp(S.acamp)||DB.campaigns[0];S.acamp=k.id;const s=kStats(k.id),ser=kSeries(k.id,S.vm);const ri={};DB.creators.forEach(c=>ri[c.id]=rankInfo(c.id).rank);
  const all=DB.videos.filter(v=>v.campaign===k.id);const key={views:v=>v.m.views,likes:v=>v.m.likes,earn:v=>earnV(v,ri[v.creator]),date:v=>v.posted}[S.vsort]||(v=>v.m.views);const list=[...all].sort((a,b)=>(b.status==='In verifica')-(a.status==='In verifica')||(key(b)>key(a)?1:key(b)<key(a)?-1:0));
  const paid=s.vs.reduce((t,v)=>t+earnV(v,ri[v.creator]),0);const ms=[['views','Visualizzazioni'],['likes','Like'],['comments','Commenti'],['shares','Condivisioni']];const sb=(k2,l)=>`<th class="r"><button data-act="vsort" data-k="${k2}" ${S.vsort===k2?'aria-sort="descending"':''}>${l}${S.vsort===k2?' ↓':''}</button></th>`;
  return hero('Campagne','video',`Scegli una campagna: vedi tutti i video fatti, le visualizzazioni complessive, quanto ha pagato il buyer e quanto costano i creator.`,'',`${DB.campaigns.length} campagne · ${DB.videos.filter(v=>v.status==='In verifica').length} video da verificare`)+campCards(DB.campaigns,k.id,'acamp')+
  `<div class="grid k4 mt">${kc('eye','Visualizzazioni complessive',s.m.views,'cmp',`${pct(s.er)} engagement · ${s.creators} creator`,'','k-v-'+k.id)}${kc('play','Video della campagna',s.vs.length,'num',s.pending?`<b>${s.pending}</b> in verifica`:'tutti verificati','','k-n-'+k.id)}${kc('receipt','Pacchetto pagato dal buyer',k.price,'eur',`${esc(k.pkg)} · ${esc(get('buyers',k.buyer).org)}`,'','k-p-'+k.id)}${kc('users','Pagato ai creator',paid,'eur',`margine <b>${eur(k.price-paid)}</b>`,'','k-c-'+k.id,true)}</div>
  <div class="grid split mt"><section class="glass st"><div class="ph"><h2>${esc(k.artist)} · ${esc(k.song)}</h2><div class="tabs">${ms.map(([m,l])=>`<button aria-pressed="${S.vm===m}" data-act="vm" data-m="${m}">${l}</button>`).join('')}</div></div>${line([{name:ms.find(x=>x[0]===S.vm)[1]+' cumulative',color:'#943af2',vals:ser.vals}],ser.labels,260)}${MOCK}</section>
  <section class="glass st"><div class="ph"><h2>Costo per creator</h2></div>${(()=>{const by={};s.vs.forEach(v=>by[v.creator]=(by[v.creator]||0)+earnV(v,ri[v.creator]));const rows=Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([c,v])=>[get('creators',c).name,v,c]);return rows.length?hbars(rows,eur):empty('Nessun video verificato.')})()}
  <dl class="dl" style="margin-top:14px"><dt>Utilizzi del suono</dt><dd>${num(s.uses)} <span class="muted small">(${num(s.orgUses)} organici)</span></dd><dt>Commenti organici</dt><dd>${num(s.orgC.length)}</dd><dt>Periodo</dt><dd>${fDs(k.start)} → ${fD(k.end)}</dd></dl></section></div>
  <section class="glass st mt"><div class="ph"><h2>Tutti i video · ${all.length}</h2><span class="small muted">Tocca una riga per la scheda</span></div><div class="scroll"><table class="stack"><thead><tr><th>Creator</th><th>Pubblicato</th><th>Stato</th>${sb('views','View')}${sb('likes','Like')}<th class="r">Commenti</th>${sb('earn','Guadagno creator')}<th></th></tr></thead><tbody>${list.map(v=>`<tr class="click" data-act="video" data-id="${v.id}"><td>${ent(v.creator,rk(ri[v.creator]))}</td><td class="nw hm">${fD(v.posted)}</td><td>${stV(v.status)}</td><td class="r"><b>${v.m.views?cmp(v.m.views):'—'}</b></td><td class="r hm">${v.m.likes?cmp(v.m.likes):'—'}</td><td class="r hm">${v.m.comments?cmp(v.m.comments):'—'}</td><td class="r">${ver(v)?`<b class="${earnV(v,ri[v.creator])?'due':'muted'}">${eur(earnV(v,ri[v.creator]))}</b>`:'—'}</td><td class="r">${v.status==='In verifica'?`<span class="row" style="justify-content:flex-end;flex-wrap:nowrap"><button class="btn sm" data-act="verify" data-id="${v.id}" data-ok="0">Rifiuta</button><button class="btn sm pri" data-act="verify" data-id="${v.id}" data-ok="1">Verifica</button></span>`:''}</td></tr>`).join('')}</tbody></table></div></section>`};

V.admin.creator=()=>{let rows=DB.creators.map(c=>({c,s:cStats(c.id,S.cf||null),g:cStats(c.id)}));if(S.rkf)rows=rows.filter(x=>x.g.rank===S.rkf);
  const key={views:x=>x.s.views,earned:x=>x.s.earned,due:x=>x.g.due,videos:x=>x.s.videos}[S.sort];rows.sort((a,b)=>key(b)-key(a)||b.s.views-a.s.views);
  const T=rows.reduce((t,x)=>({views:t.views+x.s.views,earned:t.earned+x.s.earned,paid:t.paid+x.g.paid,due:t.due+x.g.due,videos:t.videos+x.s.videos}),{views:0,earned:0,paid:0,due:0,videos:0});
  const top3=rows.slice(0,3);const order=[1,0,2].filter(i=>top3[i]);
  return hero('Classifica','creator',`Dal creator con più visualizzazioni (e più guadagni) a quello con meno. Il guadagno dipende dal ranking: ${eur(DB.rules.Standard)}, ${eur(DB.rules.Plus)} o ${eur(DB.rules.Ultra)} ogni ${cmp(DB.rules.unit)} view, sopra la soglia di ${cmp(DB.rules.thr)}.`,`<button class="btn blk" data-act="payAll" ${T.due>0?'':'disabled'}>${ic('euro',16)}Paga tutti · ${eur(T.due)}</button>`)+
  `<div class="grid k4">${kc('eye','Visualizzazioni complessive',T.views,'cmp',`${T.videos} video verificati`,'','t-v')}${kc('wallet','Guadagni complessivi',T.earned,'eur',S.cf?'nella campagna selezionata':'maturati da tutti i creator','','t-e')}${kc('check','Già pagato',T.paid,'eur','pagamenti registrati','','t-p')}${kc('euro','Da pagare',T.due,'eur','totale dei pagamenti singoli','','t-d',true)}</div>
  <div class="row mt" style="justify-content:space-between"><div class="chips" style="margin:0;padding:2px">${['',...RK].map(r=>`<button class="chip" aria-pressed="${S.rkf===r}" data-act="rkf" data-r="${r}">${r||'Tutti i ranking'} <span class="c">${r?DB.creators.filter(c=>rankInfo(c.id).rank===r).length:DB.creators.length}</span></button>`).join('')}</div>
  <div class="row"><select class="inp" style="width:auto;height:40px;font-size:14px" data-chg="cf" aria-label="Campagna">${['',...DB.campaigns.map(k=>k.id)].map(id=>`<option value="${id}" ${S.cf===id?'selected':''}>${id?esc(camp(id).artist+' · '+camp(id).song):'Tutte le campagne'}</option>`).join('')}</select><select class="inp" style="width:auto;height:40px;font-size:14px" data-chg="sort" aria-label="Ordina">${[['views','Per visualizzazioni'],['earned','Per guadagni'],['due','Per da pagare'],['videos','Per numero video']].map(([v,l])=>`<option value="${v}" ${S.sort===v?'selected':''}>${l}</option>`).join('')}</select></div></div>
  ${top3.length===3?`<div class="pod mt">${order.map(i=>{const x=top3[i];return`<div class="glass card click pd st ${i===0?'p1':''}" data-act="creator" data-id="${x.c.id}"><span class="pl">${i+1}°</span>${avC(x.c)}<b>${esc(x.c.name)}</b>${rk(x.g.rank)}<div class="kv" style="font-size:24px">${cu(S.sort==='earned'?x.s.earned:x.s.views,S.sort==='earned'?'eur':'cmp','pod'+i)}</div><small class="muted">${S.sort==='earned'?cmp(x.s.views)+' view':eur(x.s.earned)+' guadagnati'}</small></div>`}).join('')}</div>`:''}
  <div class="lb mt"><div class="lr h"><span>#</span><span>Creator</span><span>Ranking</span><span class="r">Video</span><span class="r">Visualizzazioni</span><span class="r">Guadagnato</span><span class="r">Pagato</span><span class="r">Da pagare</span><span></span></div>
  ${rows.map((x,i)=>`<div class="lr st" data-act="creator" data-id="${x.c.id}" tabindex="0"><span class="pos">${i+1}</span>${ent(x.c.id)}<span class="dsk">${rk(x.g.rank)}</span><span class="r dsk">${x.s.videos}</span><span class="r dsk"><b>${num(x.s.views)}</b></span><span class="r dsk">${eur(x.s.earned)}</span><span class="r dsk muted">${eur(x.g.paid)}</span><span class="r dsk ${x.g.due?'due':'muted'}">${x.g.due?eur(x.g.due):'saldato'}</span>
  <span class="mob">${rk(x.g.rank)}<span>${x.s.videos} video</span><span><b style="color:var(--ink)">${cmp(x.s.views)}</b> view</span><span>${eur(x.s.earned)} guadagnati</span><span class="${x.g.due?'due':''}">${x.g.due?'da pagare '+eur(x.g.due):'saldato'}</span></span><span class="r"><button class="btn sm ${x.g.due?'pri':''}" data-act="pay" data-id="${x.c.id}" ${x.g.due?'':'disabled'}>Paga</button></span></div>`).join('')}
  <div class="lr tot"><span></span><b>Totale · ${rows.length} creator</b><span class="dsk"></span><span class="r dsk">${T.videos}</span><span class="r dsk"><b>${num(T.views)}</b></span><span class="r dsk">${eur(T.earned)}</span><span class="r dsk">${eur(T.paid)}</span><span class="r dsk" style="color:var(--v2);font-weight:700">${eur(T.due)}</span><span class="mob" style="color:rgba(255,255,255,.7)"><span>${num(T.views)} view</span><span>${eur(T.earned)} maturati</span><span style="color:var(--v2)">${eur(T.due)} da pagare</span></span><span></span></div></div><p class="mock">Pagamenti simulati: nessun bonifico reale viene eseguito.</p>`};

V.admin.regole=()=>{const R=DB.rules;const all=DB.creators.map(c=>cStats(c.id));const tot=all.reduce((s,x)=>s+x.earned,0);const base=(()=>{const keep={...R};Object.assign(DB.rules,DEF);const t=DB.creators.reduce((s,c)=>s+cStats(c.id).earned,0);Object.assign(DB.rules,keep);return t})();
  const f=(k,l,u,step=1)=>`<label>${l}<span class="unit"><input class="inp" type="number" min="0" step="${step}" inputmode="decimal" value="${R[k]}" data-rule="${k}" id="r-${k}"><span>${u}</span></span></label>`;
  return hero('Regole di','guadagno',`Modifica soglie, tariffe e passaggi di ranking: classifica, guadagni dei creator e margini delle campagne si ricalcolano subito.`,`<button class="btn" data-act="rulesReset">Ripristina predefinite</button>`)+
  `<div class="grid g2"><section class="glass st"><div class="ph"><h2>Come si guadagna</h2></div><div class="rules">${f('thr','Soglia minima per guadagnare','view',1000)}${f('unit','Ogni quante visualizzazioni','view',1000)}${f('Standard','Tariffa Standard','€',.5)}${f('Plus','Tariffa Plus','€',.5)}${f('Ultra','Tariffa Ultra','€',.5)}</div>
  <p class="small muted" style="margin:14px 0 0">Esempio: un video con 87.000 view rende ${RK.map(r=>`<b>${eur(earnFor(87000,r))}</b> da ${r}`).join(', ')}.</p></section>
  <section class="glass st"><div class="ph"><h2>Come si sale di ranking</h2></div><div class="rules">${f('vPlus','Plus: video in una sola campagna','video')}${f('vUltra','Ultra: video in una sola campagna','video')}${f('iPlus','Plus: amici che hanno contribuito','amici')}${f('iUltra','Ultra: amici in totale','amici')}</div>
  <p class="small muted" style="margin:14px 0 0">I video contano solo dentro la stessa campagna, non si sommano tra campagne. Gli amici invitati contano solo se hanno pubblicato almeno un video verificato.</p></section></div>
  <section class="dark st mt"><div class="ph"><h2 style="color:#fff">Impatto delle regole attuali</h2></div><div class="grid k4">${RK.map(r=>`<div><div class="small mut">${r}</div><div style="font-size:30px;font-weight:700">${cu(all.filter(x=>x.rank===r).length,'num','rr'+r)} <span class="small mut">creator</span></div></div>`).join('')}<div><div class="small mut">Guadagni totali creator</div><div style="font-size:30px;font-weight:700">${cu(tot,'eur','rr-tot')}</div><div class="small ${tot>base?'delta up':tot<base?'delta dn':'mut'}" style="${tot===base?'':'color:'+(tot>base?'#ff8fab':'#7ff0c0')}">${tot===base?'come le regole predefinite':(tot>base?'+':'')+eur(tot-base)+' rispetto alle predefinite'}</div></div></div></section>`};

/* ---------- BUYER ---------- */
const bCamps=()=>DB.campaigns.filter(k=>k.buyer===S.buyer).sort((a,b)=>b.start.localeCompare(a.start));
const bSel=()=>{const l=bCamps();if(!l.some(k=>k.id===S.bcamp))S.bcamp=(l.find(active)||l[0])?.id;return camp(S.bcamp)};
const bSwitch=()=>{const l=bCamps();return l.length>1?campCards(l,S.bcamp,'bcamp'):''};
V.buyer.ordini=()=>{const b=get('buyers',S.buyer),l=bCamps();const tot=l.reduce((s,k)=>s+kStats(k.id).m.views,0);
  return hero('Ciao,',b.name,`Ogni ordine è una campagna: qui vedi l'avanzamento, i dati e tutti i video fatti per te.`,'',`${l.filter(active).length} campagn${l.filter(active).length===1?'a':'e'} in corso`)+
  `<div class="grid k4">${kc('receipt','Ordini',l.length,'num',`${l.filter(active).length} in corso`,'','b-o')}${kc('euro','Totale investito',l.reduce((s,k)=>s+k.price,0),'eur','pacchetti acquistati','','b-i')}${kc('eye','Visualizzazioni generate',tot,'cmp','tutte le campagne','','b-v')}${kc('music','Utilizzi del suono',l.reduce((s,k)=>s+kStats(k.id).uses,0),'num','campagna + organici','','b-u',true)}</div>
  <div class="grid g2 mt">${l.map(k=>{const s=kStats(k.id);const p=Math.min(1,s.m.views/k.target);const tp=Math.min(1,Math.max(0,days(k.start,d(0))/days(k.start,k.end)));
  return`<article class="glass card click st" data-act="bopen" data-id="${k.id}"><div class="ph"><span class="cov" style="background:${k.c}">${ic('music',18)}</span><div style="flex:1"><h2>${esc(k.song)}</h2><span class="small muted">Ordine #${esc(k.id.toUpperCase())} · ${esc(k.pkg)} · ${eur(k.price)}</span></div>${stK(k)}</div>
  <div class="grid" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:14px">${[['View',cmp(s.m.views)],['Video',s.vs.length],['Commenti organici',s.orgC.length]].map(([a,v])=>`<div><div class="small muted">${a}</div><b style="font-size:22px">${v}</b></div>`).join('')}</div>
  <div class="small row" style="justify-content:space-between"><span>Obiettivo visualizzazioni</span><b>${Math.round(p*100)}% di ${cmp(k.target)}</b></div><div class="prog" style="margin:6px 0 10px"><i style="width:${p*100}%"></i></div>
  <div class="small row" style="justify-content:space-between"><span>Tempo campagna</span><span class="muted">${fDs(k.start)} → ${fD(k.end)}</span></div><div class="prog" style="margin-top:6px"><i style="width:${tp*100}%;background:var(--blk)"></i></div>
  <div class="row" style="margin-top:14px"><span class="btn sm">Analitiche ${ic('arrow',14)}</span></div></article>`}).join('')}</div>${MOCK}`};
V.buyer.analitiche=()=>{const k=bSel();if(!k)return empty('Nessun ordine.');const s=kStats(k.id),ser=kSeries(k.id,S.vm);const ms=[['views','Visualizzazioni'],['likes','Like'],['comments','Commenti'],['shares','Condivisioni'],['saves','Salvataggi']];
  const top=[...s.vs].sort((a,b)=>b.m.views-a.m.views).slice(0,5);
  return hero(k.song,k.artist,`Dashboard complessiva della campagna: somma delle analitiche TikTok di tutti i ${s.vs.length} video.`,`<button class="btn" data-go="video">Video singoli ${ic('arrow',16)}</button>`,`Ordine #${esc(k.id.toUpperCase())} · ${active(k)?'in corso':'completata'}`)+bSwitch()+
  `<div class="grid k4 mt">${kc('eye','Visualizzazioni',s.m.views,'cmp',`${Math.round(s.m.views/k.target*100)}% dell'obiettivo`,sp(kSeries(k.id).vals),'ba-v'+k.id)}${kc('heart','Like',s.m.likes,'cmp','','','ba-l'+k.id)}${kc('msg','Commenti',s.m.comments,'cmp',`<b>${s.orgC.length}</b> organici rilevati`,'','ba-c'+k.id)}${kc('share','Condivisioni',s.m.shares,'cmp','','','ba-s'+k.id)}${kc('save','Salvataggi',s.m.saves,'cmp','','','ba-sv'+k.id)}${kc('spark','Engagement',s.er,'pct','interazioni / visualizzazioni','','ba-er'+k.id,true)}</div>
  <div class="grid split mt"><section class="glass st"><div class="ph"><h2>Andamento</h2><div class="tabs" style="flex-wrap:wrap">${ms.map(([m,l])=>`<button aria-pressed="${S.vm===m}" data-act="vm" data-m="${m}">${l}</button>`).join('')}</div></div>${line([{name:ms.find(x=>x[0]===S.vm)[1]+' cumulative',color:'#943af2',vals:ser.vals}],ser.labels,270)}${MOCK}</section>
  <section class="glass st"><div class="ph"><h2>Video migliori</h2></div>${top.map((v,i)=>`<div class="row" style="justify-content:space-between;padding:8px 0;border-top:${i?'1px solid var(--line)':'0'};cursor:pointer" data-act="video" data-id="${v.id}">${ent(v.creator,fD(v.posted))}<b>${cmp(v.m.views)}</b></div>`).join('')||empty('Nessun video.')}
  <dl class="dl" style="margin-top:14px"><dt>Creator coinvolti</dt><dd>${s.creators}</dd><dt>Tempo medio visione</dt><dd>${s.vs.length?(s.vs.reduce((a,v)=>a+v.m.watch,0)/s.vs.length).toFixed(1).replace('.',','):'—'} s</dd><dt>Utilizzi del suono</dt><dd>${num(s.uses)}</dd></dl></section></div>`};
const vThumb=v=>{const c=get('creators',v.creator);return`<button class="vt" data-act="video" data-id="${v.id}"><span class="th9" style="background:radial-gradient(80% 60% at 30% 20%,${c.color}cc,transparent),linear-gradient(160deg,${camp(v.campaign).c},#0b0a10)"><span class="tg">${stV(v.status)}</span><span class="pl">${ic('play',18)}</span><b>${v.m.views?cmp(v.m.views):'—'}</b><small>visualizzazioni</small></span><span class="cap"><b>@${esc(c.handle)}</b><br><span class="muted">${fD(v.posted)}</span></span></button>`};
V.buyer.video=()=>{const k=bSel();if(!k)return empty('Nessun ordine.');const vs=DB.videos.filter(v=>v.campaign===k.id&&v.status!=='Non valido').sort((a,b)=>b.m.views-a.m.views);
  return hero('Tutti i','video',`${vs.length} video per «${esc(k.song)}». Tocca un video per la sua dashboard singola di analitiche TikTok.`,`<button class="btn" data-go="analitiche">Dashboard complessiva ${ic('arrow',16)}</button>`,`${esc(k.artist)} · ${esc(k.song)}`)+bSwitch()+`<div class="vg mt st">${vs.map(vThumb).join('')}</div>${MOCK}`};
V.buyer.suono=()=>{const k=bSel();if(!k)return empty('Nessun ordine.');const s=kStats(k.id),ss=soundSeries(k.id);const f=S.cmf;const cm=s.cms.map(c=>({...c,t:classify(c.text,k)}));const shown=cm.filter(c=>(S.showAll||c.t!=='Altro')&&(!f||c.t===f||(f==='star'&&c.star))).sort((a,b)=>b.star-a.star||b.likes-a.likes);
  const org=DB.organic.filter(o=>o.campaign===k.id).sort((a,b)=>b.views-a.views);const cnt=t=>cm.filter(c=>c.t===t).length;
  return hero('Suono e','organico',`Quante persone usano e salvano «${esc(k.song)}», chi commenta chiedendo la canzone o citando ${esc(k.artist)}, e i video spontanei nati fuori dalla campagna.`,'',`${esc(k.artist)} · ${esc(k.song)}`)+bSwitch()+
  `<div class="grid k4 mt">${kc('music','Utilizzi del suono',s.uses,'num',`${s.vs.length} campagna + <b>${s.orgUses}</b> organici`,'','bs-u'+k.id,true)}${kc('save','Salvataggi del suono',s.saves,'num','persone che hanno salvato il suono','','bs-s'+k.id)}${kc('msg','Commenti organici',s.orgC.length,'num',`<b>${cnt(CT[0])}</b> chiedono il nome della canzone`,'','bs-c'+k.id)}${kc('eye','View dei video organici',s.orgViews,'cmp','oltre alla campagna','','bs-o'+k.id)}</div>
  <div class="grid split mt"><section class="glass st"><div class="ph"><h2>Utilizzi del suono nel tempo</h2></div>${line([{name:'Video della campagna',color:'#0b0a10',vals:ss.camp,area:false},{name:'Video organici',color:'#943af2',vals:ss.org}],ss.labels,250,'Utilizzi del suono',)}</section>
  <section class="glass st"><div class="ph"><h2>Interazioni organiche</h2></div>${hbars(CT.slice(0,5).map(t=>[t,cnt(t)]),num)}<p class="small muted" style="margin:10px 0 0">I commenti vengono classificati in automatico in base al testo: richieste del titolo, citazioni del testo o dell'artista, streaming e tag ad amici.</p></section></div>
  <section class="glass st mt"><div class="ph"><h2>Commenti organici</h2><label class="small row" style="gap:6px;cursor:pointer"><input type="checkbox" data-chg="showAll" ${S.showAll?'checked':''} style="accent-color:var(--v);width:18px;height:18px"> Mostra anche i generici</label></div>
  <div class="chips">${[['','Tutti',cm.filter(c=>S.showAll||c.t!=='Altro').length],...CT.slice(0,S.showAll?6:5).map(t=>[t,t,cnt(t)]),['star','In evidenza',cm.filter(c=>c.star).length]].map(([v,l,n])=>`<button class="chip" aria-pressed="${f===v}" data-act="cmf" data-v="${esc(v)}">${esc(l)} <span class="c">${n}</span></button>`).join('')}</div>
  ${shown.length?shown.slice(0,40).map(c=>{const v=get('videos',c.video);return`<div class="cm"><span class="av" style="width:32px;height:32px;background:#2f2445;font-size:12px">${esc(c.user.slice(0,2).toUpperCase())}</span><div><div class="tx">${esc(c.text)}</div><div class="mt2"><span>@${esc(c.user)}</span><span>${ic('heart',12)} ${num(c.likes)}</span><span>${fDs(c.date)}</span><span class="ctag ${c.t==='Altro'?'Altro':''}">${esc(c.t)}</span>${v?`<button class="btn sm" style="height:26px;padding:0 9px" data-act="video" data-id="${v.id}">sul video di @${esc(get('creators',v.creator).handle)}</button>`:''}</div></div><button class="star" data-act="star" data-id="${c.id}" aria-pressed="${c.star}" aria-label="Metti in evidenza">${ic('star',18)}</button></div>`}).join(''):empty('Nessun commento con questo filtro.')}</section>
  <section class="glass st mt"><div class="ph"><h2>Video organici oltre alla campagna · ${org.length}</h2><span class="small muted">Video spontanei che usano il suono</span></div><div class="scroll"><table class="stack"><thead><tr><th>Account</th><th>Formato</th><th>Pubblicato</th><th class="r">View</th></tr></thead><tbody>${org.slice(0,S.orgAll?999:12).map(o=>`<tr><td><b>@${esc(o.handle)}</b></td><td class="hm">${esc(o.type)}</td><td class="nw">${fD(o.posted)}</td><td class="r"><b>${cmp(o.views)}</b></td></tr>`).join('')}</tbody></table></div>${org.length>12?`<button class="btn sm mt" data-act="orgAll">${S.orgAll?'Mostra meno':'Mostra tutti i '+org.length}</button>`:''}${MOCK}</section>`};

/* ---------- CREATOR ---------- */
V.creator.guadagni=()=>{const c=get('creators',S.creator),s=cStats(c.id),R=DB.rules;const vs=vidsOf(c.id).filter(v=>ver(v)&&(!S.cf||v.campaign===S.cf)).sort((a,b)=>a.posted.localeCompare(b.posted));
  const items=vs.map(v=>({id:v.id,views:v.m.views,posted:v.posted,earn:earnV(v,s.rank)}));const sim=S.sim??87000;const pays=DB.payments.filter(p=>p.creator===c.id);const myK=[...new Set(vidsOf(c.id).map(v=>v.campaign))];
  const below=items.filter(i=>!i.earn).length;
  return hero('I tuoi','guadagni',`Ogni video inizia a guadagnare quando supera ${num(R.thr)} visualizzazioni. Da ${s.rank} guadagni ${eur(rateOf(s.rank))} ogni ${num(R.unit)} visualizzazioni.`,`<button class="btn pri" data-go="video">${ic('plus',16)}Aggiungi video</button>`,`Ranking ${s.rank}`)+
  `<div class="grid split"><div class="grid k2x" style="align-content:start">${kc('wallet','Guadagnato in totale',s.earned,'eur',`${s.videos} video verificati`,'','c-e'+c.id)}${kc('euro','Da ricevere',s.due,'eur','in attesa di pagamento','','c-d'+c.id,true)}${kc('check','Già ricevuto',s.paid,'eur',`${pays.length} pagamenti`,'','c-p'+c.id)}${kc('eye','Visualizzazioni',s.views,'cmp',below?`<b>${below}</b> video sotto soglia`:'tutti sopra soglia','','c-v'+c.id)}</div>
  <section class="glass st" style="display:flex;flex-direction:column;gap:12px"><div class="rkbig"><span class="medal ${s.rank}">${s.rank}</span><div><div class="small muted">Il tuo ranking</div><b style="font-size:28px;letter-spacing:-.03em">${eur(rateOf(s.rank))} / ${cmp(R.unit)} view</b></div></div>${rankPaths(c.id)}<button class="btn sm" data-go="ranking">Come salire ${ic('arrow',14)}</button></section></div>
  <section class="glass st mt"><div class="ph"><h2>Visualizzazioni e guadagno per video</h2><select class="inp" style="width:auto;height:38px;font-size:14px" data-chg="cf" aria-label="Campagna"><option value="">Tutte le campagne</option>${myK.map(id=>`<option value="${id}" ${S.cf===id?'selected':''}>${esc(camp(id).artist+' · '+camp(id).song)}</option>`).join('')}</select></div>
  <div class="legend"><span><i style="background:#943af2"></i>Sopra soglia: guadagna</span><span><i style="background:rgba(30,15,60,.15)"></i>Sotto soglia</span><span>Tocca una barra per il dettaglio</span></div>${items.length?reg('hist',{items},300,'Istogramma visualizzazioni per video'):empty('Nessun video verificato ancora.')}</section>
  <div class="grid g2 mt"><section class="glass st"><div class="ph"><h2>Simulatore</h2><span class="small muted">Quanto rende un video?</span></div><input type="range" class="rng" min="0" max="2000000" step="1000" value="${sim}" data-in="sim" id="sim" aria-label="Visualizzazioni simulate"><div class="row" style="justify-content:space-between;margin:4px 0 12px"><b style="font-size:26px;letter-spacing:-.03em" id="simv">${num(sim)} view</b><span class="small muted">${sim<R.thr?'sotto soglia: 0 €':Math.floor(sim/R.unit)+' blocchi da '+cmp(R.unit)}</span></div>
  <div class="tiers">${RK.map(r=>`<div class="tier ${r===s.rank?'me':''}">${rk(r)}<div class="kv" id="sim-${r}">${eur(earnFor(sim,r))}</div><div class="small muted">${eur(rateOf(r))} / ${cmp(R.unit)}${r===s.rank?' · tu':''}</div></div>`).join('')}</div></section>
  <section class="glass st"><div class="ph"><h2>Pagamenti</h2></div>${pays.length?pays.map((p,i)=>`<div class="row" style="justify-content:space-between;padding:9px 0;border-top:${i?'1px solid var(--line)':'0'}"><div><b>${eur(p.amount)}</b><div class="small muted">${esc(p.note)}</div></div><span class="small muted nw">${fD(p.date)}</span></div>`).join(''):empty('Nessun pagamento ancora.')}${s.due?`<p class="small" style="margin:12px 0 0">In arrivo: <b class="due">${eur(s.due)}</b></p>`:''}</section></div>`};
function rankPaths(cid){const R=DB.rules,ri=rankInfo(cid);const nv=ri.best<R.vPlus?R.vPlus:R.vUltra,ni=ri.inv<R.iPlus?R.iPlus:R.iUltra;
  const p=(lab,val,next,sub,done)=>`<div class="path"><div class="row" style="justify-content:space-between"><span class="small"><b>${lab}</b></span><span class="small muted">${done?'massimo raggiunto':`${val}/${next}`}</span></div><div class="prog"><i style="width:${Math.min(100,val/next*100)}%"></i></div><span class="small muted">${sub}</span></div>`;
  return p('Video in una sola campagna',ri.best,nv,ri.best>=R.vUltra?'Hai raggiunto Ultra con i video.':`${ri.bestK?`Migliore: ${esc(camp(ri.bestK).artist)} · `:''}ancora ${nv-ri.best} video nella stessa campagna per ${ri.best<R.vPlus?'Plus':'Ultra'}`,ri.best>=R.vUltra)+
    p('Amici che hanno contribuito',ri.inv,ni,ri.inv>=R.iUltra?'Hai raggiunto Ultra con gli inviti.':`ancora ${ni-ri.inv} amici con almeno un video per ${ri.inv<R.iPlus?'Plus':'Ultra'}`,ri.inv>=R.iUltra)}
V.creator.video=()=>{const c=get('creators',S.creator),s=cStats(c.id);const vs=vidsOf(c.id).sort((a,b)=>b.posted.localeCompare(a.posted));const act=DB.campaigns.filter(active);
  return hero('I miei','video',`Incolla il link del video TikTok già pubblicato e scegli la campagna. Dopo la verifica dell'agenzia vedi le analitiche e quanto hai guadagnato.`,'',`${vs.length} video · ${s.pending} in verifica`)+
  `<section class="glass st"><form class="fm" data-form="addVideo" novalidate><div class="two"><label>Campagna<select name="k">${act.map(k=>`<option value="${k.id}">${esc(k.artist+' · '+k.song)} (${s.per[k.id]||0} tuoi video)</option>`).join('')}</select></label><label style="grid-column:span 2">Link del video TikTok<input name="url" type="url" inputmode="url" placeholder="https://www.tiktok.com/@${esc(c.handle)}/video/…"></label></div><p class="err" id="vErr"></p><div class="row"><button class="btn pri" type="submit">${ic('plus',16)}Invia per la verifica</button><span class="small muted">Per provare: inserisci un link, poi passa ad Admin › Video e verificalo.</span></div></form></section>
  <div class="vg mt st">${vs.map(v=>`<div>${vThumb(v)}<div class="small" style="padding:2px 4px"><span class="muted">${esc(camp(v.campaign).artist)}</span> · ${ver(v)?`<b class="${earnV(v,s.rank)?'due':'muted'}">${eur(earnV(v,s.rank))}</b>`:'—'}</div></div>`).join('')||empty('Nessun video ancora.')}</div>`};
V.creator.ranking=()=>{const c=get('creators',S.creator),R=DB.rules,ri=rankInfo(c.id);const friends=DB.creators.filter(x=>x.by===c.id);const inv=DB.invites.filter(i=>i.from===c.id);const link='https://shortfriend.example/join/'+c.handle;
  return hero('Ranking e','inviti',`Sali di ranking facendo più video nella stessa campagna oppure invitando amici che pubblicano almeno un video.`,'',`Sei ${ri.rank}`)+
  `<div class="tiers st">${RK.map((r,i)=>`<div class="tier ${r===ri.rank?'me':''}" style="padding:18px">${rk(r)}<div class="kv" style="margin:8px 0 4px">${eur(rateOf(r))}</div><div class="small muted">ogni ${num(R.unit)} view sopra ${cmp(R.thr)}</div><div class="small" style="margin-top:10px">${i===0?'Livello di partenza':`${i===1?R.vPlus:R.vUltra} video in una sola campagna<br><span class="muted">oppure</span> ${i===1?R.iPlus:R.iUltra} amici che hanno contribuito`}</div></div>`).join('')}</div>
  <div class="grid g2 mt"><section class="glass st"><div class="ph"><h2>I tuoi progressi</h2>${rk(ri.rank)}</div>${rankPaths(c.id)}<div class="small muted" style="margin-top:8px">Video per campagna: ${Object.entries(ri.per).map(([k,n])=>`${esc(camp(k).artist)} ${n}`).join(' · ')||'nessuno'}</div></section>
  <section class="dark st"><div class="ph"><h2 style="color:#fff">Il tuo link di invito</h2></div><div style="font:700 22px 'Inter Tight',sans-serif;word-break:break-all">${esc(link.replace('https://',''))}</div><div class="row" style="margin-top:12px"><button class="btn" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.2)" data-act="copy" data-v="${esc(link)}">${ic('copy',16)}Copia link</button></div>
  <form class="fm" data-form="invite" style="margin-top:16px"><label style="color:rgba(255,255,255,.7)">Invita un'amica o un amico<input name="name" placeholder="Nome e cognome" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.15);color:#fff"></label><p class="err" id="iErr"></p><button class="btn pri" type="submit">Invia invito (simulato)</button></form></section></div>
  <section class="glass st mt"><div class="ph"><h2>Le persone che hai invitato · ${friends.length+inv.length}</h2><span class="small muted">${ri.inv} hanno contribuito</span></div>${friends.length+inv.length?`<div class="scroll"><table class="stack"><thead><tr><th>Persona</th><th>Stato</th><th class="r">Video</th><th></th></tr></thead><tbody>${friends.map(x=>{const n=vidsOf(x.id).filter(ver).length;return`<tr><td>${ent(x.id)}</td><td>${n?'<span class="st-ok">Ha contribuito</span>':'<span class="st-warn">Iscritta, nessun video</span>'}</td><td class="r">${n}</td><td></td></tr>`}).join('')}${inv.map(i=>`<tr><td><div class="ent"><span class="av" style="background:#c9c6d6">${esc(ini(i.name))}</span><div><b>${esc(i.name)}</b><small>invitata il ${fD(i.date)}</small></div></div></td><td><span class="${i.status==='Invitata'?'st-m':'st-warn'}">${i.status}</span></td><td class="r">0</td><td class="r"><button class="btn sm" data-act="advInvite" data-id="${i.id}">${i.status==='Invitata'?'Simula iscrizione':'Simula primo video'}</button></td></tr>`).join('')}</tbody></table></div>`:empty('Non hai ancora invitato nessuno.')}<p class="mock">Inviti simulati: nessuna email viene inviata.</p></section>`};

/* modali */
const dlg=document.getElementById('dlg');
function modal(title,body,cls=''){dlg.className=cls;dlg.innerHTML=`<div class="dbox"><div class="dh"><h2>${title}</h2><button class="x" data-act="close" aria-label="Chiudi">×</button></div><div class="db">${body}</div></div>`;if(!dlg.open){try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}}dlg.querySelectorAll('svg[data-ch]').forEach(s=>chRO.observe(s));runCU(dlg,true)}
const closeM=()=>{try{dlg.close()}catch(e){dlg.removeAttribute('open')}};
function videoModal(id){const v=get('videos',id);if(!v)return;const k=camp(v.campaign),c=get('creators',v.creator),ri=rankInfo(c.id),R=DB.rules;const ms=[['views','Visualizzazioni','eye'],['likes','Like','heart'],['comments','Commenti','msg'],['shares','Condivisioni','share'],['saves','Salvataggi','save']];const cur=ms.find(x=>x[0]===S.vmm)||ms[0];const s=vSeries(v,cur[0]);
  const e=earnV(v,ri.rank);const cms=DB.comments.filter(x=>x.video===v.id).map(x=>({...x,t:classify(x.text,k)})).filter(x=>x.t!=='Altro');ANIM=true;
  const body=`<div class="ent" style="margin-bottom:14px">${avC(c)}<div><b>@${esc(c.handle)} · ${esc(k.artist)} · ${esc(k.song)}</b><small><a href="${esc(v.url)}" target="_blank" rel="noopener" style="word-break:break-all">${esc(v.url)}</a></small></div><span style="margin-left:auto">${stV(v.status)}</span></div>
  ${S.role==='admin'&&v.status==='In verifica'?`<div class="row" style="margin-bottom:14px"><button class="btn pri" data-act="verify" data-id="${v.id}" data-ok="1">${ic('check',16)}Link verificato</button><button class="btn" data-act="verify" data-id="${v.id}" data-ok="0">Link non valido</button></div>`:''}
  ${v.m.views?`<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px">${ms.map(([m,l,i])=>`<div class="glass" style="padding:12px 14px;border-radius:18px"><div class="kh small">${ic(i,14)}${l}</div><div style="font-size:22px;font-weight:700;letter-spacing:-.02em">${cu(v.m[m],'num')}</div></div>`).join('')}<div class="glass" style="padding:12px 14px;border-radius:18px"><div class="kh small">${ic('clock',14)}Visione media</div><div style="font-size:24px;font-weight:700">${String(v.m.watch).replace('.',',')} s</div><div class="small muted">${pct(v.m.comp)} completamento</div></div></div>
  <div class="ph mt"><div class="tabs" style="flex-wrap:wrap">${ms.map(([m,l])=>`<button aria-pressed="${cur[0]===m}" data-act="vmm" data-m="${m}" data-id="${v.id}">${l}</button>`).join('')}</div></div>${line([{name:cur[1]+' cumulative',color:'#943af2',vals:s.vals}],s.labels,220)}
  ${S.role!=='buyer'?`<div class="dark mt" style="padding:14px 18px"><div class="row" style="justify-content:space-between"><div><div class="small mut">Guadagno del creator per questo video</div><div style="font-size:28px;font-weight:700">${eur(e)}</div></div><div class="small mut" style="text-align:right">${v.m.views<R.thr?`Sotto la soglia di ${num(R.thr)} view`:`${Math.floor(v.m.views/R.unit)} × ${eur(rateOf(ri.rank))} (${ri.rank})`}</div></div></div>`:''}
  ${cms.length?`<h3 class="mt" style="margin-bottom:4px">Commenti organici su questo video</h3>${cms.slice(0,6).map(x=>`<div class="cm" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="tx">${esc(x.text)}</div><div class="mt2">@${esc(x.user)} · ${num(x.likes)} like</div></div><span class="ctag">${esc(x.t)}</span></div>`).join('')}`:''}${MOCK}`:`<div class="empty">${v.status==='Non valido'?'Link non valido: nessuna analitica.':'Le analitiche compaiono dopo la verifica del link.'}</div>`}`;
  modal('Dashboard video',body);ANIM=false}
function creatorModal(id){const c=get('creators',id),s=cStats(id);const by=DB.creators.find(x=>x.id===c.by);const per=DB.campaigns.map(k=>({k,s:cStats(id,k.id)})).filter(x=>x.s.videos||x.s.pending);const pays=DB.payments.filter(p=>p.creator===id);ANIM=true;
  modal(esc(c.name),`<div class="rkbig" style="margin-bottom:16px"><span class="medal ${s.rank}" style="width:70px;height:70px;border-radius:22px">${s.rank}</span><div style="flex:1"><div class="small muted">@${esc(c.handle)} · iscritto il ${fD(c.joined)}${by?' · invitato da '+esc(by.name):''}</div><b style="font-size:24px">${eur(rateOf(s.rank))} ogni ${cmp(DB.rules.unit)} view</b></div><button class="btn pri" data-act="pay" data-id="${id}" ${s.due?'':'disabled'}>Paga ${eur(s.due)}</button></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px">${[['Visualizzazioni',s.views,'cmp'],['Guadagnato',s.earned,'eur'],['Pagato',s.paid,'eur'],['Da pagare',s.due,'eur']].map(([l,v,f])=>`<div class="glass" style="padding:12px 14px;border-radius:18px"><div class="small muted">${l}</div><div style="font-size:24px;font-weight:700">${cu(v,f)}</div></div>`).join('')}</div>
  <h3 class="mt">Perché è ${s.rank}</h3>${rankPaths(id)}
  <h3 class="mt" style="margin-bottom:6px">Per campagna</h3><table class="stack"><thead><tr><th>Campagna</th><th class="r">Video</th><th class="r">View</th><th class="r">Guadagno</th></tr></thead><tbody>${per.map(x=>`<tr class="click" data-act="openCamp" data-id="${x.k.id}"><td><b>${esc(x.k.artist)}</b> <span class="muted small">${esc(x.k.song)}</span>${x.s.pending?` <span class="st-warn">${x.s.pending} in verifica</span>`:''}</td><td class="r">${x.s.videos}</td><td class="r">${cmp(x.s.views)}</td><td class="r"><b>${eur(x.s.earned)}</b></td></tr>`).join('')}</tbody></table>
  <h3 class="mt" style="margin-bottom:6px">Pagamenti</h3>${pays.length?pays.map(p=>`<div class="row" style="justify-content:space-between;padding:6px 0"><span>${eur(p.amount)} <span class="muted small">${esc(p.note)}</span></span><span class="small muted">${fD(p.date)}</span></div>`).join(''):'<p class="muted small">Nessun pagamento.</p>'}`);ANIM=false}

/* [8] render, transizioni, eventi */
if(!DB||!DB.rules)DB=seed();
const $=s=>document.querySelector(s),view=$('#view');
const prevCU=new Map();
function runCU(root,anim){root.querySelectorAll('.cu').forEach(el=>{const to=+el.dataset.v,f=CU[el.dataset.f]||num,k=el.dataset.k;const from=k&&prevCU.has(k)?prevCU.get(k):to;if(k)prevCU.set(k,to);
  if(from===to||matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=f(to);return}const t0=performance.now(),dur=400;const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);el.textContent=f(el.dataset.f==='eur'||el.dataset.f==='pct'?from+(to-from)*e:Math.round(from+(to-from)*e));if(p<1)requestAnimationFrame(step);else el.textContent=f(to)};requestAnimationFrame(step)})}
function go(v,param='',role=S.role){const rc=role!==S.role;S.role=role;S.view=NAV[role].some(n=>n[0]===v)?v:NAV[role][0][0];S.param=param;S.cf='';S.vm='views';const h=`#${role}-${S.view}`;if(location.hash!==h)history.pushState(null,'',h);render(true);window.scrollTo({top:0,behavior:'smooth'})}
function paint(anim){ANIM=anim;const me=myKey();
  document.querySelectorAll('[data-role]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.role===S.role));moveThumb();
  const who=$('#who');if(S.role==='admin')who.innerHTML=`<span class="av" style="background:#0b0a10">SF</span><span class="tx"><b>Admin</b><small>Short Friend Agency</small></span>`;
  else{const list=S.role==='buyer'?DB.buyers:DB.creators,id=S.role==='buyer'?S.buyer:S.creator,cur=list.find(x=>x.id===id)||list[0];who.innerHTML=`${S.role==='buyer'?`<span class="av" style="background:#943af2">${esc(ini(cur.name))}</span>`:avC(cur)}<span class="tx"><b>${esc(cur.name)}</b><small>${S.role==='buyer'?esc(cur.org):rankInfo(cur.id).rank+' · @'+esc(cur.handle)}</small></span><span class="cv">▾</span><select data-chg="who" aria-label="Impersona ${S.role}">${list.map(x=>`<option value="${x.id}" ${x.id===id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>`}
  const un=DB.notifs.filter(n=>n.to===me&&!n.read).length;$('#bellN').textContent=un||'';
  const pend=DB.videos.filter(v=>v.status==='In verifica').length;const nav=$('#nav');nav.querySelectorAll('.nb').forEach(n=>n.remove());
  nav.insertAdjacentHTML('beforeend',NAV[S.role].map(([k,l,i])=>`<button class="nb" data-go="${k}" ${S.view===k?'aria-current="page"':''} aria-label="${l}">${ic(i,20)}<span class="tip">${l}</span>${S.role==='admin'&&k==='video'&&pend?'<span class="dot"></span>':''}</button>`).join(''));
  $('#crumb').textContent=(NAV[S.role].find(n=>n[0]===S.view)||['','Panoramica'])[1];document.title=$('#crumb').textContent+' · Short Friend Agency';
  requestAnimationFrame(moveInd);
  const y=scrollY;chRO.disconnect();for(const k in CH)if(!dlg.contains(document.querySelector(`[data-ch="${k}"]`)))delete CH[k];
  view.innerHTML=(V[S.role][S.view]||V[S.role][NAV[S.role][0][0]])();view.classList.toggle('anim',anim);let i=0;view.querySelectorAll('.st').forEach(el=>el.style.setProperty('--i',Math.min(i++,14)));
  view.querySelectorAll('svg[data-ch]').forEach(s=>chRO.observe(s));runCU(view,anim);if(!anim)scrollTo(0,y);ANIM=false;restoreFocus()}
let focusId=null;function restoreFocus(){if(focusId){const el=document.getElementById(focusId);if(el)el.focus({preventScroll:true})}}
let busy=null;function render(anim){if(!anim){paint(false);return}view.classList.add('out');clearTimeout(busy);busy=setTimeout(()=>{paint(true);view.classList.remove('out')},matchMedia('(prefers-reduced-motion: reduce)').matches?0:150)}
const myKey=()=>S.role==='admin'?'admin':S.role==='buyer'?'buyer:'+S.buyer:'creator:'+S.creator;
function moveInd(){const a=$('#nav [aria-current=page]'),ind=$('#ind');if(!a){ind.style.opacity=0;return}ind.style.opacity=1;const mob=innerWidth<=760;ind.style.transform=mob?`translateX(${a.offsetLeft}px)`:`translateY(${a.offsetTop}px)`}
function moveThumb(){const b=$(`#seg [data-role=${S.role}]`),th=$('#th');if(!b)return;th.style.width=b.offsetWidth+'px';th.style.transform=`translateX(${b.offsetLeft}px)`}
addEventListener('resize',()=>{moveInd();moveThumb()});
function toast(t){const el=document.createElement('div');el.textContent=t;$('#toast').append(el);setTimeout(()=>{el.classList.add('bye');setTimeout(()=>el.remove(),250)},3200)}
const commit=msg=>{persist();paint(false);if(msg)toast(msg)};

/* palette ⌘K */
const pal=$('#pal'),palq=$('#palq'),palr=$('#palr');let palSel=0,palItems=[];
function palOpen(){palq.value='';palFill();try{pal.showModal()}catch(e){pal.setAttribute('open','')}palq.focus()}
function palFill(){const q=palq.value.trim().toLowerCase();const it=[];
  Object.entries(NAV).forEach(([r,ns])=>ns.forEach(([k,l])=>it.push({t:l,s:{admin:'Admin',buyer:'Buyer',creator:'Creator'}[r]+' · sezione',run:()=>go(k,'',r)})));
  DB.campaigns.forEach(k=>it.push({t:`${k.artist} · ${k.song}`,s:'Campagna · '+cmp(kStats(k.id).m.views)+' view',run:()=>{S.acamp=k.id;go('video','','admin')}}));
  DB.creators.forEach(c=>it.push({t:c.name,s:'Creator · @'+c.handle+' · '+rankInfo(c.id).rank,run:()=>{if(S.role!=='admin')go('creator','','admin');setTimeout(()=>creatorModal(c.id),260)}}));
  DB.videos.filter(ver).forEach(v=>it.push({t:'@'+get('creators',v.creator).handle+' · '+camp(v.campaign).song,s:'Video · '+cmp(v.m.views)+' view',run:()=>videoModal(v.id)}));
  palItems=it.filter(x=>!q||(x.t+' '+x.s).toLowerCase().includes(q)).slice(0,9);palSel=Math.min(palSel,Math.max(0,palItems.length-1));
  palr.innerHTML=palItems.map((x,i)=>`<div class="pr" role="option" aria-selected="${i===palSel}" data-pi="${i}"><span class="ki">${ic(x.s.startsWith('Video')?'play':x.s.startsWith('Creator')?'users':x.s.startsWith('Campagna')?'music':'arrow',16)}</span><div><b>${esc(x.t)}</b><small>${esc(x.s)}</small></div></div>`).join('')||'<p class="muted" style="padding:10px 20px">Nessun risultato.</p>'}
palq.addEventListener('input',()=>{palSel=0;palFill()});
palq.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){palSel=Math.min(palItems.length-1,palSel+1);palFill();e.preventDefault()}if(e.key==='ArrowUp'){palSel=Math.max(0,palSel-1);palFill();e.preventDefault()}if(e.key==='Enter'&&palItems[palSel]){const x=palItems[palSel];pal.close();x.run()}});
palr.addEventListener('click',e=>{const el=e.target.closest('[data-pi]');if(!el)return;const x=palItems[+el.dataset.pi];pal.close();x.run()});
pal.addEventListener('click',e=>{if(e.target===pal)pal.close()});
const isMac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);const kb=$('#kbd-k');if(kb)kb.textContent=isMac?'⌘K':'Ctrl K';addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();palOpen()}if(e.key==='Escape')$('#pop').hidden=true});

/* notifiche */
function popFill(){const me=myKey(),l=DB.notifs.filter(n=>n.to===me);$('#pop').innerHTML=`<div class="row" style="justify-content:space-between;padding:8px 10px"><b>Notifiche</b>${l.some(n=>!n.read)?'<button class="btn sm" data-act="readAll">Segna tutte lette</button>':''}</div>`+(l.length?l.map(n=>`<div class="ntf ${n.read?'r':''}" data-act="notif" data-id="${n.id}"><i></i><div><div>${esc(n.text)}</div><small>${n.date===d(0)?'oggi':fDs(n.date)} · ${esc(n.time)}</small></div></div>`).join(''):'<p class="muted" style="padding:10px">Nessuna notifica.</p>')}

const ACT={
  close:closeM,
  palette:palOpen,
  bell:()=>{const p=$('#pop');if(p.hidden)popFill();p.hidden=!p.hidden},
  readAll:()=>{api.readAll(myKey());persist();popFill();paint(false)},
  notif:el=>{const n=get('notifs',el.dataset.id);api.read(n.id);persist();$('#pop').hidden=true;go(n.go||S.view)},
  reset:()=>modal('Ripristinare i dati demo?',`<p>Tutte le modifiche fatte in questo browser (video, pagamenti, regole, inviti) tornano ai dati di esempio iniziali.</p><div class="row"><button class="btn pri" data-act="doReset">Ripristina</button><button class="btn" data-act="close">Annulla</button></div>`,'sm'),
  doReset:()=>{api.reset();prevCU.clear();closeM();persist();go(NAV[S.role][0][0]);toast('Dati demo ripristinati')},
  period:el=>{S.period=+el.dataset.p;paint(false);rePaintCharts()},
  hm:el=>{S.hm=el.dataset.id;paint(false);rePaintCharts()},
  openCamp:el=>{closeM();S.acamp=el.dataset.id;if(S.role==='admin')go('video');else{S.bcamp=el.dataset.id;go('analitiche')}},
  acamp:el=>{if(S.acamp===el.dataset.id)return;S.acamp=el.dataset.id;S.vm='views';swap()},
  bcamp:el=>{if(S.bcamp===el.dataset.id)return;S.bcamp=el.dataset.id;swap()},
  bopen:el=>{S.bcamp=el.dataset.id;go('analitiche')},
  vm:el=>{S.vm=el.dataset.m;paint(false);rePaintCharts()},
  vmm:el=>{S.vmm=el.dataset.m;videoModal(el.dataset.id)},
  vsort:el=>{S.vsort=el.dataset.k;paint(false)},
  video:el=>{S.vmm='views';videoModal(el.dataset.id)},
  creator:el=>creatorModal(el.dataset.id),
  verify:el=>{const ok=el.dataset.ok==='1';const r=api.verify(el.dataset.id,ok);persist();paint(false);if(dlg.open)videoModal(el.dataset.id);toast(ok?(r.after!==r.before?`Verificato · ${r.c.name} sale a ${r.after}!`:'Video verificato: analitiche e guadagno calcolati'):'Link segnato come non valido')},
  pay:el=>{const c=get('creators',el.dataset.id),amt=api.pay(el.dataset.id);commit(`${c.name} pagato: ${eur(amt)} (simulazione)`);if(dlg.open)creatorModal(el.dataset.id)},
  payAll:()=>{const t=DB.creators.reduce((s,c)=>s+cStats(c.id).due,0);modal('Pagare tutti i creator?',`<p>Registra un pagamento simulato per ogni creator con un saldo aperto, per un totale di <b>${eur(t)}</b>. Nessun bonifico reale.</p><div class="row"><button class="btn pri" data-act="doPayAll">Conferma pagamenti</button><button class="btn" data-act="close">Annulla</button></div>`,'sm')},
  doPayAll:()=>{const t=api.payAll();closeM();commit(`Pagamenti registrati: ${eur(t)}`)},
  rkf:el=>{S.rkf=el.dataset.r;swap()},
  rulesReset:()=>{api.rules({...DEF});commit('Regole predefinite ripristinate')},
  cmf:el=>{S.cmf=el.dataset.v;paint(false)},
  star:el=>{const on=api.star(el.dataset.id);commit(on?'Commento messo in evidenza':'Rimosso dall\'evidenza')},
  orgAll:()=>{S.orgAll=!S.orgAll;paint(false)},
  copy:el=>{const v=el.dataset.v;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Link copiato'),()=>toast('Copia non disponibile: seleziona il link a mano'))},
  advInvite:el=>{const r=api.advInvite(el.dataset.id);commit(r?(r.after!==r.before?`Primo video pubblicato: sei salito a ${r.after}!`:'Primo video pubblicato: l\'invito ora conta per il ranking'):'Iscrizione simulata')}
};
function swap(){view.classList.add('out');setTimeout(()=>{paint(true);view.classList.remove('out')},150)}
function rePaintCharts(){view.querySelectorAll('svg[data-ch]').forEach(s=>{const c=CH[s.dataset.ch];if(c){c.anim=true;draw(s)}})}
const CHG={
  who:el=>{if(S.role==='buyer'){S.buyer=el.value;S.bcamp=''}else S.creator=el.value;S.cf='';persist();render(true)},
  cf:el=>{S.cf=el.value;swap()},sort:el=>{S.sort=el.value;swap()},
  showAll:el=>{S.showAll=el.checked;if(!el.checked&&S.cmf==='Altro')S.cmf='';paint(false)}
};
const FORMS={
  addVideo:(fd)=>{const url=String(fd.get('url')||'').trim(),err=$('#vErr');if(!/^https?:\/\/((www|m|vm|vt)\.)?tiktok\.com\/\S+$/i.test(url)){err.textContent='Inserisci un link TikTok valido, ad esempio https://www.tiktok.com/@nome/video/123…';return}
    if(DB.videos.some(v=>v.url===url)){err.textContent='Questo link è già stato inserito.';return}api.addVideo(S.creator,fd.get('k'),url);commit('Video inviato: è in verifica')},
  invite:(fd)=>{const n=String(fd.get('name')||'').trim();if(n.length<2){$('#iErr').textContent='Scrivi il nome della persona che inviti.';return}api.invite(S.creator,n);commit('Invito registrato (nessuna email inviata)')}
};
document.addEventListener('click',e=>{const p=$('#pop');if(!p.hidden&&!e.target.closest('#pop,[data-act=bell]'))p.hidden=true;
  const t=e.target.closest('[data-role],[data-go],[data-act]');if(!t)return;
  if(t.dataset.role){if(t.dataset.role!==S.role){S.cf='';go(NAV[t.dataset.role][0][0],'',t.dataset.role)}return}
  if(t.dataset.go){closeM();go(t.dataset.go==='home'?NAV[S.role][0][0]:t.dataset.go);return}
  const a=ACT[t.dataset.act];if(a){if(t.dataset.act!=='copy')e.stopPropagation();a(t)}},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.lr[tabindex],.card[data-act]')){e.preventDefault();e.target.click()}});
document.addEventListener('change',e=>{const el=e.target.closest('[data-chg]');if(el&&CHG[el.dataset.chg])CHG[el.dataset.chg](el)});
let rt=null;document.addEventListener('input',e=>{const el=e.target;
  if(el.dataset.rule){const v=parseFloat(el.value);if(!(v>=0))return;clearTimeout(rt);rt=setTimeout(()=>{api.rules({[el.dataset.rule]:el.dataset.rule.match(/^(thr|unit)$/)?Math.max(1,Math.round(v)):v});focusId=el.id;persist();paint(false);focusId=null},250)}
  if(el.dataset.in==='sim'){S.sim=+el.value;const R=DB.rules;$('#simv').textContent=num(S.sim)+' view';RK.forEach(r=>{const x=$('#sim-'+r);if(x)x.textContent=eur(earnFor(S.sim,r))});el.nextElementSibling.lastElementChild.textContent=S.sim<R.thr?'sotto soglia: 0 €':Math.floor(S.sim/R.unit)+' blocchi da '+cmp(R.unit)}});
document.addEventListener('submit',e=>{const f=e.target;if(!f.dataset.form)return;e.preventDefault();FORMS[f.dataset.form]?.(new FormData(f),f)});
dlg.addEventListener('click',e=>{if(e.target===dlg)closeM()});
addEventListener('popstate',()=>{fromHash();render(true)});
function fromHash(){const[r,v]=location.hash.slice(1).split('-');if(NAV[r]){S.role=r;S.view=NAV[r].some(n=>n[0]===v)?v:NAV[r][0][0]}else S.view=NAV[S.role][0][0]}


/* avvio: splash → apertura circolare */
fromHash();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,app=$('#app'),spl=$('#splash');
if(reduce){app.classList.add('done');spl.remove();paint(false)}
else{paint(false);view.style.opacity=0;setTimeout(()=>{app.classList.add('on');spl.classList.add('go');view.style.opacity='';paint(true)},300);setTimeout(()=>{app.classList.add('done');spl.remove();moveInd();moveThumb()},800)}
}
