// يشتغل على GitHub Actions كل ٣٠ دقيقة ويبعت الإشعارات اللي وقتها جه.
const QUOTES=["لو عرفت تعملها مرة، تقدر تعملها ألف مرة.", "الأعذار مبتبنيش عضلات.. بس أول خطوة بتبني.", "لو أنا قدرت أعدي الصعب وأوصل، إنت كمان تقدر.", "أنا بدأت لوحدي وإنت معاك الدفتر ده، يلا نكسر الدنيا.", "كل بطل بتشوفه دلوقتي بدأ بيوم واحد وتمرين واحد، الدور عليك.", "يوم واحد بس. النهارده. وبعدين نشوف.", "الإحماء هو أول انتصار، ابدأ بيه.", "ابدأ ولو بتمرين واحد.. دايمًا بتكمل أكتر مما فكرت.", "ماتستناش الحافز.. ابدأ والحافز هيلحقك.", "لو خايف تبدأ، ابدأ وإنت خايف.", "ابدأ بالصغير، الكبير بييجي لوحده.", "مفيش حد بيبدأ جاهز، الكل بيبدأ وبيتعلم.", "الشنطة جاهزة؟ يبقى نص الطريق خلص.", "خمس دقايق إحماء بس، وبعدها شوف هتكمل ولا لأ.", "مش محتاج خطة مثالية، محتاج أول مجموعة.", "النهارده تمرين عادي، والعادي ده اللي بيصنع الأبطال.", "أصعب جزء هو أول أسبوع، وبعده الطريق بيتمهّد.", "ابدأ بالمجموعة الأولى وسيب الباقي للحماس اللي هييجي.", "مش لازم يومك يبقى فاضي عشان تهتم بنفسك.. ابدأ بالوقت اللي تقدر عليه.", "بلاش تفاوض نفسك طول اليوم.. اختار معادك، ولما ييجي ابدأ.", "بدل ما تستنى مزاجك يتظبط، اعمل حاجة صغيرة تظبط بيها يومك.", "مش كل حاجة محتاجة حماس.. ساعات محتاجة قرار صغير وتنفيذه.", "خلي هدفك النهارده إنك تخلص اللي اتفقت عليه مع نفسك، حتى لو كان بسيط."];
const DAYMS=86400000;
const diff=(a,b)=>Math.round((Date.parse(a+"T00:00:00Z")-Date.parse(b+"T00:00:00Z"))/DAYMS);
// كل نوع: k=المفتاح، t=ساعة البداية (بالدقايق)، len=مدة الشباك، ok=شرط إضافي، key=مفتاح منع التكرار، body
const KINDS=[
 {k:"z",t:480,len:120,ttl:7200,title:c=>"🔥 "+String(c.d.hm.e||"🔥").slice(0,4)+" "+String(c.d.hm.n||"عادتك").slice(0,30),ok:c=>!!(c.d.hm&&typeof c.d.hm.s==="string"&&diff(c.date,c.d.hm.s)>=0),sticky:true,body:c=>diff(c.date,c.d.hm.s)+1+" يوم التزام"+c.nm+" 🔥 كمّل النهارده وما تكسرش السلسلة."},
 {k:"d1",g:"d",t:660,len:90,ttl:5400,title:"💧 اشرب مية",body:c=>"كوباية مية دلوقتي"+c.nm+". جسمك محتاجها خصوصاً لو بتتمرن."},
 {k:"d2",g:"d",t:810,len:90,ttl:5400,title:"💧 وقت المية",body:c=>"فاضل نص اليوم. اشرب كوباية مية وكمّل."},
 {k:"d3",g:"d",t:1110,len:90,ttl:5400,title:"💧 مية قبل آخر اليوم",body:c=>"كمّل لتر ونص النهارده"+c.nm+". كوباية دلوقتي."},
 {k:"m",t:420,len:120,ttl:7200, title:"☀️ أذكار الصباح", body:c=>"ما تنساش أذكار الصباح"+c.nm+"، دقيقتين وتخلّصها."},
 {k:"a",t:600,len:120,ttl:7200, title:"👋 وحشتنا", ok:c=>c.d.last&&diff(c.date,c.d.last)>=3&&!(c.sent.a&&diff(c.date,c.sent.a)<3), body:c=>"بقالك "+diff(c.date,c.d.last)+" أيام بعيد"+c.nm+". ارجع بتمرين خفيف النهارده 💪"},
 {k:"g",t:600,len:120,ttl:7200, title:"🏟️ اشتراك الجيم", ok:c=>{ if(!c.d.gym) return false; const l=diff(c.d.gym,c.date); c.gl=l; return l===3||l===1||l===0; }, body:c=>c.gl===0?"اشتراك الجيم بيخلص النهارده، جدّده.":"اشتراك الجيم فاضل عليه "+(c.gl===1?"يوم واحد":"٣ أيام")+"."},
 {k:"q",t:630,len:60,ttl:3600, title:"💬 رسالة اليوم", body:c=>QUOTES[c.day%QUOTES.length]},
 {k:"w",t:960,len:90,ttl:5400, title:"🏋️ تمرين النهارده", ok:c=>!c.restToday&&c.d.trained!==c.date, body:c=>"تمرين النهارده مستنيك"+c.nm+". ابدأ قبل ما اليوم يخلص 💪"},
 {k:"cm",g:"f",t:1170,len:30,ttl:3600,title:"👥 المجتمع",ok:c=>c.d.trained===c.date,body:c=>CMQ[c.day%CMQ.length]},
 {k:"f",t:930,len:60,ttl:3600,title:c=>c.day%2===0?"💡 هل تعرف؟":"💪 تشجيع", body:c=>c.day%2===0?TIPSF[Math.floor(c.day/2)%TIPSF.length]:ENC[Math.floor(c.day/2)%ENC.length]},
 {k:"e",t:1050,len:60,ttl:3600,title:"🌙 أذكار المساء", body:c=>"أذكار المساء"+c.nm+"، ما تنساهاش."},
 {k:"r",t:1200,len:60,ttl:3600,title:"⏰ لسه فيه وقت", ok:c=>!c.restToday&&c.d.trained!==c.date, body:c=>(c.d.streak>=3?"سلسلتك "+c.d.streak+" أيام 🔥 ما تكسرهاش النهارده":"لسه فيه وقت")+"، 20 دقيقة تكفي."},
 {k:"c",t:1260,len:60,ttl:3600,title:"🎉 عاش يا بطل", ok:c=>!c.restToday&&c.d.trained===c.date, body:c=>"خلّصت تمرين النهارده"+c.nm+(c.d.streak>=2?"، وسلسلتك "+c.d.streak+" أيام 🔥":"")+". ارتاح وكُل كويس."},
 {k:"p",t:0,len:1440,ttl:7200,title:"🏆 رقم قياسي جديد", ok:c=>c.d.pr===c.date, body:c=>"كسرت رقمك"+c.nm+"! كمّل كده 💪"},
];
const CMQ=["خلّصت تمرينك؟ شارك إنجازك في المجتمع وشجّع زمايلك 👥","فيه ناس بتتمرن معاك النهارده. ادخل المجتمع وشوف إنجازاتهم 💪","كلمة تشجيع منك ممكن تخلّي حد يكمّل تمرينه. ادخل المجتمع 🤝","عندك سؤال عن تمرين؟ اسأل في المجتمع والناس بتساعد 👀","شارك صورة ملخصك الأسبوعي في المجتمع وحمّس غيرك 📊","التمرين مع ناس بتشجعك أسهل. ادخل المجتمع وشوف مين كمّل النهارده 🔥","عندك تجربة أو نصيحة؟ اكتبها في المجتمع وفيد غيرك 💡"];
const TIPSF=["جرّبت «المجتمع» في التطبيق؟ شارك إنجازك وشجّع زمايلك 👥","فيه مصحف كامل بالتلاوة جوه التطبيق. افتح «القرآن والعبادات» 📖","افتح «الملخص» وشوف إنجازك في الأسبوع وشاركه ستوري 📊","من «المزيد» هتلاقي السجل والجسم والأكل والإعدادات. لف فيه وشوف 👀","رتّب تمرينك بنفسك: اختار تمرين كل يوم من صفحة التمرين 🗓️","سجّل وزنك وقياساتك من «الجسم» وشوف تقدمك بالأرقام 📏","عدّاد الأذكار والسلسلة في «القرآن والعبادات». كمّل سلسلتك 🔥","كتبت تجربتك في «المجتمع»؟ ناس كتير بتستفيد من اللي بتشاركه 🗣️","اسأل سؤالك في «المجتمع» والناس هتساعدك. ما تفضلش لوحدك 🤝","شارك صورة إنجازك في «المجتمع» وحمّس زمايلك يتمرنوا 💪"];
const ENC=["كل تمرين بتعمله النهارده بيفرق معاك بعد شهر. كمّل 💪","مش لازم تمرين كامل. 15 دقيقة أحسن من صفر.","الانضباط أهم من الحماس. اللي بيكمّل هو اللي بيوصل.","افتكر ليه بدأت. النهارده خطوة جديدة.","جسمك بيشكرك على كل مرة بتتحرك فيها 🙏","الأيام الصعبة هي اللي بتبني الأبطال.","ما تقارنش نفسك بحد. قارن نفسك بنفسك من أسبوع.","التمرين أحلى مع ناس بتشجعك. ادخل «المجتمع» وشجّع حد النهارده 👥","إنجازك ممكن يحمّس حد غيرك. شاركه في «المجتمع» 🔥"];
const OPT_IN={d:true}; // KFIT-HB3: المية مقفولة لحد ما المستخدم يفتحها
const PRAYERS=[["fajr","الفجر"],["dhuhr","الظهر"],["asr","العصر"],["maghrib","المغرب"],["isha","العشاء"]]; // الأنواع اللي مقفولة لحد ما المستخدم يفتحها
const PRIO=["p","c","r","w","e","m","z","q","f","cm","g","a","d1","d2","d3"]; // لو أكتر من واحد وقته جه: الصلاة الأول، وبعدها بالترتيب ده
// KFIT-GO: الصفحة اللي الإشعار بيفتحها لما المستخدم يدوس عليه (go= في اللينك). اللي مش هنا بيفتح الرئيسية.
const TIPGO=["comm","ibd","share","set","train","body","ibd","comm","comm","comm"]; // بنفس ترتيب TIPSF
function goFor(k,c){
  if(k==="m") return "adhk&t=m";
  if(k==="e") return "adhk&t=e";
  if(k==="w"||k==="r"||k==="a") return "train";
  if(k==="c") return "share";
  if(k==="p") return "log";
  if(k==="cm") return "comm";
  if(k==="f"&&c.day%2===0) return TIPGO[Math.floor(c.day/2)%TIPSF.length]||"";
  if(k==="f") return Math.floor(c.day/2)%ENC.length>=ENC.length-2?"comm":"";
  return "";
}
// دالة صافية: بتقرر مين ياخد إيه دلوقتي (عشان نقدر نختبرها)
function decide(d,nowMs){
  const out=[]; if(!d||!d.tok) return out;
  const loc=new Date(nowMs+(d.off||0)*60000), date=loc.toISOString().slice(0,10), mins=loc.getUTCHours()*60+loc.getUTCMinutes(), dow=loc.getUTCDay(), sent=d.sent||{};
  const c={d,date,mins,sent,day:Math.floor(nowMs/DAYMS),nm:d.name?" يا "+String(d.name).slice(0,20):"",restToday:!!(d.rest&&d.rest[dow])};
  for(const K of KINDS){
    const G=K.g||K.k; if(OPT_IN[G]?d[G]!==true:d[G]===false) continue;
    const len=K.len||120; if(mins<K.t||mins>=K.t+len) continue;
    const key=K.key?K.key(c):date; if(sent[K.k]===key) continue;
    if(K.ok&&!K.ok(c)) continue;
    out.push({k:K.k,go:goFor(K.k,c),sticky:!!K.sticky,date:key,ttl:K.ttl,title:typeof K.title==="function"?K.title(c):K.title,body:K.body(c)});
  }
  // تذكير العادات: لكل عادة مفعّل لها تذكير، ولسه ما اتأكدتش النهارده، من ساعة التذكير وبعدها 90 دقيقة
  if(Array.isArray(d.hb)){
    for(const h of d.hb.slice(0,12)){
      if(!h||typeof h.h!=="number"||typeof h.i!=="string"||!/^[A-Za-z0-9_-]{1,24}$/.test(h.i)||typeof h.s!=="string") continue;
      if(mins<h.h||mins>=h.h+90||h.ck===date) continue;
      const k="hb_"+h.i; if(sent[k]===date) continue;
      const days=diff(date,h.s)+1; if(!(days>=1)) continue;
      out.push({k,date,ttl:5400,title:"🔥 "+String(h.e||"🔥").slice(0,4)+" "+String(h.n||"عادتك").slice(0,30),body:"لسه ما أكدتش النهارده"+c.nm+". عدّاد عادتك "+days+" يوم، ما تكسرش السلسلة 💪"});
    }
  }
  // تنبيه الصلاة (الوقت بييجي من موبايل المستخدم في d.pt بالدقايق من نص الليل). ما بيتبعتش أي حاجة بعد وقت الصلاة.
  const pr=[];
  if(d.s!==false && d.pt){
    for(const [id,nm] of PRAYERS){
      const t=d.pt[id]; if(typeof t!=="number") continue;
      const left=Math.round(t-mins);
      if(left>=-10&&left<=5){ const k="t_"+id; if(sent[k]!==date) pr.push({k,date,ttl:Math.max(120,Math.min(left,5)*60),title:"🕌 حان موعد صلاة "+nm,body:"الأذان بعد دقايق، جهّز نفسك. الصلاة في وقتها أحسن 🤍"}); }
    }
  }
  // إشعار واحد بس في كل فحص لكل مستخدم: الصلاة الأول، وبعدها بالأولوية. الباقي بيستنى الفحص اللي بعده (لو شباكه لسه مفتوح).
  out.sort((x,y)=>PRIO.indexOf(x.k)-PRIO.indexOf(y.k));
  return pr.concat(out).slice(0,1);
}
module.exports={decide,nextDue};
// KFIT-NX: أقرب وقت ممكن يحتاج فيه المستخدم ده إشعار (بنقرا بس اللي وقته جه، بدل ما نقرا الكل كل ٥ دقايق)
function nextDue(d,nowMs){
  if(!d||!d.tok) return nowMs+12*3600000;
  for(let m=1;m<=2160;m++){ const t=nowMs+m*60000; if(decide(d,t).length) return Math.max(nowMs+1,t-6*60000); }
  return nowMs+36*3600000;
}
if(require.main===module){
  const admin=require("firebase-admin");
  admin.initializeApp({credential:admin.credential.cert(JSON.parse(process.env.FCM_KEY))});
  const db=admin.firestore();
  (async()=>{
    const now0=Date.now(), today0=new Date(now0).toISOString().slice(0,10);
    let fullDoc=null; try{ fullDoc=await db.collection("stats").doc("r_full").get(); }catch(e){}
    const full=process.env.FULL==="1"||!fullDoc||!fullDoc.exists||(fullDoc.data()||{}).d!==today0; // مرة كل يوم بنقرا الكل (وأول مرة بعد التحديث)
    const snap=full?await db.collection("push").get():await db.collection("push").where("nx","<=",now0).get();
    let sentN=0;
    for(const doc of snap.docs){
      try{ // مستخدم بياناته بايظة مايوقفش الإرسال للباقيين
      const d=doc.data(), list=decide(d,Date.now());
      if(d.dbg===1){ try{ await doc.ref.set({dbgRun:{t:Date.now(),pick:list.map(x=>x.k)}},{merge:true}); }catch(e){} } // تشخيص اختياري: بيتفعّل من التطبيق
      const sentNow={};
      for(const m of list){
        try{
          await admin.messaging().send({token:d.tok,data:{title:m.title,body:m.body,url:(m.k==="z"||String(m.k).startsWith("hb_"))?"./app.html?go=hab":(m.go?"./app.html?go="+m.go:"./app.html"),tag:m.k,sticky:m.sticky?"1":"",sent:String(Date.now())},webpush:{headers:{Urgency:"high",TTL:String(m.ttl||7200)}}});
          await doc.ref.set({sent:{[m.k]:m.date}},{merge:true}); sentN++; sentNow[m.k]=m.date;
          try{ // سجل للوحة الأدمن: آخر إشعار لكل مستخدم، وعدّاد يومي لكل نوع
            const inc=admin.firestore.FieldValue.increment(1), dd=String(m.date||"").slice(0,10);
            await db.collection("profiles").doc(doc.id).set({pushLast:{k:m.k,t:Date.now()}},{merge:true});
            await db.collection("stats").doc("p_"+dd+"__"+m.k).set({n:inc},{merge:true});
          }catch(e){}
        }catch(e){
          console.log("fail",m.k,e.code||e.name);
          if(e.code==="messaging/registration-token-not-registered"||e.code==="messaging/invalid-registration-token"){ d.tok=""; await doc.ref.set({tok:"",bad:Date.now()},{merge:true}); }
        }
      }
      try{ const nx=nextDue(Object.assign({},d,{sent:Object.assign({},d.sent||{},sentNow)}),Date.now()); if(d.nx==null||Math.abs(nx-d.nx)>60000||Object.keys(sentNow).length||d.nx<=now0) await doc.ref.set({nx},{merge:true}); }catch(e){}
      }catch(e){ console.log("skip bad record:",e.name); }
    }
    let total=snap.size; try{ const ct=await db.collection("push").count().get(); total=ct.data().count; }catch(e){}
    if(full){ try{ await db.collection("stats").doc("r_full").set({d:today0,n:snap.size}); }catch(e){} }
    try{ await db.collection("stats").doc("r_last").set({n:Date.now(),u:total,s:sentN,due:snap.size,full:full}); }catch(e){}
    console.log("done, sent:",sentN,"users:",total,"read:",snap.size,full?"(full)":"");
  })().catch(e=>{ console.error(e); process.exit(1); });
}
