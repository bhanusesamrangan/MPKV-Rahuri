export type PatentCategoryId =
  | 'fruit-beverage'
  | 'dairy'
  | 'machinery-ai'
  | 'bakery-nutrition';

export interface PatentRecord {
  id: number;
  patentNo: string;
  applicationNo: string;
  slNo: string;
  dateOfFiling: string;
  dateOfGrant: string;
  grantYear: string;
  period: string;
  periodMr: string;
  patentee: string;
  inventors?: string[];
  certificateImage: string;
  category: PatentCategoryId;
  categoryEn: string;
  categoryMr: string;
  nameOfPatent: string;
  nameMr: string;
  descEn: string;
  descMr: string;
}

export const PATENT_CATEGORIES: {
  id: 'all' | PatentCategoryId;
  labelEn: string;
  labelMr: string;
}[] = [
  { id: 'all', labelEn: 'All 13 Patents', labelMr: 'सर्व १३ पेटंट्स' },
  { id: 'fruit-beverage', labelEn: 'Fruit & Beverages', labelMr: 'फळ व पेय तंत्रज्ञान' },
  { id: 'dairy', labelEn: 'Dairy Technology', labelMr: 'दुग्ध प्रक्रिया' },
  { id: 'machinery-ai', labelEn: 'Machinery & AI Sensors', labelMr: 'अवजारे व एआय सेन्सर्स' },
  { id: 'bakery-nutrition', labelEn: 'Bakery & Nutri-Cereals', labelMr: 'बेकरी व पौष्टिक तृणधान्ये' }
];

export const REGISTERED_PATENTS: PatentRecord[] = [
  {
    id: 1,
    patentNo: '600323',
    applicationNo: '201921012980',
    slNo: '022158422',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '24/08/2026',
    grantYear: '2026',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri',
    certificateImage: '/media/images/patents/cert_13.jpg',
    category: 'fruit-beverage',
    categoryEn: 'Agro-Processing & Fruit Technology',
    categoryMr: 'कृषी प्रक्रिया व फळ तंत्रज्ञान',
    nameOfPatent: 'A Method of Production and Storage of Tamarind Fruit Pulp',
    nameMr: 'चिंचेचा गर तयार करणे व सुरक्षित साठवणूक करण्याची प्रमाणित पद्धत',
    descEn:
      'Standardized processing and stabilized storage of natural tamarind pulp preserving colour, acidity, and shelf stability for commercial agro-processing.',
    descMr:
      'नैसर्गिक चिंचेच्या गराची गुणवत्ता व चव टिकवून ठेवणारी शास्त्रीय साठवणूक प्रक्रिया, व्यावसायिक अन्न प्रक्रिया उद्योगासाठी उपयुक्त.'
  },
  {
    id: 2,
    patentNo: '592064',
    applicationNo: '202221041744',
    slNo: '022156811',
    dateOfFiling: '21/07/2022',
    dateOfGrant: '12/06/2026',
    grantYear: '2026',
    period: '20 Years w.e.f. 21/07/2022',
    periodMr: '२० वर्षे (२१/०७/२०२२ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth (MPKV)',
    inventors: [
      'Shri. Sunil Bhagavan Chavan',
      'Dr. Dnyaneshwar Devrao Patange',
      'Dr. Shailendra Shankarrao Kamble',
      'Mrs. Chandarani Vilas Memane',
      'Shri. Sushant Dhananjay Chougule',
      'Shr. Shital Appasaheb Patil'
    ],
    certificateImage: '/media/images/patents/cert_12.jpg',
    category: 'dairy',
    categoryEn: 'Dairy Processing & Confectionery',
    categoryMr: 'दुग्ध प्रक्रिया व मिष्टान्न तंत्रज्ञान',
    nameOfPatent: 'Shrikhand Based Confectionary and Process for Preparation Thereof',
    nameMr: 'श्रीखंड आधारित मिष्टान्न (कन्फेक्शनरी) व त्याच्या निर्मितीची प्रक्रिया',
    descEn:
      'Chakka-based value-added dairy confectionery formulation with improved textural consistency and extended retail shelf life.',
    descMr:
      'पारंपरिक श्रीखंडाच्या चवीसह दीर्घकाळ टिकणारी दुग्धजन्य मिठाई तयार करण्याचे शास्त्रशुद्ध तंत्रज्ञान.'
  },
  {
    id: 3,
    patentNo: '588577',
    applicationNo: '201921012983',
    slNo: '022156078',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '07/05/2026',
    grantYear: '2026',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
    certificateImage: '/media/images/patents/cert_11.jpg',
    category: 'fruit-beverage',
    categoryEn: 'Horticultural Beverage Formulation',
    categoryMr: 'फलोत्पादन पेय तंत्रज्ञान',
    nameOfPatent: 'Ready to Serve Beverage of Aonla (Indian Gooseberry) Fruit and a Method of Production Thereof',
    nameMr: 'आवळा फळापासून तयार केलेले पेय (RTS) आणि त्याच्या उत्पादनाची पद्धत',
    descEn:
      'Clarified ready-to-serve Indian Gooseberry beverage process retaining natural Vitamin C and antioxidants while reducing astringency.',
    descMr:
      'आवळ्यातील क-जीवनसत्त्व (Vitamin C) व नैसर्गिक पोषक घटक सुरक्षित ठेवून चवदार व पाचक पेय (RTS) तयार करण्याची अधिकृत पद्धत.'
  },
  {
    id: 4,
    patentNo: '587239',
    applicationNo: '201921012986',
    slNo: '022155795',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '20/04/2026',
    grantYear: '2026',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri',
    certificateImage: '/media/images/patents/cert_10.jpg',
    category: 'fruit-beverage',
    categoryEn: 'Agro-Beverage Formulation',
    categoryMr: 'कृषी पेय निर्मिती तंत्रज्ञान',
    nameOfPatent: 'Tamarind Ready to Serve Beverage and Method of Production Thereof',
    nameMr: 'चिंचेचे रेडी टू सर्व्ह (RTS) पेय आणि त्याच्या निर्मितीची शास्त्रोक्त पद्धत',
    descEn:
      'Balanced tamarind ready-to-serve beverage formulation harmonizing natural sugars, minerals, and tartaric acidity for commercial bottling.',
    descMr:
      'चिंचेचा आंबटपणा संतुलित करून नैसर्गिक खनिजे व पोटॅशियमयुक्त आरोग्यदायी पेय तयार करण्याचे तंत्रज्ञान.'
  },
  {
    id: 5,
    patentNo: '584153',
    applicationNo: '201921012982',
    slNo: '022155123',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '20/03/2026',
    grantYear: '2026',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
    certificateImage: '/media/images/patents/cert_07.jpg',
    category: 'fruit-beverage',
    categoryEn: 'Horticultural Post-Harvest',
    categoryMr: 'फलोत्पादन काढणीपश्चात तंत्रज्ञान',
    nameOfPatent: 'A Method of Production and Storage of Indian Gooseberry (Aonla) Fruit Pulp',
    nameMr: 'आवळा फळाचा गर काढणे व दीर्घकाळ साठवणूक करण्याची पद्धती',
    descEn:
      'Post-harvest de-pulping and hygienic preservation technique keeping aonla polyphenol potency intact across storage cycles.',
    descMr:
      'आवळा गराची गुणवत्ता न घसरता दीर्घकाळ सुरक्षित साठवणूक करण्याचे तंत्रज्ञान.'
  },
  {
    id: 6,
    patentNo: '584146',
    applicationNo: '201921012992',
    slNo: '022155122',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '20/03/2026',
    grantYear: '2026',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri',
    certificateImage: '/media/images/patents/cert_08.jpg',
    category: 'bakery-nutrition',
    categoryEn: 'Nutri-Cereals / Bakery Technology',
    categoryMr: 'पोषक भरडधान्य बेकरी तंत्रज्ञान',
    nameOfPatent: 'Phule Finger Millet Biscuit and Process for Preparation Thereof',
    nameMr: "'फुले' नाचणी (रागी) बिस्किटे व त्याच्या निर्मितीची शास्त्रशुद्ध प्रक्रिया",
    descEn:
      'Calcium- and fiber-enriched finger millet biscuit formulation engineered for crispness, nutrition, and ambient shelf stability.',
    descMr:
      'नाचणीमधील नैसर्गिक कॅल्शियम व तंतुमय घटक टिकवून ठेवणारी पौष्टिक बिस्किटांची उत्पादन प्रक्रिया.'
  },
  {
    id: 7,
    patentNo: '583258',
    applicationNo: '201921012997',
    slNo: '022154936',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '13/03/2026',
    grantYear: '2026',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri',
    certificateImage: '/media/images/patents/cert_06.jpg',
    category: 'fruit-beverage',
    categoryEn: 'Food Engineering Machinery',
    categoryMr: 'अन्न प्रक्रिया यांत्रिकीकरण',
    nameOfPatent: 'An Apparatus and a Method for Extraction of Custard Apple Pulp Flakes',
    nameMr: 'सीताफळाच्या गरापासून चकत्या (फ्लेक्स) वेगळे करण्याचे उपकरण व पद्धत',
    descEn:
      'Mechanized extraction apparatus separating custard apple pulp flakes cleanly without crushing seeds or triggering browning.',
    descMr:
      'बिया न फोडता सीताफळाचा गर व चकत्या वेगळ्या करणारे पेटंट यंत्र व प्रक्रिया, आइस्क्रीम व दुग्ध उद्योगासाठी उपयुक्त.'
  },
  {
    id: 8,
    patentNo: '579461',
    applicationNo: '202221059916',
    slNo: '022154041',
    dateOfFiling: '20/10/2022',
    dateOfGrant: '30/01/2026',
    grantYear: '2026',
    period: '20 Years w.e.f. 20/10/2022',
    periodMr: '२० वर्षे (२०/१०/२०२२ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
    certificateImage: '/media/images/patents/cert_09.jpg',
    category: 'machinery-ai',
    categoryEn: 'AI Sensors & Precision Robotics',
    categoryMr: 'कृत्रिम बुद्धिमत्ता व सेन्सर रोबोटिक्स',
    nameOfPatent: 'Plant Detection Module for Orchard Crops',
    nameMr: 'फळबागांमधील झाडे अचूक ओळखण्यासाठी सेन्सर आधारित मॉड्यूल',
    descEn:
      'Precision orchard-canopy detection module enabling targeted spraying only when tree foliage is present, reducing agro-chemical drift.',
    descMr:
      'फळबागेतील झाडांचा विस्तार अचूक ओळखून फक्त झाडावरच फवारणी करणारी प्रणाली.'
  },
  {
    id: 9,
    patentNo: '562565',
    applicationNo: '201921012987',
    slNo: '022149957',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '14/03/2025',
    grantYear: '2025',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
    inventors: [
      'Dr. Vikram Kad',
      'Mr. Prasad Babagosavi',
      'Miss. Harshda Gramopadhye',
      'Mr. Shubham Gaikwad'
    ],
    certificateImage: '/media/images/patents/cert_05.jpg',
    category: 'fruit-beverage',
    categoryEn: 'Crop Residue Valorization / Beverage',
    categoryMr: 'कृषी अवशेष मूल्यवर्धन व पेय निर्मिती',
    nameOfPatent: 'Method of Production of Ready to Serve Beverage from Banana Pseudo Stem Extract',
    nameMr: 'केळीच्या खोडातील (स्यूडो स्टेम) अर्कापासून रेडी टू सर्व्ह पेय बनवण्याचे तंत्रज्ञान',
    descEn:
      'Valorization of post-harvest banana pseudo-stem extract into a mineral-rich functional ready-to-serve beverage.',
    descMr:
      'केळीच्या खोडातील अर्कापासून खनिजांनी समृद्ध आरोग्यदायी पेय तयार करण्याचे शाश्वत तंत्रज्ञान.'
  },
  {
    id: 10,
    patentNo: '520099',
    applicationNo: '201921012985',
    slNo: '022140584',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '05/03/2024',
    grantYear: '2024',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri',
    inventors: ['Dr. Prashant Shankar Bodke'],
    certificateImage: '/media/images/patents/cert_04.jpg',
    category: 'machinery-ai',
    categoryEn: 'Farm Machinery & Paddy Mechanization',
    categoryMr: 'शेती अवजारे व भातशेती यांत्रिकीकरण',
    nameOfPatent: 'Phule PVC Paddy Transplanting Marker',
    nameMr: "'फुले' पीव्हीसी भात पुनर्लागवड मार्कर यंत्र",
    descEn:
      'Lightweight manually operated PVC grid marker creating uniform square geometry for paddy transplanting.',
    descMr:
      'भात खाचरांमध्ये चारसूत्री व एसआरआय पद्धतीनुसार अचूक अंतरावर ओळी आखणारे वजनाने हलके पीव्हीसी मार्कर यंत्र.'
  },
  {
    id: 11,
    patentNo: '390645',
    applicationNo: '201921012981',
    slNo: '022117005',
    dateOfFiling: '31/03/2019',
    dateOfGrant: '28/02/2022',
    grantYear: '2022',
    period: '20 Years w.e.f. 31/03/2019',
    periodMr: '२० वर्षे (३१/०३/२०१९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth, (MPKV), Rahuri',
    certificateImage: '/media/images/patents/cert_03.jpg',
    category: 'bakery-nutrition',
    categoryEn: 'Food Science & Bakery Formulation',
    categoryMr: 'अन्न विज्ञान व बेकरी तंत्रज्ञान',
    nameOfPatent: 'A Process for Preparation of Cookies',
    nameMr: 'पौष्टिक कुकीज (बिस्किटे) तयार करण्याची प्रमाणित प्रक्रिया',
    descEn:
      'Standardized composite flour baking process delivering nutritious cookies with consistent texture and storage life.',
    descMr:
      'तृणधान्ये व कडधान्यांच्या मिश्रणातून संतुलित पोषण देणाऱ्या आणि दीर्घकाळ टिकणाऱ्या कुकीज तयार करण्याचे शास्त्रोक्त तंत्रज्ञान.'
  },
  {
    id: 12,
    patentNo: '277283',
    applicationNo: '2693/MUM/2011',
    slNo: '022 10533',
    dateOfFiling: '23/09/2011',
    dateOfGrant: '17/11/2016',
    grantYear: '2016',
    period: '20 Years w.e.f. 23/09/2011',
    periodMr: '२० वर्षे (२३/०९/२०११ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth, Rahuri',
    certificateImage: '/media/images/patents/cert_02.jpg',
    category: 'dairy',
    categoryEn: 'Dairy Byproduct Valorization',
    categoryMr: 'दुग्ध उप-उत्पादने मूल्यवर्धन',
    nameOfPatent: 'Whey Utilization in Preparation of Alcoholic Beverage',
    nameMr: 'दुग्धजन्य व्हे घटकांचा अल्कोहोलिक पेय निर्मितीमध्ये उपयोग',
    descEn:
      'Biotechnological fermentation of dairy whey permeate into fermented beverage, converting byproduct streams into value.',
    descMr:
      'पनीर व चीज निर्मितीनंतर उरणाऱ्या पाण्याचा (व्हे) विनियोग करून पेय तयार करण्याचे पर्यावरणपूरक तंत्रज्ञान.'
  },
  {
    id: 13,
    patentNo: '271417',
    applicationNo: '1796/MUM/2009',
    slNo: '022 11124',
    dateOfFiling: '05/08/2009',
    dateOfGrant: '19/02/2016',
    grantYear: '2016',
    period: '20 Years w.e.f. 05/08/2009',
    periodMr: '२० वर्षे (०५/०८/२००९ पासून)',
    patentee: 'Mahatma Phule Krishi Vidyapeeth Rahuri',
    certificateImage: '/media/images/patents/cert_01.jpg',
    category: 'dairy',
    categoryEn: 'Dairy Emulsion & Low-Fat Spread',
    categoryMr: 'दुग्ध प्रक्रिया व कमी चरबीयुक्त स्प्रेड',
    nameOfPatent: 'A Process for Preparation of Low-Fat Spread in the Form of Water in Oil Type Emulsion',
    nameMr: 'कमी चरबीयुक्त स्प्रेड (वॉटर इन ऑइल इमल्शन) तयार करण्याची प्रक्रिया',
    descEn:
      'Thermally stable low-fat dairy spread formulated as a water-in-oil emulsion offering reduced calories and smooth spreadability.',
    descMr:
      'लोण्यासारखी चव असणारे परंतु कमी चरबीयुक्त आरोग्यदायी टेबल स्प्रेड तयार करण्याचे पेटंट तंत्रज्ञान.'
  }
];
