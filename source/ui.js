// ===== UI =====
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="dairyBuy."+SP+".v1";
function fmt(n){if(!isFinite(n))return "–";const s=Math.round(Math.abs(n)).toLocaleString("en-US"),sg=n<0?"−":"";return LANG==="ur"?"⁦"+sg+s+"⁩ روپے":sg+"Rs "+s}
function fmtK(n){if(!isFinite(n))return "–";const a=Math.abs(n),sg=n<0?"−":"";if(a<100000)return fmt(n);const v=(a/100000).toFixed(2);return LANG==="ur"?"⁦"+sg+v+"⁩ لاکھ روپے":sg+"Rs "+v+" lac"}
const nf=(n,d)=>isFinite(n)?(+n).toLocaleString("en-US",{maximumFractionDigits:d||0,minimumFractionDigits:d||0}):"–";
const L_=n=>T(nf(n)+" L",nf(n)+" لیٹر");
const mon=(m)=>tt(MON[((m%12)+12)%12]);
function calLabel(a,monthIdx){ // month 1 = purchase month
 const m0=num(a.month)%12,base=NOW.getFullYear()+(m0<NOW.getMonth()-2?1:0),abs=m0+monthIdx-1;return mon(abs)+" "+(base+Math.floor(abs/12))}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const t=localStorage.getItem(KEY);if(!t)return;const o=JSON.parse(t);if(!o||o.v!==1)return;const d=defaultState();
 S=Object.assign(d,o);S.bio=Object.assign(bioDefaults(),o.bio||{});S.g=Object.assign(d.g,o.g||{});S.a=newAnimal(o.a||{});S.list=(o.list||[]).map(x=>newAnimal(x));}catch(e){}}
function get(p){return p.split(".").reduce((o,k)=>o==null?undefined:o[k],S)}
function set(p,v){const ks=p.split(".");let o=S;for(let i=0;i<ks.length-1;i++){if(o[ks[i]]==null)o[ks[i]]={};o=o[ks[i]];}o[ks[ks.length-1]]=v}
const idOf=p=>"f_"+p.replace(/\W/g,"_");

// ---------- field helpers ----------
function F(p,label,sub,attr){return `<div class="f"><label for="${idOf(p)}">${label}${sub?`<small>${sub}</small>`:""}</label><input type="number" inputmode="decimal" id="${idOf(p)}" data-p="${p}" value="${esc(get(p))}" ${attr||""}></div>`}
function TX(p,label,ph,area){return `<div class="f wide"><label for="${idOf(p)}">${label}</label>${area?`<textarea id="${idOf(p)}" data-p="${p}" data-t="s" placeholder="${esc(ph||"")}">${esc(get(p))}</textarea>`:`<input type="text" id="${idOf(p)}" data-p="${p}" data-t="s" placeholder="${esc(ph||"")}" value="${esc(get(p))}">`}</div>`}
function SEL(p,label,opts,sub){const v=String(get(p));return `<div class="f"><label for="${idOf(p)}">${label}${sub?`<small>${sub}</small>`:""}</label><select id="${idOf(p)}" data-p="${p}" data-t="${typeof get(p)==="number"?"n":"s"}">${opts.map(o=>`<option value="${o[0]}"${String(o[0])===v?" selected":""}>${o[1]}</option>`).join("")}</select></div>`}
function SEG(p,label,opts){const v=String(get(p));const tp=typeof get(p)==="number"?"n":"s";return `${label?`<span class="lbl">${label}</span>`:""}<div class="seg" role="group">${opts.map(o=>`<button type="button" data-seg="${p}" data-t="${tp}" data-v="${o[0]}" class="${String(o[0])===v?"on":""}" aria-pressed="${String(o[0])===v}">${o[1]}</button>`).join("")}</div>`}
function CHK(id){
 const c=chk(id);if(!applies(c,S.a))return "";const v=S.a.checks[id]||"unk";
 const opt=c.o.find(x=>x[0]===v)||c.o[c.o.length-1];const mx=Math.max(...c.o.map(optScore));
 let label=tt(c.l);if(id==="temp")label+=` (${T("normal","نارمل")} ${PROF.temp})`;
 return `<div class="chk"><div class="q">${label}<span>${optScore(opt)}/${mx}</span></div><div class="opts" role="radiogroup">${c.o.map(o=>`<button type="button" role="radio" aria-checked="${o[0]===v}" data-chk="${id}" data-v="${o[0]}" class="${o[0]===v?"on":""} ${o[0]==="unk"?"unk":""}">${T(o[1],o[2])}</button>`).join("")}</div></div>`;
}
function msgList(arr,cls){return arr.length?`<div class="box ${cls}"><ul>${arr.map(m=>`<li>${tt(m)}</li>`).join("")}</ul></div>`:""}

// ---------- computing ----------
let RES=null,PA=null;
function compute(){const ins=inspect(S.a);RES=simulate(S.a,{months:num(S.g.horizon)||24,exit:S.g.exit},ins);PA=priceAdvice(RES);}

// ---------- header and tabs ----------
const ICON={check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6M9 4a1 1 0 0 0-1 1v1h8V5a1 1 0 0 0-1-1M8 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2M8.5 13.5l2.5 2.5 4.5-5"/></svg>',
 cmp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20V10M12 20V4M19 20v-7M3 20h18"/></svg>',
 set:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>'};
function renderHead(){
 document.documentElement.lang=LANG==="ur"?"ur":"en";document.documentElement.dir=LANG==="ur"?"rtl":"ltr";
 document.title=tt(PROF.title);$("h1").innerHTML=`<span class="tl">${esc(tt(PROF.title))}</span><span class="ts">${esc(tt(PROF.short))}</span>`;$("sub").textContent=tt(PROF.sub);
 $("langBtn").textContent=LANG==="ur"?"English":"اردو";
 const n=S.list.length;
 const tabs=[["check",T("Check an animal","جانور کی جانچ"),T("Check","جانچ")],["cmp",T("Compare shortlist","شارٹ لسٹ کا موازنہ")+` (${n})`,T("Compare","موازنہ")+(n?` (${n})`:"")],["set",T("Settings and sources","سیٹنگز اور ماخذ"),T("Settings","سیٹنگز")]];
 $("tabs").innerHTML=tabs.map(t=>`<button type="button" data-tab="${t[0]}" class="${S.tab===t[0]?"on":""}" aria-current="${S.tab===t[0]?"page":"false"}"><span class="ic">${ICON[t[0]]}</span><span class="tl">${t[1]}</span><span class="ts">${t[2]}</span></button>`).join("");
}
function render(){
 compute();renderHead();
 if(S.tab==="check")renderCheck();else if(S.tab==="cmp")renderCmp();else renderSet();
 renderMob();save();
}
function refresh(){ // after typing: update outputs only
 compute();
 if(S.tab==="check"){const o=$("stepOut");if(o)o.innerHTML=stepOut(S.step);const sd=$("side");if(sd)sd.innerHTML=sideHTML();const sp=$("stepper");if(sp)sp.innerHTML=stepperHTML();drawCharts();}
 else if(S.tab==="cmp"){const o=$("cmpOut");if(o){o.innerHTML=cmpOut();drawCharts();}}
 else{const o=$("setPrev");if(o)o.innerHTML=setPreview();}
 renderHead();renderMob();save();
}

// ---------- check tab ----------
function stepState(n){
 const ins=RES.ins;const rows=ins.rows.filter(r=>r.st===n);
 const flag=CHECKS.some(c=>c.st===n&&c.crit&&applies(c,S.a)&&c.crit[S.a.checks[c.id]]);
 const done=rows.length?rows.every(r=>!r.unk):n<S.step;
 return flag?"flag":done&&n!==S.step?"done":"";
}
function stepperHTML(){return STEPS.map(s=>`<li><button type="button" data-step="${s.n}" class="${s.n===S.step?"on":""} ${stepState(s.n)}"><span class="n">${stepState(s.n)==="flag"?"!":s.n}</span><span class="sl">${tt(s.t)}</span></button></li>`).join("")}
function renderCheck(){
 const s=STEPS[S.step-1];
 $("app").innerHTML=`<div class="wrap"><div><ol class="stepper" id="stepper">${stepperHTML()}</ol>
 <section class="panel" id="stepBox"><h2>${T("Step","مرحلہ")} ${s.n} ${T("of","از")} 7 · ${tt(s.t)}</h2>
 <div class="guide"><b>${T("What to do","کیا کریں")}</b><ol>${s.g.map((x,i)=>`<li>${tt(x)}${s.n===3&&i===4?PROF.temp+".":""}${s.n===5&&i===0?tt(PROF.vacc)+".":""}</li>`).join("")}${s.n===3?`<li>${tt(PROF.teeth)}</li>`:""}${s.n===4?`<li>${tt(PROF.breedNote)}</li>`:""}${s.n===2&&PROF.letNote[0]?`<li>${tt(PROF.letNote)}</li>`:""}</ol></div>
 ${stepBody(s.n)}<div id="stepOut">${stepOut(s.n)}</div>
 <div class="stepnav">${s.n>1?`<button type="button" class="btn ghost" data-step="${s.n-1}">${T("← Back","→ پیچھے")}</button>`:"<span></span>"}${s.n<7?`<button type="button" class="btn" data-step="${s.n+1}">${T("Next: "+STEPS[s.n].t[0]+" →","اگلا: "+STEPS[s.n].t[1]+" ←")}</button>`:`<button type="button" class="btn ghost" data-act="new">${T("Start a new animal","نیا جانور شروع کریں")}</button>`}</div>
 </section></div><aside class="side" id="side">${sideHTML()}</aside></div>`;
 drawCharts();
}
function stepBody(n){
 const a=S.a;
 if(n===1){
  const st=[["milk",T("In milk","دودھ میں")],["dry",T("Dry and pregnant","خشک اور گابھن")],["heifer",tt(PROF.heifer)]];
  let h=TX("a.name",T("Name or tag number","نام یا ٹیگ نمبر"),T("e.g. Black cow, tag 114","مثلاً کالی، ٹیگ 114"));
  h+=SEG("a.status",T("What is she now?","ابھی کس حالت میں ہے؟"),st);
  if(a.status!=="heifer")h+=SEG("a.parity",T("Calvings so far (this one included)","اب تک کتنے بیانے (موجودہ سمیت)"),[1,2,3,4,5,6,7,8].map(x=>[x,String(x)]));
  if(a.status==="milk"){
   h+=F("a.dim",T("Days since she calved","بیانے کو کتنے دن ہوئے"),T("Ask the calving date; day 1–30 is fresh","بیانے کی تاریخ پوچھیں؛ 1–30 دن تازہ"),'min="1" max="500" step="1"');
   h+=F("a.yieldL",T("Milk per day now (morning + evening)","روزانہ دودھ ابھی (صبح + شام)"),T("Litres; you will verify it in step 2","لیٹر؛ مرحلہ 2 میں تصدیق کریں گے"),'min="0.5" step="0.5"');
  }else{
   h+=F("a.yieldL",a.status==="heifer"?T("Expected best daily milk in her first lactation","پہلے دور میں متوقع زیادہ سے زیادہ روزانہ دودھ"):T("Expected best daily milk next lactation","اگلے دور میں متوقع زیادہ سے زیادہ روزانہ دودھ"),a.status==="heifer"?T("Litres at peak. Ask for her mother's yield; a first calver gives about 80% of a mature animal","چوٹی پر لیٹر۔ ماں کا دودھ پوچھیں؛ پہلی بار سوئی بالغ جانور کا تقریباً 80% دیتی ہے"):T("Litres at peak; about her best day last lactation","چوٹی پر لیٹر؛ پچھلے دور کا بہترین دن"),'min="0.5" step="0.5"');
  }
  h+=SEG("a.calf",T("Calf with her?","ساتھ بچہ؟"),[["none",T("No calf","بچہ نہیں")],["F",tt(PROF.calfF)],["M",tt(PROF.calfM)]]);
  if(a.calf!=="none")h+=F("a.calfAge",T("Calf age","بچے کی عمر"),T("months","ماہ"),'min="0" max="24" step="1"');
  h+=F("a.price",T("Asking price","مانگی گئی قیمت"),T("Rs, including the calf if it comes with her","روپے، بچہ ساتھ ہو تو اس سمیت"),'min="0" step="5000"');
  h+=F("a.disc",T("Usual bargaining room","عام بھاؤ تاؤ کی گنجائش"),T("Rs off the asking price; up to 75,000 is typical","مانگی گئی قیمت سے کمی؛ عموماً 75,000 تک"),'min="0" step="5000"');
  h+=SEL("a.month",T("Month of purchase","خریداری کا مہینہ"),MON.map((m,i)=>[i,tt(m)]),T("Sets the season for heat and breeding","گرمی اور افزائش کے موسم کے لیے"));
  return h;
 }
 if(n===2){
  if(a.status!=="milk")return `<div class="box">${T("She is not in milk, so there is nothing to measure. Still check the udder: four soft, even quarters with no hard lumps.","یہ دودھ میں نہیں، اس لیے ناپنے کو کچھ نہیں۔ پھر بھی حوانہ دیکھیں: چاروں تھن نرم اور برابر، کوئی سخت گلٹی نہیں۔")}</div>`;
  return CHK("milkEv")+F("a.yieldL",T("Milk you measured per day","آپ کا ناپا ہوا روزانہ دودھ"),T("Litres, morning + evening","لیٹر، صبح + شام"),'min="0.5" step="0.5"')+CHK("udder")+CHK("surf")+CHK("letdown");
 }
 if(n===3)return CHK("walk")+CHK("bcs")+CHK("look")+CHK("temp")+CHK("skin")+CHK("teeth")+CHK("history")+TX("a.notes",T("Notes: illness, medicines, what you saw","نوٹس: بیماری، دوائیں، جو دیکھا"),T("Mastitis, milk fever, pneumonia, abortion, treatments…","ساڑو، ملک فیور، نمونیا، بچہ ضائع، علاج…"),true);
 if(n===4){
  const po=a.status==="milk"?[["open",T("Not pregnant","گابھن نہیں")],["vet",T("Pregnant, vet confirmed","گابھن، ڈاکٹر کی تصدیق")],["seller",T("Pregnant, seller's word","گابھن، بیچنے والے کی بات")]]:[["vet",T("Pregnant, vet confirmed","گابھن، ڈاکٹر کی تصدیق")],["seller",T("Pregnant, seller's word","گابھن، بیچنے والے کی بات")],["open",T("Not pregnant","گابھن نہیں")]];
  let h=SEG("a.preg",T("Pregnancy","حمل"),po);
  if(a.preg!=="open")h+=F("a.pregMo",T("Months pregnant","کتنے ماہ کی گابھن"),T("As the vet estimates","ڈاکٹر کے اندازے کے مطابق"),'min="1" max="10" step="1"');
  return h+CHK("calvDate")+CHK("repro")+CHK("hbreed")+CHK("heat");
 }
 if(n===5)return CHK("vacc")+CHK("tests")+CHK("records")+TX("a.vet",T("Vet or inspector, and date","ڈاکٹر یا معائنہ کار، اور تاریخ"),T("Name, date, phone","نام، تاریخ، فون"))+TX("a.cond",T("Your own purchase conditions","آپ کی اپنی خریداری کی شرائط"),T("Re-test, return within 7 days, money held back…","دوبارہ ٹیسٹ، 7 دن میں واپسی، رقم روکنا…"),true);
 if(n===6){
  return `<div class="two"><div>${F("g.horizon",T("Months to project","کتنے ماہ کا حساب"),T("12 to 60","12 تا 60"),'min="12" max="60" step="6"')}
  ${SEG("g.exit",T("Plan for her","اس کا منصوبہ"),[["keep",T("Keep her","رکھیں")],["dryoff",T("Sell when she dries off","خشک ہونے پر بیچیں")]])}
  ${F("bio.milkP",T("Milk sale price","دودھ کی فروخت قیمت"),T("Rs per litre","روپے فی لیٹر"),'min="0" step="5"')}
  ${F("bio.feedL",T("Feed per litre of milk","فی لیٹر دودھ خوراک"),T("Rs per litre","روپے فی لیٹر"),'min="0" step="5"')}
  ${F("bio.maint",T("Basic daily ration","بنیادی روزانہ خوراک"),T("Rs per day, milking or dry","روپے روزانہ، دودھ یا خشک"),'min="0" step="25"')}
  ${F("bio.over",T("Labour, vet, power and shed","مزدوری، ڈاکٹر، بجلی اور شیڈ"),T("Rs per month","روپے ماہانہ"),'min="0" step="500"')}</div>
  <div>${F("a.transport",T("Transport and loading","ٹرانسپورٹ اور لوڈنگ"),"",'min="0" step="1000"')}${F("a.broker",T("Broker or market fee","دلال یا منڈی فیس"),"",'min="0" step="1000"')}${F("a.tests",T("Vet check and tests","ڈاکٹری معائنہ اور ٹیسٹ"),"",'min="0" step="1000"')}${F("a.quar",T("Quarantine and settling in","قرنطینہ اور ماحول میں ڈھلنا"),"",'min="0" step="1000"')}${F("a.reserve",T("Cash to keep aside for surprises","ہنگامی ضرورت کے لیے رقم"),T("Not counted in the cost","لاگت میں شامل نہیں"),'min="0" step="1000"')}</div></div>
  <p class="note">${T("Milk price and costs here change the settings for every animal. All other biology is in Settings.","یہاں دودھ کی قیمت اور خرچ بدلنے سے ہر جانور کی سیٹنگ بدلتی ہے۔ باقی سب سیٹنگز میں ہے۔")}</p>`;
 }
 if(n===7)return F("a.mkt",T("Your own market price for a similar animal","ایسے جانور کی آپ کی اپنی مارکیٹ قیمت"),T("Rs; 0 uses your price points in Settings. Use a dealer's rate card here.","روپے؛ 0 پر سیٹنگز کے قیمت نقطے استعمال ہوں گے۔ ڈیلر کا ریٹ کارڈ یہاں لکھیں۔"),'min="0" step="5000"');
 return "";
}
function insMsgs(n){const ins=RES.ins;const fl=[],wa=[];for(const c of CHECKS){if(c.st!==n||!applies(c,S.a)||c.special)continue;const v=S.a.checks[c.id]||"unk";if(c.crit&&c.crit[v])fl.push(c.crit[v]);if(c.warn&&c.warn[v])wa.push(c.warn[v]);}
 return msgList(fl,"bad")+msgList(wa,"warn");}
function stepOut(n){
 const r=RES,a=S.a;
 if(n===1){
  let t;
  if(a.status==="milk")t=T(`Today's ${nf(num(a.yieldL),1)} L on day ${nf(r.dim)} of lactation ${nf(num(a.parity))} points to a peak of about <b>${nf(r.peakNow/ r.ins.yF,1)} L/day</b> and about <b>${L_(r.lactTot/r.ins.yF)}</b> in this lactation (${nf(r.lactEnd)} days).`,`آج کا ${nf(num(a.yieldL),1)} لیٹر، دور نمبر ${nf(num(a.parity))} کے ${nf(r.dim)}ویں دن، یعنی تقریباً <b>${nf(r.peakNow/r.ins.yF,1)} لیٹر/دن</b> کی چوٹی اور اس دور میں تقریباً <b>${L_(r.lactTot/r.ins.yF)}</b> (${nf(r.lactEnd)} دن)۔`);
  else t=T(`A peak of ${nf(num(a.yieldL),1)} L/day means about <b>${L_(r.nextTot.tot/r.ins.yF)}</b> in her next lactation (${nf(r.nextTot.L)} days).`,`${nf(num(a.yieldL),1)} لیٹر/دن کی چوٹی کا مطلب اگلے دور میں تقریباً <b>${L_(r.nextTot.tot/r.ins.yF)}</b> (${nf(r.nextTot.L)} دن)۔`);
  return `<div class="box ok">${t}<br>${T("Similar animals sell for about","ایسے جانور تقریباً اتنے میں بکتے ہیں")} <b>${fmt(r.marketRef)}</b>${num(a.mkt)>0?"":T(" (from your price points)"," (آپ کے قیمت نقطوں سے)")}.</div>`;
 }
 if(n===2){if(a.status!=="milk")return "";return `<div class="box ok">${T("Milk used in the money figures","حساب میں استعمال ہونے والا دودھ")}: <b>${nf(num(a.yieldL)*r.ins.yF,1)} ${T("L/day","لیٹر/دن")}</b> (${T("stated","بتایا")} ${nf(num(a.yieldL),1)} × ${nf(r.ins.yF,2)}).</div>`+insMsgs(2);}
 if(n===3)return insMsgs(3);
 if(n===4){
  let t="";
  const fc=r.firstCalving;
  if(fc!=null){const m=Math.floor(fc/DPM)+1;t+=T(`Expected ${a.status==="milk"&&a.preg!=="vet"?"next ":""}calving: <b>month ${m}</b> after purchase (${calLabel(a,m)}).`,`متوقع ${a.status==="milk"&&a.preg!=="vet"?"اگلا ":""}بیانہ: خریداری کے <b>${m}ویں ماہ</b> (${calLabel(a,m)})۔`);}
  const ci=r.ci||r.ciNext;if(ci)t+=" "+T(`Calving interval about <b>${nf(ci)} days</b> (${nf(ci/DPM,1)} months).`,`بیانے کا وقفہ تقریباً <b>${nf(ci)} دن</b> (${nf(ci/DPM,1)} ماہ)۔`);
  if(r.failP!=null)t+=" "+T(`Chance she is still not pregnant by day ${nf(num(S.bio.openCap))}: <b>${nf(r.failP*100)}%</b>.`,`${nf(num(S.bio.openCap))}ویں دن تک گابھن نہ ہونے کا امکان: <b>${nf(r.failP*100)}%</b>۔`);
  if(num(S.bio.fixedCI)>0)t+=" "+T("(Fixed calving interval from Settings.)","(سیٹنگز سے مقررہ وقفہ۔)");
  return `<div class="box ok">${t}</div>`+insMsgs(4)+(pregClaimed(a)&&a.preg==="seller"?msgList([["Pregnancy is on the seller's word only, so the money figures treat her as not pregnant until a vet confirms it.","حمل صرف بیچنے والے کی بات پر ہے، اس لیے ڈاکٹر کی تصدیق تک حساب میں اسے غیر گابھن مانا گیا ہے۔"]],"warn"):"");
 }
 if(n===5){const ins=r.ins;
  return insMsgs(5)+`<h3>${T("Check score so far","اب تک کا جانچ اسکور")}: ${ins.pct}/100</h3><div class="bar"><i style="width:${ins.pct}%"></i></div>
  <div class="grid3">${ins.rows.map(x=>`<div class="kv"><span>${tt(x.l)}${x.unk?` <span class="mid">(${T("not checked","نہیں جانچا")})</span>`:""}</span><b>${x.score}/${x.max}</b></div>`).join("")}</div>
  <p class="note">${T("The score is not a vet certificate. Unknown counts as a risk, not as healthy.","اسکور ڈاکٹری سرٹیفکیٹ نہیں۔ نامعلوم کو خطرہ سمجھا جاتا ہے، صحت مند نہیں۔")}</p>`;}
 if(n===6)return moneyOut();
 if(n===7)return priceOut();
 return "";
}
function moneyOut(){
 const r=RES,a=S.a,neg=v=>v<0?" neg":"";
 const m12=r.mo.slice(0,12),milk12=m12.reduce((s,m)=>s+m.L,0),cash12=m12.reduce((s,m)=>s+m.net,0);
 const yrs=r.tEnd/12,cashYr=r.cum/Math.max(.5,yrs);
 let h=`<div class="kpis">
 <div class="kpi"><div class="l">${T("Milk in the first 12 months","پہلے 12 ماہ کا دودھ")}</div><div class="v">${L_(milk12)}</div><div class="s">${T("Average","اوسط")} ${nf(milk12/365,1)} ${T("L/day over the year","لیٹر/دن سال بھر")}</div></div>
 <div class="kpi"><div class="l">${T("Cash profit, first 12 months","پہلے 12 ماہ کا نقد منافع")}</div><div class="v${neg(cash12)}">${fmtK(cash12)}</div><div class="s">${T("Milk and calf sales minus feed and running costs","دودھ اور بچوں کی فروخت منفی خوراک اور خرچ")}</div></div>
 <div class="kpi"><div class="l">${T("Market reference","مارکیٹ حوالہ")}</div><div class="v">${fmtK(r.marketRef)}</div><div class="s">${T("Asking","مانگی")} ${fmtK(num(a.price))}</div></div>
 <div class="kpi"><div class="l">${T("Gain over","فائدہ")} ${nf(r.tEnd)} ${T("months, after resale","ماہ، دوبارہ فروخت سمیت")}</div><div class="v${neg(r.wealthEnd)}">${fmtK(r.wealthEnd)}</div><div class="s">${nf(r.wealthEnd/r.outlay*100)}% ${T("on","بر")} ${fmtK(r.outlay)} ${T("spent","خرچ")}</div></div></div>`;
 h+=`<h3>${T("Milk curve: before and after purchase","دودھ کا خط: خریداری سے پہلے اور بعد")}</h3><div class="fig"><canvas id="lc" aria-label="${T("Daily milk chart","روزانہ دودھ کا چارٹ")}"></canvas></div>
 <div class="legend"><span><i style="background:var(--mute);opacity:.5"></i>${T("Already milked","پہلے نکل چکا")}</span><span><i style="background:var(--acc)"></i>${T("Your milk","آپ کا دودھ")}</span><span><i style="background:var(--dry);border:1px solid var(--line)"></i>${T("Dry","خشک")}</span>${num(S.bio.heat)>0?`<span><i style="background:var(--hot);border:1px solid var(--warn)"></i>${T("Summer heat","گرمی")}</span>`:""}</div>`;
 const exitTxt=r.exited?(r.exitWhy==="cull"?T(`Sold for meat when she dries off in month ${r.exitM} (last lactation).`,`آخری دور: ${r.exitM}ویں ماہ خشک ہونے پر گوشت کے لیے فروخت۔`):T(`Sold when she dries off in month ${r.exitM}.`,`${r.exitM}ویں ماہ خشک ہونے پر فروخت۔`)):"";
 const dryM=r.status==="milk"?Math.floor(Math.max(0,r.lactEnd-r.dim)/DPM)+1:null;
 h+=`<div class="two"><div><h3>${T("Milk and breeding","دودھ اور افزائش")}</h3>
 ${r.status==="milk"?`<div class="kv"><span>${T("Milk used (stated","استعمال شدہ دودھ (بتایا")} ${nf(num(a.yieldL),1)} L)</span><b>${nf(num(a.yieldL)*r.ins.yF,1)} ${T("L/day","لیٹر/دن")}</b></div>
 <div class="kv"><span>${T("Peak this lactation","اس دور کی چوٹی")}</span><b>${nf(r.peakNow,1)} ${T("L/day","لیٹر/دن")}</b></div>
 <div class="kv"><span>${T("Milk left in this lactation","اس دور میں باقی دودھ")}</span><b>${L_(r.remL)} / ${nf(r.remDays)} ${T("days","دن")}</b></div>
 <div class="kv"><span>${T("Dries off","خشک ہوگی")}</span><b>${T("month","ماہ")} ${dryM}</b></div>`:""}
 <div class="kv"><span>${T("Calves","بیانہ")}</span><b>${r.firstCalving!=null?T("month","ماہ")+" "+(Math.floor(r.firstCalving/DPM)+1):"–"}</b></div>
 <div class="kv"><span>${T("Calving interval","بیانے کا وقفہ")}</span><b>${r.ci||r.ciNext?nf(r.ci||r.ciNext)+" "+T("days","دن"):"–"}</b></div>
 <div class="kv"><span>${T("Next lactation","اگلا دور")} (#${r.nextTot.k})</span><b>${L_(r.nextTot.tot)}</b></div>
 <div class="kv"><span>${T("Milk over","کل دودھ")} ${nf(r.tEnd)} ${T("months","ماہ")}</span><b>${L_(r.totL)}</b></div>
 <div class="kv"><span>${T("Cost per litre","فی لیٹر لاگت")}</span><b>${r.totL?fmt(r.totCost/r.totL):"–"}</b></div></div>
 <div><h3>${T("Money","رقم")}</h3>
 <div class="kv"><span>${T("Expected price (asking − bargaining room)","متوقع قیمت (مانگی − بھاؤ)")}</span><b>${fmt(r.deal)}</b></div>
 <div class="kv"><span>${T("Transport, fees, tests, quarantine","ٹرانسپورٹ، فیس، ٹیسٹ، قرنطینہ")}</span><b>${fmt(r.acq)}</b></div>
 <div class="kv"><span>${T("Calf with her, value now","ساتھ بچہ، موجودہ قیمت")}</span><b>${fmt(r.footVal)}</b></div>
 <div class="kv"><span>${T("Cash profit over","نقد منافع")} ${nf(r.tEnd)} ${T("months","ماہ")}</span><b class="${r.cum<0?"no":""}">${fmt(r.cum)}</b></div>
 <div class="kv"><span>${T("Her resale value at the end","آخر میں دوبارہ فروخت قیمت")}</span><b>${fmt(r.damNet)}</b></div>
 <div class="kv"><span>${T("Young stock value at the end","آخر میں بچوں کی قیمت")}</span><b>${fmt(r.calvNet)}</b></div>
 <div class="kv"><span>${T("Cash payback","نقد واپسی")}</span><b>${r.pay?r.pay+" "+T("months","ماہ"):T("not within the period","اس مدت میں نہیں")}</b></div>
 <div class="kv"><span>${T("Keep aside for surprises","ہنگامی رقم")}</span><b>${fmt(num(a.reserve))}</b></div></div></div>
 ${exitTxt?`<p class="note">${exitTxt}</p>`:""}
 <h3>${T("Month by month","ماہ بہ ماہ")}</h3><div class="scroll"><table><thead><tr><th>${T("Month","ماہ")}</th><th>${T("Stage","مرحلہ")}</th><th>${T("Milk (L)","دودھ (لیٹر)")}</th><th>${T("Milk sales","دودھ کی فروخت")}</th><th>${T("Costs","خرچ")}</th><th>${T("Net cash","خالص نقد")}</th><th>${T("Cash so far","اب تک نقد")}</th><th>${T("Gain vs cost, if sold","فائدہ بمقابلہ لاگت، اگر بیچیں")}</th></tr></thead><tbody>
 ${r.mo.map(m=>{const st=m.ev.includes("calve")?T("Calves","بیانہ"):m.ev.includes("dry")?T("Dries off","خشک"):r.exited&&m.m>r.exitM?T("Sold","فروخت"):m.milkD>m.dryD?T("Milking","دودھ"):T("Dry","خشک");
  return `<tr class="${m.ev.includes("calve")?"calve":m.milkD<m.dryD?"dry":""}"><td><b>${m.m}</b> · ${mon(m.cal)}</td><td>${st}</td><td>${nf(m.L)}</td><td>${fmt(m.rev)}</td><td>${fmt(m.cost)}</td><td class="${m.net<0?"no":"ok"}">${fmt(m.net)}</td><td>${fmt(m.cum)}</td><td class="${m.wealth<0?"no":"ok"}">${fmt(m.wealth)}</td></tr>`}).join("")}
 </tbody></table></div><p class="note">${T("Costs include feed, labour and vet, breeding, calf rearing and a monthly charge for the risk of death. The last column adds her resale value and the calves', after a","خرچ میں خوراک، مزدوری و ڈاکٹر، ملاپ، بچوں کی پرورش اور موت کے خطرے کا ماہانہ حصہ شامل ہے۔ آخری کالم میں اس کی اور بچوں کی دوبارہ فروخت قیمت شامل ہے، ")} ${nf(num(S.g.exitPct))}% ${T("dealer cut.","ڈیلر کٹوتی کے بعد۔")}</p>`;
 return h;
}
function conditions(){
 const a=S.a,c=a.checks,out=[];
 if(pregClaimed(a)&&a.preg==="seller")out.push(["A vet confirms the pregnancy and its months before you pay.","ادائیگی سے پہلے ڈاکٹر حمل اور مہینوں کی تصدیق کرے۔"]);
 if(c.tests!=="done")out.push(["Brucellosis and TB tests negative before she joins your herd, with money back if positive.","آپ کے جانوروں میں شامل ہونے سے پہلے بروسیلوسس اور ٹی بی ٹیسٹ منفی ہوں، مثبت ہونے پر رقم واپس۔"]);
 if(a.status==="milk"&&c.milkEv!=="days2")out.push([`Milk her out for one more full day; if she gives less than ${nf(num(a.yieldL),1)} L, the price drops.`,`ایک اور پورا دن دودھ نکلوائیں؛ اگر ${nf(num(a.yieldL),1)} لیٹر سے کم دے تو قیمت کم ہوگی۔`]);
 if(c.surf==="pos"||c.surf==="pos2"||c.udder==="hot")out.push(["Mastitis treated and the Surf test clear again before handover.","حوالگی سے پہلے ساڑو کا علاج اور سرف ٹیسٹ دوبارہ صاف۔"]);
 if(c.vacc!=="ver")out.push(["Vaccinate on arrival.","آتے ہی ویکسین لگائیں۔"]);
 out.push(["Keep her apart from your animals for 2–3 weeks.","2–3 ہفتے اپنے جانوروں سے الگ رکھیں۔"]);
 if(c.records!=="comp")out.push(["Written receipt with her tag number and a copy of the seller's CNIC.","ٹیگ نمبر والی تحریری رسید اور بیچنے والے کے شناختی کارڈ کی کاپی۔"]);
 if(a.cond)out.push([a.cond,a.cond]);
 return out;
}
function priceOut(){
 const r=RES,p=PA,ins=r.ins;
 const vb=`<div class="panel verdict ${p.cls}" style="margin:6px 0 10px"><span class="tag">${tt(p.tag)}</span><p style="margin:8px 0 0">${tt(p.head)}</p></div>`;
 const tiles=`<div class="prices"><div class="price"><div class="l">${T("Open your offer at","پیشکش یہاں سے شروع کریں")}</div><div class="v">${fmt(p.open)}</div></div><div class="price main"><div class="l">${T("Aim to settle at","یہاں طے کرنے کی کوشش کریں")}</div><div class="v">${fmt(p.target)}</div></div><div class="price stop"><div class="l">${T("Walk away above","اس سے اوپر چھوڑ دیں")}</div><div class="v">${fmt(p.walk)}</div></div></div>`;
 const vsAsk=p.ask>p.walk?T(`The asking price is ${fmt(p.ask-p.walk)} above the walk-away price.`,`مانگی گئی قیمت آخری حد سے ${fmt(p.ask-p.walk)} زیادہ ہے۔`):p.ask<=p.target?T("The asking price is already at or below the target. Do not overplay the bargaining; secure the conditions instead.","مانگی گئی قیمت پہلے ہی ہدف یا اس سے کم ہے۔ زیادہ بھاؤ نہ کریں؛ شرائط پکی کریں۔"):T("The asking price is between the target and the walk-away price.","مانگی گئی قیمت ہدف اور آخری حد کے درمیان ہے۔");
 const how=`<h3>${T("How the price is worked out","قیمت کیسے نکلی")}</h3>
 <div class="kv"><span>${T("What she earns you, valued at","آپ کے لیے اس کی کمائی کی قیمت،")} ${nf(num(S.g.reqRet))}% ${T("a year return","سالانہ منافع پر")}</span><b>${fmt(r.ceiling)}</b></div>
 <div class="kv"><span>${T("Cut for check score","جانچ اسکور کی کٹوتی")} ${ins.pct}/100 (−${nf((1-ins.factor)*100)}%)</span><b>${fmt(p.riskCeil)}</b></div>
 <div class="kv"><span>${T("Market reference","مارکیٹ حوالہ")}</span><b>${fmt(r.marketRef)}</b></div>
 <div class="kv"><span><b>${T("Walk-away price: the lower of the two","آخری حد: دونوں میں سے کم")}</b></span><b>${fmt(p.walk)}</b></div>
 <p class="note">${vsAsk} ${p.meatFloor?T("As a dairy animal she earns less than her meat value, so the walk-away price is set at what a butcher would pay, less the dealer cut and your costs.","دودھ کے جانور کے طور پر اس کی کمائی گوشت کی قیمت سے کم ہے، اس لیے آخری حد قصائی کی قیمت (ڈیلر کٹوتی اور خرچ منہا) رکھی گئی ہے۔"):""}</p>
 ${altPlan()}`;
 const cond=`<h3>${T("Insist on these before you pay","ادائیگی سے پہلے یہ شرائط منوائیں")}</h3><div class="box"><ul>${conditions().map(x=>`<li>${esc(tt(x))}</li>`).join("")}</ul></div>`;
 const fl=ins.flags.length?msgList(ins.flags,"bad"):"";
 const inList=S.list.some(x=>x.id===S.a.id);
 return vb+tiles+fl+how+cond+`<div class="stepnav"><button type="button" class="btn" data-act="saveList">${inList?T("Update in shortlist","شارٹ لسٹ میں اپ ڈیٹ کریں"):T("Save to shortlist","شارٹ لسٹ میں محفوظ کریں")}</button>${navigator.share?`<button type="button" class="btn ghost" data-act="share">${T("Share summary","خلاصہ بھیجیں")}</button>`:""}<button type="button" class="btn ghost" data-act="copy">${T("Copy summary","خلاصہ کاپی کریں")}</button></div><p class="note" id="copyMsg"></p>`;
}
function altPlan(){
 const alt=S.g.exit==="keep"?"dryoff":"keep";const r2=simulate(S.a,{months:num(S.g.horizon)||24,exit:alt},RES.ins);const p2=priceAdvice(r2);
 const lab=alt==="dryoff"?T("If you sell her when she dries off instead, the walk-away price would be","اگر آپ اسے خشک ہونے پر بیچ دیں تو آخری حد ہوگی"):T("If you keep her instead, the walk-away price would be","اگر آپ اسے رکھیں تو آخری حد ہوگی");
 return `<div class="box"><b>${T("Other plan","دوسرا منصوبہ")}</b><br>${lab} <b>${fmt(p2.walk)}</b> (${T("gain","فائدہ")} ${fmt(r2.wealthEnd)}). ${T("Change the plan on step 6.","منصوبہ مرحلہ 6 پر بدلیں۔")}</div>`;
}
function sideHTML(){
 const r=RES,p=PA,ins=r.ins;
 return `<div class="panel verdict ${p.cls} sidep"><span class="tag">${tt(p.tag)}</span><p style="margin:8px 0 6px;font-size:13.5px">${tt(p.head)}</p>
 <div class="row"><span>${T("Walk away above","اس سے اوپر چھوڑ دیں")}</span><b>${fmt(p.walk)}</b></div>
 <div class="row"><span>${T("Aim to settle at","ہدف قیمت")}</span><b>${fmt(p.target)}</b></div>
 <div class="row"><span>${T("Asking","مانگی گئی")}</span><b>${fmt(p.ask)}</b></div></div>
 <div class="panel sidep"><div class="row" style="border:0"><span>${T("Check score","جانچ اسکور")}</span><b>${ins.pct}/100</b></div><div class="bar"><i style="width:${ins.pct}%"></i></div>
 <div class="row"><span>${T("Red flags","سنگین نشانیاں")}</span><b class="${ins.flags.length?"no":""}">${ins.flags.length}</b></div>
 <div class="row"><span>${T("Key checks missing","اہم جانچ باقی")}</span><b class="${ins.unknownKey.length?"mid":""}">${ins.unknownKey.length}</b></div>
 <div class="row"><span>${T("Gain over","فائدہ")} ${nf(r.tEnd)} ${T("months","ماہ")}</span><b class="${r.wealthEnd<0?"no":"ok"}">${fmtK(r.wealthEnd)}</b></div>
 <div class="row"><span>${T("Market reference","مارکیٹ حوالہ")}</span><b>${fmtK(r.marketRef)}</b></div>
 <p class="note">${T("Updates as you fill in each step. Unchecked items lower the price.","ہر مرحلہ بھرنے پر بدلتا ہے۔ نہ جانچے نکات قیمت کم کرتے ہیں۔")}</p></div>`;
}
function renderMob(){
 const m=$("mob");if(S.tab!=="check"){m.style.display="none";return}m.style.display="";
 m.className=PA.cls;
 m.innerHTML=`<div class="t"><b>${tt(PA.tag)}</b>${T("Walk away above","آخری حد")} ${fmtK(PA.walk)} · ${T("score","اسکور")} ${RES.ins.pct}</div><div class="b">${S.step>1?`<button type="button" class="btn ghost small" data-step="${S.step-1}">${T("←","→")}</button>`:""}${S.step<7?`<button type="button" class="btn small" data-step="${S.step+1}">${T("Next →","اگلا ←")}</button>`:`<button type="button" class="btn small" data-act="saveList">${T("Save","محفوظ")}</button>`}</div>`;
}

// ---------- compare tab ----------
let CMP=[];
function cmpCompute(){
 const H=num(S.g.cmpH)||36,ex=S.g.cmpExit;
 CMP=S.list.map((a,i)=>{const ins=inspect(a);const r=simulate(a,{months:H,exit:ex},ins);const p=priceAdvice(r);
  const yrs=r.tEnd/12,cash12=r.mo.slice(0,12).reduce((s,m)=>s+m.net,0),cashYr=r.cum/Math.max(.5,yrs);
  const sens=[-50,-25,0,25,50].map(d=>{const q=simulate(a,{months:H,exit:ex,dP:d},ins);return q.cum/Math.max(.5,q.tEnd/12)});
  let lo=.1,hi=4;const f=s=>simulate(a,{months:H,exit:ex,ys:s},ins).ceiling-r.deal;let need=null;
  if(f(hi)>=0){for(let k=0;k<22;k++){const mid=(lo+hi)/2;if(f(mid)>=0)hi=mid;else lo=mid;}need=num(a.yieldL)*hi;}
  const tot=((r.cum+r.damNet+r.calvNet)/Math.max(1,r.outlay));const ann=tot>0?Math.pow(tot,12/r.tEnd)-1:-1;
  return {a,i,ins,r,p,cash12,cashYr,roi:cashYr/r.outlay,sens,need,ann};
 });
}
function renderCmp(){
 const g=S.g;
 $("app").innerHTML=`<div class="wrap1"><section class="panel tabbody"><h2>${T("Compare the animals you have checked","جانچے گئے جانوروں کا موازنہ")}</h2>
 <div class="two"><div>${F("g.cmpH",T("Holding period","رکھنے کی مدت"),T("months, 12 to 60","ماہ، 12 تا 60"),'min="12" max="60" step="6"')}${F("g.budget",T("Total budget","کل بجٹ"),T("Rs, for the fixed-budget table","روپے، مقررہ بجٹ ٹیبل کے لیے"),'min="0" step="100000"')}</div>
 <div>${SEG("g.cmpExit",T("Plan for each animal","ہر جانور کا منصوبہ"),[["keep",T("Keep","رکھیں")],["dryoff",T("Sell when she dries off","خشک ہونے پر بیچیں")]])}${F("g.reqRet",T("Return you want on your money","اپنی رقم پر مطلوبہ منافع"),T("% a year","% سالانہ"),'min="0" step="1"')}</div></div></section>
 <div id="cmpOut">${cmpOut()}</div>
 <section class="panel"><h2>${T("Quick add an animal","جلدی سے جانور شامل کریں")}</h2><p class="note" style="margin-top:0">${T("For a first look only: a quick-added animal has no checks, so its walk-away price carries the full risk cut. Open it in the checklist to inspect it.","صرف ابتدائی نظر کے لیے: جلدی شامل جانور کی جانچ نہیں ہوئی، اس لیے آخری حد پر پوری کٹوتی ہے۔ جانچ کے لیے اسے چیک لسٹ میں کھولیں۔")}</p>
 <div class="grid3"><div class="f wide"><label for="qa_name">${T("Name","نام")}</label><input type="text" id="qa_name"></div>
 <div class="f wide"><label for="qa_status">${T("Status","حالت")}</label><select id="qa_status"><option value="milk">${T("In milk","دودھ میں")}</option><option value="dry">${T("Dry and pregnant (vet confirmed)","خشک اور گابھن (ڈاکٹر کی تصدیق)")}</option><option value="heifer">${tt(PROF.heifer)} (${T("vet confirmed","ڈاکٹر کی تصدیق")})</option></select></div>
 <div class="f wide"><label for="qa_parity">${T("Calvings so far","اب تک بیانے")}</label><input type="number" id="qa_parity" value="2" min="0" max="10"></div>
 <div class="f wide"><label for="qa_dim">${T("Days since calving (if in milk)","بیانے کو دن (اگر دودھ میں)")}</label><input type="number" id="qa_dim" value="30" min="1"></div>
 <div class="f wide"><label for="qa_y">${T("Milk L/day (now, or expected peak)","دودھ لیٹر/دن (ابھی، یا متوقع چوٹی)")}</label><input type="number" id="qa_y" value="${PROF.defYield}" min="0.5" step="0.5"></div>
 <div class="f wide"><label for="qa_preg">${T("Months pregnant (0 = not)","کتنے ماہ کی گابھن (0 = نہیں)")}</label><input type="number" id="qa_preg" value="0" min="0" max="10"></div>
 <div class="f wide"><label for="qa_price">${T("Asking price (Rs)","مانگی گئی قیمت (روپے)")}</label><input type="number" id="qa_price" value="${PROF.defPrice}" step="5000"></div></div>
 <button type="button" class="btn" data-act="quickAdd">${T("Add to shortlist","شارٹ لسٹ میں شامل کریں")}</button></section></div>`;
 drawCharts();
}
function cmpOut(){
 cmpCompute();
 if(!CMP.length)return `<section class="panel"><p>${T("Your shortlist is empty. Check an animal and press “Save to shortlist” on step 7, or quick add one below.","آپ کی شارٹ لسٹ خالی ہے۔ کسی جانور کی جانچ کر کے مرحلہ 7 پر “شارٹ لسٹ میں محفوظ کریں” دبائیں، یا نیچے جلدی شامل کریں۔")}</p></section>`;
 const H=num(S.g.cmpH)||36,cols=["var(--s1)","var(--s2)","var(--s3)","var(--s4)","var(--s5)","var(--s6)"];
 const best=CMP.reduce((b,x)=>x.r.wealthEnd>b.r.wealthEnd?x:b,CMP[0]),bestR=CMP.reduce((b,x)=>x.ann>b.ann?x:b,CMP[0]);
 const name=x=>esc(x.a.name||T("Animal","جانور")+" "+(x.i+1));
 const anySample=CMP.some(x=>x.a.sample);
 let h=`<section class="panel verdict"><h2 style="margin-bottom:6px">${T("Result","نتیجہ")}</h2>
 <p style="margin:4px 0"><b>${name(best)}</b> ${T("gives the biggest gain over","سب سے زیادہ فائدہ دیتی ہے،")} ${nf(H)} ${T("months","ماہ میں")}: ${fmt(best.r.wealthEnd)}.</p>
 <p style="margin:4px 0"><b>${name(bestR)}</b> ${T("gives the best yearly return on the money spent","خرچ کی گئی رقم پر بہترین سالانہ منافع دیتی ہے")}: ${nf(bestR.ann*100)}%.</p>
 <p style="margin:4px 0">${(()=>{const okk=CMP.filter(x=>x.r.deal<=x.r.ceiling).map(name);return okk.length?T("Worth the expected price at your "+nf(num(S.g.reqRet))+"% return: ","آپ کے "+nf(num(S.g.reqRet))+"% منافع پر متوقع قیمت کے لائق: ")+okk.join(", ")+".":T("None is worth its expected price at your "+nf(num(S.g.reqRet))+"% return. The maximum prices below show what to pay.","آپ کے "+nf(num(S.g.reqRet))+"% منافع پر کوئی بھی متوقع قیمت کے لائق نہیں۔ نیچے زیادہ سے زیادہ قیمتیں دیکھیں۔")})()}</p>
 ${anySample?`<p class="note">${T("Animals marked “sample” are examples from your earlier tools. Remove them once you add your own.","“نمونہ” والے جانور آپ کے پچھلے ٹولز کی مثالیں ہیں۔ اپنے جانور شامل کرنے کے بعد انہیں ہٹا دیں۔")}</p>`:""}</section>`;
 h+=`<div class="cards">${CMP.map((x,k)=>{const r=x.r,a=x.a;const st=a.status==="milk"?T(`lactation ${a.parity}, day ${a.dim}`,`دور ${a.parity}، دن ${a.dim}`):a.status==="dry"?T("dry, pregnant","خشک، گابھن"):tt(PROF.heifer);
  return `<div class="card${x===best?" best":""}"><h3><i style="background:${cols[k%6]}"></i>${name(x)} ${a.sample?`<span class="pill">${T("sample","نمونہ")}</span>`:""}</h3>
  <div class="sub">${nf(num(a.yieldL),1)} ${T("L/day","لیٹر/دن")} · ${st} · ${T("asking","مانگی")} ${fmt(num(a.price))}</div>
  <div class="big${r.wealthEnd<0?" neg":""}">${fmt(r.wealthEnd)}</div><div class="sub">${T("gain over","فائدہ")} ${nf(r.tEnd)} ${T("months, after resale","ماہ، دوبارہ فروخت سمیت")}</div>
  <div class="kv"><span>${T("Cash profit, first 12 months","پہلے 12 ماہ کا نقد منافع")}</span><b class="${x.cash12<0?"no":""}">${fmt(x.cash12)}</b></div>
  <div class="kv"><span>${T("Cash return a year","سالانہ نقد منافع")}</span><b>${nf(x.roi*100)}%</b></div>
  <div class="kv"><span>${T("Total return a year, with resale","کل سالانہ منافع، فروخت سمیت")}</span><b>${nf(x.ann*100)}%</b></div>
  <div class="kv"><span>${T("Cash payback","نقد واپسی")}</span><b>${r.pay?r.pay+" "+T("months","ماہ"):T("not in period","مدت میں نہیں")}</b></div>
  <div class="kv"><span>${T("Milk over the period","مدت میں دودھ")}</span><b>${L_(r.totL)}</b></div>
  <div class="kv"><span>${T("Cost per litre","فی لیٹر لاگت")}</span><b>${r.totL?fmt(r.totCost/r.totL):"–"}</b></div>
  <div class="kv"><span>${T("Calving interval","بیانے کا وقفہ")}</span><b>${r.ci||r.ciNext?nf(r.ci||r.ciNext)+" "+T("days","دن"):"–"}</b></div>
  <div class="kv"><span>${T("Max price at","زیادہ سے زیادہ قیمت،")} ${nf(num(S.g.reqRet))}% ${T("return","منافع پر")}</span><b>${fmt(r.ceiling)}</b></div>
  <div class="kv"><span>${T("Walk-away after checks","جانچ کے بعد آخری حد")} (${x.ins.pct}/100)</span><b>${fmt(x.p.walk)}</b></div>
  <div class="kv"><span>${T("Expected price vs max price","متوقع بمقابلہ زیادہ سے زیادہ قیمت")}</span><b class="${r.ceiling>=r.deal?"ok":"no"}">${r.ceiling>=r.deal?"+":"−"}${fmt(Math.abs(r.ceiling-r.deal))}</b></div>
  <div class="kv"><span>${T("Milk needed to be worth","اتنی قیمت کے لیے درکار دودھ")} ${fmtK(r.deal)}</span><b>${x.need?nf(x.need,1)+" "+T("L/day","لیٹر/دن"):T("not reachable","ممکن نہیں")}</b></div>
  <div class="stepnav" style="margin-top:10px"><button type="button" class="btn small" data-act="open" data-i="${x.i}">${T("Open in checklist","چیک لسٹ میں کھولیں")}</button><button type="button" class="btn danger small" data-act="del" data-i="${x.i}">${T("Remove","ہٹائیں")}</button></div></div>`}).join("")}</div>`;
 h+=`<section class="panel" style="margin-top:14px"><h2>${T("Daily milk over the holding period","رکھنے کی مدت میں روزانہ دودھ")}</h2><div class="fig"><canvas id="cc"></canvas></div>
 <div class="legend">${CMP.map((x,k)=>`<span><i style="background:${cols[k%6]}"></i>${name(x)}</span>`).join("")}</div>
 <p class="note">${T("Gaps are dry periods. Buffaloes and late-conceiving animals spend longer dry.","خالی جگہیں خشک مدت ہیں۔ بھینسیں اور دیر سے گابھن ہونے والے جانور زیادہ دیر خشک رہتے ہیں۔")}</p></section>`;
 const Y=Math.ceil(H/12);
 h+=`<section class="panel"><h2>${T("Running total after the purchase price","قیمتِ خرید کے بعد مجموعی حساب")}</h2><div class="scroll"><table><thead><tr><th>${T("After","بعد")}</th>${CMP.map(x=>`<th>${name(x)}</th>`).join("")}</tr></thead><tbody>
 ${Array.from({length:Y},(_,y)=>`<tr><td>${T("Year","سال")} ${y+1}</td>${CMP.map(x=>{const mi=Math.min(x.r.mo.length,(y+1)*12)-1;const m=x.r.mo[mi];const v=mi===x.r.mo.length-1?m.wealth:m.cum-x.r.outlay;return `<td class="${v<0?"no":""}">${fmt(v)}</td>`}).join("")}</tr>`).join("")}
 </tbody></table></div><p class="note">${T("Starts at minus the price and costs, adds cash each year, and adds her resale value and young stock in the last row only.","قیمت اور خرچ کو منفی سے شروع، ہر سال نقد جمع، اور آخری قطار میں جانور اور بچوں کی فروخت قیمت شامل۔")}</p></section>`;
 h+=`<section class="panel"><h2>${T("Yearly cash profit if the milk price changes","دودھ کی قیمت بدلے تو سالانہ نقد منافع")}</h2><div class="scroll"><table><thead><tr><th>${T("Milk price","دودھ کی قیمت")}</th>${CMP.map(x=>`<th>${name(x)}</th>`).join("")}</tr></thead><tbody>
 ${[-50,-25,0,25,50].map((d,j)=>`<tr><td>${fmt(num(S.bio.milkP)+d)}/${T("L","لیٹر")}${d?"":T(" (now)"," (ابھی)")}</td>${CMP.map(x=>`<td class="${x.sens[j]<0?"no":""}">${fmt(x.sens[j])}</td>`).join("")}</tr>`).join("")}
 </tbody></table></div></section>`;
 h+=`<section class="panel"><h2>${T("Fixed budget","مقررہ بجٹ")}: ${fmt(num(S.g.budget))}</h2><div class="scroll"><table><thead><tr><th></th>${CMP.map(x=>`<th>${name(x)}</th>`).join("")}</tr></thead><tbody>
 <tr><td>${T("Animals you can buy","کتنے جانور خرید سکتے ہیں")}</td>${CMP.map(x=>`<td>${Math.floor(num(S.g.budget)/Math.max(1,x.r.outlay))}</td>`).join("")}</tr>
 <tr><td>${T("Cash profit a year, all of them","سب کا سالانہ نقد منافع")}</td>${CMP.map(x=>{const c=Math.floor(num(S.g.budget)/Math.max(1,x.r.outlay));return `<td>${fmt(c*x.cashYr)}</td>`}).join("")}</tr>
 <tr><td>${T("Gain over the period, all of them","مدت میں سب کا فائدہ")}</td>${CMP.map(x=>{const c=Math.floor(num(S.g.budget)/Math.max(1,x.r.outlay));return `<td>${fmt(c*x.r.wealthEnd)}</td>`}).join("")}</tr>
 <tr><td>${T("Money left over","بچی ہوئی رقم")}</td>${CMP.map(x=>{const c=Math.floor(num(S.g.budget)/Math.max(1,x.r.outlay));return `<td>${fmt(num(S.g.budget)-c*x.r.outlay)}</td>`}).join("")}</tr>
 </tbody></table></div><p class="note">${T("Whole animals only, at the expected price plus costs. It does not add extra labour, shed space or calving care for a larger herd, so check the count against your capacity.","صرف پورے جانور، متوقع قیمت اور خرچ پر۔ بڑے ریوڑ کے لیے اضافی مزدوری، شیڈ یا بیانے کی دیکھ بھال شامل نہیں، اس لیے تعداد اپنی گنجائش سے ملائیں۔")}</p></section>`;
 return h;
}

// ---------- settings tab ----------
function setPreview(){
 // average calving interval across calving months, and curve totals
 let s=0,n=0,mn=1e9,mx=0;for(let m=0;m<12;m++){const od=openDays(m,0,0,1,0);const ci=od.d+num(S.bio.gest);s+=ci;n++;mn=Math.min(mn,ci);mx=Math.max(mx,ci);}
 const c1=curveFor(1),cN=curveFor(2);let t1=0,tN=0;for(let t=1;t<=num(S.bio.lact);t++){t1+=W(t,c1);tN+=W(t,cN);}
 return `<div class="box ok">${T("With these settings","ان سیٹنگز کے ساتھ")}: ${T("calving interval","بیانے کا وقفہ")} <b>${nf(s/n)} ${T("days","دن")}</b> ${T("on average","اوسطاً")} (${nf(mn)}–${nf(mx)} ${T("by calving month","بیانے کے مہینے کے لحاظ سے")}); ${T("a normal lactation gives","عام دور میں دودھ")} <b>${nf(t1)} × ${T("peak","چوٹی")}</b> ${T("in the 1st lactation and","پہلے دور میں اور")} <b>${nf(tN)} × ${T("peak","چوٹی")}</b> ${T("later.","بعد میں۔")}</div>`;
}
function renderSet(){
 let h=`<div class="wrap1"><section class="panel tabbody"><h2>${tt(PROF.name)}: ${T("biology, prices and where each number comes from","حیاتیات، قیمتیں اور ہر عدد کا ماخذ")}</h2>
 <p class="note" style="margin-top:0">${T("Defaults are conservative for Lahore. Change any value; it is saved on this device. Sources are listed beside each number.","اندازے لاہور کے لحاظ سے محتاط ہیں۔ کوئی بھی عدد بدلیں؛ یہ اسی ڈیوائس پر محفوظ رہتا ہے۔ ہر عدد کے ساتھ ماخذ لکھا ہے۔")}</p>
 <div class="stepnav" style="justify-content:flex-start"><button type="button" class="btn ghost" data-act="resetBio">${T("Reset to conservative defaults","محتاط اندازوں پر واپس جائیں")}</button>${SP==="cow"?`<button type="button" class="btn ghost" data-act="farmPlan">${T("Use my farm plan (12-month cycle)","میرا فارم پلان (12 ماہ کا چکر)")}</button>`:""}</div>
 <div id="setPrev">${setPreview()}</div></section>`;
 for(const [g,gl] of BIO_GROUPS){
  h+=`<section class="panel"><h2>${tt(gl)}</h2>`;
  if(g==="mkt"){h+=`<div class="grid3">${BIO.filter(b=>b.g==="mkt").map(b=>F("bio."+b.k,tt(b.l),tt(b.u),'min="0" step="any"')).join("")}</div><p class="note">${tt(MKT_SRC)} <span dir="ltr">${esc(BIO.find(b=>b.k==="hfac").s[SP])}</span></p></section>`;continue;}
  h+=`<div class="scroll" style="max-height:none;border:0"><table class="set"><thead><tr><th>${T("Setting","سیٹنگ")}</th><th>${T("Value","عدد")}</th><th>${T("Unit","اکائی")}</th><th>${T("Where it comes from","ماخذ")}</th></tr></thead><tbody>`;
  for(const b of BIO.filter(x=>x.g===g)){
   if(b.arr){const lab=b.arr===12?MON.map(tt):Array.from({length:b.arr},(_,i)=>"#"+(i+1));
    h+=`<tr><td colspan="3"><b>${tt(b.l)}</b> <span class="note">(${tt(b.u)})</span><div class="arr">${lab.map((l,i)=>`<div><label for="${idOf("bio."+b.k+"."+i)}">${l}</label><input type="number" id="${idOf("bio."+b.k+"."+i)}" data-p="bio.${b.k}.${i}" value="${esc(S.bio[b.k][i])}" min="0" max="150"></div>`).join("")}</div></td><td class="src" dir="ltr">${esc(b.s[SP])}</td></tr>`;continue;}
   h+=`<tr><td><label for="${idOf("bio."+b.k)}">${tt(b.l)}</label></td><td><input type="number" id="${idOf("bio."+b.k)}" data-p="bio.${b.k}" value="${esc(S.bio[b.k])}" step="any" min="0"></td><td>${tt(b.u)}</td><td class="src" dir="ltr">${esc(b.s[SP])}</td></tr>`;
  }
  h+=`</tbody></table></div></section>`;
 }
 h+=`<section class="panel"><h2>${T("Money settings shared by all animals","تمام جانوروں کی مشترکہ رقم کی سیٹنگز")}</h2>${F("g.reqRet",T("Return you want on your money","اپنی رقم پر مطلوبہ منافع"),T("% a year: cost of money plus risk. Used to value what an animal earns you.","% سالانہ: رقم کی لاگت اور خطرہ۔ جانور کی کمائی کی قیمت لگانے میں استعمال۔"),'min="0" step="1"')}${F("g.exitPct",T("Dealer cut when you resell","دوبارہ فروخت پر ڈیلر کٹوتی"),T("% lost when selling her or her calves","% جو جانور یا بچے بیچنے پر کم ملتا ہے"),'min="0" step="0.5"')}
 <div class="stepnav" style="justify-content:flex-start"><button type="button" class="btn danger" data-act="wipe">${T("Clear everything saved on this device","اس ڈیوائس پر محفوظ سب کچھ صاف کریں")}</button></div>
 <p class="note">${T("Data stays in this browser only. It is not sent anywhere.","ڈیٹا صرف اسی براؤزر میں رہتا ہے۔ کہیں نہیں بھیجا جاتا۔")}</p></section></div>`;
 $("app").innerHTML=h;
}

// ---------- charts ----------
function cssv(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
const HOV={};
function setupCanvas(cv){const dpr=window.devicePixelRatio||1,r=cv.getBoundingClientRect();if(!r.width)return null;cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);const x=cv.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.direction="ltr";return{x,W:r.width,H:r.height}}
function axes(c,pad,x0,x1,ymax,xOf,yOf,m0){
 const {x,W,H}=c;x.font="11px IBM Plex Sans, system-ui, sans-serif";x.fillStyle=cssv("--mute");x.strokeStyle=cssv("--grid");x.lineWidth=1;
 const step=ymax>30?10:ymax>12?5:2;x.textAlign="right";x.textBaseline="middle";
 for(let v=0;v<=ymax+.01;v+=step){const py=yOf(v);x.beginPath();x.moveTo(pad.l,py);x.lineTo(W-pad.r,py);x.stroke();x.fillText(v+" L",pad.l-6,py);}
 x.textAlign="center";x.textBaseline="top";const narrow=W<520;const span=(x1-x0)/DPM;const ev=span>30?6:span>14?3:narrow?3:2;
 for(let m=Math.ceil(x0/DPM);m*DPM<=x1;m++){if(m%ev!==0)continue;const px=xOf(m*DPM);x.fillText((m===0?T("Buy","خرید"):T("M","ماہ ")+m),px,H-pad.b+6);if(!narrow&&m0!=null)x.fillText(mon(m0+m),px,H-pad.b+19);}
}
function drawLact(){
 const cv=$("lc");if(!cv||!RES)return;const c=setupCanvas(cv);if(!c)return;const {x,W,H}=c;const r=RES;
 const pad={l:46,r:14,t:16,b:36};const past=r.past,daily=r.daily,x0=-past.length,x1=daily.length;
 const ymax=Math.max(5,Math.ceil(Math.max(...past,...daily.filter(v=>v!=null),1)*1.15/5)*5);
 const xOf=d=>pad.l+(d-x0)/(x1-x0)*(W-pad.l-pad.r),yOf=v=>pad.t+(H-pad.t-pad.b)*(1-v/ymax);
 x.clearRect(0,0,W,H);
 const m0=num(S.a.month)%12;
 if(num(S.bio.heat)>0){x.fillStyle=cssv("--hot");for(let d=x0;d<x1;d+=1){const mm=calM(m0,d);if(HEATW[mm]>0){x.globalAlpha=HEATW[mm];x.fillRect(xOf(d),pad.t,Math.max(1,xOf(d+1)-xOf(d))+.5,H-pad.t-pad.b);}}x.globalAlpha=1;}
 x.fillStyle=cssv("--dry");for(const [a,b] of r.bands)x.fillRect(xOf(a),pad.t,xOf(b)-xOf(a),H-pad.t-pad.b);
 axes(c,pad,x0,x1,ymax,xOf,yOf,m0);
 // past
 if(past.length){x.beginPath();x.moveTo(xOf(x0),yOf(0));past.forEach((v,i)=>x.lineTo(xOf(x0+i),yOf(v)));x.lineTo(xOf(0),yOf(0));x.closePath();x.fillStyle=cssv("--past");x.fill();
  x.beginPath();past.forEach((v,i)=>i?x.lineTo(xOf(x0+i),yOf(v)):x.moveTo(xOf(x0+i),yOf(v)));x.setLineDash([4,4]);x.strokeStyle=cssv("--mute");x.lineWidth=2;x.stroke();x.setLineDash([]);}
 // future
 x.beginPath();let pen=false;daily.forEach((v,i)=>{if(v==null||v===0){pen=false;return}if(!pen){x.moveTo(xOf(i),yOf(v));pen=true}else x.lineTo(xOf(i),yOf(v))});x.strokeStyle=cssv("--acc");x.lineWidth=2.4;x.stroke();
 // purchase line and calvings
 x.strokeStyle=cssv("--warn");x.lineWidth=1.5;x.setLineDash([3,3]);x.beginPath();x.moveTo(xOf(0),pad.t);x.lineTo(xOf(0),H-pad.b);x.stroke();x.setLineDash([]);
 x.fillStyle=cssv("--ink");x.font="600 11px IBM Plex Sans, system-ui, sans-serif";x.textAlign="center";x.textBaseline="bottom";
 for(const d of r.marks){x.strokeStyle=cssv("--acc");x.beginPath();x.moveTo(xOf(d),pad.t+12);x.lineTo(xOf(d),H-pad.b);x.stroke();x.fillText(T("Calves","بیانہ"),clamp(xOf(d),pad.l+20,W-pad.r-20),pad.t+11);}
 HOV.lc={xOf,yOf,x0,x1,pad,W,H,ymax,data:d=>d<0?past[d-x0]:daily[d]};
 if(HOV.lcAt!=null)hoverLine("lc",HOV.lcAt);
}
function hoverLine(id,px){
 const h=HOV[id];if(!h)return;const cv=$(id);const x=cv.getContext("2d");
 const d=Math.round(h.x0+(px-h.pad.l)/(h.W-h.pad.l-h.pad.r)*(h.x1-h.x0));if(d<h.x0||d>=h.x1)return;
 const v=h.data(d);const X=h.xOf(d);x.strokeStyle=cssv("--ink");x.globalAlpha=.4;x.lineWidth=1;x.beginPath();x.moveTo(X,h.pad.t);x.lineTo(X,h.H-h.pad.b);x.stroke();x.globalAlpha=1;
 const m=Math.floor(d/DPM)+1;const txt=(d<0?T("Before purchase","خریداری سے پہلے"):T("Month","ماہ")+" "+m+" · "+mon(calM(num(S.a.month)%12,d)))+": "+(v?nf(v,1)+" "+T("L/day","لیٹر/دن"):T("dry","خشک"));
 x.font="600 12px IBM Plex Sans, system-ui, sans-serif";const tw=x.measureText(txt).width+14;const bx=clamp(X+8,h.pad.l,h.W-h.pad.r-tw);
 x.fillStyle=cssv("--panel");x.strokeStyle=cssv("--line");x.fillRect(bx,h.pad.t,tw,22);x.strokeRect(bx,h.pad.t,tw,22);x.fillStyle=cssv("--ink");x.textAlign="left";x.textBaseline="middle";x.fillText(txt,bx+7,h.pad.t+11);
 if(v){x.beginPath();x.arc(X,h.yOf(v),4,0,Math.PI*2);x.fillStyle=cssv("--acc");x.fill();}
}
function drawCmp(){
 const cv=$("cc");if(!cv||!CMP.length)return;const c=setupCanvas(cv);if(!c)return;const {x,W,H}=c;
 const cols=["--s1","--s2","--s3","--s4","--s5","--s6"].map(cssv);
 const pad={l:46,r:14,t:16,b:24};const x1=Math.max(...CMP.map(z=>z.r.daily.length));
 const ymax=Math.max(5,Math.ceil(Math.max(...CMP.map(z=>Math.max(...z.r.daily.filter(v=>v!=null),1)))*1.15/5)*5);
 const xOf=d=>pad.l+d/x1*(W-pad.l-pad.r),yOf=v=>pad.t+(H-pad.t-pad.b)*(1-v/ymax);
 x.clearRect(0,0,W,H);axes(c,pad,0,x1,ymax,xOf,yOf,null);
 CMP.forEach((z,k)=>{x.beginPath();let pen=false;z.r.daily.forEach((v,i)=>{if(!v){pen=false;return}if(!pen){x.moveTo(xOf(i),yOf(v));pen=true}else x.lineTo(xOf(i),yOf(v))});x.strokeStyle=cols[k%6];x.lineWidth=2;x.stroke();});
}
function drawCharts(){drawLact();drawCmp();}

// ---------- copy summary ----------
function summaryText(){
 const a=S.a,r=RES,p=PA,ins=r.ins;
 const lines=[tt(PROF.title)+" · "+new Date().toLocaleDateString(),
  T("Animal","جانور")+": "+(a.name||"–")+" · "+(a.status==="milk"?T("in milk, lactation ","دودھ میں، دور ")+a.parity+T(", day ","، دن ")+a.dim+", "+nf(num(a.yieldL),1)+" L/day":a.status==="dry"?T("dry, pregnant","خشک، گابھن"):tt(PROF.heifer)),
  T("Asking","مانگی گئی")+": "+fmt(p.ask),
  T("Verdict","فیصلہ")+": "+tt(p.tag),
  T("Open at","پیشکش")+": "+fmt(p.open)+" · "+T("Aim for","ہدف")+": "+fmt(p.target)+" · "+T("Walk away above","آخری حد")+": "+fmt(p.walk),
  T("Check score","جانچ اسکور")+": "+ins.pct+"/100 · "+T("Market reference","مارکیٹ حوالہ")+": "+fmt(r.marketRef),
  T("Gain over","فائدہ")+" "+r.tEnd+" "+T("months","ماہ")+": "+fmt(r.wealthEnd)];
 if(ins.flags.length)lines.push(T("Red flags","سنگین نشانیاں")+": "+ins.flags.map(tt).join(" | "));
 lines.push(T("Conditions","شرائط")+": "+conditions().map(tt).join(" | "));
 if(a.vet)lines.push(T("Vet","ڈاکٹر")+": "+a.vet);if(a.notes)lines.push(T("Notes","نوٹس")+": "+a.notes);
 return lines.join("\n");
}

// ---------- events ----------
document.addEventListener("input",e=>{
 const t=e.target;if(!t.dataset||!t.dataset.p)return;if(t.tagName==="SELECT")return;
 set(t.dataset.p,t.dataset.t==="s"?t.value:num(t.value));refresh();
});
document.addEventListener("change",e=>{const t=e.target;if(t.tagName!=="SELECT"||!t.dataset.p)return;set(t.dataset.p,t.dataset.t==="n"?num(t.value):t.value);render();});
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.id==="langBtn"){LANG=LANG==="ur"?"en":"ur";try{localStorage.setItem("dairyBuy.lang",LANG)}catch(_){}render();return}
 if(b.dataset.tab){S.tab=b.dataset.tab;render();window.scrollTo({top:0});return}
 if(b.dataset.step){S.step=+b.dataset.step;render();const sb=$("stepBox");if(sb&&window.scrollY>sb.offsetTop)window.scrollTo({top:Math.max(0,sb.offsetTop-70)});return}
 if(b.dataset.seg){let v=b.dataset.v;if(b.dataset.t==="n")v=num(v);set(b.dataset.seg,v);
  if(b.dataset.seg==="a.status"){if(v!=="milk"&&S.a.preg==="open"){S.a.preg="vet";if(!num(S.a.pregMo))S.a.pregMo=6;}}
  if(b.dataset.seg==="a.preg"&&v!=="open"&&!num(S.a.pregMo))S.a.pregMo=3;
  render();return}
 if(b.dataset.chk){S.a.checks[b.dataset.chk]=b.dataset.v;render();return}
 const act=b.dataset.act;if(!act)return;
 if(act==="new"){S.a=newAnimal();S.step=1;render();window.scrollTo({top:0});}
 else if(act==="saveList"){const c=JSON.parse(JSON.stringify(S.a));delete c.sample;const i=S.list.findIndex(x=>x.id===c.id);if(i>=0)S.list[i]=c;else S.list.push(c);render();const m=$("copyMsg");if(m)m.textContent=T("Saved to your shortlist.","شارٹ لسٹ میں محفوظ ہو گیا۔");}
 else if(act==="copy"){const txt=summaryText();const done=()=>{const m=$("copyMsg");if(m)m.textContent=T("Summary copied. Paste it into WhatsApp or notes.","خلاصہ کاپی ہو گیا۔ واٹس ایپ یا نوٹس میں پیسٹ کریں۔")};
  const fallback=()=>{const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(_){}ta.remove()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,fallback);else fallback();}
 else if(act==="share"){navigator.share({title:tt(PROF.title),text:summaryText()}).catch(()=>{});}
 else if(act==="instHide"){try{localStorage.setItem("dairyBuy.instHide","1")}catch(_){}const d=$("inst");if(d)d.remove();}
 else if(act==="reload"){location.reload();}
 else if(act==="open"){const it=S.list[+b.dataset.i];if(it){S.a=newAnimal(JSON.parse(JSON.stringify(it)));S.tab="check";S.step=1;render();window.scrollTo({top:0});}}
 else if(act==="del"){S.list.splice(+b.dataset.i,1);render();}
 else if(act==="quickAdd"){const g=id=>$(id).value;const st=g("qa_status");const pm=num(g("qa_preg"));
  const a=newAnimal({name:g("qa_name")||T("Animal","جانور")+" "+(S.list.length+1),status:st,parity:Math.max(st==="heifer"?0:1,Math.round(num(g("qa_parity")))),dim:Math.max(1,num(g("qa_dim"))),yieldL:Math.max(.5,num(g("qa_y"))),price:num(g("qa_price")),pregMo:st==="milk"?pm:Math.max(1,pm||6),preg:st==="milk"?(pm>0?"vet":"open"):"vet"});
  S.list.push(a);render();}
 else if(act==="resetBio"){S.bio=bioDefaults();render();}
 else if(act==="farmPlan"){Object.assign(S.bio,FARM_PLAN);render();}
 else if(act==="wipe"){try{localStorage.removeItem(KEY)}catch(_){}S=defaultState();render();}
});
function bindHover(){
 document.addEventListener("pointermove",e=>{if(e.target.id!=="lc")return;const r=e.target.getBoundingClientRect();HOV.lcAt=e.clientX-r.left;drawLact();});
 document.addEventListener("pointerleave",e=>{if(e.target.id==="lc"){HOV.lcAt=null;drawLact();}},true);
}
const RO=new ResizeObserver(()=>drawCharts());
RO.observe(document.body);
bindHover();
try{const l=localStorage.getItem("dairyBuy.lang");if(l==="ur")LANG="ur";}catch(e){}
load();render();
if(APP){
 const standalone=window.navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 let hide=false;try{hide=localStorage.getItem("dairyBuy.instHide")==="1"}catch(_){}
 if(ios&&!standalone&&!hide){const d=document.createElement("div");d.id="inst";d.className="inst";
  d.innerHTML=`<div><b>${T("Install this as an app","اسے ایپ کی طرح انسٹال کریں")}</b>${T("In Safari tap ⋯ (More), then Share, then Add to Home Screen. Keep Open as Web App on, then tap Add.","سفاری میں ⋯ (مزید) دبائیں، پھر شیئر، پھر Add to Home Screen۔ Open as Web App آن رکھیں اور Add دبائیں۔")}</div><button type="button" class="btn ghost small" data-act="instHide" aria-label="${T("Close","بند کریں")}">✕</button>`;
  document.body.insertBefore(d,$("app"));}
 if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){
  const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").catch(()=>{});
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!had||$("upd"))return;const u=document.createElement("button");u.type="button";u.id="upd";u.className="upd";u.dataset.act="reload";u.textContent=T("A new version is ready. Tap to refresh.","نیا ورژن تیار ہے۔ تازہ کرنے کے لیے دبائیں۔");document.body.appendChild(u);});
 }
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(_){}
}
