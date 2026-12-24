/* ============================================================
   عيادتي — تحذير تداخل الأدوية (بيانات، مش كود)
   ------------------------------------------------------------
   المصدر: نصوص النشرة الدوائية المعتمدة من FDA لكل دوا، من DailyMed.
   كل تداخل مكتوب معاه الدوا اللي النشرة بتاعته بتذكر التداخل، ولينك النشرة.
   مفيش أي تداخل أو جرعة مكتوبة من غير مرجع.
   الأداة مساعدة للدكتور — مش بديل عن حكمه أو عن الصيدلي.
   ============================================================ */
window.EYADA_DDI = {
  v: 1,
  updated: '2025-12-25',
  disclaimer: 'أداة مساعدة: بتنبّه على تداخلات موثّقة في النشرة الدوائية. مش بديل عن حكم الدكتور أو الصيدلي، وبتغطي الأدوية المكتوبة بأسمائها الشائعة بس.',
  drugs: {
    "warfarin": {
      "ar": [
        "وارفارين",
        "كورمارين",
        "ماريفان"
      ],
      "en": [
        "warfarin",
        "coumadin",
        "marevan"
      ],
      "name": "الوارفارين"
    },
    "ibuprofen": {
      "ar": [
        "بروفين",
        "ايبوبروفين",
        "إيبوبروفين"
      ],
      "en": [
        "ibuprofen",
        "brufen"
      ],
      "name": "الإيبوبروفين"
    },
    "diclofenac": {
      "ar": [
        "فولتارين",
        "ديكلوفيناك"
      ],
      "en": [
        "diclofenac",
        "voltaren"
      ],
      "name": "الديكلوفيناك"
    },
    "ketorolac": {
      "ar": [
        "كيتورولاك",
        "تورادول"
      ],
      "en": [
        "ketorolac",
        "toradol"
      ],
      "name": "الكيتورولاك"
    },
    "aspirin": {
      "ar": [
        "أسبرين",
        "اسبرين"
      ],
      "en": [
        "aspirin"
      ],
      "name": "الأسبرين"
    },
    "clopidogrel": {
      "ar": [
        "بلافيكس",
        "كلوبيدوجريل"
      ],
      "en": [
        "clopidogrel",
        "plavix"
      ],
      "name": "الكلوبيدوجريل"
    },
    "metronidazole": {
      "ar": [
        "فلاجيل",
        "ميترونيدازول"
      ],
      "en": [
        "metronidazole",
        "flagyl"
      ],
      "name": "الميترونيدازول"
    },
    "fluconazole": {
      "ar": [
        "ديفلوكان",
        "فلوكونازول"
      ],
      "en": [
        "fluconazole",
        "diflucan"
      ],
      "name": "الفلوكونازول"
    },
    "cotrimoxazole": {
      "ar": [
        "كوتريموكسازول",
        "سلفاميثوكسازول",
        "تريميثوبريم"
      ],
      "en": [
        "cotrimoxazole",
        "trimethoprim",
        "sulfamethoxazole"
      ],
      "name": "الكوتريموكسازول"
    },
    "spironolactone": {
      "ar": [
        "ألداكتون",
        "الداكتون",
        "سبيرونولاكتون"
      ],
      "en": [
        "spironolactone",
        "aldactone"
      ],
      "name": "السبيرونولاكتون"
    },
    "captopril": {
      "ar": [
        "كابوتن",
        "كابتوبريل"
      ],
      "en": [
        "captopril",
        "capoten"
      ],
      "name": "الكابتوبريل"
    },
    "enalapril": {
      "ar": [
        "اينالابريل",
        "إينالابريل"
      ],
      "en": [
        "enalapril",
        "renitec"
      ],
      "name": "الإينالابريل"
    },
    "losartan": {
      "ar": [
        "لوسارتان",
        "كوزار"
      ],
      "en": [
        "losartan",
        "cozaar"
      ],
      "name": "اللوسارتان"
    },
    "paroxetine": {
      "ar": [
        "سيروكسات",
        "باروكستين"
      ],
      "en": [
        "paroxetine",
        "seroxat",
        "paxil"
      ],
      "name": "الباروكستين"
    },
    "tramadol": {
      "ar": [
        "ترامادول",
        "ترامال"
      ],
      "en": [
        "tramadol",
        "tramal"
      ],
      "name": "الترامادول"
    },
    "lithium": {
      "ar": [
        "ليثيوم"
      ],
      "en": [
        "lithium"
      ],
      "name": "الليثيوم"
    },
    "ciprofloxacin": {
      "ar": [
        "سيبروفلوكساسين",
        "سيبروفلوكس"
      ],
      "en": [
        "ciprofloxacin",
        "cipro"
      ],
      "name": "السيبروفلوكساسين"
    },
    "tizanidine": {
      "ar": [
        "سيردالود",
        "تيزانيدين"
      ],
      "en": [
        "tizanidine",
        "sirdalud"
      ],
      "name": "التيزانيدين"
    },
    "clarithromycin": {
      "ar": [
        "كلاسيد",
        "كلاريثروميسين"
      ],
      "en": [
        "clarithromycin",
        "klacid"
      ],
      "name": "الكلاريثروميسين"
    },
    "azithromycin": {
      "ar": [
        "زيثروماكس",
        "ازيثرومايسين",
        "أزيثرومايسين"
      ],
      "en": [
        "azithromycin",
        "zithromax"
      ],
      "name": "الأزيثرومايسين"
    },
    "simvastatin": {
      "ar": [
        "زوكور",
        "سيمفاستاتين"
      ],
      "en": [
        "simvastatin",
        "zocor"
      ],
      "name": "السيمفاستاتين"
    },
    "omeprazole": {
      "ar": [
        "لوزيك",
        "اوميبرازول",
        "أوميبرازول"
      ],
      "en": [
        "omeprazole",
        "losec"
      ],
      "name": "الأوميبرازول"
    },
    "esomeprazole": {
      "ar": [
        "نيكسيوم",
        "ايزوميبرازول",
        "إيزوميبرازول"
      ],
      "en": [
        "esomeprazole",
        "nexium"
      ],
      "name": "الإيزوميبرازول"
    },
    "amiodarone": {
      "ar": [
        "كوردارون",
        "اميودارون",
        "أميودارون"
      ],
      "en": [
        "amiodarone",
        "cordarone"
      ],
      "name": "الأميودارون"
    },
    "digoxin": {
      "ar": [
        "لانوكسين",
        "ديجوكسين"
      ],
      "en": [
        "digoxin",
        "lanoxin"
      ],
      "name": "الديجوكسين"
    },
    "verapamil": {
      "ar": [
        "ايزوبتين",
        "إيزوبتين",
        "فيراباميل"
      ],
      "en": [
        "verapamil",
        "isoptin"
      ],
      "name": "الفيراباميل"
    },
    "methotrexate": {
      "ar": [
        "ميثوتريكسات",
        "ميثوتركسات"
      ],
      "en": [
        "methotrexate",
        "mtx"
      ],
      "name": "الميثوتريكسات"
    },
    "ondansetron": {
      "ar": [
        "زوفران",
        "اوندانسيترون",
        "أوندانسيترون"
      ],
      "en": [
        "ondansetron",
        "zofran"
      ],
      "name": "الأوندانسيترون"
    }
  },

  sources: {
    "warfarin": {
      "name": "FDA labeling — Warfarin Sodium (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0cbce382-9c88-4f58-ae0f-532a841e8f95",
      "effective": "2025-06-17"
    },
    "ibuprofen": {
      "name": "FDA labeling — Ibuprofen Dye Free (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00653b7c-7099-487e-9a01-e89781c21323",
      "effective": "2026-04-29"
    },
    "diclofenac": {
      "name": "FDA labeling — Diclofenac Sodium (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=005299ac-b6de-511f-e063-6294a90a29e0",
      "effective": "2024-07-29"
    },
    "ketorolac": {
      "name": "FDA labeling — Ketorolac Tromethamine (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004588ba-e109-4a53-9c9d-a42dea9bb848",
      "effective": "2022-10-12"
    },
    "aspirin": {
      "name": "FDA labeling — Low Dose Aspirin (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0058175f-3474-40c3-a046-6cfaec86d84b",
      "effective": "2024-04-16"
    },
    "clopidogrel": {
      "name": "FDA labeling — Clopidogrel (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0078fb3d-3595-4ae1-a059-1d5e81c879cf",
      "effective": "2024-05-17"
    },
    "metronidazole": {
      "name": "FDA labeling — Metronidazole (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02046a22-a5eb-4bb7-bec7-e5a2aa55e142",
      "effective": "2026-03-18"
    },
    "fluconazole": {
      "name": "FDA labeling — Fluconazole (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01df20c4-7b94-044e-e063-6394a90a406a",
      "effective": "2025-11-17"
    },
    "cotrimoxazole": {
      "name": "FDA labeling — Sulfamethoxazole and Trimethoprim (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=079c828c-148f-45b9-966e-d8906043b2a2",
      "effective": "2024-12-17"
    },
    "spironolactone": {
      "name": "FDA labeling — spironolactone (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0347c155-4164-46bb-a554-2d5b96489b6f",
      "effective": "2026-12-10"
    },
    "captopril": {
      "name": "FDA labeling — CAPTOPRIL AND HYDROCHLOROTHIAZIDE (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ea90fd4-0da6-4ad2-ab83-6cfbe0ae515e",
      "effective": "2023-02-21"
    },
    "enalapril": {
      "name": "FDA labeling — Enalapril Maleate (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=074fe718-88d8-365c-e063-6394a90a299d",
      "effective": "2026-07-28"
    },
    "losartan": {
      "name": "FDA labeling — Losartan Potassium (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=021cd76a-b093-4704-8410-5e7d01e20a54",
      "effective": "2026-08-27"
    },
    "paroxetine": {
      "name": "FDA labeling — Paroxetine (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=009d8b89-eab9-43ba-b077-86bfa993a745",
      "effective": "2026-07-08"
    },
    "tramadol": {
      "name": "FDA labeling — TRAMADOL HYDROCHLORIDE (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=004de5a4-80f8-4040-a6ea-be5e99352a36",
      "effective": "2025-11-20"
    },
    "lithium": {
      "name": "FDA labeling — lithium carbonate (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01c4facd-ed79-4078-ba33-2044de372d0f",
      "effective": "2026-04-27"
    },
    "ciprofloxacin": {
      "name": "FDA labeling — ciprofloxacin (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05b2836d-cd3d-4d7f-970c-66ec2d788667",
      "effective": "2022-05-02"
    },
    "tizanidine": {
      "name": "FDA labeling — tizanidine (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01c0d3d3-2373-a1b7-822a-80a66291a248",
      "effective": "2026-09-18"
    },
    "clarithromycin": {
      "name": "FDA labeling — Clarithromycin (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0be243c6-de02-45dd-8210-cab1bbc8dfa7",
      "effective": "2026-11-09"
    },
    "azithromycin": {
      "name": "FDA labeling — Azithromycin (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=003307c5-3f73-4a5d-a704-bfdea3c656e8",
      "effective": "2026-03-16"
    },
    "simvastatin": {
      "name": "FDA labeling — SIMVASTATIN (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00896fff-081d-4553-be8c-1999a8a73dda",
      "effective": "2026-02-26"
    },
    "omeprazole": {
      "name": "FDA labeling — Omeprazole (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0057cb91-fc5e-8e9d-a926-299405c5c3a8",
      "effective": "2026-12-03"
    },
    "esomeprazole": {
      "name": "FDA labeling — Acid Reducer (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=001817ea-906e-47f7-8605-41ba5a9abd21",
      "effective": "2026-01-21"
    },
    "amiodarone": {
      "name": "FDA labeling — Pacerone (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=02f4a736-63ed-4ad4-a1f1-b21a71e928bd",
      "effective": "2024-02-02"
    },
    "digoxin": {
      "name": "FDA labeling — Digoxin (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03612934-62f4-4002-85af-6c66cd172acb",
      "effective": "2024-09-04"
    },
    "verapamil": {
      "name": "FDA labeling — Verapamil Hydrochloride (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=006cf920-04ae-0b53-cb91-85481972abc2",
      "effective": "2024-05-22"
    },
    "methotrexate": {
      "name": "FDA labeling — METHOTREXATE (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=04a95db9-a124-4b97-bd71-1c37a6b3b0c8",
      "effective": "2026-05-18"
    },
    "ondansetron": {
      "name": "FDA labeling — ondansetron hydrochloride (DailyMed)",
      "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00327696-c496-4c83-a63e-9e29fd6246d4",
      "effective": "2024-04-24"
    }
  },

  pairs: [
    {
      "a": "warfarin",
      "b": "ibuprofen",
      "sev": "high",
      "effect": "مضاد التهاب غير ستيرويدي مع وارفارين = زيادة واضحة في خطر النزيف.",
      "action": "لو لازم، أقل جرعة وأقصر مدة مع متابعة INR وأعراض النزيف، أو استبدله بباراسيتامول.",
      "src": [
        "warfarin"
      ]
    },
    {
      "a": "warfarin",
      "b": "diclofenac",
      "sev": "high",
      "effect": "مضاد التهاب غير ستيرويدي مع وارفارين = زيادة واضحة في خطر النزيف.",
      "action": "لو لازم، أقل جرعة وأقصر مدة مع متابعة INR وأعراض النزيف، أو استبدله بباراسيتامول.",
      "src": [
        "warfarin"
      ]
    },
    {
      "a": "warfarin",
      "b": "ketorolac",
      "sev": "high",
      "effect": "كيتورولاك مع وارفارين = خطر نزيف، والكيتورولاك نفسه ممنوع مع حالات النزيف.",
      "action": "الأفضل تجنّب الكيتورولاك تمامًا مع مضادات التجلط.",
      "src": [
        "warfarin",
        "ketorolac"
      ]
    },
    {
      "a": "warfarin",
      "b": "aspirin",
      "sev": "high",
      "effect": "أسبرين مع وارفارين = خطر نزيف أعلى (تأثير مضاد للصفائح + مضاد للتجلط).",
      "action": "متابعة لصيقة، ومراجعة ضرورة الأسبرين مع الطبيب المعالج.",
      "src": [
        "warfarin"
      ]
    },
    {
      "a": "warfarin",
      "b": "clopidogrel",
      "sev": "high",
      "effect": "كلوبيدوجريل مع وارفارين = خطر نزيف أعلى.",
      "action": "متابعة لصيقة وأعراض النزيف.",
      "src": [
        "warfarin",
        "clopidogrel"
      ]
    },
    {
      "a": "warfarin",
      "b": "metronidazole",
      "sev": "high",
      "effect": "ميترونيدازول بيثبّط إنزيم CYP2C9 فبيزود تركيز الوارفارين وINR.",
      "action": "قلّل جرعة الوارفارين أو راقب INR أكتر من مرة خلال الأسبوع الأول.",
      "src": [
        "warfarin",
        "metronidazole"
      ]
    },
    {
      "a": "warfarin",
      "b": "fluconazole",
      "sev": "high",
      "effect": "فلوكونازول من مثبطات CYP2C9 القوية = ارتفاع INR وخطر نزيف.",
      "action": "متابعة INR بشكل متكرر وتعديل الجرعة.",
      "src": [
        "warfarin",
        "fluconazole"
      ]
    },
    {
      "a": "warfarin",
      "b": "cotrimoxazole",
      "sev": "high",
      "effect": "كوتريموكسازول بيطوّل زمن البروثرومبين مع الوارفارين.",
      "action": "متابعة INR وتعديل الجرعة.",
      "src": [
        "warfarin",
        "cotrimoxazole"
      ]
    },
    {
      "a": "spironolactone",
      "b": "captopril",
      "sev": "high",
      "effect": "الاتنين بيرفعوا البوتاسيوم — خطر فرط بوتاسيوم.",
      "action": "متابعة البوتاسيوم ووظائف الكلى، وتجنّب مكملات البوتاسيوم.",
      "src": [
        "captopril"
      ]
    },
    {
      "a": "spironolactone",
      "b": "enalapril",
      "sev": "high",
      "effect": "مدرّ بول حافظ للبوتاسيوم مع مثبط ACE — خطر فرط بوتاسيوم.",
      "action": "متابعة البوتاسيوم ووظائف الكلى.",
      "src": [
        "enalapril"
      ]
    },
    {
      "a": "ibuprofen",
      "b": "captopril",
      "sev": "moderate",
      "effect": "مضاد الالتهاب بيقلل تأثير الكابتوبريل الخافض للضغط.",
      "action": "راقب الضغط، ويفضّل بديل زي الباراسيتامول.",
      "src": [
        "captopril"
      ]
    },
    {
      "a": "ibuprofen",
      "b": "losartan",
      "sev": "moderate",
      "effect": "مضاد الالتهاب مع لوسارتان = خطر ضعف وظائف الكلى، خصوصًا في كبار السن ونقص السوائل.",
      "action": "متابعة وظائف الكلى والضغط، وأقصر مدة ممكنة.",
      "src": [
        "losartan"
      ]
    },
    {
      "a": "paroxetine",
      "b": "ibuprofen",
      "sev": "moderate",
      "effect": "SSRI مع مضاد التهاب غير ستيرويدي = خطر نزيف الجهاز الهضمي.",
      "action": "راقب أعراض النزيف، وفكّر في حماية للمعدة.",
      "src": [
        "paroxetine"
      ]
    },
    {
      "a": "paroxetine",
      "b": "tramadol",
      "sev": "high",
      "effect": "الاتنين بيزودوا السيروتونين — خطر متلازمة السيروتونين.",
      "action": "راقب أعراض المتلازمة (رجفة، عرق، هياج، سخونية) أو استبدل الترامادول.",
      "src": [
        "paroxetine",
        "tramadol"
      ]
    },
    {
      "a": "lithium",
      "b": "ibuprofen",
      "sev": "high",
      "effect": "مضادات الالتهاب غير الستيرويدية بترفع تركيز الليثيوم في الدم.",
      "action": "متابعة مستوى الليثيوم بانتظام.",
      "src": [
        "lithium"
      ]
    },
    {
      "a": "lithium",
      "b": "captopril",
      "sev": "high",
      "effect": "مثبطات ACE بترفع مستوى الليثيوم وأعراض التسمم.",
      "action": "متابعة مستوى الليثيوم وتعديل الجرعة.",
      "src": [
        "lithium",
        "captopril"
      ]
    },
    {
      "a": "ciprofloxacin",
      "b": "tizanidine",
      "sev": "contra",
      "effect": "السيبروفلوكساسين بيثبّط CYP1A2 فبيرفع التيزانيدين بشكل خطر (هبوط ضغط ونعاس شديد).",
      "action": "ممنوع الاستخدام مع بعض — استبدل المضاد الحيوي أو مرخي العضلات.",
      "src": [
        "tizanidine"
      ]
    },
    {
      "a": "clarithromycin",
      "b": "simvastatin",
      "sev": "contra",
      "effect": "كلاريثروميسين مع سيمفاستاتين = خطر انحلال العضلات (rhabdomyolysis).",
      "action": "ممنوع مع بعض — وقف السيمفاستاتين خلال مدة المضاد الحيوي.",
      "src": [
        "clarithromycin",
        "simvastatin"
      ]
    },
    {
      "a": "clopidogrel",
      "b": "omeprazole",
      "sev": "moderate",
      "effect": "أوميبرازول بيقلل تحويل الكلوبيدوجريل لشكله الفعّال.",
      "action": "يفضّل بديل زي بانتوبرازول لو محتاج حماية للمعدة.",
      "src": [
        "clopidogrel"
      ]
    },
    {
      "a": "clopidogrel",
      "b": "esomeprazole",
      "sev": "moderate",
      "effect": "إيزوميبرازول بيقلل تحويل الكلوبيدوجريل لشكله الفعّال.",
      "action": "يفضّل بديل زي بانتوبرازول لو محتاج حماية للمعدة.",
      "src": [
        "clopidogrel"
      ]
    },
    {
      "a": "amiodarone",
      "b": "digoxin",
      "sev": "high",
      "effect": "الأميودارون بيرفع تركيز الديجوكسين أكتر من 50% — خطر تسمم ديجوكسين.",
      "action": "قلّل جرعة الديجوكسين وراقب المستوى.",
      "src": [
        "amiodarone",
        "digoxin"
      ]
    },
    {
      "a": "verapamil",
      "b": "digoxin",
      "sev": "moderate",
      "effect": "الفيراباميل بيرفع تركيز الديجوكسين.",
      "action": "راقب مستوى الديجوكسين وتعديل الجرعة.",
      "src": [
        "verapamil",
        "digoxin"
      ]
    },
    {
      "a": "methotrexate",
      "b": "aspirin",
      "sev": "high",
      "effect": "الأسبرين ومضادات الالتهاب بتقلل إخراج الميثوتريكسات — خطر تسمم.",
      "action": "تجنّب الجمع، خصوصًا في جرعات الميثوتريكسات العلاجية.",
      "src": [
        "methotrexate"
      ]
    },
    {
      "a": "methotrexate",
      "b": "ibuprofen",
      "sev": "high",
      "effect": "مضادات الالتهاب غير الستيرويدية بتقلل إخراج الميثوتريكسات — خطر تسمم.",
      "action": "تجنّب الجمع أو استخدم باراسيتامول.",
      "src": [
        "methotrexate"
      ]
    },
    {
      "a": "clarithromycin",
      "b": "amiodarone",
      "sev": "high",
      "effect": "كلاريثروميسين مع أميودارون = تطويل QT وخطر Torsades (مذكور صراحة كـ«غير مستحسن»).",
      "action": "تجنّب الجمع — اختار مضاد حيوي تاني.",
      "src": [
        "clarithromycin"
      ]
    },
    {
      "a": "clarithromycin",
      "b": "ondansetron",
      "sev": "moderate",
      "cls": true,
      "effect": "الاتنين بيطوّلوا فترة QT في القلب — الخطر بيزيد لما يتاخدوا مع بعض.",
      "action": "لو لازم الجمع، راجع الحاجة لتخطيط القلب وراقب الأملاح (بوتاسيوم وماغنيسيوم).",
      "src": [
        "clarithromycin",
        "ondansetron"
      ]
    },
    {
      "a": "azithromycin",
      "b": "ondansetron",
      "sev": "moderate",
      "cls": true,
      "effect": "الاتنين بيطوّلوا فترة QT في القلب — الخطر بيزيد لما يتاخدوا مع بعض.",
      "action": "لو لازم الجمع، راجع الحاجة لتخطيط القلب وراقب الأملاح (بوتاسيوم وماغنيسيوم).",
      "src": [
        "azithromycin",
        "ondansetron"
      ]
    },
    {
      "a": "azithromycin",
      "b": "amiodarone",
      "sev": "moderate",
      "cls": true,
      "effect": "الاتنين بيطوّلوا فترة QT في القلب — الخطر بيزيد لما يتاخدوا مع بعض.",
      "action": "لو لازم الجمع، راجع الحاجة لتخطيط القلب وراقب الأملاح (بوتاسيوم وماغنيسيوم).",
      "src": [
        "azithromycin",
        "amiodarone"
      ]
    },
    {
      "a": "clarithromycin",
      "b": "azithromycin",
      "sev": "moderate",
      "cls": true,
      "effect": "الاتنين بيطوّلوا فترة QT في القلب — الخطر بيزيد لما يتاخدوا مع بعض.",
      "action": "لو لازم الجمع، راجع الحاجة لتخطيط القلب وراقب الأملاح (بوتاسيوم وماغنيسيوم).",
      "src": [
        "clarithromycin",
        "azithromycin"
      ]
    }
  ],

  qt: ["clarithromycin", "azithromycin", "ondansetron", "amiodarone"],

  pregnancy: [
    {
      "drug": "captopril",
      "sev": "contra",
      "text": "مثبطات ACE ممنوعة في الحمل — خطر على كلى الجنين ووفيات حديثي الولادة. وقّف الدوا أول ما الحمل يتأكد.",
      "src": [
        "captopril"
      ]
    },
    {
      "drug": "enalapril",
      "sev": "contra",
      "text": "مثبطات ACE ممنوعة في الحمل — خطر على كلى الجنين. وقّف الدوا أول ما الحمل يتأكد.",
      "src": [
        "enalapril"
      ]
    },
    {
      "drug": "losartan",
      "sev": "contra",
      "text": "أدوية مستقبلات الأنجيوتنسين ممنوعة في الحمل — خطر على كلى الجنين.",
      "src": [
        "losartan"
      ]
    },
    {
      "drug": "warfarin",
      "sev": "contra",
      "text": "الوارفارين ممنوع في الحمل (تشوهات جنينية) ما عدا حالات خاصة بصمامات القلب بتقييم متخصص.",
      "src": [
        "warfarin"
      ]
    },
    {
      "drug": "methotrexate",
      "sev": "contra",
      "text": "الميثوتريكسات ممنوع في الحمل — خطر إجهاض وتشوهات.",
      "src": [
        "methotrexate"
      ]
    },
    {
      "drug": "ibuprofen",
      "sev": "high",
      "text": "مضادات الالتهاب غير الستيرويدية من 20 أسبوع الحمل بتزود خطر مشاكل كلى الجنين وقلة السائل الأمنيوسي — يفضل تجنّبها.",
      "src": [
        "ibuprofen"
      ]
    },
    {
      "drug": "diclofenac",
      "sev": "high",
      "text": "مضادات الالتهاب غير الستيرويدية من 20 أسبوع الحمل بتزود خطر مشاكل كلى الجنين وقلة السائل الأمنيوسي — يفضل تجنّبها.",
      "src": [
        "diclofenac"
      ]
    },
    {
      "drug": "ketorolac",
      "sev": "high",
      "text": "الكيتورولاك مضاد التهاب غير ستيرويدي — يتجنّب في الحمل خصوصًا بعد 20 أسبوع.",
      "src": [
        "ketorolac"
      ]
    }
  ]
};
