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
 {k:"f",t:930,len:60,ttl:3600,title:c=>c.day%2===0?"💡 هل تعرف؟":"💪 تشجيع", body:c=>c.day%2===0?TIPSF[Math.floor(c.day/2)%TIPSF.length]:ENC[Math.floor(c.day/2)%ENC.length]},
 {k:"e",t:1050,len:60,ttl:3600,title:"🌙 أذكار المساء", body:c=>"أذكار المساء"+c.nm+"، ما تنساهاش."},
 {k:"r",t:1200,len:60,ttl:3600,title:"⏰ لسه فيه وقت", ok:c=>!c.restToday&&c.d.trained!==c.date, body:c=>(c.d.streak>=3?"سلسلتك "+c.d.streak+" أيام 🔥 ما تكسرهاش النهارده":"لسه فيه وقت")+"، 20 دقيقة تكفي."},
 {k:"c",t:1260,len:60,ttl:3600,title:"🎉 عاش يا بطل", ok:c=>!c.restToday&&c.d.trained===c.date, body:c=>"خلّصت تمرين النهارده"+c.nm+(c.d.streak>=2?"، وسلسلتك "+c.d.streak+" أيام 🔥":"")+". ارتاح وكُل كويس."},
 {k:"p",t:0,len:1440,ttl:7200,title:"🏆 رقم قياسي جديد", ok:c=>c.d.pr===c.date, body:c=>"كسرت رقمك"+c.nm+"! كمّل كده 💪"},
];
const TIPSF=["جرّبت «المجتمع» في التطبيق؟ شارك إنجازك وشجّع زمايلك 👥","فيه مصحف كامل بالتلاوة جوه التطبيق. افتح «القرآن والعبادات» 📖","افتح «الملخص» وشوف إنجازك في الأسبوع وشاركه ستوري 📊","من «المزيد» هتلاقي السجل والجسم والأكل والإعدادات. لف فيه وشوف 👀","رتّب تمرينك بنفسك: اختار تمرين كل يوم من صفحة التمرين 🗓️","سجّل وزنك وقياساتك من «الجسم» وشوف تقدمك بالأرقام 📏","عدّاد الأذكار والسلسلة في «القرآن والعبادات». كمّل سلسلتك 🔥"];
const ENC=["كل تمرين بتعمله النهارده بيفرق معاك بعد شهر. كمّل 💪","مش لازم تمرين كامل. 15 دقيقة أحسن من صفر.","الانضباط أهم من الحماس. اللي بيكمّل هو اللي بيوصل.","افتكر ليه بدأت. النهارده خطوة جديدة.","جسمك بيشكرك على كل مرة بتتحرك فيها 🙏","الأيام الصعبة هي اللي بتبني الأبطال.","ما تقارنش نفسك بحد. قارن نفسك بنفسك من أسبوع."];
const OPT_IN={d:true}; // KFIT-HB3: المية مقفولة لحد ما المستخدم يفتحها
const PRAYERS=[["fajr","الفجر"],["dhuhr","الظهر"],["asr","العصر"],["maghrib","المغرب"],["isha","العشاء"]]; // الأنواع اللي مقفولة لحد ما المستخدم يفتحها
const PRIO=["p","c","r","w","e","m","z","q","f","g","a","d1","d2","d3"]; // لو أكتر من واحد وقته جه: الصلاة الأول، وبعدها بالترتيب ده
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
    out.push({k:K.k,sticky:!!K.sticky,date:key,ttl:K.ttl,title:typeof K.title==="function"?K.title(c):K.title,body:K.body(c)});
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
      if(left>=2&&left<=14){ const k="s_"+id; if(sent[k]!==date) pr.push({k,date,ttl:Math.max(60,left*60),title:"🕌 اقترب أذان "+nm,body:"جهّز نفسك للصلاة."}); }
      else if(left>=-10&&left<=1){ const k="t_"+id; if(sent[k]!==date) pr.push({k,date,ttl:120,title:"🕌 حان وقت صلاة "+nm,body:"حان الآن موعد صلاة "+nm+". الصلاة في وقتها أحسن 🤍"}); }
    }
  }
  // إشعار واحد بس في كل فحص لكل مستخدم: الصلاة الأول، وبعدها بالأولوية. الباقي بيستنى الفحص اللي بعده (لو شباكه لسه مفتوح).
  out.sort((x,y)=>PRIO.indexOf(x.k)-PRIO.indexOf(y.k));
  return pr.concat(out).slice(0,1);
}
module.exports={decide};
if(require.main===module){
  const admin=require("firebase-admin");
  admin.initializeApp({credential:admin.credential.cert(JSON.parse(process.env.FCM_KEY))});
  const db=admin.firestore();
  (async()=>{
    const snap=await db.collection("push").get(); let sentN=0;
    for(const doc of snap.docs){
      const d=doc.data(), list=decide(d,Date.now());
      if(d.dbg===1){ try{ await doc.ref.set({dbgRun:{t:Date.now(),pick:list.map(x=>x.k)}},{merge:true}); }catch(e){} } // تشخيص اختياري: بيتفعّل من التطبيق
      for(const m of list){
        try{
          await admin.messaging().send({token:d.tok,data:{title:m.title,body:m.body,url:(m.k==="z"||String(m.k).startsWith("hb_"))?"./app.html?go=hab":"./app.html",tag:m.k,sticky:m.sticky?"1":"",sent:String(Date.now())},webpush:{headers:{Urgency:"high",TTL:String(m.ttl||7200)}}});
          await doc.ref.set({sent:{[m.k]:m.date}},{merge:true}); sentN++;
          try{ // سجل للوحة الأدمن: آخر إشعار لكل مستخدم، وعدّاد يومي لكل نوع
            const inc=admin.firestore.FieldValue.increment(1), dd=String(m.date||"").slice(0,10);
            await db.collection("profiles").doc(doc.id).set({pushLast:{k:m.k,t:Date.now()}},{merge:true});
            await db.collection("stats").doc("p_"+dd+"__"+m.k).set({n:inc},{merge:true});
          }catch(e){}
        }catch(e){
          console.log("fail",doc.id,m.k,e.code||e.message);
          if(e.code==="messaging/registration-token-not-registered"||e.code==="messaging/invalid-registration-token") await doc.ref.set({tok:"",bad:Date.now()},{merge:true});
        }
      }
    }
    try{ await db.collection("stats").doc("r_last").set({n:Date.now(),u:snap.size,s:sentN}); }catch(e){}
    console.log("done, sent:",sentN,"users:",snap.size);
  })().catch(e=>{ console.error(e); process.exit(1); });
}
