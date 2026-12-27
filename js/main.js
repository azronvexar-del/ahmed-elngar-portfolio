/* ============================================================
   Ahmed M Elngar — portfolio script
   Layout of this file:
     1. DATA (top) — the I18N dictionary (EN/AR strings), then the
        PROJECTS array (StyliQ / MASAR / FitLife, each with its
        4 real app screens). Edit content there.
        Certificates are markup in index.html (.cert-file elements
        in the Credentials section); the lightbox below reads their
        image/title/issuer/date straight from the DOM.
     2. BEHAVIOUR — project journey, EN/AR language switch, dark/
        light theme, credentials filter, certificate lightbox, intro.
   Image paths in the data are relative to index.html
   (assets/images/...), since this script is loaded from there.
   ============================================================ */
(function(){
"use strict";
var lang = "en";
function L(en, ar){ return lang === "ar" ? ar : en; }

/* ---------------- DATA 1/2: i18n dictionary (EN / AR) ----------------
   Every translatable string on the page. Keys must exist in BOTH
   languages; elements opt in with data-i18n="key" in index.html. */
var I18N = {
en:{
  brandName:"Ahmed M Elngar",
  introRole:"Flutter Developer", introSkip:"Skip intro",
  brandSub:"Flutter Developer", navProjects:"Projects", navProcess:"How I build", navSkills:"Skills", navTraining:"Training", navCta:"Let's talk",
  avail:"Open to junior Flutter roles, internships & app projects",
  heroRole:"Junior Flutter Developer",heroPill:"Junior Flutter Developer",heroTitle1:"Building thoughtful mobile",heroTitleGrad:"experiences",heroSub:"I'm a Flutter developer who loves turning ideas into beautiful, fast and user-friendly apps.",ctaProjects:"View Projects",ctaContact:"Contact Me", heroBuild:"building practical apps people actually use.",
  heroLede:"Clean user flows, solid state management with <strong>BLoC/Cubit</strong>, and real data behind every screen — for <strong>Android &amp; iOS</strong> from one Flutter codebase. Three working apps below, shown with their real screens.",
  ctaJourney:"See the real app screens", ctaWhats:"Contact on WhatsApp", socialEmail:"Email",
  heroMeta:"Flutter · Dart · BLoC/Cubit · Firebase · SQLite · Cairo, Egypt",
  projKicker:"// PROJECTS", projTitle:"Don't read about the apps. Walk through their real screens.",
  projSub:"Three project files, fanned out like a deck. Tap one to bring it to the front, then walk through its real screens below.",
  fileHint:"📁 Tap a file to open that project ↓",
  prev:"Back", next:"Next screen", viewCode:"View the code on GitHub",
  procKicker:"// HOW I BUILD", procTitle:"From user flow to a polished app",
  procSub:"The same order I followed on StyliQ, Metro and FitLife — screens first, structure underneath, polish last.",
  proc1T:"Understand the user flow", proc1B:"Map the journey before writing code: what the user opens the app for, and the fewest screens that get them there.",
  proc2T:"Build the UI in Flutter", proc2B:"Turn designs into responsive Flutter screens that hold up on real Android and iOS sizes, not just the emulator.",
  proc3T:"Wire state & data", proc3B:"BLoC/Cubit keeps state predictable; Firebase and SQLite keep data where the app needs it — synced or on-device.",
  proc4T:"Test & polish", proc4B:"Run the full flow end to end, fix the awkward states — empty, loading, error — then ship a clean build.",
  skillKicker:"// SKILLS", skillTitle:"A mobile-only toolkit",
  skillSub:"Everything here is used inside the three apps above — nothing listed for decoration.",
  skill1T:"App development", skillFlutter:"Android & iOS, one codebase", skillDart:"app logic & UI",
  skillBloc:"state management", skillResp:"Responsive layouts", skillRespS:"real device sizes",
  skill2T:"Data & backend", skillFb:"auth & cloud data", skillSql:"on-device storage",
  skillNo:"local app data", skillRest:"REST-ready structure", skillRestS:"clean data layer",
  skill3T:"Tools & workflow", skillGit:"version control", skillAs:"build & debug",
  skillVs:"daily editor", skillFig:"implementing designs",
  trainKicker:"// TRAINING", trainTitle:"Trained for mobile, studying systems",
  train1T:"Cross-Platform Mobile App Development using Flutter",
  train1B:"Information Technology Institute — intensive Flutter track covering Dart, state management and app architecture.",
  trainDone:"Completed",
  train2T:"Digital Egypt Pioneers Initiative",
  train2B:"Mobile development training with hands-on project work alongside the graduation app.",
  trainExp:"Training",
  train3T:"Business Information Systems — Modern Academy Maadi",
  train3B:"Class of 2027. The systems side of software: how apps fit into real business processes.",
  trainStudy:"4th year",
  navEdu:"College", navCred:"Certificates", navContact:"Contact",
  eduKicker:"// COLLEGE", eduTitle:"My College", eduName:"Modern Academy Maadi", eduDesc:"A private higher-education institution in Maadi, Cairo.", eduChip1:"Business Information Systems",
  eduDegree:"Bachelor of Business Information Systems (BIS)", eduPlace:"Maadi, Cairo",
  eduClass:"Class of 2027", eduNow:"Currently studying here",
  credKicker:"// CREDENTIALS", credTitle:"Certificates", credSub:"Verified credentials only.",
  credAll:"All", credMobile:"Mobile", certOpen:"Open file", certCatMobile:"Mobile", certClose:"Close certificate", certPrev:"Previous certificate", certNext:"Next certificate", cert4D:"Certificate of Appreciation",
  cert1X:"102 hours of cross-platform Flutter training at ITI.", cert2X:"Certificate of Completion · 30 hours with Eng. Hady Heikal.", cert3X:"Verification No. 398C397DCAA1 · Egypt Academy 24 (EG-24).", cert4X:"Certificate of Appreciation from OrbScope Academy.", cert5X:"Excel 2019 & Access 2019 · Microsoft Egypt.", cert6X:"Word, PowerPoint, Windows 10, Outlook 2019 & Internet · Microsoft Egypt.",
  cert1T:"Cross-Platform Mobile App Development with Flutter",
  cert1I:"Information Technology Institute (ITI) · 102 hours", cert1D:"20 Sep – 10 Oct 2026",
  cert2T:"Flutter Mobile App Development",
  cert2I:"Certificate of Completion · Eng. Hady Heikal · 30 hours",
  cert3T:"Flutter & Dart Course", cert3I:"Egypt Academy 24 (EG-24)", cert3D:"4 Sep 2026",
  cert4T:"Cross-Platform Mobile App Developer",
  cert4I:"OrbScope Academy · Certificate of Appreciation",
  cert5I:"Microsoft Egypt · Ministry of Youth & Sports", cert5D:"2 – 6 Feb 2025",
  cert6I:"Microsoft Egypt · Ministry of Youth & Sports", cert6D:"26 – 30 Jan 2025",
  contactKicker:"// CONTACT", contactAvail:"Available now", contactTitle:"Have an app to build, or a Flutter seat to fill?",
  contactSub:"I'm open to junior Flutter roles, internships and freelance app projects. The fastest way to reach me is WhatsApp.",
  ctaWhats2:"Message on WhatsApp", ctaEmail:"Send an email", cardEmail:"Email",
  footRole:"Junior Flutter Developer, Cairo", footNote:"Built around one idea: show the app, not just the résumé."
},
ar:{
  brandName:"أحمد النجار",
  introRole:"Flutter Developer", introSkip:"تخطي المقدمة",
  brandSub:"Flutter Developer", navProjects:"المشاريع", navProcess:"طريقة شغلي", navSkills:"المهارات", navTraining:"التدريب", navCta:"كلّمني",
  avail:"متاح لوظائف Flutter للمبتدئين، وتدريب، ومشاريع تطبيقات",
  heroRole:"Junior Flutter Developer",heroPill:"Junior Flutter Developer",heroTitle1:"أبني تجارب موبايل",heroTitleGrad:"مدروسة",heroSub:"مطوّر Flutter بحب أحوّل الأفكار لتطبيقات جميلة وسريعة وسهلة الاستخدام.",ctaProjects:"شوف المشاريع",ctaContact:"تواصل معايا", heroBuild:"ببني تطبيقات عملية الناس تستخدمها فعلًا.",
  heroLede:"تجربة استخدام واضحة، وإدارة حالة منظمة بـ <strong>BLoC/Cubit</strong>، وبيانات حقيقية ورا كل شاشة — لـ <strong>Android &amp; iOS</strong> من كود Flutter واحد. تحت هتلاقي تلات تطبيقات شغالة، معروضة بشاشاتها الحقيقية.",
  ctaJourney:"شوف شاشات التطبيقات الحقيقية", ctaWhats:"تواصل WhatsApp", socialEmail:"Email",
  heroMeta:"Flutter · Dart · BLoC/Cubit · Firebase · SQLite · القاهرة، مصر",
  projKicker:"// PROJECTS", projTitle:"متقراش عن التطبيقات… امشِ في شاشاتها الحقيقية.",
  projSub:"تلات فايلات مشاريع مفرودة جنب بعض. دوس على واحد ييجي قدام ويفتح، وبعدين امشِ في شاشاته الحقيقية تحت.",
  fileHint:"📁 دوس على فايل عشان تفتح المشروع ↓",
  prev:"رجوع", next:"الشاشة اللي بعدها", viewCode:"شوف الكود على GitHub",
  procKicker:"// HOW I BUILD", procTitle:"من رحلة المستخدم لتطبيق جاهز",
  procSub:"نفس الترتيب اللي مشيت بيه في StyliQ وMetro وFitLife — الشاشات الأول، والبنية تحتها، واللمسات الأخيرة في الآخر.",
  proc1T:"أفهم رحلة المستخدم", proc1B:"برسم الرحلة قبل ما أكتب كود: المستخدم بيفتح التطبيق ليه، وأقل عدد شاشات يوصّله لهدفه.",
  proc2T:"أبني الواجهة بـ Flutter", proc2B:"أحوّل التصميم لشاشات Flutter متجاوبة تثبت على مقاسات Android وiOS الحقيقية، مش بس المحاكي.",
  proc3T:"أربط الحالة والبيانات", proc3B:"BLoC/Cubit بيخلي الحالة متوقعة، وFirebase وSQLite بيحطوا البيانات في مكانها — متزامنة أو على الجهاز.",
  proc4T:"أختبر وألمّع", proc4B:"أمشي في الرحلة كاملة من الأول للآخر، وأصلّح الحالات المحرجة — فاضي، تحميل، خطأ — وبعدين أطلع نسخة نظيفة.",
  skillKicker:"// SKILLS", skillTitle:"أدوات موبايل بس",
  skillSub:"كل اللي هنا مستخدم فعليًا جوه التلات تطبيقات اللي فوق — مفيش حاجة محطوطة للزينة.",
  skill1T:"App Development", skillFlutter:"Android & iOS من كود واحد", skillDart:"منطق التطبيق والواجهة",
  skillBloc:"إدارة الحالة", skillResp:"تخطيطات متجاوبة", skillRespS:"مقاسات أجهزة حقيقية",
  skill2T:"Data & Backend", skillFb:"تسجيل دخول وبيانات سحابية", skillSql:"تخزين على الجهاز",
  skillNo:"بيانات محلية", skillRest:"بنية جاهزة لـ REST", skillRestS:"طبقة بيانات نظيفة",
  skill3T:"Tools & Workflow", skillGit:"إدارة النسخ", skillAs:"بناء وتصحيح",
  skillVs:"المحرر اليومي", skillFig:"تنفيذ التصميمات",
  trainKicker:"// TRAINING", trainTitle:"متدرب على الموبايل، وبدرس أنظمة",
  train1T:"تطوير تطبيقات الموبايل متعددة المنصات بـ Flutter",
  train1B:"معهد تكنولوجيا المعلومات ITI — مسار Flutter مكثف بيغطي Dart وإدارة الحالة ومعمارية التطبيقات.",
  trainDone:"مكتمل",
  train2T:"مبادرة رواد مصر الرقمية DEPI",
  train2B:"تدريب على تطوير الموبايل مع شغل عملي على مشاريع جنب تطبيق التخرج.",
  trainExp:"تدريب",
  train3T:"نظم معلومات الأعمال — الأكاديمية الحديثة بالمعادي",
  train3B:"دفعة ٢٠٢٧. الجانب النظامي للبرمجيات: إزاي التطبيقات بتخدم عمليات شغل حقيقية.",
  trainStudy:"سنة رابعة",
  navEdu:"الكلية", navCred:"الشهادات", navContact:"تواصل",
  eduKicker:"// COLLEGE", eduTitle:"كليتي", eduName:"Modern Academy Maadi", eduDesc:"مؤسسة تعليم عالٍ خاصة في المعادي بالقاهرة.", eduChip1:"نظم معلومات الأعمال",
  eduDegree:"بكالوريوس نظم معلومات الأعمال (BIS)", eduPlace:"المعادي، القاهرة",
  eduClass:"خريج 2027", eduNow:"أدرس بها حاليًا",
  credKicker:"// CREDENTIALS", credTitle:"الشهادات", credSub:"شهادات موثقة فقط.",
  credAll:"الكل", credMobile:"موبايل", certOpen:"افتح الفايل", certCatMobile:"موبايل", certClose:"اقفل الشهادة", certPrev:"الشهادة اللي قبلها", certNext:"الشهادة اللي بعدها", cert4D:"شهادة تقدير",
  cert1X:"102 ساعة تدريب Flutter متعدد المنصات في ITI.", cert2X:"شهادة إتمام · 30 ساعة مع م. هادي هيكل.", cert3X:"رقم التحقق 398C397DCAA1 · Egypt Academy 24 (EG-24).", cert4X:"شهادة تقدير من OrbScope Academy.", cert5X:"Excel 2019 وAccess 2019 · Microsoft Egypt.", cert6X:"Word وPowerPoint وWindows 10 وOutlook 2019 والإنترنت · Microsoft Egypt.",
  cert1T:"تطوير تطبيقات الموبايل متعددة المنصات بـ Flutter",
  cert1I:"معهد تكنولوجيا المعلومات (ITI) · 102 ساعة", cert1D:"20 سبتمبر – 10 أكتوبر 2026",
  cert2T:"تطوير تطبيقات الموبايل بـ Flutter",
  cert2I:"شهادة إتمام · م. هادي هيكل · 30 ساعة",
  cert3T:"كورس Flutter & Dart", cert3I:"Egypt Academy 24 (EG-24)", cert3D:"4 سبتمبر 2026",
  cert4T:"مطوّر تطبيقات موبايل متعددة المنصات",
  cert4I:"OrbScope Academy · شهادة تقدير",
  cert5I:"Microsoft Egypt · وزارة الشباب والرياضة", cert5D:"2 – 6 فبراير 2025",
  cert6I:"Microsoft Egypt · وزارة الشباب والرياضة", cert6D:"26 – 30 يناير 2025",
  contactKicker:"// CONTACT", contactAvail:"متاح دلوقتي", contactTitle:"عندك تطبيق يتبني، أو مكان فاضي لمطوّر Flutter؟",
  contactSub:"متاح لوظائف Flutter للمبتدئين، وتدريب، ومشاريع تطبيقات فريلانس. أسرع طريقة توصلي بيها هي WhatsApp.",
  ctaWhats2:"ابعت WhatsApp", ctaEmail:"ابعت Email", cardEmail:"Email",
  footRole:"Junior Flutter Developer, Cairo", footNote:"الموقع مبني على فكرة واحدة: اعرض التطبيق، مش السيرة الذاتية بس."
}};

/* ---------------- DATA 2/2: project data (real prepared screens) ----------------
   One entry per app: id, name, tag/desc/role (EN+AR), stack, GitHub
   link, and 4 steps — each step is one real screenshot in
   assets/images/ with its caption, alt text and explanation (EN+AR). */
var PROJECTS = [
{
  id:"styliq", name:"StyliQ", color:"#b7791f",
  tag:{en:"Digital Wardrobe & AI Stylist", ar:"Digital Wardrobe & AI Stylist"},
  desc:{en:"A team graduation app that turns your real wardrobe into a digital one — catalogue what you own, then get outfit suggestions built from your own clothes.",
        ar:"تطبيق تخرج جماعي بيحوّل دولابك الحقيقي لدولاب رقمي — تسجّل اللي عندك، وتاخد اقتراحات أطقم مبنية من هدومك انت."},
  stack:["Flutter","Dart","BLoC / Cubit","NoSQL local storage"],
  role:{en:"<strong>My role:</strong> Flutter developer — the full UI across 33 screens and the data-storage layer.",
        ar:"<strong>دوري:</strong> مطوّر Flutter — الواجهة كاملة عبر ٣٣ شاشة، وطبقة تخزين البيانات."},
  github:"https://github.com/ahmedelngar2005-alt/StyliQ",
  steps:[
    { img:"assets/images/styliq-1.webp",
      cap:{en:"Screen 1 · Welcome", ar:"الشاشة ١ · الترحيب"},
      alt:{en:"StyliQ welcome screen: Discover Your Personal Style, with a Get Started button",
           ar:"شاشة ترحيب StyliQ: اكتشف ستايلك الشخصي، مع زر البدء"},
      t:{en:"Welcome: discover your style", ar:"الترحيب: اكتشف ستايلك"},
      b:{en:"The app opens style-first — pick a look and start. This is the first of 33 screens in the graduation build.",
         ar:"التطبيق بيفتح بالستايل أول حاجة — اختار لوك وابدأ. دي أول شاشة من ٣٣ شاشة في مشروع التخرج."} },
    { img:"assets/images/styliq-2.webp",
      cap:{en:"Screen 2 · Home", ar:"الشاشة ٢ · الرئيسية"},
      alt:{en:"StyliQ home screen: daily outfit with 92% palette match, 124 garments indexed, wardrobe studio shortcuts",
           ar:"شاشة StyliQ الرئيسية: طقم اليوم بتطابق ألوان ٩٢٪، و١٢٤ قطعة متسجلة، واختصارات استوديو الدولاب"},
      t:{en:"Home: today's look, matched", ar:"الرئيسية: لوك النهاردة، متطابق"},
      b:{en:"The daily look up front with a palette-match score, the indexed wardrobe count, and quick access to My Wardrobe and the AI Stylist.",
         ar:"لوك اليوم في المقدمة مع درجة تطابق الألوان، وعدد القطع المتسجلة، ووصول سريع لدولابك وAI Stylist."} },
    { img:"assets/images/styliq-3.webp",
      cap:{en:"Screen 3 · My Wardrobe", ar:"الشاشة ٣ · دولابي"},
      alt:{en:"StyliQ My Wardrobe screen: search garments, colours and fabrics, category filters and curated pieces",
           ar:"شاشة دولابي في StyliQ: بحث بالقطع والألوان والخامات، وفلاتر تصنيفات وقطع مختارة"},
      t:{en:"My Wardrobe: every piece, catalogued", ar:"دولابي: كل قطعة متسجلة"},
      b:{en:"Browse the whole wardrobe by category — outerwear, tops, bottoms, bags — with search across garments, colours and fabrics.",
         ar:"اتصفح الدولاب كله بالتصنيف — جاكيتات، بلوزات، بنطلونات، شنط — مع بحث بالقطع والألوان والخامات."} },
    { img:"assets/images/styliq-4.webp",
      cap:{en:"Screen 4 · AI Stylist", ar:"الشاشة ٤ · AI Stylist"},
      alt:{en:"StyliQ AI Stylist screen: weather-aware curated outfit suggestion with a 98% wardrobe harmony score",
           ar:"شاشة المنسّق الذكي في StyliQ: اقتراح طقم واعي بالطقس مع درجة تناسق دولاب ٩٨٪"},
      t:{en:"AI Stylist: weather-aware outfits", ar:"AI Stylist: أطقم واعية بالطقس"},
      b:{en:"Suggestions account for the weather and score how well pieces harmonise. Under the hood, BLoC/Cubit and local NoSQL storage keep all 33 screens consistent — and working offline.",
         ar:"الاقتراحات بتحسب حساب الطقس وبتقيّم تناسق القطع. وتحت الغطا، BLoC/Cubit وتخزين NoSQL المحلي بيخلوا الـ٣٣ شاشة متناسقة — وشغالة من غير نت."} }
  ]
},
{
  id:"metro", name:"MASAR", color:"#0b3d91",
  tag:{en:"Cairo Metro Trip Planner", ar:"مخطط رحلات مترو القاهرة"},
  desc:{en:"Plan any Cairo Metro trip across all 83 stations: route with boarding direction, ticket price by stops, Arabic/English, dark/light, instructions & fines — or let GPS find your nearest station.",
        ar:"خطط أي رحلة مترو في القاهرة عبر 83 محطة: الطريق واتجاه الركوب، سعر التذكرة حسب الوقفات، عربي/إنجليزي، دارك/لايت، والتعليمات والغرامات — أو خلي الـGPS يلاقيلك أقرب محطة."},
  stack:["Flutter","Dart","GetX","GPS nearest station","Arabic / English","Dark / Light"],
  role:{en:"<strong>My role:</strong> built the full app — station data, route logic and interface.",
        ar:"<strong>دوري:</strong> بنيت التطبيق كامل — بيانات المحطات، منطق الطريق، والواجهة."},
  github:"https://github.com/azronvexar-del/masar",
  steps:[
    { img:"assets/images/metro-1.webp",
      cap:{en:"Screen 1 · Home", ar:"الشاشة ١ · الرئيسية"},
      alt:{en:"Cairo Metro home screen: select start and destination stations, find route and fares, or find the nearest station by GPS",
           ar:"شاشة مترو القاهرة الرئيسية: اختار محطة البداية والوصول، أو ابحث عن الطريق والأجرة، أو أقرب محطة بالـGPS"},
      t:{en:"Home: pick your stations", ar:"الرئيسية: اختار محطاتك"},
      b:{en:"Start and destination up front, one button for route and fares — and a GPS shortcut to the nearest station when you don't know where you are.",
         ar:"محطة البداية والوصول في المقدمة، وزر واحد للطريق والأجرة — واختصار GPS لأقرب محطة لما متبقاش عارف انت فين."} },
    { img:"assets/images/metro-2.webp",
      cap:{en:"Screen 2 · Route Summary", ar:"الشاشة ٢ · ملخص الطريق"},
      alt:{en:"Cairo Metro route summary: 8 minutes, 10 EGP ticket, one transfer at Sadat, station by station steps",
           ar:"ملخص طريق مترو القاهرة: ٨ دقائق، تذكرة ١٠ جنيه، تبديلة واحدة في السادات، وخطوات محطة بمحطة"},
      t:{en:"Route summary: time, fare, transfers", ar:"ملخص الطريق: الوقت والأجرة والتبديلات"},
      b:{en:"The full picture in one view — duration, ticket price, number of transfers, and every station step including where to change lines.",
         ar:"الصورة كاملة في عرض واحد — المدة، سعر التذكرة، عدد التبديلات، وكل محطة في الطريق بما فيها مكان تبديل الخط."} },
    { img:"assets/images/metro-3.webp",
      cap:{en:"Screen 3 · Network Lines", ar:"الشاشة ٣ · خطوط الشبكة"},
      alt:{en:"Cairo Metro network lines screen: browse every station on Line 1, Line 2 and Line 3",
           ar:"شاشة خطوط شبكة مترو القاهرة: تصفح كل محطات الخط الأول والتاني والتالت"},
      t:{en:"Network lines: every station", ar:"خطوط الشبكة: كل المحطات"},
      b:{en:"Browse all three lines station by station, and set any station as your start or destination straight from the list.",
         ar:"اتصفح الخطوط التلاتة محطة بمحطة، وحدد أي محطة كبداية أو وصول من القايمة على طول."} },
    { img:"assets/images/metro-4.webp",
      cap:{en:"Screen 4 · Nearest Station", ar:"الشاشة ٤ · أقرب محطة"},
      alt:{en:"Cairo Metro nearest station screen: GPS found Maadi station 640 metres away, set as start or end, or open in Maps",
           ar:"شاشة أقرب محطة في مترو القاهرة: الـGPS لقى محطة المعادي على بعد ٦٤٠ متر، حددها بداية أو نهاية أو افتحها في الخرائط"},
      t:{en:"Nearest station, by GPS", ar:"أقرب محطة، بالـGPS"},
      b:{en:"Location does the work: the closest station with its distance, ready to set as start or end — or open in Maps for walking directions.",
         ar:"الموقع بيعمل الشغل: أقرب محطة بمسافتها، جاهزة تتحدد بداية أو نهاية — أو تتفتح في الخرائط لاتجاهات المشي."} }
  ]
},
{
  id:"fitlife", name:"FitLife", color:"#5b9a1e",
  tag:{en:"Fitness & Nutrition App", ar:"تطبيق لياقة وتغذية"},
  desc:{en:"Workouts, calories and nutrition in one daily loop — see today's goal, follow a workout, log your food, and watch the week add up.",
        ar:"تمارين وسعرات وتغذية في روتين يومي واحد — شوف هدف النهاردة، امشِ على تمرين، سجّل أكلك، وشوف الأسبوع بيتراكم."},
  stack:["Flutter","Dart","Workouts","Nutrition tracking","Arabic & English"],
  role:{en:"<strong>My role:</strong> built the full app — workout flows, calorie and nutrition tracking.",
        ar:"<strong>دوري:</strong> بنيت التطبيق كامل — رحلات التمرين، وتتبع السعرات والتغذية."},
  github:"https://github.com/ahmedelngar2005-alt/Fitlife-App",
  steps:[
    { img:"assets/images/fit-1.webp",
      cap:{en:"Screen 1 · Dashboard", ar:"الشاشة ١ · لوحة اليوم"},
      alt:{en:"FitLife dashboard: energy balance ring, macros, water, weight and today's workout at a glance",
           ar:"لوحة FitLife: دايرة توازن الطاقة، والماكروز، والمياه، والوزن، وتمرين النهاردة بنظرة واحدة"},
      t:{en:"Dashboard: today at a glance", ar:"لوحة اليوم: النهاردة بنظرة واحدة"},
      b:{en:"Calories left, macros, water, weight and today's workout — the whole day on the first screen, so progress is never invisible.",
         ar:"السعرات اللي فاضلة، والماكروز، والمياه، والوزن، وتمرين النهاردة — اليوم كله في أول شاشة، فالتقدم عمره ما بيختفي."} },
    { img:"assets/images/fit-2.webp",
      cap:{en:"Screen 2 · Workouts", ar:"الشاشة ٢ · التمارين"},
      alt:{en:"FitLife workout plans: Push Day chest and triceps focus, with every exercise, sets, reps and rest",
           ar:"خطط تمارين FitLife: يوم دفع للصدر والترايسبس، مع كل تمرين والمجموعات والتكرارات والراحة"},
      t:{en:"Workouts: the daily split", ar:"التمارين: تقسيمة اليوم"},
      b:{en:"Each day's split with every exercise, sets, reps and rest laid out — follow it top to bottom, no notebook needed.",
         ar:"تقسيمة كل يوم بكل تمرين والمجموعات والتكرارات والراحة — امشِ عليها من فوق لتحت، من غير ما تحتاج نوتة."} },
    { img:"assets/images/fit-3.webp",
      cap:{en:"Screen 3 · Nutrition", ar:"الشاشة ٣ · التغذية"},
      alt:{en:"FitLife nutrition screen: daily fuel, macros and a food diary by meal",
           ar:"شاشة تغذية FitLife: وقود اليوم، والماكروز، ويوميات أكل بالوجبة"},
      t:{en:"Nutrition: food becomes numbers", ar:"التغذية: الأكل بيتحول لأرقام"},
      b:{en:"Daily fuel against the goal, protein, carbs and fats tracked, and a food diary meal by meal — logging updates the dashboard instantly.",
         ar:"وقود اليوم قصاد الهدف، وبروتين وكارب ودهون متتبعة، ويوميات أكل وجبة بوجبة — والتسجيل بيحدّث اللوحة فورًا."} },
    { img:"assets/images/fit-4.webp",
      cap:{en:"Screen 4 · Progress", ar:"الشاشة ٤ · التقدم"},
      alt:{en:"FitLife progress screen: weight curve, streak and body measurements",
           ar:"شاشة تقدم FitLife: منحنى الوزن، والسلسلة، وقياسات الجسم"},
      t:{en:"Progress: the week adds up", ar:"التقدم: الأسبوع بيتراكم"},
      b:{en:"Weight curve from start to target, the current streak, and body measurements — consistency, the thing that changes bodies, made visible.",
         ar:"منحنى الوزن من البداية للهدف، والسلسلة الحالية، وقياسات الجسم — الاستمرارية، الحاجة اللي بتغيّر الجسم، باينة قدامك."} }
  ]
}
];

/* ---------------- journey state & rendering ---------------- */
var curProj = 0, curStep = 0;
var $ = function(id){ return document.getElementById(id); };

var openingProj = -1;
function renderTabs(){
  var deck = $("projTabs");
  if (deck.children.length === PROJECTS.length){
    /* update in place so files glide between deck positions */
    Array.prototype.forEach.call(deck.children, function(btn, i){
      var p = PROJECTS[i], active = i === curProj;
      btn.setAttribute("data-pos", String((i - curProj + PROJECTS.length) % PROJECTS.length));
      btn.setAttribute("aria-selected", String(active));
      btn.setAttribute("aria-label", L("Open the ", "افتح مشروع ")+p.name+L(" project", ""));
      btn.classList.toggle("is-opening", i === openingProj);
      btn.querySelector(".file-meta").innerHTML = '<span dir="ltr">'+p.id+'.app</span><span class="dotsep">\u25CF</span>'
        + '<span>'+p.steps.length+" "+L("real screens", "شاشات حقيقية")+'</span><span class="dotsep">\u25CF</span><span>Flutter</span>';
      btn.querySelector(".file-tag").textContent = p.tag[lang];
      btn.querySelector(".file-open").textContent = active ? L("\u25CF Now open below \u2193", "\u25CF مفتوح تحت دلوقتي \u2193") : L("Open this file \u2193", "افتح الفايل ده \u2193");
    });
    return;
  }
  deck.innerHTML = PROJECTS.map(function(p, i){
    var active = i === curProj;
    return '<button type="button" role="tab" class="file-card'+(i===openingProj ? " is-opening" : "")+'"'
      + ' data-proj="'+i+'" data-pos="'+((i - curProj + PROJECTS.length) % PROJECTS.length)+'" data-file="'+p.id+'.app" aria-selected="'+active+'" aria-controls="journey"'
      + ' aria-label="'+L("Open the ", "افتح مشروع ")+p.name+L(" project", "")+'" style="--pc:'+p.color+'">'
      + '<span class="file-main">'
      +   '<span class="file-meta"><span dir="ltr">'+p.id+'.app</span><span class="dotsep">●</span>'
      +     '<span>'+p.steps.length+" "+L("real screens", "شاشات حقيقية")+'</span><span class="dotsep">●</span>'
      +     '<span>Flutter</span></span>'
      +   '<span class="file-name">'+p.name+'</span>'
      +   '<span class="file-tag">'+p.tag[lang]+'</span>'
      +   '<span class="file-stack">'+p.stack.slice(0,3).map(function(x){ return "<span>"+x+"</span>"; }).join("")+'</span>'
      +   '<span class="file-open">'+(active ? L("● Now open below ↓", "● مفتوح تحت دلوقتي ↓") : L("Open this file ↓", "افتح الفايل ده ↓"))+'</span>'
      + '</span>'
      + '<span class="file-thumb" aria-hidden="true"><img src="'+p.steps[0].img+'" alt="" width="720" height="1280" loading="lazy" decoding="async" /></span>'
      + '</button>';
  }).join("");
  Array.prototype.forEach.call($("projTabs").children, function(btn){
    btn.addEventListener("click", function(){
      curProj = parseInt(btn.getAttribute("data-proj"), 10);
      curStep = 0;
      openingProj = curProj;
      renderJourney();
      /* keep keyboard focus on the re-rendered file, then go to the project */
      var fresh = $("projTabs").children[curProj];
      if (fresh) fresh.focus({preventScroll:true});
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.requestAnimationFrame(function(){
        $("journey").scrollIntoView({behavior: reduce ? "auto" : "smooth", block:"start"});
      });
      window.setTimeout(function(){
        openingProj = -1;
        var el = $("projTabs").children[curProj];
        if (el) el.classList.remove("is-opening");
      }, 650);
    });
  });
}

function renderJourney(){
  var p = PROJECTS[curProj];
  var step = p.steps[curStep];
  $("journey").style.setProperty("--pc", p.color);
  renderTabs();
  $("projName").textContent = p.name;
  $("projTag").textContent = p.tag[lang];
  $("projDesc").textContent = p.desc[lang];
  $("projStack").innerHTML = p.stack.map(function(s){ return "<span>"+s+"</span>"; }).join("");
  $("projRole").innerHTML = p.role[lang];
  $("projGithub").href = p.github;

  var img = $("shotImg");
  if (img.getAttribute("src") !== step.img){
    img.setAttribute("src", step.img);
    img.style.animation = "none";
    void img.offsetWidth;
    img.style.animation = "";
  }
  img.alt = step.alt[lang];
  $("shotCaption").innerHTML = step.cap[lang]
    + ' &nbsp;<span class="count">' + (curStep+1) + " / " + p.steps.length + "</span>";

  $("thumbs").innerHTML = p.steps.map(function(st, i){
    return '<button type="button" class="thumb" data-step="'+i+'" aria-current="'+(i===curStep)+'" aria-label="'+st.cap[lang]+'">'
      + '<img src="'+st.img+'" alt="" width="720" height="1280" loading="lazy" decoding="async" /></button>';
  }).join("");
  Array.prototype.forEach.call($("thumbs").children, function(btn){
    btn.addEventListener("click", function(){
      curStep = parseInt(btn.getAttribute("data-step"), 10);
      renderJourney();
    });
  });

  $("steps").innerHTML = p.steps.map(function(st, i){
    return '<button type="button" class="step" data-step="'+i+'" aria-current="'+(i===curStep)+'">'
      + '<span class="num">'+(i+1)+'</span>'
      + '<span><span class="st">'+st.t[lang]+'</span><span class="sb">'+st.b[lang]+'</span></span></button>';
  }).join("");
  Array.prototype.forEach.call($("steps").children, function(btn){
    btn.addEventListener("click", function(){
      curStep = parseInt(btn.getAttribute("data-step"), 10);
      renderJourney();
    });
  });

  $("progressBar").style.width = ((curStep+1) / p.steps.length * 100) + "%";
  $("prevBtn").disabled = curStep === 0;
  var next = $("nextBtn");
  if (curStep === p.steps.length - 1){
    next.textContent = L("Next app: ", "التطبيق اللي بعده: ") + PROJECTS[(curProj+1) % PROJECTS.length].name;
  } else {
    next.textContent = I18N[lang].next;
  }
}

$("prevBtn").addEventListener("click", function(){
  if (curStep > 0){ curStep--; renderJourney(); }
});
$("nextBtn").addEventListener("click", function(){
  var p = PROJECTS[curProj];
  if (curStep < p.steps.length - 1){ curStep++; }
  else { curProj = (curProj + 1) % PROJECTS.length; curStep = 0; }
  renderJourney();
});
document.addEventListener("keydown", function(e){
  var j = $("journey").getBoundingClientRect();
  if (j.bottom < 0 || j.top > window.innerHeight) return;
  if (e.key === "ArrowRight"){ $("nextBtn").click(); }
  if (e.key === "ArrowLeft"){ $("prevBtn").click(); }
});

/* ---------------- language ---------------- */
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar"
    ? "أحمد النجار — مطوّر Flutter"
    : "Ahmed M Elngar — Junior Flutter Developer";
  Array.prototype.forEach.call(document.querySelectorAll(".lang-opt"), function(btn){
    var on = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function(el){
    var v = I18N[lang][el.getAttribute("data-i18n")];
    if (v) el.textContent = v;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function(el){
    var v = I18N[lang][el.getAttribute("data-i18n-html")];
    if (v) el.innerHTML = v;
  });
  renderJourney();
  if (typeof refreshCertLightbox === "function") refreshCertLightbox();
}
Array.prototype.forEach.call(document.querySelectorAll(".lang-opt"), function(btn){
  btn.addEventListener("click", function(){
    var next = btn.getAttribute("data-lang");
    if (next === lang) return;
    lang = next;
    applyLang();
  });
});

/* ---------------- theme (Dark Mode / Light Mode) ---------------- */
function applyTheme(theme, save){
  document.documentElement.setAttribute("data-theme", theme);
  var btn = $("themeBtn");
  var dark = theme === "dark";
  btn.setAttribute("aria-pressed", dark ? "true" : "false");
  btn.setAttribute("aria-label", dark ? "Switch to Light Mode" : "Switch to Dark Mode");
  btn.setAttribute("title", dark ? "Light Mode" : "Dark Mode");
  if (save){ try{ localStorage.setItem("ae-theme", theme); }catch(e){} }
}
applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light", false);
$("themeBtn").addEventListener("click", function(){
  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
});

/* ---------------- credentials filter ---------------- */
Array.prototype.forEach.call(document.querySelectorAll(".cred-filter"), function(btn){
  btn.addEventListener("click", function(){
    var f = btn.getAttribute("data-filter");
    Array.prototype.forEach.call(document.querySelectorAll(".cred-filter"), function(b){
      var on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll(".cert-file"), function(card){
      var show = (f === "all" || card.getAttribute("data-cat") === f);
      card.hidden = !show;
      if (show){
        card.classList.remove("cert-in");
        void card.offsetWidth;
        card.classList.add("cert-in");
      }
    });
  });
});

/* ---------------- certificate lightbox: full-screen-width view ---------------- */
var certFiles = Array.prototype.slice.call(document.querySelectorAll(".cert-file"));
var certLb = $("certLightbox"), certLbPanel = $("certLbPanel");
var certLbIndex = 0, certLbOpen = false, certLbReturnFocus = null;
function certText(file, selector){
  var el = file.querySelector(selector);
  return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
}
function renderCertLightbox(){
  var file = certFiles[certLbIndex];
  if (!file) return;
  var img = file.querySelector(".cert-img img");
  var title = certText(file, ".cert-title");
  certLbPanel.style.setProperty("--pc", file.style.getPropertyValue("--pc") || "#056b9a");
  $("certLbImg").src = img ? img.src : "";
  $("certLbImg").alt = title;
  $("certLbFile").textContent = file.getAttribute("data-file") || "";
  $("certLbCount").textContent = (certLbIndex + 1) + " / " + certFiles.length;
  $("certLbTitle").textContent = title;
  $("certLbIssuer").textContent = certText(file, ".cert-issuer");
  $("certLbDetail").textContent = certText(file, ".cert-detail");
  $("certLbDate").textContent = certText(file, ".cred-date");
  $("certLbChip").textContent = certText(file, ".cert-chip");
  $("certLbClose").setAttribute("aria-label", I18N[lang].certClose);
  $("certLbPrev").setAttribute("aria-label", I18N[lang].certPrev);
  $("certLbNext").setAttribute("aria-label", I18N[lang].certNext);
}
function refreshCertLightbox(){ if (certLbOpen) renderCertLightbox(); }
function stepCertLightbox(delta){
  certLbIndex = (certLbIndex + delta + certFiles.length) % certFiles.length;
  renderCertLightbox();
}
function openCertLightbox(index, trigger){
  certLbIndex = index;
  certLbReturnFocus = trigger || certFiles[index];
  renderCertLightbox();
  certLb.hidden = false;
  certLbOpen = true;
  document.body.classList.add("cert-lb-lock");
  $("certLbClose").focus();
}
function closeCertLightbox(){
  if (!certLbOpen) return;
  certLb.hidden = true;
  certLbOpen = false;
  document.body.classList.remove("cert-lb-lock");
  var back = certFiles[certLbIndex] || certLbReturnFocus;
  if (back) back.focus();
}
certFiles.forEach(function(file, index){
  file.addEventListener("click", function(){ openCertLightbox(index, file); });
});
$("certLbClose").addEventListener("click", closeCertLightbox);
$("certLbPrev").addEventListener("click", function(){ stepCertLightbox(-1); });
$("certLbNext").addEventListener("click", function(){ stepCertLightbox(1); });
certLb.querySelector("[data-cert-close]").addEventListener("click", closeCertLightbox);
document.addEventListener("keydown", function(e){
  if (!certLbOpen) return;
  var rtl = document.documentElement.dir === "rtl";
  if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); closeCertLightbox(); }
  else if (e.key === "ArrowRight"){ e.preventDefault(); e.stopPropagation(); stepCertLightbox(rtl ? -1 : 1); }
  else if (e.key === "ArrowLeft"){ e.preventDefault(); e.stopPropagation(); stepCertLightbox(rtl ? 1 : -1); }
  else if (e.key === "Tab"){
    var btns = [$("certLbClose"), $("certLbPrev"), $("certLbNext")];
    var i = btns.indexOf(document.activeElement);
    e.preventDefault(); e.stopPropagation();
    if (e.shiftKey) btns[(i <= 0 ? btns.length : i) - 1].focus();
    else btns[(i + 1) % btns.length].focus();
  }
}, true);
var certTouchX = null;
certLbPanel.addEventListener("touchstart", function(e){ certTouchX = e.changedTouches[0].clientX; }, {passive:true});
certLbPanel.addEventListener("touchend", function(e){
  if (certTouchX === null) return;
  var dx = e.changedTouches[0].clientX - certTouchX;
  certTouchX = null;
  if (Math.abs(dx) < 56) return;
  var rtl = document.documentElement.dir === "rtl";
  stepCertLightbox((dx < 0) !== rtl ? 1 : -1);
}, {passive:true});

/* ---------------- intro (initial load only) ---------------- */
(function(){
  var intro = $("intro");
  if (!intro) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    intro.remove();
    document.body.classList.add("intro-done");
    return;
  }
  document.body.classList.add("intro-lock");
  var done = false;
  var timer = setTimeout(finish, 1900);
  function finish(){
    if (done) return;
    done = true;
    clearTimeout(timer);
    document.removeEventListener("keydown", onKey, true);
    intro.classList.add("intro-leaving");
    document.body.classList.remove("intro-lock");
    document.body.classList.add("intro-done");
    setTimeout(function(){ intro.remove(); }, 560);
  }
  function onKey(e){
    e.stopPropagation();
    finish();
  }
  intro.addEventListener("pointerdown", finish);
  document.addEventListener("keydown", onKey, true);
})();

applyLang();
})();
