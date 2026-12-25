/* ============================================================
   عيادتي — سجل التخصصات
   ------------------------------------------------------------
   ده ملف بيانات، مش كود. أي تخصص جديد = كائن جديد في list
   من غير ما نلمس index.html. البرنامج بيقرأ منه:
   • الحقول اللي بتظهر في الزيارة (fields)
   • التشخيصات الشائعة للاختيار السريع (dx)
   • الأدوية الشائعة في التخصص (drugs) — بتتضاف لقائمة الاقتراحات
   • الوحدات (modules): pregnancy / anc / ga
   • جدول متابعة الحمل (anc) بمراجعه
   المصادر مكتوبة جوه البيانات وبتظهر للدكتور في البرنامج.
   ============================================================ */
window.EYADA_SPEC = {
  "v": 1,
  "updated": "2025-12-25",
  "list": [
    {
      "id": "gen",
      "name": "عيادة عامة",
      "hint": "الحقول الأساسية: شكوى، أدوية، ملاحظات",
      "modules": [],
      "fields": [],
      "dx": [
        "التهاب في الحلق",
        "نزلة برد",
        "التهاب شعبي",
        "نزلة معوية",
        "صداع",
        "ارتفاع ضغط",
        "التهاب بولي",
        "أنيميا"
      ],
      "drugs": []
    },
    {
      "id": "obgyn",
      "name": "نساء وتوليد",
      "hint": "متابعة حمل، عمر الجنين، تحاليل الحمل، روشتة بتحذير التداخل",
      "modules": [
        "pregnancy",
        "anc",
        "ga"
      ],
      "fields": [
        {
          "k": "weight",
          "label": "الوزن",
          "unit": "كجم",
          "type": "num",
          "kind": "preg"
        },
        {
          "k": "bp",
          "label": "ضغط الدم",
          "unit": "مم زئبق",
          "type": "text",
          "ph": "120/80",
          "kind": "preg"
        },
        {
          "k": "fundal",
          "label": "ارتفاع قاع الرحم",
          "unit": "سم",
          "type": "num",
          "kind": "preg"
        },
        {
          "k": "fhs",
          "label": "نبض الجنين",
          "unit": "/دقيقة",
          "type": "num",
          "kind": "preg"
        },
        {
          "k": "pres",
          "label": "وضع الجنين",
          "type": "sel",
          "opts": [
            "",
            "طولي رأسي",
            "مقعدي",
            "عرضي"
          ],
          "kind": "preg"
        },
        {
          "k": "edema",
          "label": "تورم",
          "type": "sel",
          "opts": [
            "",
            "لا يوجد",
            "خفيف",
            "شديد"
          ],
          "kind": "preg"
        },
        {
          "k": "prot",
          "label": "زلال في البول",
          "type": "sel",
          "opts": [
            "",
            "سالب",
            "+",
            "++",
            "+++"
          ],
          "kind": "preg"
        },
        {
          "k": "gyn",
          "label": "ملاحظات نسائية",
          "type": "text",
          "ph": "دورة، إفرازات، ألم...",
          "kind": "any"
        }
      ],
      "dx": [
        "متابعة حمل",
        "حمل طبيعي",
        "تهديد إجهاض",
        "إجهاض منذر",
        "أنيميا الحمل",
        "سكري حمل",
        "ارتفاع ضغط الحمل",
        "ما قبل تسمم الحمل",
        "التهاب بولي في الحمل",
        "التهاب مهبلي",
        "التهاب فطري",
        "نزيف أول الحمل",
        "قيء الحمل",
        "تكيس مبايض",
        "اضطراب الدورة الشهرية",
        "آلام حوض",
        "عقم",
        "متابعة بعد الولادة (نفاس)",
        "وسيلة منع حمل",
        "سن اليأس"
      ],
      "drugs": [
        "حمض الفوليك 5 مجم",
        "حديد فيروجلوبين",
        "كالسيوم دي 3",
        "فيتامين د 50000",
        "دوفاستون 10",
        "سيكلوجست 10",
        "برونتوجيست 200",
        "زوفران 4 مجم",
        "أدالات 10",
        "ألداميت 250",
        "لابيتالول 100",
        "ترانيكساميك 500",
        "سيتوتيك 200",
        "ميثيرجين",
        "هيوسين",
        "بنادول"
      ],
      "obstetric": {
        "source": {
          "name": "وزارة الصحة المصرية — دليل الممارسة للطبيب الأسري (2015)، جدول عوامل الخطورة في الحمل",
          "url": "https://platform.who.int/docs/default-source/mca-documents/policy-documents/operational-guidance/egy-cc-10-01-operationalguidance-2015-eng-practice-guidelines-family-physicians-all-vols.pdf"
        },
        "deliveryTypes": [
          {
            "id": "normal",
            "name": "طبيعي"
          },
          {
            "id": "cs",
            "name": "قيصري"
          },
          {
            "id": "forceps",
            "name": "مساعد (شفط/جفت)"
          }
        ],
        "complications": [
          {
            "id": "preeclampsia",
            "name": "تسمم حمل / ما قبل تسمم الحمل",
            "risk": true
          },
          {
            "id": "gdm",
            "name": "سكر حمل",
            "risk": true
          },
          {
            "id": "preterm",
            "name": "ولادة مبكرة",
            "risk": true
          },
          {
            "id": "hemorrhage",
            "name": "نزيف بعد الولادة",
            "risk": true
          },
          {
            "id": "recurrent_ab",
            "name": "إجهاض متكرر",
            "risk": true
          },
          {
            "id": "cs_prev",
            "name": "ولادة قيصرية سابقة",
            "risk": true
          },
          {
            "id": "stillbirth",
            "name": "وفاة جنين في حمل سابق",
            "risk": true
          },
          {
            "id": "low_birth",
            "name": "طفل أقل من 2.5 كجم",
            "risk": true
          },
          {
            "id": "macrosomia",
            "name": "طفل أكثر من 4 كجم",
            "risk": true
          },
          {
            "id": "anomaly",
            "name": "تشوهات جنينية سابقة",
            "risk": true
          },
          {
            "id": "nicu",
            "name": "طفل احتاج حضانة",
            "risk": true
          },
          {
            "id": "none",
            "name": "مفيش مضاعفات",
            "risk": false
          }
        ]
      },
      "postpartum": {
        "source": {
          "name": "منظمة الصحة العالمية — رعاية الأم والمولود بعد الولادة (2022)",
          "url": "https://www.who.int/publications/i/item/9789240045989"
        },
        "contacts": [
          {
            "id": "pp24",
            "label": "أول 24 ساعة",
            "from": 0,
            "to": 2
          },
          {
            "id": "pp3",
            "label": "اليوم الثالث",
            "from": 3,
            "to": 6
          },
          {
            "id": "pp14",
            "label": "7–14 يوم",
            "from": 7,
            "to": 14
          },
          {
            "id": "pp6w",
            "label": "6 أسابيع",
            "from": 40,
            "to": 49
          }
        ]
      },
      "anc": {
        "title": "تحاليل وفحوصات الحمل",
        "sources": [
          {
            "id": "eg",
            "name": "وزارة الصحة المصرية — دليل الممارسة للطبيب الأسري (2015)، باب «الأم الحامل»",
            "url": "https://platform.who.int/docs/default-source/mca-documents/policy-documents/operational-guidance/egy-cc-10-01-operationalguidance-2015-eng-practice-guidelines-family-physicians-all-vols.pdf"
          },
          {
            "id": "who",
            "name": "منظمة الصحة العالمية — توصيات رعاية الحمل (2016) وكتيّب MCAH",
            "url": "https://www.who.int/teams/maternal-newborn-child-adolescent-health-and-ageing/handbooks/programme-manager-s-handbook-mncah/recommendations-on-interventions-along-life-course/maternal"
          }
        ],
        "visits": [
          {
            "id": "b",
            "name": "أول زيارة (تثبيت الحمل)",
            "label": "قبل 12 أسبوع",
            "from": 0,
            "to": 90
          },
          {
            "id": "v2",
            "name": "الزيارة الثانية",
            "label": "22–26 أسبوع",
            "from": 154,
            "to": 188
          },
          {
            "id": "v3",
            "name": "الزيارة الثالثة",
            "label": "30–32 أسبوع",
            "from": 210,
            "to": 230
          },
          {
            "id": "v4",
            "name": "الزيارة الرابعة",
            "label": "34–36 أسبوع",
            "from": 238,
            "to": 258
          },
          {
            "id": "v5",
            "name": "الزيارة الخامسة",
            "label": "38–40 أسبوع",
            "from": 266,
            "to": 294
          }
        ],
        "tests": [
          {
            "id": "urine",
            "name": "Urinalysis (complete)",
            "visits": [
              "b"
            ],
            "src": "eg"
          },
          {
            "id": "stool",
            "name": "Stool analysis (parasites)",
            "visits": [
              "b"
            ],
            "src": "eg"
          },
          {
            "id": "cbc",
            "name": "CBC",
            "visits": [
              "b"
            ],
            "src": "eg"
          },
          {
            "id": "blood",
            "name": "Blood group & Rh",
            "visits": [
              "b"
            ],
            "src": "eg"
          },
          {
            "id": "syph",
            "name": "VDRL",
            "visits": [
              "b"
            ],
            "src": "eg"
          },
          {
            "id": "us",
            "name": "Pelvic ultrasound (dating)",
            "visits": [
              "b"
            ],
            "src": "eg"
          },
          {
            "id": "hiv",
            "name": "HIV",
            "visits": [
              "b"
            ],
            "src": "who"
          },
          {
            "id": "hbs",
            "name": "HBsAg (Hepatitis B)",
            "visits": [
              "b"
            ],
            "src": "who"
          },
          {
            "id": "urine2",
            "name": "Urinalysis (dipstick)",
            "visits": [
              "v2",
              "v3",
              "v4",
              "v5"
            ],
            "src": "eg"
          },
          {
            "id": "gtt",
            "name": "50 g OGCT (GDM screen)",
            "visits": [
              "v2"
            ],
            "src": "eg"
          },
          {
            "id": "tt",
            "name": "تطعيم التيتانوس (TT)",
            "visits": [
              "v2",
              "v3"
            ],
            "src": "eg"
          },
          {
            "id": "rhd",
            "name": "Anti-D لو Rh سالب (28 أسبوع)",
            "visits": [
              "v3"
            ],
            "src": "who"
          },
          {
            "id": "gbs",
            "name": "GBS swab (35–37 weeks)",
            "visits": [
              "v4"
            ],
            "src": "who"
          },
          {
            "id": "hiv2",
            "name": "Repeat HIV/syphilis if at risk",
            "visits": [
              "v3"
            ],
            "src": "who"
          }
        ],
        "notes": [
          "مواعيد الزيارات في الدليل المصري: كل 4 أسابيع لحد 28 أسبوع، كل أسبوعين من 28 لـ36، وأسبوعيًا بعد كده.",
          "ضغط أعلى من 140/90 = عامل خطورة.",
          "بعد 20 أسبوع: ارتفاع قاع الرحم بالسنتيمتر ≈ عمر الحمل بالأسابيع (بين 20 و34 أسبوع).",
          "زيادة الوزن: حوالي 3.5 كجم لحد 20 أسبوع، وبعد كده مش أكتر من 0.5 كجم/أسبوع، والإجمالي 9–11 كجم."
        ]
      },
      "ga": {
        "sources": [
          {
            "id": "acog",
            "name": "ACOG Committee Opinion 700 — طرق تقدير تاريخ الولادة (2017)",
            "url": "https://www.acog.org/en/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date"
          },
          {
            "id": "bmus",
            "name": "BMUS — قياسات الجنين ومعادلة CRL المستخدمة في برنامج FMF",
            "url": "https://www.bmus.org/policies-statements-guidelines/professional-guidance/fetal-measurements/"
          },
          {
            "id": "hadlock",
            "name": "Hadlock FP وآخرون — Radiology 1984 (معادلات BPD/HC/AC/FL)",
            "url": "https://obgyn.utoronto.ca/sites/default/files/Hadlock%20Radiology%201984.pdf"
          }
        ],
        "redate": [
          {
            "until": 63,
            "days": 5,
            "label": "لحد 8 أسبوع و6 أيام: فرق أكتر من 5 أيام"
          },
          {
            "until": 111,
            "days": 7,
            "label": "9 أسبوع – 15 أسبوع و6 أيام: فرق أكتر من 7 أيام"
          },
          {
            "until": 153,
            "days": 10,
            "label": "16 – 21 أسبوع و6 أيام: فرق أكتر من 10 أيام"
          },
          {
            "until": 195,
            "days": 14,
            "label": "22 – 27 أسبوع و6 أيام: فرق أكتر من 14 يوم"
          },
          {
            "until": 999,
            "days": 21,
            "label": "28 أسبوع أو أكتر: فرق أكتر من 21 يوم"
          }
        ],
        "redateSrc": "ACOG Committee Opinion No. 700 (2017) — Methods for Estimating the Due Date, Table 1",
        "redateUrl": "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due%20date"
      }
    },
    {
      "id": "dental",
      "name": "أسنان",
      "hint": "سجل الأسنان، الإجراءات، روشتة مع تحذير التداخل",
      "modules": [],
      "fields": [
        {
          "k": "tooth",
          "label": "السن / المنطقة",
          "type": "text",
          "ph": "مثال: 36 ضرس سفلي",
          "kind": "any"
        },
        {
          "k": "proc",
          "label": "الإجراء",
          "type": "sel",
          "opts": [
            "",
            "فحص",
            "حشو",
            "خلع",
            "علاج عصب",
            "تركيبة",
            "تنظيف جير"
          ],
          "kind": "any"
        },
        {
          "k": "anes",
          "label": "تخدير",
          "type": "sel",
          "opts": [
            "",
            "بدون",
            "موضعي"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "تسوس",
        "التهاب لثة",
        "التهاب لب",
        "خراج سن",
        "حساسية أسنان",
        "كسر سن",
        "جير وتصبغات",
        "ألم بعد خلع"
      ],
      "drugs": [
        "أموكسيسيل 500",
        "فلاجيل 500",
        "بروفين 400",
        "بنادول",
        "كلورهيكسيدين غرغرة",
        "ديكلوفيناك 50"
      ]
    },
    {
      "id": "internal",
      "name": "باطنة",
      "hint": "ضغط وسكر ودهون وأعراض الجهاز الهضمي",
      "modules": [],
      "fields": [
        {
          "k": "bp",
          "label": "ضغط الدم",
          "type": "text",
          "ph": "120/80",
          "kind": "any"
        },
        {
          "k": "rbs",
          "label": "Random glucose",
          "unit": "مجم/دل",
          "type": "num",
          "kind": "any"
        },
        {
          "k": "wt",
          "label": "الوزن",
          "unit": "كجم",
          "type": "num",
          "kind": "any"
        },
        {
          "k": "edema",
          "label": "تورم القدمين",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "خفيف",
            "واضح"
          ],
          "kind": "any"
        },
        {
          "k": "chest",
          "label": "ألم صدر",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "مجهود",
            "راحة"
          ],
          "kind": "any"
        },
        {
          "k": "bowel",
          "label": "الهضم",
          "type": "sel",
          "opts": [
            "",
            "طبيعي",
            "إمساك",
            "إسهال",
            "انتفاخ"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "ارتفاع ضغط",
        "سكري نوع 2",
        "التهاب معدة",
        "جرثومة المعدة",
        "قولون عصبي",
        "أنيميا",
        "ارتفاع دهون الدم",
        "قصور الغدة الدرقية",
        "التهاب بولي",
        "نزلة معوية",
        "دوخة",
        "إرهاق عام"
      ],
      "drugs": [
        "كونكور 5",
        "جلوكوفاج 500",
        "أوميبرازول 20",
        "كريستور 10",
        "فيروجلوبين",
        "أموكسيسيل 500"
      ],
      "tests": [
        "CBC",
        "Fasting glucose",
        "HbA1c",
        "Kidney function (RFT)",
        "Liver function (LFT)",
        "Lipid profile",
        "TSH",
        "Urinalysis"
      ]
    },
    {
      "id": "peds",
      "name": "أطفال وحديثي الولادة",
      "hint": "النمو والتغذية والتطعيمات وأمراض الأطفال الشائعة",
      "modules": [],
      "fields": [
        {
          "k": "wt",
          "label": "الوزن",
          "unit": "كجم",
          "type": "num",
          "kind": "any"
        },
        {
          "k": "ht",
          "label": "الطول",
          "unit": "سم",
          "type": "num",
          "kind": "any"
        },
        {
          "k": "hc",
          "label": "محيط الرأس",
          "unit": "سم",
          "type": "num",
          "kind": "any"
        },
        {
          "k": "feed",
          "label": "التغذية",
          "type": "sel",
          "opts": [
            "",
            "رضاعة طبيعية",
            "صناعي",
            "مختلط",
            "أكل عادي"
          ],
          "kind": "any"
        },
        {
          "k": "vac",
          "label": "التطعيمات",
          "type": "sel",
          "opts": [
            "",
            "منتظمة",
            "متأخرة",
            "غير مكتملة"
          ],
          "kind": "any"
        },
        {
          "k": "act",
          "label": "النشاط واللعب",
          "type": "sel",
          "opts": [
            "",
            "طبيعي",
            "قليل",
            "خامل"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "التهاب حلق",
        "نزلة برد",
        "التهاب أذن وسطى",
        "نزلة معوية",
        "مغص أطفال",
        "حساسية جلدية",
        "التهاب رئوي",
        "ارتفاع حرارة",
        "أنيميا نقص حديد",
        "تأخر نمو",
        "سعال ديكي",
        "التهاب ملتحمة"
      ],
      "drugs": [
        "أوجمنتين شراب",
        "بنادول شراب",
        "بروفين شراب",
        "زنتال شراب",
        "فيتامين د نقط",
        "حديد شراب"
      ],
      "tests": [
        "CBC",
        "CRP",
        "Urinalysis",
        "Throat culture",
        "Vitamin D",
        "Iron & Ferritin",
        "Stool analysis",
        "Chest X-ray"
      ]
    },
    {
      "id": "oph",
      "name": "عيون",
      "hint": "حدة الإبصار وضغط العين وأمراض العين الشائعة",
      "modules": [],
      "fields": [
        {
          "k": "vaR",
          "label": "حدة إبصار — يمين",
          "type": "text",
          "ph": "6/6",
          "kind": "any"
        },
        {
          "k": "vaL",
          "label": "حدة إبصار — يسار",
          "type": "text",
          "ph": "6/6",
          "kind": "any"
        },
        {
          "k": "iop",
          "label": "ضغط العين",
          "unit": "مم زئبق",
          "type": "text",
          "ph": "16/15",
          "kind": "any"
        },
        {
          "k": "red",
          "label": "احمرار",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "يمين",
            "يسار",
            "الاتنين"
          ],
          "kind": "any"
        },
        {
          "k": "disc",
          "label": "إفرازات",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "مخاطية",
            "صديدية"
          ],
          "kind": "any"
        },
        {
          "k": "gls",
          "label": "نظارة",
          "type": "sel",
          "opts": [
            "",
            "لا يستخدم",
            "يستخدم",
            "محتاج قياس"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "التهاب ملتحمة",
        "جفاف العين",
        "عيب انكسار",
        "كتاراكت",
        "جلوكوما",
        "شعيرة بالجفن",
        "التهاب جفن",
        "حساسية عين",
        "عين كسلانة",
        "جسم غريب بالعين"
      ],
      "drugs": [
        "توبرين",
        "ريفريش تيرز",
        "كلورامفينيكول قطرة",
        "أوكيوفلوكس",
        "بريد فورت",
        "سولفاسيتاميد"
      ],
      "tests": [
        "Visual acuity",
        "Intraocular pressure",
        "Fundus exam",
        "Retinal imaging",
        "Eye ultrasound",
        "CBC",
        "Fasting glucose"
      ]
    },
    {
      "id": "ent",
      "name": "أنف وأذن وحنجرة",
      "hint": "الأذن والحلق والأنف والسمع",
      "modules": [],
      "fields": [
        {
          "k": "ear",
          "label": "الأذن",
          "type": "sel",
          "opts": [
            "",
            "سليمة",
            "ألم يمين",
            "ألم يسار",
            "إفرازات",
            "ضعف سمع"
          ],
          "kind": "any"
        },
        {
          "k": "throat",
          "label": "الحلق",
          "type": "sel",
          "opts": [
            "",
            "سليم",
            "احمرار",
            "صديد على اللوز",
            "بحة صوت"
          ],
          "kind": "any"
        },
        {
          "k": "nose",
          "label": "الأنف",
          "type": "sel",
          "opts": [
            "",
            "سليم",
            "زكام",
            "حساسية",
            "انسداد",
            "نزيف"
          ],
          "kind": "any"
        },
        {
          "k": "dizzy",
          "label": "دوار",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "وضعي",
            "مستمر"
          ],
          "kind": "any"
        },
        {
          "k": "tinnitus",
          "label": "طنين",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "يمين",
            "يسار",
            "الاتنين"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "التهاب لوزتين",
        "التهاب أذن وسطى",
        "التهاب جيوب أنفية",
        "حساسية أنف",
        "انحراف الوتيرة الأنفية",
        "شخير",
        "بحة صوت",
        "التهاب حلق فيروسي",
        "طنين",
        "دوار وضعي"
      ],
      "drugs": [
        "أوجمنتين 1 جم",
        "كلاريثروميسين 500",
        "أوتريفين بخاخ",
        "كلاريتين",
        "بينادريل",
        "بيتاسيرك"
      ],
      "tests": [
        "Throat culture",
        "Sinus X-ray",
        "Audiometry",
        "Nasal endoscopy",
        "CBC",
        "CRP"
      ]
    },
    {
      "id": "derm",
      "name": "جلدية وتناسلية",
      "hint": "الأمراض الجلدية والحساسية والتناسلية",
      "modules": [],
      "fields": [
        {
          "k": "site",
          "label": "مكان الإصابة",
          "type": "text",
          "ph": "مثال: الساعد الأيمن",
          "kind": "any"
        },
        {
          "k": "lesion",
          "label": "وصف الطفح",
          "type": "sel",
          "opts": [
            "",
            "احمرار",
            "حبيبات",
            "قشور",
            "بثور",
            "بقع فاتحة",
            "بقع غامقة"
          ],
          "kind": "any"
        },
        {
          "k": "itch",
          "label": "حكة",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "خفيفة",
            "شديدة",
            "ليلية"
          ],
          "kind": "any"
        },
        {
          "k": "dur",
          "label": "المدة",
          "type": "text",
          "ph": "مثال: أسبوعين",
          "kind": "any"
        },
        {
          "k": "disch",
          "label": "إفرازات",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "مخاطية",
            "صديدية",
            "دموية"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "إكزيما",
        "فطريات جلدية",
        "حبوب الشباب",
        "حساسية تلامسية",
        "صداف",
        "ثعلبة",
        "التهاب جريبات",
        "هربس بسيط",
        "تنيا",
        "حكة جلدية"
      ],
      "drugs": [
        "لوراتادين 10",
        "سيتريزين 10",
        "كلوتريمازول كريم",
        "ميكونازول كريم",
        "بيتاميثازون كريم",
        "دوكسيسيكلين 100"
      ],
      "tests": [
        "KOH mount",
        "Skin culture",
        "CBC",
        "Fasting glucose",
        "IgE",
        "Liver function (LFT)"
      ]
    },
    {
      "id": "ortho",
      "name": "عظام ومفاصل",
      "hint": "الألم والكسور والإصابات والمفاصل",
      "modules": [],
      "fields": [
        {
          "k": "site",
          "label": "مكان الألم",
          "type": "text",
          "ph": "مثال: ركبة يمين",
          "kind": "any"
        },
        {
          "k": "move",
          "label": "حركة المفصل",
          "type": "sel",
          "opts": [
            "",
            "طبيعية",
            "محدودة",
            "مؤلمة"
          ],
          "kind": "any"
        },
        {
          "k": "swell",
          "label": "تورم",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "خفيف",
            "واضح"
          ],
          "kind": "any"
        },
        {
          "k": "injury",
          "label": "إصابة/تاريخ",
          "type": "text",
          "ph": "مثال: وقع من ٣ أيام",
          "kind": "any"
        },
        {
          "k": "power",
          "label": "قوة العضلات",
          "type": "sel",
          "opts": [
            "",
            "طبيعية",
            "ضعف خفيف",
            "ضعف واضح"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "خشونة ركبة",
        "ديسك أسفل الظهر",
        "شد عضلي",
        "كسر",
        "التواء كاحل",
        "التهاب أوتار",
        "ألم كتف",
        "نقص فيتامين د",
        "نقرس",
        "ألم رقبة"
      ],
      "drugs": [
        "بروفين 400",
        "فولتارين 50",
        "موبي كام",
        "ألفاكالسيدول",
        "كالسيوم د3",
        "كولشيسين"
      ],
      "tests": [
        "X-ray (site)",
        "MRI",
        "Vitamin D",
        "Calcium",
        "ESR",
        "CRP",
        "Uric acid",
        "CBC"
      ]
    },
    {
      "id": "uro",
      "name": "مسالك بولية",
      "hint": "التبول والحصوات والبروستاتا",
      "modules": [],
      "fields": [
        {
          "k": "burn",
          "label": "حرقان بالتبول",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "خفيف",
            "شديد"
          ],
          "kind": "any"
        },
        {
          "k": "freq",
          "label": "تكرار التبول",
          "type": "sel",
          "opts": [
            "",
            "طبيعي",
            "متكرر",
            "ليلي"
          ],
          "kind": "any"
        },
        {
          "k": "hem",
          "label": "دم في البول",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "ظاهر",
            "مجهري"
          ],
          "kind": "any"
        },
        {
          "k": "flank",
          "label": "ألم خاصرة",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "يمين",
            "يسار"
          ],
          "kind": "any"
        },
        {
          "k": "prost",
          "label": "بروستاتا (للرجال)",
          "type": "sel",
          "opts": [
            "",
            "لا ينطبق",
            "طبيعية",
            "متضخمة"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "التهاب بولي",
        "حصوة كلى",
        "تضخم البروستاتا",
        "التهاب بروستاتا",
        "حصوة حالب",
        "سلس بولي",
        "التهاب مثانة",
        "مغص كلوي",
        "تضيق إحليل",
        "دم في البول"
      ],
      "drugs": [
        "سيبروفلوكساسين 500",
        "نورفلوكساسين 400",
        "أوكسي بوتينين",
        "تامسولوسين",
        "ديكلوفيناك 50",
        "فيورادانتين"
      ],
      "tests": [
        "Urinalysis",
        "Urine culture",
        "Kidney function (RFT)",
        "Renal & urinary tract ultrasound",
        "PSA",
        "CBC",
        "CT without contrast"
      ]
    },
    {
      "id": "cardio",
      "name": "قلب وأوعية دموية",
      "hint": "الضغط والقلب وضيق النفس والخفقان",
      "modules": [],
      "fields": [
        {
          "k": "bp",
          "label": "ضغط الدم",
          "type": "text",
          "ph": "120/80",
          "kind": "any"
        },
        {
          "k": "pulse",
          "label": "النبض",
          "unit": "/دقيقة",
          "type": "num",
          "kind": "any"
        },
        {
          "k": "chest",
          "label": "ألم صدر",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "مجهود",
            "راحة",
            "مستمر"
          ],
          "kind": "any"
        },
        {
          "k": "dysp",
          "label": "ضيق نفس",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "مجهود",
            "راحة",
            "بالاستلقاء"
          ],
          "kind": "any"
        },
        {
          "k": "edema",
          "label": "تورم القدمين",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "خفيف",
            "واضح"
          ],
          "kind": "any"
        },
        {
          "k": "palp",
          "label": "خفقان",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "متقطع",
            "مستمر"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "ارتفاع ضغط",
        "ذبحة صدرية",
        "فشل القلب",
        "خفقان",
        "رجفان أذيني",
        "ارتفاع دهون الدم",
        "جلطة قلب سابقة",
        "هبوط ضغط",
        "قصور وريدي",
        "ألم صدر غير قلبي"
      ],
      "drugs": [
        "كونكور 5",
        "أملور 5",
        "كريستور 10",
        "أسبرين 81",
        "بلافيكس 75",
        "لازيكس 40"
      ],
      "tests": [
        "ECG",
        "Echocardiography",
        "Lipid profile",
        "Fasting glucose",
        "Kidney function (RFT)",
        "Cardiac enzymes",
        "Sodium & potassium",
        "Holter monitor"
      ]
    },
    {
      "id": "chest",
      "name": "صدر وحساسية",
      "hint": "الكحة والربو وضيق النفس",
      "modules": [],
      "fields": [
        {
          "k": "cough",
          "label": "الكحة",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "جافة",
            "بالبلغم",
            "ليلية"
          ],
          "kind": "any"
        },
        {
          "k": "sput",
          "label": "البلغم",
          "type": "sel",
          "opts": [
            "",
            "لا يوجد",
            "شفاف",
            "صديدي",
            "دموي"
          ],
          "kind": "any"
        },
        {
          "k": "wheeze",
          "label": "صفير بالصدر",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "أحيانًا",
            "متكرر"
          ],
          "kind": "any"
        },
        {
          "k": "dysp",
          "label": "ضيق نفس",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "مجهود",
            "راحة",
            "ليلي"
          ],
          "kind": "any"
        },
        {
          "k": "smoke",
          "label": "تدخين",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "سابق",
            "حالي"
          ],
          "kind": "any"
        },
        {
          "k": "atopy",
          "label": "حساسية/ربو",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "شخصي",
            "عائلي"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "ربو",
        "التهاب شعبي حاد",
        "التهاب رئوي",
        "حساسية صدرية",
        "انسداد رئوي مزمن",
        "كحة مزمنة",
        "ضيق نفس",
        "حساسية موسمية",
        "التهاب حلق فيروسي",
        "سعال بعد عدوى"
      ],
      "drugs": [
        "فنتولين بخاخ",
        "سيريتايد",
        "أوجمنتين 1 جم",
        "كلاريثروميسين 500",
        "كورتيزون بخاخ",
        "مونتيلوكاست"
      ],
      "tests": [
        "Chest X-ray",
        "Pulmonary function test",
        "CBC",
        "CRP",
        "IgE",
        "Sputum culture",
        "Chest CT"
      ]
    },
    {
      "id": "surg",
      "name": "جراحة عامة",
      "hint": "الفتق والبواسير والخراج والكتل",
      "modules": [],
      "fields": [
        {
          "k": "site",
          "label": "مكان المشكلة",
          "type": "text",
          "ph": "مثال: فتق إربي يمين",
          "kind": "any"
        },
        {
          "k": "lump",
          "label": "كتلة",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "صغيرة",
            "كبيرة",
            "مؤلمة"
          ],
          "kind": "any"
        },
        {
          "k": "hernia",
          "label": "فتق",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "إربي",
            "سري",
            "فوق السرة",
            "جراحي"
          ],
          "kind": "any"
        },
        {
          "k": "wound",
          "label": "جرح/خياطة",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "نظيف",
            "ملتهب",
            "يحتاج غيار"
          ],
          "kind": "any"
        },
        {
          "k": "inflam",
          "label": "علامات التهاب",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "احمرار",
            "سخونة",
            "صديد"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "فتق إربي",
        "فتق سري",
        "التهاب زائدة",
        "بواسير",
        "شرخ شرجي",
        "كيس دهني",
        "خراج",
        "حصوة مرارة",
        "جرح يحتاج خياطة",
        "ناسور عصعصي"
      ],
      "drugs": [
        "أوجمنتين 1 جم",
        "فلاجيل 500",
        "بروفين 400",
        "دايفلوناك لبوس",
        "لاكتيولوز"
      ],
      "tests": [
        "Abdominal ultrasound",
        "CBC",
        "CRP",
        "Liver function (LFT)",
        "Fasting glucose",
        "Urinalysis",
        "Abdominal CT"
      ]
    },
    {
      "id": "psych",
      "name": "نفسية وعصبية",
      "hint": "المزاج والنوم والقلق والصداع والأعصاب",
      "modules": [],
      "fields": [
        {
          "k": "mood",
          "label": "المزاج",
          "type": "sel",
          "opts": [
            "",
            "طبيعي",
            "منخفض",
            "متقلب",
            "مرتفع"
          ],
          "kind": "any"
        },
        {
          "k": "sleep",
          "label": "النوم",
          "type": "sel",
          "opts": [
            "",
            "طبيعي",
            "قليل",
            "متقطع",
            "زيادة"
          ],
          "kind": "any"
        },
        {
          "k": "anx",
          "label": "قلق",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "خفيف",
            "شديد",
            "نوبات"
          ],
          "kind": "any"
        },
        {
          "k": "head",
          "label": "صداع",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "توتري",
            "شقيقة",
            "صباحي"
          ],
          "kind": "any"
        },
        {
          "k": "seiz",
          "label": "تشنجات",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "سابقة",
            "حالية"
          ],
          "kind": "any"
        },
        {
          "k": "subst",
          "label": "تدخين/مواد",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "نيكوتين",
            "كافيين عالي",
            "أخرى"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "اكتئاب",
        "قلق عام",
        "اضطراب نوم",
        "صداع توتري",
        "شقيقة",
        "وسواس قهري",
        "نوبات هلع",
        "إدمان نيكوتين",
        "ضعف تركيز",
        "تنميل أطراف"
      ],
      "drugs": [
        "سيروكسات 20",
        "كونسيرتا 18",
        "دوجماتيل 50",
        "أميتربتيلين 25",
        "ميلاتونين",
        "بريجابالين 75"
      ],
      "tests": [
        "CBC",
        "TSH",
        "Vitamin D",
        "Vitamin B12",
        "Fasting glucose",
        "Liver function (LFT)",
        "EEG",
        "Brain MRI"
      ]
    },
    {
      "id": "fam",
      "name": "طب أسرة",
      "hint": "متابعة الأمراض المزمنة والفحص الدوري",
      "modules": [],
      "fields": [
        {
          "k": "bp",
          "label": "ضغط الدم",
          "type": "text",
          "ph": "120/80",
          "kind": "any"
        },
        {
          "k": "wt",
          "label": "الوزن",
          "unit": "كجم",
          "type": "num",
          "kind": "any"
        },
        {
          "k": "rbs",
          "label": "Random glucose",
          "unit": "مجم/دل",
          "type": "num",
          "kind": "any"
        },
        {
          "k": "smoke",
          "label": "تدخين",
          "type": "sel",
          "opts": [
            "",
            "لا",
            "سابق",
            "حالي"
          ],
          "kind": "any"
        },
        {
          "k": "act",
          "label": "نشاط بدني",
          "type": "sel",
          "opts": [
            "",
            "منتظم",
            "قليل",
            "مفيش"
          ],
          "kind": "any"
        },
        {
          "k": "vac",
          "label": "تطعيمات",
          "type": "sel",
          "opts": [
            "",
            "مكتملة",
            "ناقصة",
            "مش متأكد"
          ],
          "kind": "any"
        }
      ],
      "dx": [
        "ارتفاع ضغط",
        "سكري نوع 2",
        "ارتفاع دهون الدم",
        "أنيميا",
        "التهاب حلق",
        "نزلة برد",
        "صداع",
        "إمساك",
        "التهاب بولي",
        "إرهاق",
        "سمنة",
        "نقص فيتامين د"
      ],
      "drugs": [
        "كونكور 5",
        "جلوكوفاج 500",
        "كريستور 10",
        "بنادول",
        "فيتامين د",
        "أوميبرازول 20"
      ],
      "tests": [
        "CBC",
        "Fasting glucose",
        "HbA1c",
        "Lipid profile",
        "Kidney function (RFT)",
        "Liver function (LFT)",
        "TSH",
        "Vitamin D",
        "Urinalysis"
      ]
    }
  ]
};
