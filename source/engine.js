// ===== Engine: state, inspection scoring, simulation (no DOM) =====
let LANG="en";
const T=(e,u)=>(LANG==="ur"&&u!==undefined)?u:e;
const tt=a=>Array.isArray(a)?T(a[0],a[1]):a;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const num=v=>{const x=parseFloat(v);return isFinite(x)?x:0};
const bioDefaults=()=>{const o={};for(const b of BIO){const v=b[SP];o[b.k]=Array.isArray(v)?v.slice():v;}return o};
const NOW=new Date();
function newAnimal(p){
 const a={id:"a"+Date.now().toString(36)+Math.floor(Math.random()*1e4),name:"",status:"milk",parity:2,dim:30,yieldL:PROF.defYield,
  price:PROF.defPrice,disc:75000,calf:"none",calfAge:1,preg:"open",pregMo:0,month:NOW.getMonth(),checks:{},
  vet:"",notes:"",cond:"",transport:10000,broker:0,tests:10000,quar:15000,reserve:20000,mkt:0};
 return Object.assign(a,p||{});
}
function defaultState(){
 return {v:1,tab:"check",step:1,bio:bioDefaults(),
  g:{reqRet:20,exitPct:5,horizon:24,exit:"keep",cmpH:36,cmpExit:"keep",budget:9000000},
  a:newAnimal(),list:PROF.samples.map(s=>newAnimal(Object.assign({sample:true},s)))};
}
let S=defaultState();

// ---------- Inspection ----------
function chk(id){return CHECKS.find(c=>c.id===id)}
function optScore(o){return typeof o[3]==="object"?o[3][SP]:o[3]}
function pregClaimed(a){return a.status!=="milk"||a.preg!=="open"}
function applies(c,a){
 if(c.id==="calvDate")return a.status!=="heifer";
 if(c.id==="repro")return a.status!=="heifer";
 if(c.id==="hbreed")return a.status==="heifer";
 if(c.id==="heat")return a.status==="milk"&&a.preg==="open"&&num(a.dim)>60;
 if(c.id==="letdown"||c.id==="udder"||c.id==="surf"||c.id==="milkEv")return a.status==="milk";
 if(c.id==="pregConf")return pregClaimed(a);
 return true;
}
function inspect(a){
 let raw=0,max=0;const rows=[],flags=[],warns=[],unknownKey=[];
 const eff={y:1,cr:1,delay:0,age:0};
 for(const c of CHECKS){
  if(!applies(c,a))continue;
  if(c.special){ // pregnancy confirmation
   const v=a.preg;const sc=v==="vet"?8:v==="seller"?1:0;raw+=sc;max+=8;
   rows.push({id:c.id,l:c.l,score:sc,max:8,unk:v==="seller",st:c.st});
   if(v==="seller"){warns.push(["Pregnancy is on the seller's word only, so the money figures treat her as not pregnant until a vet confirms it.","حمل صرف بیچنے والے کی بات پر ہے، اس لیے ڈاکٹر کی تصدیق تک حساب میں اسے غیر گابھن مانا گیا ہے۔"]);unknownKey.push(c.id);}
   if(v==="open")warns.push(["She is not pregnant: she gives no milk until she conceives and calves, so you feed her for many months first.","یہ گابھن نہیں: گابھن ہو کر بیانے تک دودھ نہیں دے گی، اس لیے کئی ماہ پہلے خرچ کرنا ہوگا۔"]);
   continue;
  }
  const v=a.checks[c.id]||"unk";const o=c.o.find(x=>x[0]===v)||c.o[c.o.length-1];
  const mx=Math.max(...c.o.map(optScore)),sc=optScore(o);raw+=sc;max+=mx;
  rows.push({id:c.id,l:c.l,score:sc,max:mx,unk:v==="unk",st:c.st});
  const e=o[4]||{};if(e.y)eff.y*=e.y;if(e.cr)eff.cr*=e.cr;if(e.delay)eff.delay+=e.delay;if(e.age)eff.age+=e.age;
  if(c.crit&&c.crit[v])flags.push(c.crit[v]);
  if(c.warn&&c.warn[v])warns.push(c.warn[v]);
  if(v==="unk"&&(KEY_CHECKS.includes(c.id)||(c.id==="repro")))unknownKey.push(c.id);
 }
 if(a.checks.vacc&&a.checks.vacc!=="ver"||!a.checks.vacc)warns.push(["Vaccination is not fully documented: vaccinate on arrival and keep her apart for 2–3 weeks.","ویکسین کا مکمل ریکارڈ نہیں: آتے ہی ویکسین لگائیں اور 2–3 ہفتے الگ رکھیں۔"]);
 const pct=max?Math.round(raw/max*100):0;
 const decision=flags.length?["HOLD: VET CLEARANCE NEEDED","رکیں: ڈاکٹر کی کلیئرنس ضروری"]:pct>=85?["STRONG CANDIDATE","مضبوط امیدوار"]:pct>=70?["CONDITIONAL: VERIFY AND NEGOTIATE","مشروط: تصدیق کریں اور بھاؤ کریں"]:pct>=55?["HIGH RISK: PRICE AND CONDITIONS NEEDED","زیادہ خطرہ: قیمت اور شرائط ضروری"]:["REJECT OR PUT OFF","مسترد کریں یا مؤخر کریں"];
 const color=flags.length?"bad":pct>=85?"good":pct>=70?"warn":"bad";
 const factor=pct<=40?.5:pct>=95?.97:.5+.47*(pct-40)/55;
 return {pct,raw,max,rows,flags,warns,unknownKey,decision,color,factor,yF:eff.y,crM:eff.cr,delay:eff.delay,ageAdd:eff.age,pregOK:a.preg==="vet"};
}

// ---------- Biology helpers ----------
function woodP(tp,T,end){tp=Math.max(5,tp);T=Math.max(tp*1.5,T);const r=T/tp,ratio=clamp(end/100,.05,.95);const b=Math.log(ratio)/(Math.log(r)-r+1);return{tp,b,c:b/tp}}
function W(t,p){return t<=0?0:Math.pow(t/p.tp,p.b)*Math.exp(-p.c*(t-p.tp))}
function curveFor(k){const B=S.bio;return woodP(num(B.peakDay),num(B.lact),k<=1?num(B.end1):num(B.endN))}
function pmult(k){const pm=S.bio.pm.map(num);k=Math.max(1,k);return k<=pm.length?pm[k-1]/100:pm[pm.length-1]/100*Math.pow(.95,k-pm.length)}
const HEATW=[0,0,0,0,.5,1,1,1,.5,0,0,0];
function heatF(m){return 1-num(S.bio.heat)/100*HEATW[m]}
function heatAt(m0,d){const t=(m0*DPM+d)/DPM-.5,k=Math.floor(t),f=t-k;const w=HEATW[((k%12)+12)%12]*(1-f)+HEATW[(((k+1)%12)+12)%12]*f;return 1-num(S.bio.heat)/100*w}
function calM(m0,d){return ((Math.floor((m0*DPM+d)/DPM))%12+12)%12}
function benchP(y){const B=S.bio;const q=[[num(B.b1L),num(B.b1P)],[num(B.b2L),num(B.b2P)],[num(B.b3L),num(B.b3P)]].sort((x,z)=>x[0]-z[0]);
 const lin=(i,j)=>q[i][1]+(q[j][1]-q[i][1])*(y-q[i][0])/Math.max(.01,q[j][0]-q[i][0]);
 const v=y<=q[1][0]?lin(0,1):lin(1,2);return clamp(v,num(B.cullVal),q[2][1]*1.3)}
function stageF(dim,dry){if(dry)return .8;if(dim<=30)return 1;if(dim<=150)return 1-.18*(dim-30)/120;return Math.max(.6,.82-.14*(dim-150)/90)}
function ageF(L){const p=PROF.prime;return L<=p?1:Math.pow(.92,L-p)}
function calfValAt(ageD){const B=S.bio;const full=Math.max(1,(num(B.afc)-5)*DPM);return num(B.calfNew)+(num(B.phVal)-num(B.calfNew))*clamp(ageD/full,0,1)}
// Expected days from calving to conception (failures counted at the give-up day)
function openDays(m0,calvAbs,from,crM,delay,noWait){
 const B=S.bio,cyc=Math.max(15,num(B.cycle));
 if(num(B.fixedCI)>0)return{d:Math.max(num(B.fixedCI)-num(B.gest),from+cyc/2),fail:0};
 let t=(noWait?from:Math.max(num(B.vwp),from))+cyc/2+(delay||0),s=1,E=0;const cap=Math.max(num(B.openCap),t);
 for(;t<=cap;t+=cyc){const p=clamp(num(B.hdr)/100*num(B.cr)/100*crM*num(S.bio.season[calM(m0,calvAbs+t)])/100,0,.95);E+=s*p*t;s*=1-p;}
 return{d:E+s*cap,fail:s};
}

// ---------- Simulation ----------
// o: {months, exit:'keep'|'dryoff', dP: milk price change, ys: milk scale}
function simulate(a,o,ins){
 const B=S.bio,m0=num(a.month)%12;ins=ins||inspect(a);
 const months=Math.max(1,Math.round(o.months)),D=Math.round(months*DPM);
 const ys=(o.ys||1)*ins.yF,price=num(B.milkP)+(o.dP||0),ex=num(S.g.exitPct)/100;
 const gest=num(B.gest),dryT=num(B.dryT),lactMax=num(B.lactMax),cullL=Math.max(1,num(B.cullLact));
 const cv=k=>curveFor(k);
 let phase,lact,dim=0,calvAbs=0,nextC=Infinity,lactEnd=0,peak=0,basePeak,baseL,failP=null,ci=null,ciNext=null;
 const aiDays=new Set();
 const status=a.status;
 if(status==="milk"){
  lact=Math.max(1,Math.round(num(a.parity)));dim=clamp(Math.round(num(a.dim)),1,600);calvAbs=-dim;phase="milk";
  peak=Math.max(.5,num(a.yieldL))*ys/(W(dim,cv(lact))*heatAt(m0,0));basePeak=peak;baseL=lact;
 }else if(status==="dry"){lact=Math.max(1,Math.round(num(a.parity)));phase="dry";basePeak=Math.max(.5,num(a.yieldL))*ys;baseL=lact+1;}
 else{lact=0;phase="heifer";basePeak=Math.max(.5,num(a.yieldL))*ys;baseL=1;}
 const peakFor=k=>k===baseL?basePeak:Math.min(basePeak*pmult(k)/pmult(baseL),Math.max(num(B.peakCap),basePeak));
 const last=l=>l>=cullL;
 const pregNow=pregClaimed(a)&&ins.pregOK&&num(a.pregMo)>0;
 if(status==="milk"){
  if(pregNow)nextC=Math.max(1,Math.round(gest-num(a.pregMo)*DPM));
  else if(!last(lact)){const od=openDays(m0,calvAbs,dim,ins.crM,ins.delay);failP=od.fail;const c=Math.max(1,Math.round(calvAbs+od.d));nextC=c+gest;aiDays.add(c);}
  lactEnd=isFinite(nextC)?Math.min(lactMax,nextC-calvAbs-dryT):lactMax;
  if(isFinite(nextC))ci=nextC-calvAbs;
 }else{
  if(pregNow)nextC=Math.max(1,Math.round(gest-num(a.pregMo)*DPM));
  else{const od=openDays(m0,0,0,ins.crM,ins.delay,true);failP=od.fail;const c=Math.max(1,Math.round(od.d));nextC=c+gest;aiDays.add(c);}
 }
 const firstCalving=isFinite(nextC)?nextC:null;const dim0=dim;const peak0=status==="milk"?peak:basePeak,lactEnd0=lactEnd;
 const damValue=(scale)=>{
  scale=scale||1;
  if(phase==="heifer")return Math.max(num(B.cullVal),benchP(peakFor(1)*scale*W(20,cv(1)))*num(B.hfac)/100);
  if(phase==="dry"&&last(lact))return num(B.cullVal);
  const k=phase==="milk"?lact:lact+1;
  const v=benchP(peakFor(k)*scale*W(20,cv(k)))*stageF(dim,phase==="dry")*ageF(k+ins.ageAdd)-num(B.calfNew);
  return Math.max(num(B.cullVal),v);
 };
 const calves=[];let footCash=0;
 if(a.calf==="F")calves.push({born:-Math.round(num(a.calfAge)*DPM),share:num(B.calfSurv)/100});
 if(a.calf==="M")footCash=num(B.maleCalf);
 const footVal=a.calf==="F"?calfValAt(num(a.calfAge)*DPM):a.calf==="M"?num(B.maleCalf):0;
 // market reference uses the stated yield (no evidence cut)
 const marketRef=num(a.mkt)>0?num(a.mkt):damValue(1/ins.yF)+footVal;
 const past=[];
 if(status==="milk"){for(let t=1;t<dim;t++)past.push(peak*W(t,cv(lact))*heatAt(m0,calvAbs+t));}
 // this-lactation totals
 let lactTot=0,remL=0;
 if(status==="milk"){for(let t=1;t<=Math.max(lactEnd,dim-1);t++){const y=peak*W(t,cv(lact))*heatAt(m0,calvAbs+t);lactTot+=y;if(t>=dim&&t<=lactEnd)remL+=y;}}
 const remDays=status==="milk"?Math.max(0,lactEnd-dim+1):0;
 const mo=[],daily=[],bands=[],marks=[];let exited=false,exitM=null,exitWhy=null,dryStart=null;
 const exitSale=(d,why)=>{const M=mo[Math.floor(d/DPM)];const dv=damValue();let cv2=0;for(const c of calves)cv2+=c.share*calfValAt(d-c.born);M.sale+=(dv+cv2)*(1-ex);exited=true;exitM=M.m;exitWhy=why;};
 for(let d=0;d<D;d++){
  const mi=Math.floor(d/DPM);
  if(!mo[mi]){mo[mi]={m:mi+1,cal:calM(m0,d),L:0,milkD:0,dryD:0,rev:0,cost:0,calf:0,sale:0,ev:[],dv0:exited?0:damValue()};if(!exited)mo[mi].cost+=mo[mi].dv0*num(B.mort)/100/12;}
  const M=mo[mi];
  if(d===0&&footCash){M.calf+=footCash;}
  if(exited){daily.push(null);continue;}
  if(phase!=="milk"&&d>=nextC){
   if(dryStart!==null){bands.push([dryStart,d]);dryStart=null;}
   lact++;phase="milk";dim=1;calvAbs=d;peak=peakFor(lact);M.ev.push("calve");marks.push(d);
   const fs=num(B.female)/100,cs=num(B.calfSurv)/100;M.calf+=(1-fs)*cs*num(B.maleCalf);calves.push({born:d,share:fs*cs});
   if(!last(lact)){const od=openDays(m0,d,0,ins.crM,0);const c=Math.round(d+od.d);nextC=c+gest;aiDays.add(c);if(ciNext===null)ciNext=nextC-d;}else nextC=Infinity;
   lactEnd=isFinite(nextC)?Math.min(lactMax,nextC-d-dryT):lactMax;
  }
  if(phase==="milk"&&dim>lactEnd){
   phase="dry";M.ev.push("dry");dryStart=d;
   if(last(lact)){exitSale(d,"cull");daily.push(null);continue;}
   if(o.exit==="dryoff"){exitSale(d,"dryoff");daily.push(null);continue;}
  }
  let y=0;
  if(phase==="milk"){y=peak*W(dim,cv(lact))*heatAt(m0,d);M.L+=y;M.milkD++;dim++;}else{M.dryD++;if(phase==="dry"&&dryStart===null)dryStart=d;}
  daily.push(y);
  M.rev+=y*price;
  let c=num(B.maint)+num(B.feedL)*y+num(B.over)/DPM;
  for(const cf of calves)c+=cf.share*num(B.rear)/DPM;
  if(aiDays.has(d))c+=num(B.ai);
  M.cost+=c;
 }
 if(dryStart!==null)bands.push([dryStart,D]);
 // monthly roll-up
 const deal=Math.max(0,num(a.price)-num(a.disc));
 const acq=num(a.transport)+num(a.broker)+num(a.tests)+num(a.quar);
 const outlay=deal+acq;
 let cum=0,pay=null,totL=0,totCost=0,totRev=0;
 const damEnd=exited?0:damValue();
 mo.forEach((M,i)=>{
  M.net=M.rev+M.calf+M.sale-M.cost;cum+=M.net;M.cum=cum;totL+=M.L;totCost+=M.cost;totRev+=M.rev;
  const dEnd=Math.min(D-1,Math.round(M.m*DPM)-1);
  M.dam=exited&&M.m>=exitM?0:(i+1<mo.length?mo[i+1].dv0:damEnd);
  let cvv=0;for(const c of calves)if(c.born<=dEnd)cvv+=c.share*calfValAt(dEnd-c.born);M.calves=exited&&M.m>=exitM?0:cvv;
  M.wealth=M.cum+(M.dam+M.calves)*(1-ex)-outlay;
  if(pay===null&&cum>=outlay)pay=M.m;
 });
 const end=mo[mo.length-1];
 const damNet=damEnd*(1-ex),calvNet=end.calves*(1-ex);
 let be=null;for(const M of mo){if(be===null&&M.wealth>=0)be=M.m;}
 const wealthEnd=cum+damNet+calvNet-outlay;
 const tEnd=exited?exitM:months;
 const r=num(S.g.reqRet)/100;
 const ceiling=Math.max(0,(cum+damNet+calvNet-acq)/Math.pow(1+r,tEnd/12));
 return {a,ins,months,tEnd,exited,exitWhy,exitM,deal,acq,outlay,mo,daily,past,bands,marks,cum,damEnd,damNet,calvNet,wealthEnd,
  pay,be,marketRef,ceiling,totL,totCost,totRev,peakNow:peak0,peakDay:num(B.peakDay),lactTot,remL,remDays,lactEnd:lactEnd0,
  dim:dim0,status,ci,ciNext,failP,firstCalving,footVal,price,
  nextTot:(()=>{const k=status==="milk"?Math.max(1,Math.round(num(a.parity)))+1:baseL;const L=Math.round(Math.min(lactMax,(ciNext||ci||num(B.lact)+dryT)-dryT));let s2=0;const p=peakFor(k);for(let t=1;t<=L;t++)s2+=p*W(t,cv(k));return{k,L,tot:s2,peak:p}})()};
}

// Recommended price from a simulation
function priceAdvice(res){
 const ins=res.ins,B=S.bio;
 const riskCeil=res.ceiling*ins.factor;
 const meat=Math.max(0,num(B.cullVal)*(1-num(S.g.exitPct)/100)-res.acq);
 const walk=Math.max(meat,Math.min(riskCeil,res.marketRef));
 const disc=Math.max(0,num(res.a.disc));
 const open=Math.round(Math.max(walk*.7,walk-disc)/1000)*1000,target=Math.round((open+walk)/2/1000)*1000;
 const ask=num(res.a.price),deal=res.deal;
 const ok=res.wealthEnd>0,ratio=deal/Math.max(1,walk);
 let cls="",tag,head;
 if(ins.flags.length){cls="warn";tag=["HOLD: CLEAR THE RED FLAGS","رکیں: سنگین نشانیاں پہلے دور کریں"];head=[`Do not finalise until ${ins.flags.length} red flag(s) are resolved or cleared by a vet.`,`جب تک ${ins.flags.length} سنگین نشانی/نشانیاں دور یا ڈاکٹر سے کلیئر نہ ہوں، سودا پکا نہ کریں۔`];}
 else if(ins.pct<55){cls="bad";tag=["PUT OFF: TOO MUCH UNCHECKED","مؤخر کریں: بہت کچھ نہیں جانچا"];head=[`Check score ${ins.pct}/100 is too low to trust any price. Finish the milk, udder, health and test checks first.`,`جانچ اسکور ${ins.pct}/100 اتنا کم ہے کہ کسی قیمت پر بھروسا نہیں۔ پہلے دودھ، تھن، صحت اور ٹیسٹ کی جانچ مکمل کریں۔`];}
 else if(ratio<=1&&ok&&ins.unknownKey.length){cls="warn";tag=["CONDITIONAL: CHECK THE GAPS FIRST","مشروط: پہلے خالی نکات جانچیں"];head=["The price is within the walk-away limit, but key checks are missing. Make the purchase depend on them.","قیمت آخری حد کے اندر ہے، مگر اہم جانچ باقی ہے۔ خریداری کو اس سے مشروط کریں۔"];}
 else if(ratio<=1&&ok){cls="";tag=["SENSIBLE BUY","مناسب خریداری"];head=["The expected price is within the walk-away limit and the market range.","متوقع قیمت آخری حد اور مارکیٹ کے دائرے کے اندر ہے۔"];}
 else if(ratio<=1.1&&ok){cls="warn";tag=["CLOSE: NEGOTIATE HARDER","قریب: مزید بھاؤ کریں"];head=["The expected price is just above the walk-away limit. Push for a bigger discount.","متوقع قیمت آخری حد سے تھوڑی اوپر ہے۔ زیادہ رعایت کے لیے زور دیں۔"];}
 else{cls="bad";tag=["OVERPRICED: WALK AWAY","مہنگا: چھوڑ دیں"];head=["The expected price is well above what she is worth to you.","متوقع قیمت اس کی آپ کے لیے قیمت سے کافی زیادہ ہے۔"];}
 return {riskCeil,walk,open,target,ask,deal,cls,tag,head,ok,meat,meatFloor:walk<=meat+1};
}
