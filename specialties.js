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
  v: 1,
  updated: '2025-12-25',

  list: [
    /* ---------- 1) عيادة عامة ---------- */
    {
      id: 'gen',
      name: 'عيادة عامة',
      hint: 'الحقول الأساسية: شكوى، أدوية، ملاحظات',
      modules: [],
      fields: [],
      dx: ['التهاب في الحلق', 'نزلة برد', 'التهاب شعبي', 'نزلة معوية', 'صداع', 'ارتفاع ضغط', 'التهاب بولي', 'أنيميا'],
      drugs: []
    },

    /* ---------- 2) نساء وتوليد ---------- */
    {
      id: 'obgyn',
      name: 'نساء وتوليد',
      hint: 'متابعة حمل، عمر الجنين، تحاليل الحمل، روشتة بتحذير التداخل',
      modules: ['pregnancy', 'anc', 'ga'],

      /* حقول الزيارة. kind: preg = بتظهر في زيارة حمل، any = دايمًا */
      fields: [
        { k: 'weight', label: 'الوزن', unit: 'كجم', type: 'num', kind: 'preg' },
        { k: 'bp', label: 'ضغط الدم', unit: 'مم زئبق', type: 'text', ph: '120/80', kind: 'preg' },
        { k: 'fundal', label: 'ارتفاع قاع الرحم', unit: 'سم', type: 'num', kind: 'preg' },
        { k: 'fhs', label: 'نبض الجنين', unit: '/دقيقة', type: 'num', kind: 'preg' },
        { k: 'pres', label: 'وضع الجنين', type: 'sel', opts: ['', 'طولي رأسي', 'مقعدي', 'عرضي'], kind: 'preg' },
        { k: 'edema', label: 'تورم', type: 'sel', opts: ['', 'لا يوجد', 'خفيف', 'شديد'], kind: 'preg' },
        { k: 'prot', label: 'زلال في البول', type: 'sel', opts: ['', 'سالب', '+', '++', '+++'], kind: 'preg' },
        { k: 'gyn', label: 'ملاحظات نسائية', type: 'text', ph: 'دورة، إفرازات، ألم...', kind: 'any' }
      ],

      dx: [
        'متابعة حمل', 'حمل طبيعي', 'تهديد إجهاض', 'إجهاض منذر', 'أنيميا الحمل',
        'سكري حمل', 'ارتفاع ضغط الحمل', 'ما قبل تسمم الحمل', 'التهاب بولي في الحمل',
        'التهاب مهبلي', 'التهاب فطري', 'نزيف أول الحمل', 'قيء الحمل',
        'تكيس مبايض', 'اضطراب الدورة الشهرية', 'آلام حوض', 'عقم',
        'متابعة بعد الولادة (نفاس)', 'وسيلة منع حمل', 'سن اليأس'
      ],

      drugs: [
        'حمض الفوليك 5 مجم', 'حديد فيروجلوبين', 'كالسيوم دي 3', 'فيتامين د 50000',
        'دوفاستون 10', 'سيكلوجست 10', 'برونتوجيست 200', 'زوفران 4 مجم',
        'أدالات 10', 'ألداميت 250', 'لابيتالول 100', 'ترانيكساميك 500',
        'سيتوتيك 200', 'ميثيرجين', 'هيوسين', 'بنادول'
      ],

      /* ---------- التاريخ التوليدي ---------- */
      obstetric: {
        source: {
          name: 'وزارة الصحة المصرية — دليل الممارسة للطبيب الأسري (2015)، جدول عوامل الخطورة في الحمل',
          url: 'https://platform.who.int/docs/default-source/mca-documents/policy-documents/operational-guidance/egy-cc-10-01-operationalguidance-2015-eng-practice-guidelines-family-physicians-all-vols.pdf'
        },
        deliveryTypes: [
          { id: 'normal', name: 'طبيعي' },
          { id: 'cs',     name: 'قيصري' },
          { id: 'forceps',name: 'مساعد (شفط/جفت)' }
        ],
        complications: [
          { id: 'preeclampsia', name: 'تسمم حمل / ما قبل تسمم الحمل', risk: true },
          { id: 'gdm',          name: 'سكر حمل', risk: true },
          { id: 'preterm',      name: 'ولادة مبكرة', risk: true },
          { id: 'hemorrhage',   name: 'نزيف بعد الولادة', risk: true },
          { id: 'recurrent_ab', name: 'إجهاض متكرر', risk: true },
          { id: 'cs_prev',      name: 'ولادة قيصرية سابقة', risk: true },
          { id: 'stillbirth',   name: 'وفاة جنين في حمل سابق', risk: true },
          { id: 'low_birth',    name: 'طفل أقل من 2.5 كجم', risk: true },
          { id: 'macrosomia',   name: 'طفل أكثر من 4 كجم', risk: true },
          { id: 'anomaly',      name: 'تشوهات جنينية سابقة', risk: true },
          { id: 'nicu',         name: 'طفل احتاج حضانة', risk: true },
          { id: 'none',         name: 'مفيش مضاعفات', risk: false }
        ]
      },

      /* ---------- متابعة بعد الولادة ---------- */
      postpartum: {
        source: {
          name: 'منظمة الصحة العالمية — رعاية الأم والمولود بعد الولادة (2022)',
          url: 'https://www.who.int/publications/i/item/9789240045989'
        },
        contacts: [
          { id: 'pp24', label: 'أول 24 ساعة',   from: 0,  to: 2 },
          { id: 'pp3',  label: 'اليوم الثالث',  from: 3,  to: 6 },
          { id: 'pp14', label: '7–14 يوم',      from: 7,  to: 14 },
          { id: 'pp6w', label: '6 أسابيع',      from: 40, to: 49 }
        ]
      },

      /* ---------- جدول التحاليل والفحوصات ---------- */
      anc: {
        title: 'تحاليل وفحوصات الحمل',
        sources: [
          {
            id: 'eg',
            name: 'وزارة الصحة المصرية — دليل الممارسة للطبيب الأسري (2015)، باب «الأم الحامل»',
            url: 'https://platform.who.int/docs/default-source/mca-documents/policy-documents/operational-guidance/egy-cc-10-01-operationalguidance-2015-eng-practice-guidelines-family-physicians-all-vols.pdf'
          },
          {
            id: 'who',
            name: 'منظمة الصحة العالمية — توصيات رعاية الحمل (2016) وكتيّب MCAH',
            url: 'https://www.who.int/teams/maternal-newborn-child-adolescent-health-and-ageing/handbooks/programme-manager-s-handbook-mncah/recommendations-on-interventions-along-life-course/maternal'
          }
        ],
        /* مواعيد الزيارات زي ما في الدليل المصري */
        visits: [
          { id: 'b',  name: 'أول زيارة (تثبيت الحمل)', label: 'قبل 12 أسبوع', from: 0,      to: 90 },
          { id: 'v2', name: 'الزيارة الثانية',           label: '22–26 أسبوع',  from: 154,    to: 188 },
          { id: 'v3', name: 'الزيارة الثالثة',           label: '30–32 أسبوع',  from: 210,    to: 230 },
          { id: 'v4', name: 'الزيارة الرابعة',           label: '34–36 أسبوع',  from: 238,    to: 258 },
          { id: 'v5', name: 'الزيارة الخامسة',           label: '38–40 أسبوع',  from: 266,    to: 294 }
        ],
        /* كل تحليل: بيتطلب في أنهي زيارة، ومصدره */
        tests: [
          { id: 'urine',  name: 'تحليل بول كامل',                    visits: ['b'],        src: 'eg' },
          { id: 'stool',  name: 'تحليل براز (طفيليات)',              visits: ['b'],        src: 'eg' },
          { id: 'cbc',    name: 'صورة دم كاملة (CBC)',               visits: ['b'],        src: 'eg' },
          { id: 'blood',  name: 'فصيلة الدم وRh',                    visits: ['b'],        src: 'eg' },
          { id: 'syph',   name: 'تحليل الزهري (VDRL/Wassermann)',    visits: ['b'],        src: 'eg' },
          { id: 'us',     name: 'سونار حوض (تحديد عمر الحمل)',       visits: ['b'],        src: 'eg' },
          { id: 'hiv',    name: 'HIV',                               visits: ['b'],        src: 'who' },
          { id: 'hbs',    name: 'HBsAg (فيروس B)',                   visits: ['b'],        src: 'who' },
          { id: 'urine2', name: 'تحليل بول (شرائح)',                 visits: ['v2','v3','v4','v5'], src: 'eg' },
          { id: 'gtt',    name: 'سكر الحمل — 50 جم OGCT',            visits: ['v2'],       src: 'eg' },
          { id: 'tt',     name: 'تطعيم التيتانوس (TT)',              visits: ['v2','v3'],  src: 'eg' },
          { id: 'rhd',    name: 'Anti-D لو Rh سالب (28 أسبوع)',      visits: ['v3'],       src: 'who' },
          { id: 'gbs',    name: 'مسحة GBS (35–37 أسبوع)',            visits: ['v4'],       src: 'who' },
          { id: 'hiv2',   name: 'إعادة HIV/زهري لو فيه خطر',         visits: ['v3'],       src: 'who' }
        ],
        notes: [
          'مواعيد الزيارات في الدليل المصري: كل 4 أسابيع لحد 28 أسبوع، كل أسبوعين من 28 لـ36، وأسبوعيًا بعد كده.',
          'ضغط أعلى من 140/90 = عامل خطورة.',
          'بعد 20 أسبوع: ارتفاع قاع الرحم بالسنتيمتر ≈ عمر الحمل بالأسابيع (بين 20 و34 أسبوع).',
          'زيادة الوزن: حوالي 3.5 كجم لحد 20 أسبوع، وبعد كده مش أكتر من 0.5 كجم/أسبوع، والإجمالي 9–11 كجم.'
        ]
      },

      /* ---------- عمر الجنين ---------- */
      ga: {
        sources: [
          {
            id: 'acog',
            name: 'ACOG Committee Opinion 700 — طرق تقدير تاريخ الولادة (2017)',
            url: 'https://www.acog.org/en/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date'
          },
          {
            id: 'bmus',
            name: 'BMUS — قياسات الجنين ومعادلة CRL المستخدمة في برنامج FMF',
            url: 'https://www.bmus.org/policies-statements-guidelines/professional-guidance/fetal-measurements/'
          },
          {
            id: 'hadlock',
            name: 'Hadlock FP وآخرون — Radiology 1984 (معادلات BPD/HC/AC/FL)',
            url: 'https://obgyn.utoronto.ca/sites/default/files/Hadlock%20Radiology%201984.pdf'
          }
        ],
        /* حدود إعادة التقدير بالسونار لو اختلف عن آخر دورة (ACOG 700) */
        redate: [
          { until: 97,  days: 7,  label: 'لحد 13 أسبوع و6 أيام: فرق 7 أيام أو أكتر' },
          { until: 111, days: 10, label: '14–15 أسبوع و6 أيام: فرق 10 أيام أو أكتر' },
          { until: 153, days: 14, label: '16–21 أسبوع و6 أيام: فرق 14 يوم أو أكتر' },
          { until: 195, days: 21, label: '22–27 أسبوع و6 أيام: فرق 21 يوم أو أكتر' },
          { until: 999, days: 28, label: '28 أسبوع أو أكتر: فرق 28 يوم أو أكتر' }
        ]
      }
    }
,
    /* ---------- 3) أسنان (جاهز للتوسيع لو عمر طلبه) ---------- */
    {
      id: 'dental',
      name: 'أسنان',
      hint: 'سجل الأسنان، الإجراءات، روشتة مع تحذير التداخل',
      modules: [],
      fields: [
        { k: 'tooth', label: 'السن / المنطقة', type: 'text', ph: 'مثال: 36 ضرس سفلي', kind: 'any' },
        { k: 'proc',  label: 'الإجراء', type: 'sel', opts: ['', 'فحص', 'حشو', 'خلع', 'علاج عصب', 'تركيبة', 'تنظيف جير'], kind: 'any' },
        { k: 'anes',  label: 'تخدير', type: 'sel', opts: ['', 'بدون', 'موضعي'], kind: 'any' }
      ],
      dx: ['تسوس', 'التهاب لثة', 'التهاب لب', 'خراج سن', 'حساسية أسنان', 'كسر سن', 'جير وتصبغات', 'ألم بعد خلع'],
      drugs: ['أموكسيسيل 500', 'فلاجيل 500', 'بروفين 400', 'بنادول', 'كلورهيكسيدين غرغرة', 'ديكلوفيناك 50']
    }
  ]
};
