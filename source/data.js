// ===== Species profiles, biology settings with sources, inspection checks =====
const DPM=30.4375;
const MON=[["Jan","جنوری"],["Feb","فروری"],["Mar","مارچ"],["Apr","اپریل"],["May","مئی"],["Jun","جون"],["Jul","جولائی"],["Aug","اگست"],["Sep","ستمبر"],["Oct","اکتوبر"],["Nov","نومبر"],["Dec","دسمبر"]];
const PROFS={
 cow:{
  name:["Crossbred cow","کراس بریڈ گائے"],an:["cow","گائے"],
  title:["Crossbred cow purchase tool","کراس بریڈ گائے کی خریداری کا ٹول"],short:["Buy a cow","گائے کی خریداری"],
  sub:["Check a cow step by step at the seller's, see what she can earn, and get a recommended price. Defaults are conservative for Lahore; every number can be changed in Settings.","بیچنے والے کے پاس گائے کو قدم بہ قدم جانچیں، دیکھیں وہ کتنا کما سکتی ہے، اور تجویز کردہ قیمت لیں۔ اندازے لاہور کے لحاظ سے محتاط ہیں؛ ہر عدد سیٹنگز میں بدلا جا سکتا ہے۔"],
  heifer:["Pregnant heifer","گابھن بچھیا"],calfF:["Female calf","بچھڑی"],calfM:["Male calf","بچھڑا"],
  temp:"38.0–39.3 °C",prime:4,defYield:20,defPrice:800000,
  vacc:["FMD every 6 months, HS before the monsoon, LSD (lumpy skin) yearly","منہ کھر (FMD) ہر 6 ماہ، گل گھوٹو (HS) برسات سے پہلے، لمپی سکن (LSD) سالانہ"],
  teeth:["Front lower teeth: 2 broad teeth ≈ 2 years, 4 ≈ 2.5–3, 6 ≈ 3–3.5, 8 (full mouth) ≈ 4+. A cow on her 2nd calving is usually about 4 years old (full mouth). Worn, short teeth mean an old cow.","نیچے کے اگلے دانت: 2 چوڑے دانت ≈ 2 سال، 4 ≈ 2.5–3، 6 ≈ 3–3.5، 8 (کھیرا پورا) ≈ 4 سال سے زیادہ۔ دوسرے بیانے والی گائے عموماً 4 سال کی ہوتی ہے۔ گھسے ہوئے چھوٹے دانت بوڑھی گائے کی نشانی ہیں۔"],
  breedNote:["Crossbred cows conceive less in May–September heat. A cow that calves in March–April will be bred in the hottest months, so expect a longer gap to her next calving.","کراس بریڈ گائیں مئی تا ستمبر کی گرمی میں کم گابھن ہوتی ہیں۔ مارچ اپریل میں بیانے والی گائے سخت گرمی میں ہیٹ پر آئے گی، اس لیے اگلے بیانے میں زیادہ وقفہ متوقع ہے۔"],
  letNote:["","" ],
  samples:[
   {name:"Cow A · 2nd calving · 20 L",status:"milk",parity:2,dim:20,yieldL:20,price:800000},
   {name:"Cow B · 1st calving · 15 L",status:"milk",parity:1,dim:30,yieldL:15,price:700000},
   {name:"Cow C · 3rd calving · 25 L",status:"milk",parity:3,dim:25,yieldL:25,price:1000000}]
 },
 buf:{
  name:["Nili-Ravi buffalo","نیلی راوی بھینس"],an:["buffalo","بھینس"],
  title:["Buffalo purchase tool","بھینس کی خریداری کا ٹول"],short:["Buy a buffalo","بھینس کی خریداری"],
  sub:["Check a buffalo step by step at the seller's, see what she can earn, and get a recommended price. Defaults are conservative for Lahore; every number can be changed in Settings.","بیچنے والے کے پاس بھینس کو قدم بہ قدم جانچیں، دیکھیں وہ کتنا کما سکتی ہے، اور تجویز کردہ قیمت لیں۔ اندازے لاہور کے لحاظ سے محتاط ہیں؛ ہر عدد سیٹنگز میں بدلا جا سکتا ہے۔"],
  heifer:["Pregnant heifer (jhoti)","گابھن جھوٹی"],calfF:["Female calf (katti)","کٹی"],calfM:["Male calf (katta)","کٹا"],
  temp:"37.5–38.9 °C",prime:5,defYield:14,defPrice:800000,
  vacc:["FMD every 6 months, HS before the monsoon, BQ yearly","منہ کھر (FMD) ہر 6 ماہ، گل گھوٹو (HS) برسات سے پہلے، چھڑ ماروں (BQ) سالانہ"],
  teeth:["Front lower teeth: buffaloes get each pair about 6–12 months later than cows. 2 broad teeth ≈ 2.5–3 years, 4 ≈ 3–3.5, 6 ≈ 4, 8 (full mouth) ≈ 4.5–5+. A buffalo on her 2nd calving is usually 5–6 years old.","نیچے کے اگلے دانت: بھینس میں ہر جوڑا گائے سے 6 تا 12 ماہ دیر سے آتا ہے۔ 2 چوڑے دانت ≈ 2.5–3 سال، 4 ≈ 3–3.5، 6 ≈ 4، 8 (کھیرا پورا) ≈ 4.5–5 سال سے زیادہ۔ دوسرے بیانے والی بھینس عموماً 5–6 سال کی ہوتی ہے۔"],
  breedNote:["Buffaloes breed mostly from August to February. They often show silent heat (weak signs, mostly at night) and rarely conceive in May–July. A buffalo that calves in winter is bred in spring and summer, so her next calving can be 16–18 months away.","بھینسیں زیادہ تر اگست سے فروری تک گابھن ہوتی ہیں۔ ان میں اکثر خاموش ہیٹ ہوتی ہے (کمزور نشانیاں، زیادہ تر رات کو) اور مئی تا جولائی میں بہت کم ٹھہرتی ہیں۔ سردیوں میں بیانے والی بھینس بہار اور گرمی میں ہیٹ پر آئے گی، اس لیے اگلا بیانہ 16–18 ماہ بعد ہو سکتا ہے۔"],
  letNote:["Many buffaloes let milk down only with the calf beside them. That is normal, not a fault.","بہت سی بھینسیں صرف کٹے کے پاس ہونے پر دودھ اتارتی ہیں۔ یہ عام بات ہے، نقص نہیں۔"],
  samples:[
   {name:"20 L buffalo",status:"milk",parity:3,dim:30,yieldL:20,price:900000},
   {name:"15 L buffalo",status:"milk",parity:2,dim:30,yieldL:15,price:700000},
   {name:"10 L buffalo",status:"milk",parity:2,dim:30,yieldL:10,price:400000}]
 }
};
const PROF=PROFS[SP];

// Biology and money settings. g: group. cow/buf: defaults. s: where the default comes from.
const BIO=[
 // --- Lactation and milk curve
 {k:"lact",g:"lact",cow:305,buf:270,l:["Normal lactation length","دودھ کے دور کی عام لمبائی"],u:["days","دن"],
  s:{cow:"Standard 305-day lactation, as in your farm plan.",buf:"BRI Pattoki Nili-Ravi herd 2010–18: 267 days (J. Anim. Plant Sci., as-19-0012)."}},
 {k:"lactMax",g:"lact",cow:365,buf:300,l:["Longest she is milked if she conceives late","دیر سے گابھن ہونے پر زیادہ سے زیادہ دودھ کے دن"],u:["days","دن"],
  s:{cow:"Estimate: crossbreds keep milking until the dry-off before the next calving, up to about a year.",buf:"Buffaloes dry off on their own. BRI Pattoki dry periods average 279 days because of late conception."}},
 {k:"dryT",g:"lact",cow:60,buf:75,l:["Dry period before the next calving","اگلے بیانے سے پہلے خشک مدت"],u:["days","دن"],
  s:{cow:"Your farm plan and standard advice: 60 days.",buf:"Standard advice 60–90 days."}},
 {k:"peakDay",g:"lact",cow:50,buf:45,l:["Peak milk comes on day","دودھ کی چوٹی کس دن"],u:["after calving","بیانے کے بعد"],
  s:{cow:"Crossbred cows peak 6–8 weeks after calving.",buf:"Nili-Ravi buffaloes peak 5–8 weeks after calving."}},
 {k:"end1",g:"lact",cow:40,buf:30,l:["1st lactation: milk at end of a normal lactation","پہلا دور: عام دور کے آخر میں دودھ"],u:["% of peak","چوٹی کا %"],
  s:{cow:"First calvers hold their milk longer. 40% gives about 225 × peak in 305 days, inside the usual 200–230 × peak.",buf:"Matches ICAR-CIRB Nili-Ravi first lactations: about 1,700 kg in 305 days from an 8.7 kg peak (≈195 × peak) (Front. Anim. Sci. 2023)."}},
 {k:"endN",g:"lact",cow:30,buf:26,l:["Later lactations: milk at end of a normal lactation","بعد کے دور: عام دور کے آخر میں دودھ"],u:["% of peak","چوٹی کا %"],
  s:{cow:"Gives about 205 × peak for mature cows (rule of thumb: 200 × peak).",buf:"Later lactations fall a little faster: about 175 × peak over 270 days."}},
 {k:"peakCap",g:"lact",cow:40,buf:22,l:["Highest realistic peak","زیادہ سے زیادہ ممکنہ چوٹی"],u:["L/day","لیٹر/دن"],
  s:{cow:"Safety cap so that a late-lactation reading cannot imply an impossible peak in later lactations.",buf:"Safety cap so that a late-lactation reading cannot imply an impossible peak in later lactations."}},
 {k:"heat",g:"lact",cow:10,buf:6,l:["Summer heat milk loss, Jun–Aug (half in May and Sep)","گرمی میں دودھ کی کمی، جون تا اگست (مئی اور ستمبر میں آدھی)"],u:["%","%"],
  s:{cow:"Lahore is above the heat-stress line from May to September; HF crosses lose 10–20% of their milk without cooling. Set 0 for a cooled shed. The quoted yield is corrected for the month it was measured in.",buf:"Buffaloes cope better if they can wallow or get showers; set 0 if they do. The quoted yield is corrected for the month it was measured in."}},
 {k:"pm",g:"lact",arr:8,cow:[83,95,100,100,97,93,88,84],buf:[80,90,96,100,100,97,94,90],l:["Milk by lactation number (1st to 8th)","دور نمبر کے لحاظ سے دودھ (پہلا تا آٹھواں)"],u:["% of best","بہترین کا %"],
  s:{cow:"Your farm plan: 7,500 L first vs 9,000 L later lactations = 83%. Crossbreds peak in the 3rd–4th lactation.",buf:"Buffaloes peak later, in the 4th–5th lactation, and decline slowly."}},
 // --- Breeding and heat
 {k:"gest",g:"breed",cow:280,buf:310,l:["Pregnancy length","حمل کی مدت"],u:["days","دن"],
  s:{cow:"HF × Sahiwal crosses: 279–283 days.",buf:"Nili-Ravi: 305–315 days."}},
 {k:"vwp",g:"breed",cow:50,buf:60,l:["Earliest breeding after calving","بیانے کے بعد پہلی بار ملاپ"],u:["days","دن"],
  s:{cow:"Usual waiting period of 45–60 days.",buf:"Buffaloes come on heat later; ICAR-CIRB found 78–135 days to first service, depending on calving season."}},
 {k:"cycle",g:"breed",cow:21,buf:21,l:["Heat cycle","ہیٹ کا چکر"],u:["days","دن"],
  s:{cow:"Normal oestrous cycle: 21 days (18–24).",buf:"Normal oestrous cycle: 21 days (18–24)."}},
 {k:"hdr",g:"breed",cow:50,buf:45,l:["Heats you will actually spot","کتنی ہیٹ آپ واقعی پکڑیں گے"],u:["%","%"],
  s:{cow:"Typical small-farm heat detection is 50–60%.",buf:"Buffaloes often show silent heat (weak signs, mostly at night), so fewer heats are spotted."}},
 {k:"cr",g:"breed",cow:45,buf:45,l:["Chance one service makes her pregnant","ایک ملاپ سے گابھن ہونے کا امکان"],u:["%","%"],
  s:{cow:"Pakistani HF × Sahiwal herds need 2.15–2.2 services per pregnancy (UAF study) ≈ 45%.",buf:"AI or bull service in Punjab buffaloes: about 40–50%."}},
 {k:"openCap",g:"breed",cow:240,buf:300,l:["Give up and sell if not pregnant by day","اگر اس دن تک گابھن نہ ہو تو بیچ دیں"],u:["after calving","بیانے کے بعد"],
  s:{cow:"Estimate: a cow still open after 8 months is a repeat breeder.",buf:"Estimate: buffaloes are given longer because of seasonal breeding."}},
 {k:"season",g:"breed",arr:12,cow:[100,100,95,85,70,60,60,65,80,95,100,100],buf:[100,90,70,50,35,30,40,65,90,100,100,100],l:["Breeding success by month (Jan to Dec)","مہینے کے لحاظ سے گابھن ہونے کی کامیابی (جنوری تا دسمبر)"],u:["% of best","بہترین کا %"],
  s:{cow:"Estimate: heat stress lowers conception from May to September in Lahore.",buf:"Set so that buffaloes calving in winter take about 50 days longer to calve again than late-summer calvers. BRI Pattoki found 532 vs 451 days; ICAR-CIRB found conception highest in winter."}},
 {k:"fixedCI",g:"breed",cow:0,buf:0,l:["Fixed calving interval (0 = work it out from breeding)","مقررہ بیانے کا وقفہ (0 = ملاپ کے حساب سے)"],u:["days","دن"],
  s:{cow:"With 0, the tool works out the gap from the heat, conception and season settings above (about 13–14 months). Put 365 to match your farm plan's 12-month cycle.",buf:"With 0, the tool works out the gap from the heat, conception and season settings above (about 16 months, like BRI Pattoki's 485 days)."}},
 {k:"female",g:"breed",cow:50,buf:50,l:["Calves born female","مادہ بچے"],u:["%","%"],
  s:{cow:"50% with normal semen; about 90% with sexed semen.",buf:"50% with normal semen or a bull."}},
 // --- Life cycle and young stock
 {k:"afc",g:"life",cow:30,buf:45,l:["Age at first calving","پہلے بیانے کی عمر"],u:["months","ماہ"],
  s:{cow:"Pakistani HF × Sahiwal research herds: 34–36 months; well-reared heifers: 26–30. Sets how long a female calf takes to become a pregnant heifer.",buf:"BRI Pattoki: 46.5 months; ICAR-CIRB: 45 months. Sets how long a female calf takes to become a pregnant heifer."}},
 {k:"cullLact",g:"life",cow:6,buf:8,l:["Sell her after lactation number","اس دور کے بعد بیچ دیں"],u:["","" ],
  s:{cow:"Your farm plan: cull after the 6th lactation.",buf:"Estimate: buffaloes stay productive longer than crossbred cows."}},
 {k:"cullVal",g:"life",cow:250000,buf:300000,l:["Cull (meat) value","گوشت کے لیے فروخت کی قیمت"],u:["Rs","روپے"],
  s:{cow:"Estimate from Lahore cattle markets in 2026, where ordinary bulls start near Rs 250,000. Your farm plan uses Rs 700,000 for heavy HF cows. Also the floor for any animal's value.",buf:"Estimate from Lahore cattle markets in 2026. Also the floor for any animal's value."}},
 {k:"mort",g:"life",cow:4,buf:4,l:["Death and disease loss per year","سالانہ موت اور بیماری کا نقصان"],u:["% of value","قیمت کا %"],
  s:{cow:"Your earlier calculator. Your farm plan uses 5% in year 1 and 3% after.",buf:"Your earlier calculator."}},
 {k:"calfSurv",g:"life",cow:90,buf:85,l:["Calves that survive to heifer age","بچے جو بچھیا کی عمر تک زندہ رہیں"],u:["%","%"],
  s:{cow:"Your earlier calculator.",buf:"Buffalo calf losses are higher in Pakistani herds, especially in the first 3 months."}},
 {k:"calfNew",g:"life",cow:35000,buf:45000,l:["Female calf value at birth","پیدائش پر بچھڑی کی قیمت"],u:["Rs","روپے"],
  s:{cow:"Your earlier calculator. Also the value of the calf that market price points include.",buf:"Your earlier calculator. Also the value of the calf that market price points include."}},
 {k:"maleCalf",g:"life",cow:20000,buf:25000,l:["Male calf sale value (sold young)","نر بچے کی فروخت (کم عمری میں)"],u:["Rs","روپے"],
  s:{cow:"Your farm plan: male calves sold at Rs 20,000.",buf:"Your earlier calculator."}},
 {k:"phVal",g:"life",cow:320000,buf:400000,l:["Value of a home-reared pregnant heifer","گھر کی پلی گابھن بچھیا کی قیمت"],u:["Rs","روپے"],
  s:{cow:"Your earlier calculator (local animals). Corporate HF heifers cost Rs 1.0–1.3 million (the rate card you shared).",buf:"Your earlier calculator."}},
 {k:"rear",g:"life",cow:5000,buf:5000,l:["Calf and heifer rearing cost","بچے کی پرورش کا خرچ"],u:["Rs/month","روپے/ماہ"],
  s:{cow:"Your earlier calculator.",buf:"Your earlier calculator."}},
 // --- Money
 {k:"milkP",g:"money",cow:200,buf:250,l:["Milk sale price","دودھ کی فروخت قیمت"],u:["Rs/L","روپے/لیٹر"],
  s:{cow:"Your farm-gate rate: Rs 8,000 per maund of 40 L.",buf:"Your farm-gate rate: Rs 10,000 per maund of 40 L."}},
 {k:"feedL",g:"money",cow:45,buf:55,l:["Feed per litre of milk","فی لیٹر دودھ خوراک"],u:["Rs/L","روپے/لیٹر"],
  s:{cow:"About 0.4 kg concentrate per litre at Vanda Rs 115/kg (your farm plan price).",buf:"Buffalo milk is richer (6–7% fat), so about 0.5 kg concentrate per litre."}},
 {k:"maint",g:"money",cow:700,buf:750,l:["Basic daily ration, milking or dry","بنیادی روزانہ خوراک، دودھ یا خشک"],u:["Rs/day","روپے/دن"],
  s:{cow:"Your earlier calculator. Check: 20 kg silage at Rs 23 + 3 kg straw at Rs 20 + 1.5 kg Vanda at Rs 115 ≈ Rs 690.",buf:"Your earlier calculator. Buffaloes are heavier (550–600 kg) and eat more."}},
 {k:"over",g:"money",cow:12000,buf:12000,l:["Labour, vet, power and shed","مزدوری، ڈاکٹر، بجلی اور شیڈ"],u:["Rs/month","روپے/ماہ"],
  s:{cow:"Your farm plan rates (a worker at Rs 50,000 per 10 animals, vet and medicine Rs 1,500, power about Rs 2,500) come to about Rs 9,000; small herds pay more. Your earlier calculator used Rs 15,000.",buf:"Hand milking takes more labour. Your farm plan rates come to about Rs 9,000; small herds pay more. Your earlier calculator used Rs 15,000."}},
 {k:"ai",g:"money",cow:15000,buf:5000,l:["Breeding cost per pregnancy","فی حمل ملاپ کا خرچ"],u:["Rs","روپے"],
  s:{cow:"Your farm plan: Rs 15,000 per pregnancy (AI and semen).",buf:"Estimate: 2–3 services with local semen or a bull."}},
 {k:"b1L",g:"mkt",cow:15,buf:12,l:["Price point 1: milk","قیمت نقطہ 1: دودھ"],u:["L/day","لیٹر/دن"],s:{cow:"",buf:""}},
 {k:"b1P",g:"mkt",cow:700000,buf:700000,l:["Price point 1: price","قیمت نقطہ 1: قیمت"],u:["Rs","روپے"],s:{cow:"",buf:""}},
 {k:"b2L",g:"mkt",cow:20,buf:14,l:["Price point 2: milk","قیمت نقطہ 2: دودھ"],u:["L/day","لیٹر/دن"],s:{cow:"",buf:""}},
 {k:"b2P",g:"mkt",cow:800000,buf:800000,l:["Price point 2: price","قیمت نقطہ 2: قیمت"],u:["Rs","روپے"],s:{cow:"",buf:""}},
 {k:"b3L",g:"mkt",cow:25,buf:16,l:["Price point 3: milk","قیمت نقطہ 3: دودھ"],u:["L/day","لیٹر/دن"],s:{cow:"",buf:""}},
 {k:"b3P",g:"mkt",cow:1000000,buf:900000,l:["Price point 3: price","قیمت نقطہ 3: قیمت"],u:["Rs","روپے"],s:{cow:"",buf:""}},
 {k:"hfac",g:"mkt",cow:85,buf:85,l:["Pregnant heifer price vs a fresh animal of the same yield","اسی دودھ کی تازہ سوئی کے مقابلے میں گابھن بچھیا کی قیمت"],u:["%","%"],
  s:{cow:"Estimate. A 32 L-peak HF heifer comes to about Rs 1.0 million, close to corporate rates.",buf:"Estimate."}}
];
const BIO_GROUPS=[
 ["lact",["Lactation and milk curve","دودھ کا دور اور دودھ کا خط"]],
 ["breed",["Breeding and heat","ملاپ اور ہیٹ"]],
 ["life",["Life cycle and young stock","زندگی کا چکر اور بچے"]],
 ["money",["Milk price and running costs","دودھ کی قیمت اور روزمرہ خرچ"]],
 ["mkt",["Market price points: fresh animal with calf at foot, on her best day","مارکیٹ قیمت: تازہ سوئی، ساتھ بچہ، بہترین دن کا دودھ"]]
];
const MKT_SRC=["Your on-site price points from the earlier calculator. The tool draws a line through them to price any yield, then lowers it for late lactation, a dry animal, age and a missing calf.","پچھلے کیلکولیٹر سے آپ کے موقع کے قیمت نقطے۔ ٹول ان سے ہر دودھ کی قیمت نکالتا ہے، پھر دیر کے دور، خشک جانور، عمر اور بچہ نہ ہونے پر کم کرتا ہے۔"];
const FARM_PLAN={fixedCI:365,lact:305,dryT:60,lactMax:305,heat:0,afc:22,cullLact:6,cullVal:700000,phVal:1000000,milkP:200,ai:15000,maleCalf:20000,mort:4};

// Inspection checks. o: [value, English, Urdu, score (number or {cow,buf}), effects]
// effects: y = milk factor, cr = conception factor, delay = extra open days, age = extra lactations for value
// crit / warn: messages by option value
const CHECKS=[
 {id:"milkEv",st:2,l:["How did you measure her milk?","آپ نے اس کا دودھ کیسے ناپا؟"],o:[
  ["days2","Watched her milked out on two days and measured it","دو دن خود پورا دودھ نکلواتے دیکھا اور ناپا",10,{y:1}],
  ["day1","Watched one full day: evening, then next morning","ایک پورا دن خود دیکھا: شام پھر اگلی صبح",8,{y:.95}],
  ["once","Saw one milking only","صرف ایک وقت کا دودھ دیکھا",4,{y:.88}],
  ["unk","Seller's word only","صرف بیچنے والے کی بات",0,{y:.8}]],
  warn:{once:["One milking can be inflated if the seller skipped the milking before it. Measure a full day.","اگر بیچنے والے نے پچھلا دودھ نہ نکالا ہو تو ایک وقت کا دودھ زیادہ دکھتا ہے۔ پورا دن ناپیں۔"],
        unk:["Milk is not verified, so the money figures use 80% of the stated yield.","دودھ کی تصدیق نہیں ہوئی، اس لیے حساب میں بتائے گئے دودھ کا 80% لیا گیا ہے۔"]}},
 {id:"udder",st:2,l:["Udder and teats after milking","دودھ نکالنے کے بعد تھن اور حوانہ"],o:[
  ["good","All four teats give milk; udder soft and empty","چاروں تھن دودھ دیتے ہیں؛ حوانہ نرم اور خالی",12,{}],
  ["minor","Small issue: old teat injury or uneven quarters","معمولی مسئلہ: پرانی چوٹ یا تھن برابر نہیں",7,{}],
  ["blind","One quarter blind, hard or not milking","ایک تھن بند، سخت یا دودھ نہیں دیتا",2,{y:.75}],
  ["hot","A quarter is hot, swollen or painful","کوئی تھن گرم، سوجا ہوا یا درد والا",0,{y:.85}],
  ["unk","Not checked","نہیں دیکھا",1,{}]],
  warn:{blind:["One quarter is lost: expect about 25% less milk for life, and price her that way.","ایک تھن ضائع ہے: ساری عمر تقریباً 25% کم دودھ، قیمت اسی حساب سے لگائیں۔"]},
  crit:{hot:["Hot, swollen or painful quarter means mastitis now. Do not buy until a vet clears her.","گرم، سوجا یا درد والا تھن یعنی ابھی ساڑو (ماسٹائٹس) ہے۔ ڈاکٹر کی کلیئرنس کے بغیر نہ خریدیں۔"]}},
 {id:"surf",st:2,l:["Surf field test for hidden mastitis","چھپے ساڑو کے لیے سرف ٹیسٹ"],o:[
  ["neg","No gel in any quarter","کسی تھن میں جیل نہیں",10,{}],
  ["trace","Slight thickening in one quarter","ایک تھن میں ہلکا گاڑھا پن",6,{y:.97}],
  ["pos","Gel or strings in one quarter","ایک تھن میں جیل یا تار",2,{y:.9}],
  ["pos2","Gel in two or more quarters","دو یا زیادہ تھنوں میں جیل",0,{y:.85}],
  ["unk","Not done","نہیں کیا",2,{}]],
  warn:{pos:["Hidden mastitis in one quarter: ask for treatment and a re-test before paying, or lower the price.","ایک تھن میں چھپا ساڑو: ادائیگی سے پہلے علاج اور دوبارہ ٹیسٹ کروائیں، یا قیمت کم کریں۔"]},
  crit:{pos2:["Hidden mastitis in two or more quarters is a high risk of chronic mastitis. Hold until a vet re-tests.","دو یا زیادہ تھنوں میں چھپا ساڑو پرانے ساڑو کا بڑا خطرہ ہے۔ ڈاکٹر کے دوبارہ ٹیسٹ تک رکیں۔"]}},
 {id:"letdown",st:2,l:["How she lets her milk down","دودھ کیسے اتارتی ہے"],o:[
  ["easy","Calmly, by hand or machine, no injection","آرام سے، ہاتھ یا مشین سے، ٹیکے کے بغیر",6,{}],
  ["calf","Only with her calf beside her","صرف بچے کے پاس ہونے پر",{cow:4,buf:5},{}],
  ["oxy","Only after an oxytocin injection","صرف آکسیٹوسن ٹیکے کے بعد",1,{y:.9}],
  ["kick","Restless or kicks during milking","بے چین یا دودھ نکالتے لات مارتی ہے",2,{}],
  ["unk","Not seen","نہیں دیکھا",1,{}]],
  warn:{oxy:["Depends on oxytocin injections: her milk will fall when they stop, and the injections harm fertility. The money figures cut her milk by 10%.","آکسیٹوسن ٹیکوں کی عادی ہے: ٹیکے بند ہونے پر دودھ گرے گا اور یہ ٹیکے گابھن ہونے کو نقصان دیتے ہیں۔ حساب میں دودھ 10% کم لیا گیا ہے۔"],
        kick:["A difficult milker costs labour and may hide pain in the udder or feet.","مشکل سے دودھ دینے والی جانور مزدوری بڑھاتی ہے اور حوانے یا پاؤں کا درد چھپا ہو سکتا ہے۔"]}},
 {id:"walk",st:3,l:["Walking and feet","چال اور پاؤں"],o:[
  ["sound","Walks evenly, back level, no limp","برابر چلتی ہے، کمر سیدھی، لنگڑاہٹ نہیں",10,{}],
  ["mild","Slight limp or uneven steps","ہلکی لنگڑاہٹ یا قدم برابر نہیں",6,{}],
  ["mod","Clear limp, arched back","واضح لنگڑاہٹ، کمر جھکی ہوئی",2,{}],
  ["sev","Can hardly walk","مشکل سے چلتی ہے",0,{}],
  ["unk","Not seen","نہیں دیکھا",1,{}]],
  warn:{mod:["Lameness cuts milk and fertility. Get a vet's view and price it in.","لنگڑاہٹ دودھ اور گابھن ہونے دونوں کو کم کرتی ہے۔ ڈاکٹر کی رائے لیں اور قیمت میں شامل کریں۔"]},
  crit:{sev:["Severe lameness: do not buy without a vet's diagnosis.","شدید لنگڑاہٹ: ڈاکٹر کی تشخیص کے بغیر نہ خریدیں۔"]}},
 {id:"bcs",st:3,l:["Body condition","جسمانی حالت"],o:[
  ["ideal","Ribs just covered, hip bones rounded (score 3–3.5)","پسلیاں ہلکی ڈھکی، کولہے کی ہڈیاں گول (3–3.5)",8,{}],
  ["slight","A bit thin or a bit fat (2.5 or 4)","تھوڑی کمزور یا تھوڑی موٹی (2.5 یا 4)",5,{}],
  ["poor","Very thin with ribs and spine showing, or very fat","بہت کمزور، پسلیاں اور ریڑھ نظر آتی، یا بہت موٹی",2,{}],
  ["ext","Skeleton showing, or extremely fat","ڈھانچہ نظر آتا ہے، یا حد سے زیادہ موٹی",0,{}],
  ["unk","Not judged","اندازہ نہیں لگایا",1,{}]],
  warn:{poor:["Poor condition delays heat and lowers milk. Ask why: underfeeding, worms or illness.","کمزور حالت ہیٹ میں دیر اور کم دودھ کا سبب ہے۔ وجہ پوچھیں: کم خوراک، کیڑے یا بیماری۔"],
        ext:["Extreme condition usually means illness or a metabolic problem. Get a vet's view.","انتہائی حالت عموماً بیماری یا میٹابولک مسئلہ ہوتی ہے۔ ڈاکٹر سے رائے لیں۔"]}},
 {id:"look",st:3,l:["General look","عمومی حالت"],o:[
  ["normal","Alert, eating, chewing cud, moist nose, clear eyes, calm breathing","چست، کھاتی اور جگالی کرتی، ناک گیلی، آنکھیں صاف، سانس آرام سے",10,{}],
  ["minor","Slightly dull, small discharge from nose or eyes","تھوڑی سست، ناک یا آنکھ سے ہلکا پانی",5,{}],
  ["conc","Off feed, fast breathing, diarrhoea or discharge","کھانا چھوڑا، تیز سانس، دست یا رطوبت",1,{}],
  ["ill","Clearly sick","واضح بیمار",0,{}],
  ["unk","Not checked","نہیں دیکھا",1,{}]],
  warn:{conc:["Signs of illness: have a vet examine her before any deal.","بیماری کی نشانیاں: سودے سے پہلے ڈاکٹر سے معائنہ کروائیں۔"]},
  crit:{ill:["She looks sick: put the purchase off.","جانور بیمار لگتا ہے: خریداری مؤخر کریں۔"]}},
 {id:"temp",st:3,l:["Temperature","بخار"],o:[
  ["normal","Normal","نارمل",4,{}],
  ["high","Higher than normal","نارمل سے زیادہ",0,{}],
  ["unk","Not taken","نہیں لیا",1,{}]],
  crit:{high:["Fever: wait until a vet finds the cause.","بخار: ڈاکٹر کے وجہ تلاش کرنے تک انتظار کریں۔"]}},
 {id:"skin",st:3,l:["Skin, ticks and lumps","جلد، چیچڑ اور گلٹیاں"],o:[
  ["clean","Clean skin, few ticks","صاف جلد، کم چیچڑ",6,{}],
  ["ticks","Many ticks, wounds or skin disease","بہت چیچڑ، زخم یا جلدی بیماری",3,{}],
  ["lumps","Raised lumps all over the body","پورے جسم پر ابھری گلٹیاں",0,{}],
  ["unk","Not checked","نہیں دیکھا",1,{}]],
  warn:{ticks:["Heavy ticks spread tick fever. Treat her and keep her apart on arrival.","زیادہ چیچڑ چیچڑ بخار پھیلاتے ہیں۔ آتے ہی علاج کریں اور الگ رکھیں۔"]},
  crit:{lumps:["Lumps all over the body may be lumpy skin disease. Do not bring her near your herd.","پورے جسم پر گلٹیاں لمپی سکن ہو سکتی ہیں۔ اسے اپنے جانوروں کے قریب نہ لائیں۔"]}},
 {id:"teeth",st:3,l:["Age by teeth vs the seller's story","دانتوں سے عمر بمقابلہ بیچنے والے کی بات"],o:[
  ["cons","Teeth match the age and calvings claimed","دانت بتائی گئی عمر اور بیانوں سے ملتے ہیں",6,{}],
  ["unc","Hard to tell","اندازہ مشکل",3,{}],
  ["old","She looks older than claimed","بتائی گئی عمر سے بڑی لگتی ہے",1,{age:1}],
  ["unk","Not checked","نہیں دیکھا",0,{}]],
  warn:{old:["She looks older than claimed, so she is valued as one lactation older.","بتائی گئی عمر سے بڑی لگتی ہے، اس لیے ایک دور زیادہ عمر کے حساب سے قیمت لگائی گئی ہے۔"]}},
 {id:"history",st:3,l:["Past illness (ask the seller and neighbours)","پرانی بیماری (بیچنے والے اور ہمسایوں سے پوچھیں)"],o:[
  ["none","None known; seller and neighbours agree","کوئی نہیں؛ بیچنے والا اور ہمسائے متفق",8,{}],
  ["minor","One minor illness, treated and recovered","ایک معمولی بیماری، علاج ہوا اور ٹھیک",5,{}],
  ["rec","Repeated or chronic problem","بار بار یا پرانا مسئلہ",1,{}],
  ["ser","Serious recent illness, or recovery unclear","حالیہ سنگین بیماری یا صحت یابی غیر واضح",0,{}],
  ["unk","Unknown","معلوم نہیں",1,{}]],
  warn:{rec:["Repeated illness tends to come back. Ask exactly what it was and price the risk in.","بار بار کی بیماری لوٹ آتی ہے۔ پوچھیں کیا تھی اور خطرہ قیمت میں شامل کریں۔"]},
  crit:{ser:["Serious recent illness: buy only after a vet clears her.","حالیہ سنگین بیماری: ڈاکٹر کی کلیئرنس کے بعد ہی خریدیں۔"]}},
 {id:"pregConf",st:4,l:["Pregnancy check","حمل کی تصدیق"],special:true},
 {id:"calvDate",st:4,l:["Calving date","بیانے کی تاریخ"],o:[
  ["known","Known, and it fits her milk stage","معلوم، اور دودھ کے مرحلے سے ملتی ہے",4,{}],
  ["rough","Roughly known","اندازاً معلوم",2,{}],
  ["unk","Unknown","معلوم نہیں",0,{}]]},
 {id:"repro",st:4,l:["Calving and breeding history","بیانے اور ملاپ کی تاریخ"],o:[
  ["good","Easy calvings, placenta out within 12 hours, no abortion","آسان بیانے، جیر 12 گھنٹے میں گری، کبھی بچہ ضائع نہیں ہوا",10,{}],
  ["some","Some details missing","کچھ تفصیل معلوم نہیں",6,{}],
  ["prob","Hard calving, retained placenta or one abortion","مشکل بیانہ، جیر رکی یا ایک بار بچہ ضائع",3,{cr:.8}],
  ["rep","Repeat breeder: 3 or more services without settling","بار بار ملاپ: 3 یا زیادہ بار ملاپ پر بھی نہیں ٹھہری",1,{cr:.5}],
  ["maj","Prolapse, repeated abortion or womb infection","پھول (پیچھا) نکلنا، بار بار بچہ ضائع یا بچہ دانی کی سوزش",0,{cr:.5}],
  ["unk","Unknown","معلوم نہیں",1,{}]],
  warn:{prob:["Past calving trouble lowers her chance of settling quickly; the money figures allow for it.","پچھلے بیانے کا مسئلہ جلد ٹھہرنے کا امکان کم کرتا ہے؛ حساب میں شامل ہے۔"],
        rep:["Repeat breeder: expect a long gap to the next calving. The money figures halve her chance of settling.","بار بار ملاپ والی: اگلے بیانے میں لمبا وقفہ متوقع۔ حساب میں ٹھہرنے کا امکان آدھا لیا گیا ہے۔"]},
  crit:{maj:["Serious reproductive history: get a vet's opinion before buying.","سنگین افزائشی تاریخ: خریدنے سے پہلے ڈاکٹر کی رائے لیں۔"]}},
 {id:"hbreed",st:4,l:["Service record","ملاپ کا ریکارڈ"],o:[
  ["good","Service date and bull or semen known; settled in 1–2 services","ملاپ کی تاریخ اور سانڈ یا سیمن معلوم؛ 1–2 بار میں ٹھہری",10,{}],
  ["some","Some details missing","کچھ تفصیل معلوم نہیں",6,{}],
  ["rep","Needed 3 or more services","3 یا زیادہ بار ملاپ لگا",2,{cr:.5}],
  ["unk","Unknown","معلوم نہیں",1,{}]]},
 {id:"heat",st:4,l:["Heats since calving","بیانے کے بعد ہیٹ"],o:[
  ["reg","Heats seen regularly","ہیٹ باقاعدہ دیکھی گئی",5,{}],
  ["none","No heat seen yet","ابھی تک ہیٹ نہیں دیکھی",1,{delay:30}],
  ["unk","Unknown","معلوم نہیں",2,{delay:10}]],
  warn:{none:["No heat two months after calving: ask a vet to check her ovaries, and expect a later calving.","بیانے کے دو ماہ بعد بھی ہیٹ نہیں: ڈاکٹر سے بیضہ دانی چیک کروائیں، اگلا بیانہ دیر سے متوقع۔"]}},
 {id:"vacc",st:5,l:["Vaccination record","ویکسین کا ریکارڈ"],o:[
  ["ver","Card with dates, all current","تاریخوں والا کارڈ، سب تازہ",8,{}],
  ["part","Some vaccines due or missing","کچھ ویکسین باقی یا غائب",5,{}],
  ["claim","Seller says vaccinated, no card","بیچنے والا کہتا ہے لگی ہے، کارڈ نہیں",2,{}],
  ["none","Not vaccinated","ویکسین نہیں لگی",0,{}],
  ["unk","Unknown","معلوم نہیں",0,{}]]},
 {id:"tests",st:5,l:["Brucellosis and TB tests","بروسیلوسس اور ٹی بی ٹیسٹ"],o:[
  ["done","Done, both negative","ہو گئے، دونوں منفی",8,{}],
  ["pend","Arranged; deal depends on the results","کروائے ہیں؛ سودا نتیجے سے مشروط",5,{}],
  ["decl","Seller refuses tests","بیچنے والا ٹیسٹ سے انکاری",0,{}],
  ["pos","Positive or unclear result","مثبت یا غیر واضح نتیجہ",0,{}],
  ["unk","Not arranged","انتظام نہیں کیا",1,{}]],
  crit:{decl:["The seller refuses tests: a major risk.","بیچنے والا ٹیسٹ سے انکاری ہے: بڑا خطرہ۔"],
        pos:["Positive or unclear test: reject, or wait for the vet's confirmation.","مثبت یا غیر واضح ٹیسٹ: مسترد کریں یا ڈاکٹر کی تصدیق کا انتظار کریں۔"]}},
 {id:"records",st:5,l:["ID and proof of ownership","شناخت اور ملکیت کا ثبوت"],o:[
  ["comp","Ear tag, receipt and seller's CNIC copy checked","کان کا ٹیگ، رسید اور بیچنے والے کے شناختی کارڈ کی کاپی دیکھی",8,{}],
  ["part","Some papers","کچھ کاغذات",5,{}],
  ["weak","Verbal only","صرف زبانی",2,{}],
  ["none","No ID or proof of ownership","کوئی شناخت یا ملکیت کا ثبوت نہیں",0,{}],
  ["unk","Not checked yet","ابھی نہیں دیکھا",0,{}]],
  crit:{none:["No ID or proof of ownership: the animal could be stolen. Do not buy.","کوئی شناخت یا ملکیت کا ثبوت نہیں: جانور چوری کا ہو سکتا ہے۔ نہ خریدیں۔"]}}
];
// Checks that must be done before a clean verdict
const KEY_CHECKS=["udder","surf","look","tests"];

const STEPS=[
 {n:1,t:["The animal","جانور"],
  g:[["Ask when she calved, which calving this is, and whether she is pregnant now.","پوچھیں کب بیائی، یہ کون سا بیانہ ہے، اور کیا اب گابھن ہے۔"],
     ["Write down the asking price and whether her calf comes with her.","مانگی گئی قیمت لکھیں اور کیا بچہ ساتھ ہے۔"],
     ["Give her a name or tag number so you can compare animals later.","اسے نام یا ٹیگ نمبر دیں تاکہ بعد میں موازنہ کر سکیں۔"]]},
 {n:2,t:["Milk check","دودھ کی جانچ"],
  g:[["Ask the seller to milk her out completely in the evening while you watch. Sellers sometimes skip a milking so the udder looks bigger.","شام کو اپنے سامنے پورا دودھ نکلوائیں۔ بعض بیچنے والے ایک وقت کا دودھ نہیں نکالتے تاکہ حوانہ بڑا لگے۔"],
     ["Come back next morning, watch the whole milking and measure it in a marked jug. Morning plus evening is her daily milk. Two days is better.","اگلی صبح آ کر پورا دودھ نکلتا دیکھیں اور نشان والے برتن میں ناپیں۔ صبح اور شام مل کر روزانہ کا دودھ ہے۔ دو دن بہتر ہیں۔"],
     ["After milking, feel the udder: it should be soft and empty, and all four teats should give milk.","دودھ کے بعد حوانہ ٹٹولیں: نرم اور خالی ہونا چاہیے، اور چاروں تھن دودھ دیں۔"],
     ["Surf test: dissolve 1 tablespoon of Surf Excel in half a glass of water. In a white cup, mix a little milk from one teat with the same amount of solution and swirl for 30 seconds. Repeat for each teat. Gel or thick strings mean hidden mastitis.","سرف ٹیسٹ: آدھے گلاس پانی میں ایک چمچ سرف ایکسل گھولیں۔ سفید کپ میں ایک تھن کا تھوڑا دودھ اور اتنا ہی محلول ملا کر 30 سیکنڈ ہلائیں۔ ہر تھن کے لیے دہرائیں۔ جیل یا گاڑھی تاریں چھپا ساڑو ہیں۔"],
     ["Watch whether she lets milk down without an injection.","دیکھیں کہ ٹیکے کے بغیر دودھ اتارتی ہے یا نہیں۔"]]},
 {n:3,t:["Health check","صحت کی جانچ"],
  g:[["Watch her walk 20 steps on flat, hard ground: head steady, back level, all four feet landing evenly.","اسے ہموار سخت زمین پر 20 قدم چلتے دیکھیں: سر ٹھہرا، کمر سیدھی، چاروں پاؤں برابر۔"],
     ["Look from behind and the side: ribs just covered and hip bones rounded is right.","پیچھے اور پہلو سے دیکھیں: پسلیاں ہلکی ڈھکی اور کولہے گول ہوں تو ٹھیک ہے۔"],
     ["Eyes bright, nose moist, chewing cud, breathing calm. Look at fresh dung: firm, not watery or bloody.","آنکھیں چمکدار، ناک گیلی، جگالی، سانس آرام سے۔ تازہ گوبر دیکھیں: گاڑھا، پتلا یا خونی نہ ہو۔"],
     ["Run your hand along her body for ticks, wounds and raised lumps.","جسم پر ہاتھ پھیر کر چیچڑ، زخم اور ابھری گلٹیاں دیکھیں۔"],
     ["Temperature: a digital thermometer in the rectum for 1 minute. Normal is ","بخار: ڈیجیٹل تھرمامیٹر ایک منٹ پیچھے لگائیں۔ نارمل ہے "]]},
 {n:4,t:["Breeding","افزائش"],
  g:[["Ask for the calving date and service dates; check them with neighbours or the AI technician.","بیانے اور ملاپ کی تاریخیں پوچھیں؛ ہمسایوں یا اے آئی والے سے تصدیق کریں۔"],
     ["If she is said to be pregnant, have a vet confirm it by hand check or ultrasound and say how many months. Never pay for a pregnancy on the seller's word.","اگر گابھن بتائی جائے تو ڈاکٹر سے ہاتھ یا الٹراساؤنڈ سے تصدیق اور مہینے معلوم کروائیں۔ بیچنے والے کی بات پر حمل کی قیمت کبھی نہ دیں۔"],
     ["Ask about the last calving: easy or pulled, placenta out within 12 hours, any abortion or discharge.","پچھلے بیانے کا پوچھیں: آسان یا کھینچنا پڑا، جیر 12 گھنٹے میں گری، کبھی بچہ ضائع یا رطوبت۔"]]},
 {n:5,t:["Papers and vet tests","کاغذات اور ڈاکٹری ٹیسٹ"],
  g:[["Vaccination card with dates: ","تاریخوں والا ویکسین کارڈ: "],
     ["Ask a vet to take blood for brucellosis (RBPT) and do a TB skin test, or make the deal depend on the results.","ڈاکٹر سے بروسیلوسس (RBPT) کے لیے خون اور ٹی بی کا جلدی ٹیسٹ کروائیں، یا سودا نتیجے سے مشروط کریں۔"],
     ["Check the ear tag, get a written receipt with the tag number and a copy of the seller's CNIC.","کان کا ٹیگ دیکھیں، ٹیگ نمبر والی تحریری رسید اور بیچنے والے کے شناختی کارڈ کی کاپی لیں۔"],
     ["Plan 2–3 weeks of quarantine away from your other animals.","دوسرے جانوروں سے الگ 2–3 ہفتے قرنطینہ کا انتظام کریں۔"]]},
 {n:6,t:["Money","حساب"],
  g:[["The tool turns today's milk into a full milk curve for this species, adds when she should calve again, and runs the cash month by month.","ٹول آج کے دودھ سے اس نسل کا پورا دودھ کا خط بناتا ہے، اگلے بیانے کا وقت لگاتا ہے، اور ماہ بہ ماہ نقد حساب چلاتا ہے۔"],
     ["Milk is cut if the milk check was weak or a quarter is lost. A pregnancy counts only if a vet confirmed it.","اگر دودھ کی جانچ کمزور ہو یا تھن ضائع ہو تو دودھ کم لیا جاتا ہے۔ حمل صرف ڈاکٹر کی تصدیق پر شمار ہوتا ہے۔"]]},
 {n:7,t:["Recommended price","تجویز کردہ قیمت"],
  g:[["Walk-away price: the lower of what she is worth to you (after a cut for unchecked or doubtful points) and what similar animals sell for.","آخری حد: اس کی آپ کے لیے قیمت (نہ جانچے یا مشکوک نکات کی کٹوتی کے بعد) اور ایسے جانوروں کی مارکیٹ قیمت میں سے کم۔"],
     ["Open below it, aim to settle in between, and walk away above it.","اس سے کم سے بات شروع کریں، درمیان میں طے کرنے کی کوشش کریں، اور اس سے اوپر چھوڑ دیں۔"]]}
];
