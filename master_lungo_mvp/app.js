const languages=[
 {flag:"🇬🇧",name:"English",ar:"الإنجليزية",desc:"Speak with confidence"},
 {flag:"🇸🇦",name:"العربية",ar:"Arabic",desc:"لغة الضاد"},
 {flag:"🇩🇪",name:"Deutsch",ar:"الألمانية",desc:"Sprache der Chancen"},
 {flag:"🇫🇷",name:"Français",ar:"الفرنسية",desc:"La langue de la culture"},
 {flag:"🇮🇹",name:"Italiano",ar:"الإيطالية",desc:"Parla con passione"},
 {flag:"🇪🇸",name:"Español",ar:"الإسبانية",desc:"Conecta con el mundo"},
 {flag:"🇹🇷",name:"Türkçe",ar:"التركية",desc:"Yeni bir başlangıç"},
 {flag:"🇨🇳",name:"中文",ar:"الصينية",desc:"打开新的世界"},
 {flag:"🇷🇺",name:"Русский",ar:"الروسية",desc:"Новые возможности"}
];
const grid=document.getElementById("languageGrid");
languages.forEach((l,i)=>{const el=document.createElement("button");el.className="language-card";el.type="button";el.innerHTML=`<span class="lang-flag">${l.flag}</span><div><h3>${l.name}</h3><p>${l.ar} · ${l.desc}</p></div><span class="arrow">↗</span>`;el.addEventListener("click",()=>toast(`سيتم فتح مسار ${l.ar} بعد ربط نظام الدورات.`));grid.appendChild(el)});
const source=document.getElementById("sourceLang"),target=document.getElementById("targetLang");
languages.forEach((l,i)=>{[source,target].forEach((s,j)=>{const o=document.createElement("option");o.value=l.name;o.textContent=`${l.flag} ${l.name}`;if((j===0&&i===0)||(j===1&&i===2))o.selected=true;s.appendChild(o)})});
const modal=document.getElementById("modal"),status=document.getElementById("formStatus");
function openModal(mode="trial"){modal.hidden=false;status.textContent="";document.getElementById("modalTitle").textContent=mode==="login"?"مرحباً بعودتك":"ابدأ رحلتك اللغوية";document.getElementById("modalDesc").textContent=mode==="login"?"واجهة تسجيل الدخول التجريبية.":"أنشئ حسابك لبدء تجربة المنصة.";document.body.style.overflow="hidden"}
function closeModal(){modal.hidden=true;document.body.style.overflow=""}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),3000)}
["trialTop","trialHero","trialPlan","trialBottom"].forEach(id=>document.getElementById(id).addEventListener("click",()=>openModal()));
document.getElementById("loginBtn").addEventListener("click",()=>openModal("login"));
document.getElementById("closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal()});
document.getElementById("signupForm").addEventListener("submit",e=>{e.preventDefault();status.textContent="تم التحقق من الحقول في النموذج التجريبي. اربط خدمة المصادقة لتفعيل إنشاء الحساب.";});
document.getElementById("exploreCourses").addEventListener("click",()=>document.getElementById("languages").scrollIntoView({behavior:"smooth"}));
document.getElementById("kidsBtn").addEventListener("click",()=>toast("جناح الصغار: نموذج الواجهة جاهز، والمحتوى التعليمي قيد الإعداد."));
document.getElementById("swapBtn").addEventListener("click",()=>{const a=source.value;source.value=target.value;target.value=a});
document.getElementById("translateBtn").addEventListener("click",()=>{const text=document.getElementById("sourceText").value.trim();if(!text){toast("اكتب نصاً أولاً.");return}toast("الترجمة غير مفعّلة بعد: يلزم ربط مزود ترجمة.");});
document.getElementById("speakBtn").addEventListener("click",()=>{const text=document.getElementById("translatedText").value.trim();if(!text){toast("لا يوجد نص للقراءة الصوتية.");return}if(!("speechSynthesis" in window)){toast("القراءة الصوتية غير مدعومة في هذا المتصفح.");return}const u=new SpeechSynthesisUtterance(text);speechSynthesis.speak(u)});
document.getElementById("micBtn").addEventListener("click",()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast("الإدخال الصوتي غير مدعوم في هذا المتصفح.");return}const r=new SR();r.lang="ar";r.onresult=e=>document.getElementById("sourceText").value=e.results[0][0].transcript;r.onerror=()=>toast("تعذر التقاط الصوت.");r.start()});
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
