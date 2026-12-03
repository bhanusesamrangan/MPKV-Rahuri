export interface AwardCertificateSlide {
  id: string;
  fileName: string;
  src: string;
  isPortrait: boolean;
  year: string;
  title: { en: string; mr: string };
  issuer: { en: string; mr: string };
  details: { en: string; mr: string };
}

const buildSrc = (fileName: string) =>
  `/media/images/awards%20and%20certificates/${encodeURIComponent(fileName)}`;

export const AWARD_CERTIFICATES_SLIDES: AwardCertificateSlide[] = [
  {
    id: 'fai-2026',
    fileName: 'FAI award.jpeg',
    src: buildSrc('FAI award.jpeg'),
    isPortrait: false,
    year: '2026',
    title: {
      en: 'Dhiru Morarji Memorial Award (Second Prize) — 2025–2026',
      mr: 'धीरू मोरारजी स्मृती पुरस्कार (द्वितीय पारितोषिक) — २०२५-२०२६',
    },
    issuer: {
      en: 'The Fertiliser Association of India (FAI), New Delhi',
      mr: 'द फर्टिलायझर असोसिएशन ऑफ इंडिया (FAI), नवी दिल्ली',
    },
    details: {
      en: 'Awarded on 26 November 2026 to Dr. V.S. Patil, Dr. P.B. Margal, Dr. Kranti B. Patil, Dr. Ritu Thakare, Dr. S.M. Todmal & Dr. B.M. Kamble (MPKV Rahuri) for Best Article on Rabi Onion in Vertisols.',
      mr: 'रब्बी कांद्यावरील मृदा चाचणी व जैविक खत व्यवस्थापनावरील उत्कृष्ट शोधनिबंधासाठी २६ नोव्हेंबर २०२६ रोजी डॉ. व्ही. एस. पाटील व म.फु.कृ.वि. राहुरीच्या शास्त्रज्ञांना प्रदान.',
    },
  },
  {
    id: 'aicrp-fruits-2026',
    fileName: '“AICRP on Fruits” 2024-25.jpg',
    src: buildSrc('“AICRP on Fruits” 2024-25.jpg'),
    isPortrait: false,
    year: '2026',
    title: {
      en: 'ICAR-AICRP on Fruits — Second Position (2024–25)',
      mr: 'भाकृअनुप-अखिल भारतीय फळ समन्वित संशोधन प्रकल्प — द्वितीय क्रमांक (२०२४-२५)',
    },
    issuer: {
      en: 'ICAR-AICRP on Fruits (Presented at GBPUAT Pantnagar, Feb 2026)',
      mr: 'भारतीय कृषि अनुसंधान परिषद (पंतनगर, फेब्रुवारी २०२६)',
    },
    details: {
      en: 'Conferred on Rahuri (MPKV) Centre for excellent performance in fruit crop research during the XIII Group Discussion (09–12 February 2026).',
      mr: 'फळपिकांमधील उत्कृष्ट संशोधन कामगिरीबद्दल राहुरी (म.फु.कृ.वि.) केंद्रास १३ व्या राष्ट्रीय गट चर्चेत गौरविण्यात आले.',
    },
  },
  {
    id: 'aicrp-veg-2026',
    fileName: 'AICRP on Vegetable Crops 2025-26.jpg',
    src: buildSrc('AICRP on Vegetable Crops 2025-26.jpg'),
    isPortrait: false,
    year: '2026',
    title: {
      en: 'Best AICRP (Vegetable Crops) Centre Award — 2025',
      mr: 'सर्वोत्कृष्ट भाजीपाला समन्वित संशोधन केंद्र पुरस्कार — २०२५',
    },
    issuer: {
      en: 'ICAR-IIVR, Varanasi (44th Annual Group Meeting)',
      mr: 'भाकृअनुप-भारतीय भाजीपाला संशोधन संस्था, वाराणसी',
    },
    details: {
      en: 'Conferred on Mahatma Phule Krishi Vidyapeeth, Rahuri on 20 February 2026 for outstanding vegetable crop research and varietal performance.',
      mr: 'भाजीपाला पिकांतील उत्कृष्ट संशोधनाबद्दल २० फेब्रुवारी २०२६ रोजी महात्मा फुले कृषि विद्यापीठ, राहुरीस प्रदान.',
    },
  },
  {
    id: 'aicrp-niger-2026',
    fileName: 'AICRP on Niger 2025-26.jpg',
    src: buildSrc('AICRP on Niger 2025-26.jpg'),
    isPortrait: false,
    year: '2026',
    title: {
      en: 'Best AICRP (Niger) Centre Award — 2025–26 (Igatpuri)',
      mr: 'सर्वोत्कृष्ट कारळा (Niger) संशोधन केंद्र पुरस्कार — २०२५-२६ (इगतपुरी)',
    },
    issuer: {
      en: 'ICAR-IIOR, Hyderabad & AICRP Sesame & Niger PC Unit, Jabalpur',
      mr: 'भाकृअनुप-भारतीय तेलबिया संशोधन संस्था, हैदराबाद व जबलपूर',
    },
    details: {
      en: 'Awarded on 20 May 2026 to AICRP-Sesame & Niger Centre, NARP Western Ghat Zone (MPKV), Igatpuri for contributions during 2023–24 to 2025–26.',
      mr: '२०२३-२४ ते २०२५-२६ या कालावधीतील कारळा पिकातील उल्लेखनीय संशोधनाबद्दल इगतपुरी केंद्राचा २० मे २०२६ रोजी सन्मान.',
    },
  },
  {
    id: 'ppvfra-silver-2026',
    fileName: 'PPV FRA Certificate 2026.jpg',
    src: buildSrc('PPV FRA Certificate 2026.jpg'),
    isPortrait: true,
    year: '2026',
    title: {
      en: 'PPVFR Act Silver Jubilee Felicitation — Highest SAU Registrations',
      mr: 'पीपीव्ही-एफआर कायदा रौप्य महोत्सवी सन्मान — सर्वाधिक वाण नोंदणी',
    },
    issuer: {
      en: 'Protection of Plant Varieties and Farmers’ Rights Authority, New Delhi',
      mr: 'पीक वाण संरक्षण व शेतकरी हक्क प्राधिकरण, नवी दिल्ली',
    },
    details: {
      en: 'Felicitates MPKV Rahuri for registering the highest number of plant varieties among State Agricultural Universities across India over 25 years.',
      mr: 'मागील २५ वर्षांत देशातील सर्व राज्य कृषी विद्यापीठांमध्ये सर्वाधिक पीक वाणांची नोंदणी केल्याबद्दल म.फु.कृ.वि. राहुरीचा विशेष गौरव.',
    },
  },
  {
    id: 'aicrp-pearlmillet-2025',
    fileName: 'AICRP on Pearlmillet received ICAR-AICRP ‘Best Performing Center- 2024-25’.jpg',
    src: buildSrc('AICRP on Pearlmillet received ICAR-AICRP ‘Best Performing Center- 2024-25’.jpg'),
    isPortrait: false,
    year: '2025',
    title: {
      en: 'Best Performing AICRP Centre on Pearl Millet (Dhule)',
      mr: 'सर्वोत्कृष्ट बाजरी समन्वित संशोधन केंद्र पुरस्कार — धुळे',
    },
    issuer: {
      en: 'ICAR-AICRP on Pearl Millet, Mandor, Jodhpur (IIMR Hyderabad)',
      mr: 'भाकृअनुप-अखिल भारतीय बाजरी संशोधन प्रकल्प, जोधपूर',
    },
    details: {
      en: 'Presented during the Combined Annual Group Meetings (28–30 May 2025, IIMR Hyderabad) to MPKV AICRP Centre on Pearl Millet, Dhule.',
      mr: '२८-३० मे २०२५ रोजी हैदराबाद येथे म.फु.कृ.वि. धुळे बाजरी केंद्रास सर्वोत्कृष्ट केंद्र म्हणून सन्मानित.',
    },
  },
  {
    id: 'dsta-padegaon-2024',
    fileName: '‘Technical Excellence Award- 2024’ of DSTA, Pune to CSRS, Padegaon  2024.jpg',
    src: buildSrc('‘Technical Excellence Award- 2024’ of DSTA, Pune to CSRS, Padegaon  2024.jpg'),
    isPortrait: false,
    year: '2024',
    title: {
      en: 'Technical Excellence Award 2024 — CSRS Padegaon',
      mr: 'तांत्रिक उत्कृष्टता पुरस्कार २०२४ — मध्यवर्ती ऊस संशोधन केंद्र, पाडेगाव',
    },
    issuer: {
      en: 'Deccan Sugar Technologists’ Association (DSTA), Pune',
      mr: 'डेक्कन शुगर टेक्नॉलॉजिस्ट्स असोसिएशन (DSTA), पुणे',
    },
    details: {
      en: 'Awarded to Central Sugarcane Research Station (CSRS), Padegaon (MPKV) for pioneering sugarcane varieties and sugar technology advancement.',
      mr: 'ऊस पीक सुधारणा व साखर तंत्रज्ञानातील भरीव योगदानाबद्दल मध्यवर्ती ऊस संशोधन केंद्र, पाडेगावला प्रदान.',
    },
  },
  {
    id: 'aicrp-safflower-2023',
    fileName: 'Certificate of Excellence was awarded to All India Co-ordinate Research Projects on Safflower for Best Performing Centre on 05.09.2023 by Indian Institute of Oil Seed.jpg',
    src: buildSrc('Certificate of Excellence was awarded to All India Co-ordinate Research Projects on Safflower for Best Performing Centre on 05.09.2023 by Indian Institute of Oil Seed.jpg'),
    isPortrait: false,
    year: '2023',
    title: {
      en: 'Best AICRP on Oilseeds Centre — Solapur Safflower (QRT)',
      mr: 'सर्वोत्कृष्ट करडई तेलबिया संशोधन केंद्र — सोलापूर (उत्कृष्टता प्रमाणपत्र)',
    },
    issuer: {
      en: 'ICAR-Indian Institute of Oilseeds Research (IIOR), Hyderabad',
      mr: 'भाकृअनुप-भारतीय तेलबिया संशोधन संस्था, हैदराबाद',
    },
    details: {
      en: 'Awarded on 5 September 2023 to AICRP (Safflower) Centre, MPKV Solapur by ICAR QRT for exemplary five-year review work (2017–2021).',
      mr: '२०१७-२०२१ या पंचवार्षिक पुनरावलोकनातील सर्वोत्तम कामगिरीबद्दल ५ सप्टेंबर २०२३ रोजी सोलापूर केंद्राचा सन्मान.',
    },
  },
  {
    id: 'aicrp-pulses-2023',
    fileName: '‘Best Centre Award’ was awarded to AICRP on Rabi Pulses, MPKV, Rahuri for Outstanding Contribution in Development of High Yielding Varieties of Chickpea by ICAR- IIPR.jpg',
    src: buildSrc('‘Best Centre Award’ was awarded to AICRP on Rabi Pulses, MPKV, Rahuri for Outstanding Contribution in Development of High Yielding Varieties of Chickpea by ICAR- IIPR.jpg'),
    isPortrait: false,
    year: '2023',
    title: {
      en: 'Best Centre Award 2023 — AICRP on Rabi Pulses (Chickpea)',
      mr: 'सर्वोत्कृष्ट केंद्र पुरस्कार २०२३ — हरभरा व रब्बी कडधान्ये प्रकल्प',
    },
    issuer: {
      en: 'ICAR-Indian Institute of Pulses Research (IIPR), Kanpur',
      mr: 'भाकृअनुप-भारतीय कडधान्य संशोधन संस्था, कानपूर',
    },
    details: {
      en: 'Presented at the 28th Annual Rabi Group Meet (1–3 September 2023) recognizing high-yielding chickpea varietal development.',
      mr: 'अधिक उत्पादन देणाऱ्या हरभरा वाणांच्या विकासातील उत्कृष्ट योगदानाबद्दल १-३ सप्टेंबर २०२३ रोजी प्रदान.',
    },
  },
  {
    id: 'nhb-nursery-2022',
    fileName: 'Horticulture Nursary Accreditation 2022-24.jpg',
    src: buildSrc('Horticulture Nursary Accreditation 2022-24.jpg'),
    isPortrait: true,
    year: '2022',
    title: {
      en: 'NHB Certificate of Accreditation — ZARS Ganeshkhind, Pune',
      mr: 'राष्ट्रीय फलोत्पादन मंडळ रोपवाटिका अधिस्वीकृती (२०२२-२४) — गणेशखिंड, पुणे',
    },
    issuer: {
      en: 'National Horticulture Board (NHB), Ministry of Agriculture, Govt. of India',
      mr: 'राष्ट्रीय फलोत्पादन मंडळ, भारत सरकार',
    },
    details: {
      en: 'Star rating accreditation issued on 01 July 2022 (Cert. No. NURMH00113, valid through 28.06.2024) for certified Mango, Guava, Pomegranate, Lime & Custard Apple grafts.',
      mr: 'आंबा, पेरू, डाळिंब, कागदी लिंबू व सीताफळ कलमांच्या गुणवत्तापूर्ण उत्पादनासाठी गणेशखिंड विभागीय संशोधन केंद्रास स्टार मानांकन प्रमाणपत्र.',
    },
  },
  {
    id: 'seed-production-2022',
    fileName: 'Best Performing centre Seed 2022.jpg',
    src: buildSrc('Best Performing centre Seed 2022.jpg'),
    isPortrait: true,
    year: '2022',
    title: {
      en: 'Certificate of Excellence — Quality Seed Production (SAU Category)',
      mr: 'उत्कृष्टता प्रमाणपत्र — गुणवत्तापूर्ण बियाणे उत्पादन (२०२१-२२)',
    },
    issuer: {
      en: 'ICAR-Indian Institute of Seed Science (IISS), Mau',
      mr: 'भाकृअनुप-भारतीय बियाणे विज्ञान संस्था, मऊ',
    },
    details: {
      en: 'Presented to MPKV Rahuri during the 37th Annual Group Meeting of AICRP on Seed (Crops), 12–13 May 2022 for top SAU performance.',
      mr: '१२-१३ मे २०२२ रोजी ३७ व्या राष्ट्रीय बियाणे प्रकल्प बैठकीत म.फु.कृ.वि. राहुरीला गुणवत्तापूर्ण बियाणे उत्पादनाबद्दल गौरविण्यात आले.',
    },
  },
  {
    id: 'bajra-dhule-2021',
    fileName: 'Bajra Research Scheme, Dhule received the Best ICAR Center Award for 2020-21.jpg',
    src: buildSrc('Bajra Research Scheme, Dhule received the Best ICAR Center Award for 2020-21.jpg'),
    isPortrait: false,
    year: '2021',
    title: {
      en: 'Best Performing ICAR-AICRP on Pearl Millet Centre (2020–21)',
      mr: 'सर्वोत्कृष्ट बाजरी संशोधन केंद्र पुरस्कार (२०२०-२१) — धुळे',
    },
    issuer: {
      en: 'ICAR-All India Coordinated Research Project on Pearl Millet, Jodhpur',
      mr: 'भाकृअनुप-अखिल भारतीय बाजरी संशोधन प्रकल्प, जोधपूर',
    },
    details: {
      en: 'Certificate of Appreciation presented on 23 March 2021 to ICAR-AICRP on Pearl Millet, Dhule (MPKV) for exemplary 2020–21 performance.',
      mr: '२३ मार्च २०२१ रोजी धुळे बाजरी संशोधन केंद्रास २०२०-२१ मधील सर्वोत्तम कामगिरीबद्दल प्रशस्तीपत्र प्रदान.',
    },
  },
  {
    id: 'azf-rahuri-2021',
    fileName: 'AICRP on Arid Zone Fruits, MPKV, Rahuri has awarded as “Best Centre Award for the year 2020” for the significant contribution in arid zone fruits 26-28th February 202.jpg',
    src: buildSrc('AICRP on Arid Zone Fruits, MPKV, Rahuri has awarded as “Best Centre Award for the year 2020” for the significant contribution in arid zone fruits 26-28th February 202.jpg'),
    isPortrait: false,
    year: '2021',
    title: {
      en: 'Best Centre Award 2020 — AICRP on Arid Zone Fruits, Rahuri',
      mr: 'श्रेष्ठ केन्द्र पुरस्कार २०२० — शुष्क क्षेत्रीय फल प्रकल्प, राहुरी',
    },
    issuer: {
      en: 'ICAR-Central Institute for Arid Horticulture (CIAH), Bikaner',
      mr: 'भाकृअनुप-केंद्रीय शुष्क फलोत्पादन संस्था, बिकानेर',
    },
    details: {
      en: 'Dated 28 February 2021 recognizing ICAR-AICRP on Arid Zone Fruits Centre, MPKV Rahuri for significant arid fruit research.',
      mr: '२८ फेब्रुवारी २०२१ रोजी शुष्क क्षेत्रीय फळांवरील उत्कृष्ट संशोधनाबद्दल राहुरी केंद्रास श्रेष्ठ केंद्र पुरस्कार प्रदान.',
    },
  },
  {
    id: 'aicrp-bajra-general',
    fileName: 'AICRP on Bajra.jpg',
    src: buildSrc('AICRP on Bajra.jpg'),
    isPortrait: false,
    year: '2025',
    title: {
      en: 'ICAR-AICRP on Pearl Millet — Best Performing Centre (Dhule)',
      mr: 'भाकृअनुप बाजरी प्रकल्प — सर्वोत्कृष्ट कार्यक्षम केंद्र (धुळे)',
    },
    issuer: {
      en: 'ICAR-AICRP on Pearl Millet, Mandor, Jodhpur',
      mr: 'भाकृअनुप-बाजरी समन्वित संशोधन प्रकल्प, जोधपूर',
    },
    details: {
      en: 'Conferred on Mahatma Phule Krishi Vidyapeeth, Dhule Centre during the Combined Annual Group Meetings at ICAR-IIMR Hyderabad.',
      mr: 'हैदराबाद येथील वार्षिक बैठकीत म.फु.कृ.वि. धुळे केंद्रास बाजरी संशोधनातील कामगिरीसाठी सन्मानित.',
    },
  },
  {
    id: 'icrisat-asia-2017',
    fileName: 'ICRISAT 2017.jpg',
    src: buildSrc('ICRISAT 2017.jpg'),
    isPortrait: false,
    year: '2017',
    title: {
      en: 'ICRISAT Outstanding Partnership Award – Asia (2017)',
      mr: 'इक्रिसॅट उत्कृष्ट भागीदारी पुरस्कार – आशिया (२०१७)',
    },
    issuer: {
      en: 'International Crops Research Institute for the Semi-Arid Tropics (ICRISAT)',
      mr: 'आंतरराष्ट्रीय अर्ध-शुष्क उष्णकटिबंधीय पीक संशोधन संस्था (ICRISAT)',
    },
    details: {
      en: 'Presented on 11 December 2017 honoring Dr. H.T. Patil (MPKV) and consortium partners for pearl millet biofortification research in India.',
      mr: '११ डिसेंबर २०१७ रोजी बाजरी जैवसंपृक्तीकरण (Biofortification) संशोधनातील भागीदारीबद्दल डॉ. एच. टी. पाटील (म.फु.कृ.वि.) व सहकारी संस्थांचा गौरव.',
    },
  },
  {
    id: 'aicrp-forage-2017',
    fileName: 'AICRP on Forager Crops received ‘Best Research Centre’ award from ICAR on 2017.jpg',
    src: buildSrc('AICRP on Forager Crops received ‘Best Research Centre’ award from ICAR on 2017.jpg'),
    isPortrait: false,
    year: '2017',
    title: {
      en: 'Certificate of Appreciation — AICRP on Forage Crops (Rabi 2017)',
      mr: 'प्रशस्तीपत्र — चारा पिके समन्वित संशोधन प्रकल्प (रब्बी २०१७)',
    },
    issuer: {
      en: 'AICRP on Forage Crops and Utilization (ICAR, New Delhi)',
      mr: 'भाकृअनुप-अखिल भारतीय चारा पिके संशोधन प्रकल्प, नवी दिल्ली',
    },
    details: {
      en: 'Awarded to MPKV Rahuri Centre team (Dr. A.H. Sonone, Dr. A.B. Tambe, Dr. S.V. Damame & Dr. B.T. Sinare) for Forage Resource Development.',
      mr: 'चारा पीक संसाधन विकासातील उत्कृष्ट कार्याबद्दल राहुरी केंद्रातील शास्त्रज्ञांच्या चमूला प्रदान.',
    },
  },
  {
    id: 'ppvfra-appreciation',
    fileName: '‘Certificate of Appreciation’ from Protection of Plant Varieties and Farmers’ Rights Authority, Minister of Agriculture and Farmers’ Welfare, Got. of India, New Delhi.jpg',
    src: buildSrc('‘Certificate of Appreciation’ from Protection of Plant Varieties and Farmers’ Rights Authority, Minister of Agriculture and Farmers’ Welfare, Got. of India, New Delhi.jpg'),
    isPortrait: false,
    year: '2016',
    title: {
      en: 'PPVFRA Certificate of Appreciation — Plant Variety Registration',
      mr: 'पीपीव्ही-एफआरए प्रशस्तीपत्र — पीक वाण नोंदणी उपक्रम',
    },
    issuer: {
      en: 'Protection of Plant Varieties & Farmers’ Rights Authority, New Delhi',
      mr: 'पीक वाण संरक्षण व शेतकरी हक्क प्राधिकरण, भारत सरकार',
    },
    details: {
      en: 'Recognizes MPKV Rahuri’s sustained initiative in registering agricultural crop varieties with PPVFRA to strengthen national seed heritage.',
      mr: 'पीक वाणांच्या राष्ट्रीय नोंदणीत म.फु.कृ.वि. राहुरीने घेतलेल्या पुढाकाराबद्दल भारत सरकारकडून विशेष प्रशस्तीपत्र.',
    },
  },
  {
    id: 'ppvfra-ceremony-2016',
    fileName: 'PPVFRA 2016 PPV & FRA, New Delhi awarded MPKV, Rahuri for Highest registration of crop varieties at PPV & FRA.jpg',
    src: buildSrc('PPVFRA 2016 PPV & FRA, New Delhi awarded MPKV, Rahuri for Highest registration of crop varieties at PPV & FRA.jpg'),
    isPortrait: false,
    year: '2016',
    title: {
      en: 'PPVFRA National Award Presentation (Prof. M.S. Swaminathan)',
      mr: 'पीपीव्ही-एफआरए राष्ट्रीय सन्मान वितरण (प्रा. एम. एस. स्वामिनाथन)',
    },
    issuer: {
      en: 'Protection of Plant Varieties & Farmers’ Rights Authority, New Delhi',
      mr: 'पीक वाण संरक्षण व शेतकरी हक्क प्राधिकरण, नवी दिल्ली',
    },
    details: {
      en: 'MPKV Rahuri receiving the National PPVFRA Award plaque for highest crop variety registrations in the presence of Prof. M.S. Swaminathan.',
      mr: 'भारतातील हरितक्रांतीचे जनक प्रा. एम. एस. स्वामिनाथन यांच्या प्रमुख उपस्थितीत म.फु.कृ.वि. राहुरीला सर्वोच्च वाण नोंदणी सन्मान प्रदान.',
    },
  },
  {
    id: 'iipr-chickpea-2006',
    fileName: 'Best Centre Performance Award Pulse Project -2006.jpg',
    src: buildSrc('Best Centre Performance Award Pulse Project -2006.jpg'),
    isPortrait: false,
    year: '2006',
    title: {
      en: 'Best Centre Performance Award — 2006 (Chickpea Team)',
      mr: 'सर्वोत्कृष्ट केंद्र कार्यक्षमता पुरस्कार — २००६ (हरभरा संशोधन गट)',
    },
    issuer: {
      en: 'Indian Institute of Pulses Research (IIPR), Kanpur',
      mr: 'भारतीय कडधान्य संशोधन संस्था, कानपूर',
    },
    details: {
      en: 'Certificate of Appreciation presented to the Chickpea Team of MPKV Rahuri for significant contributions to chickpea improvement.',
      mr: 'हरभरा पीक सुधारणेतील उल्लेखनीय संशोधनाबद्दल म.फु.कृ.वि. राहुरीच्या हरभरा चमूला सन्मानपत्र.',
    },
  },
  {
    id: 'cgiar-baudouin-2002',
    fileName: 'CGIAR’s King Baudouin Award 2002 &.jpg',
    src: buildSrc('CGIAR’s King Baudouin Award 2002 &.jpg'),
    isPortrait: false,
    year: '2002',
    title: {
      en: 'CGIAR King Baudouin & ICRISAT Doreen Mashler Award — 2002',
      mr: 'सीजीआयएआर किंग बौडोइन व इक्रिसॅट डोरीन माश्लर पुरस्कार — २००२',
    },
    issuer: {
      en: 'ICRISAT & CGIAR (Presented 16 January 2003)',
      mr: 'इक्रिसॅट (ICRISAT) व सीजीआयएआर (CGIAR)',
    },
    details: {
      en: 'Honors The Chickpea Team of Mahatma Phule Krishi Vidyapeeth, Rahuri for globally acclaimed chickpea improvement research.',
      mr: 'जागतिक स्तरावर गौरविलेल्या हरभरा सुधारणा संशोधनाबद्दल म.फु.कृ.वि. राहुरीच्या हरभरा संशोधन चमूचा आंतरराष्ट्रीय सन्मान.',
    },
  },
];
