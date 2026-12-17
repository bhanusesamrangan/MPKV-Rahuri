export type SearchCategory =
  | 'all'
  | 'pages'
  | 'academics'
  | 'research'
  | 'extension'
  | 'notices'
  | 'farmer'
  | 'facilities'
  | 'governance'
  | 'services';

export interface SearchItem {
  id: string;
  title: {
    en: string;
    mr: string;
  };
  subtitle?: {
    en: string;
    mr: string;
  };
  description?: {
    en: string;
    mr: string;
  };
  href: string;
  category: SearchCategory;
  categoryLabel: {
    en: string;
    mr: string;
  };
  keywords?: string[];
  badge?: {
    en: string;
    mr: string;
  };
  external?: boolean;
}

export const SEARCH_INDEX: SearchItem[] = [
  {
    "id": "page_about-mahatma-phule",
    "title": {
      "en": "About Mahatma Jyotirao Phule",
      "mr": "क्रांतीसूर्य महात्मा जोतीराव फुले परिचय"
    },
    "subtitle": {
      "en": "About University • MPKV Rahuri",
      "mr": "About University • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of About Mahatma Jyotirao Phule, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे क्रांतीसूर्य महात्मा जोतीराव फुले परिचय अधिकृत माहिती पृष्ठ."
    },
    "href": "/about-mahatma-phule",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "about mahatma phule",
      "home",
      "about university",
      "about mahatma jyotirao phule",
      "क्रांतीसूर्य महात्मा जोतीराव फुले परिचय"
    ]
  },
  {
    "id": "page_act-and-statute",
    "title": {
      "en": "Maharashtra Agricultural Universities Act & Statutes",
      "mr": "महाराष्ट्र कृषि विद्यापीठे कायदा व परिनियम"
    },
    "subtitle": {
      "en": "Governance • MPKV Rahuri",
      "mr": "Governance • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Maharashtra Agricultural Universities Act & Statutes, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे महाराष्ट्र कृषि विद्यापीठे कायदा व परिनियम अधिकृत माहिती पृष्ठ."
    },
    "href": "/act-and-statute",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "act and statute",
      "officers",
      "governance",
      "maharashtra agricultural universities act & statutes",
      "महाराष्ट्र कृषि विद्यापीठे कायदा व परिनियम"
    ]
  },
  {
    "id": "page_administration-profile",
    "title": {
      "en": "Administrative Structure & Profile",
      "mr": "प्रशासकीय संरचना व माहिती"
    },
    "subtitle": {
      "en": "Administration • MPKV Rahuri",
      "mr": "Administration • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Administrative Structure & Profile, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे प्रशासकीय संरचना व माहिती अधिकृत माहिती पृष्ठ."
    },
    "href": "/administration-profile",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "administration profile",
      "officers",
      "administration",
      "administrative structure & profile",
      "प्रशासकीय संरचना व माहिती"
    ]
  },
  {
    "id": "page_agricultural-universities",
    "title": {
      "en": "Agricultural Universities in Maharashtra",
      "mr": "महाराष्ट्रातील चारही कृषि विद्यापीठे"
    },
    "subtitle": {
      "en": "About University • MPKV Rahuri",
      "mr": "About University • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Agricultural Universities in Maharashtra, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे महाराष्ट्रातील चारही कृषि विद्यापीठे अधिकृत माहिती पृष्ठ."
    },
    "href": "/agricultural-universities",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "agricultural universities",
      "home",
      "about university",
      "agricultural universities in maharashtra",
      "महाराष्ट्रातील चारही कृषि विद्यापीठे"
    ]
  },
  {
    "id": "page_agro-advisories",
    "title": {
      "en": "Weekly Agro Advisory",
      "mr": "साप्ताहिक शेतकरी सल्ला"
    },
    "subtitle": {
      "en": "University • MPKV Rahuri",
      "mr": "University • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Weekly Agro Advisory, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे साप्ताहिक शेतकरी सल्ला अधिकृत माहिती पृष्ठ."
    },
    "href": "/agro-advisories",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "agro advisories",
      "home",
      "university",
      "weekly agro advisory",
      "साप्ताहिक शेतकरी सल्ला"
    ]
  },
  {
    "id": "page_akmu-introduction",
    "title": {
      "en": "Agriculture Knowledge Management Unit (AKMU)",
      "mr": "कृषि ज्ञान व्यवस्थापन केंद्र (AKMU)"
    },
    "subtitle": {
      "en": "University Facilities • MPKV Rahuri",
      "mr": "University Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Agriculture Knowledge Management Unit (AKMU), under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कृषि ज्ञान व्यवस्थापन केंद्र (AKMU) अधिकृत माहिती पृष्ठ."
    },
    "href": "/akmu-introduction",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "akmu introduction",
      "home",
      "university facilities",
      "agriculture knowledge management unit (akmu)",
      "कृषि ज्ञान व्यवस्थापन केंद्र (AKMU)"
    ]
  },
  {
    "id": "page_akmu-rahuri",
    "title": {
      "en": "AKMU Cyber Operations Rahuri",
      "mr": "एकेएमयू सायबर संकुल राहुरी"
    },
    "subtitle": {
      "en": "University Facilities • MPKV Rahuri",
      "mr": "University Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of AKMU Cyber Operations Rahuri, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे एकेएमयू सायबर संकुल राहुरी अधिकृत माहिती पृष्ठ."
    },
    "href": "/akmu-rahuri",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "akmu rahuri",
      "home",
      "university facilities",
      "akmu cyber operations rahuri",
      "एकेएमयू सायबर संकुल राहुरी"
    ]
  },
  {
    "id": "page_akmu-training",
    "title": {
      "en": "AKMU Training Programs",
      "mr": "एकेएमयू प्रशिक्षण उपक्रम"
    },
    "subtitle": {
      "en": "University Facilities • MPKV Rahuri",
      "mr": "University Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of AKMU Training Programs, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे एकेएमयू प्रशिक्षण उपक्रम अधिकृत माहिती पृष्ठ."
    },
    "href": "/akmu-training",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "akmu training",
      "home",
      "university facilities",
      "akmu training programs",
      "एकेएमयू प्रशिक्षण उपक्रम"
    ]
  },
  {
    "id": "page_atic-rahuri",
    "title": {
      "en": "Agricultural Technology Info Centre (ATIC)",
      "mr": "कृषि तंत्रज्ञान माहिती केंद्र (ATIC)"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Agricultural Technology Info Centre (ATIC), under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कृषि तंत्रज्ञान माहिती केंद्र (ATIC) अधिकृत माहिती पृष्ठ."
    },
    "href": "/atic-rahuri",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "atic rahuri",
      "extension",
      "extension overview & centers",
      "agricultural technology info centre (atic)",
      "कृषि तंत्रज्ञान माहिती केंद्र (ATIC)"
    ]
  },
  {
    "id": "page_audio-center",
    "title": {
      "en": "Audio Visual Center & Krishi Radio 90.8 FM",
      "mr": "श्राव्य-दृश्य केंद्र व कृषि वाहिनी ९०.८ एफएम"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Audio Visual Center & Krishi Radio 90.8 FM, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे श्राव्य-दृश्य केंद्र व कृषि वाहिनी ९०.८ एफएम अधिकृत माहिती पृष्ठ."
    },
    "href": "/audio-center",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "audio center",
      "extension",
      "extension overview & centers",
      "audio visual center & krishi radio 90.8 fm",
      "श्राव्य-दृश्य केंद्र व कृषि वाहिनी ९०.८ एफएम"
    ]
  },
  {
    "id": "page_central-library-rahuri",
    "title": {
      "en": "Central Library, Rahuri",
      "mr": "मध्यवर्ती ग्रंथालय, राहुरी"
    },
    "subtitle": {
      "en": "About & Collections • MPKV Rahuri",
      "mr": "About & Collections • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Central Library, Rahuri, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे मध्यवर्ती ग्रंथालय, राहुरी अधिकृत माहिती पृष्ठ."
    },
    "href": "/central-library-rahuri",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "central library rahuri",
      "library",
      "about & collections",
      "central library, rahuri",
      "मध्यवर्ती ग्रंथालय, राहुरी"
    ]
  },
  {
    "id": "page_circulars",
    "title": {
      "en": "Student Circulars & Notices",
      "mr": "विद्यार्थी परिपत्रके"
    },
    "subtitle": {
      "en": "Welfare & Facilities • MPKV Rahuri",
      "mr": "Welfare & Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Student Circulars & Notices, under Students category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विद्यार्थी परिपत्रके अधिकृत माहिती पृष्ठ."
    },
    "href": "/circulars",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "circulars",
      "students",
      "welfare & facilities",
      "student circulars & notices",
      "विद्यार्थी परिपत्रके"
    ]
  },
  {
    "id": "page_colleges-campus",
    "title": {
      "en": "Colleges & Campuses",
      "mr": "महाविद्यालये व संकुले"
    },
    "subtitle": {
      "en": "Colleges • MPKV Rahuri",
      "mr": "Colleges • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Colleges & Campuses, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे महाविद्यालये व संकुले अधिकृत माहिती पृष्ठ."
    },
    "href": "/colleges-campus",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "colleges campus",
      "education",
      "colleges",
      "colleges & campuses",
      "महाविद्यालये व संकुले"
    ]
  },
  {
    "id": "page_committees",
    "title": {
      "en": "Statutory University Committees",
      "mr": "वैधानिक समित्या"
    },
    "subtitle": {
      "en": "Governance • MPKV Rahuri",
      "mr": "Governance • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Statutory University Committees, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे वैधानिक समित्या अधिकृत माहिती पृष्ठ."
    },
    "href": "/committees",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "committees",
      "officers",
      "governance",
      "statutory university committees",
      "वैधानिक समित्या"
    ]
  },
  {
    "id": "page_contacts-directory",
    "title": {
      "en": "Contacts",
      "mr": "संपर्क"
    },
    "subtitle": {
      "en": "Contacts • MPKV Rahuri",
      "mr": "Contacts • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Direct MPKV Rahuri mobile helplines and emails for Seed Sale Center, Nursery / Planting Material, ATIC, FIM, Admission, Security Office, Bio-fertilizers & Phule Micrograde, and Guest House.",
      "mr": "बियाणे विक्री केंद्र, रोपवाटिका / लागवड साहित्य, ॲटिक, FIM, प्रवेश, सुरक्षा कार्यालय, जैविक खते व फुले मायक्रोग्रेड व अतिथीगृह संपर्क क्रमांक व ई-मेल."
    },
    "href": "/contacts-directory",
    "category": "services",
    "categoryLabel": {
      "en": "Contacts & Helpline",
      "mr": "संपर्क व मदत कक्ष"
    },
    "keywords": [
      "contacts directory",
      "contacts",
      "seed sale center",
      "csseed.mpkv@yahoo.co.in",
      "hortfarmnurserympkv@gmail.com",
      "fimmpkv@gmail.com",
      "dracdmpkv2013@rediffmail.com",
      "hodppam.mpkv@gmail.com",
      "arofm01@gmail.com",
      "9762576399",
      "9405267867",
      "संपर्क"
    ]
  },
  {
    "id": "page_dr-as-caet-rahuri",
    "title": {
      "en": "Dr. Annasaheb Shinde Government College of Agricultural Engineering & Technology, Rahuri",
      "mr": "डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी"
    },
    "subtitle": {
      "en": "Colleges • MPKV Rahuri",
      "mr": "Colleges • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Dr. Annasaheb Shinde Government College of Agricultural Engineering & Technology, Rahuri, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी अधिकृत माहिती पृष्ठ."
    },
    "href": "https://ascaet.ac.in/",
    "external": true,
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "dr as caet rahuri",
      "education",
      "colleges",
      "dr. annasaheb shinde government college of agricultural engineering & technology, rahuri",
      "डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी"
    ]
  },
  {
    "id": "page_education-academic-regulations",
    "title": {
      "en": "Academic Regulations",
      "mr": "शैक्षणिक नियमावली"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "Overview & Profile • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Academic Regulations, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे शैक्षणिक नियमावली अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-academic-regulations",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education academic regulations",
      "education",
      "overview & profile",
      "academic regulations",
      "शैक्षणिक नियमावली"
    ]
  },
  {
    "id": "page_education-affiliated-colleges",
    "title": {
      "en": "Affiliated Colleges",
      "mr": "संलग्न महाविद्यालये"
    },
    "subtitle": {
      "en": "Colleges • MPKV Rahuri",
      "mr": "Colleges • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Affiliated Colleges, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे संलग्न महाविद्यालये अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-affiliated-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education affiliated colleges",
      "education",
      "colleges",
      "affiliated colleges",
      "संलग्न महाविद्यालये"
    ]
  },
  {
    "id": "page_education-at-a-glance",
    "title": {
      "en": "Education at a Glance",
      "mr": "दृष्टीक्षेपात शिक्षण"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "Overview & Profile • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Education at a Glance, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे दृष्टीक्षेपात शिक्षण अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-at-a-glance",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education at a glance",
      "education",
      "overview & profile",
      "education at a glance",
      "दृष्टीक्षेपात शिक्षण"
    ]
  },
  {
    "id": "page_education-certificate-courses",
    "title": {
      "en": "Certificate Courses",
      "mr": "प्रमाणपत्र अभ्यासक्रम"
    },
    "subtitle": {
      "en": "Courses & Curriculum • MPKV Rahuri",
      "mr": "Courses & Curriculum • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Certificate Courses, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे प्रमाणपत्र अभ्यासक्रम अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-certificate-courses",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education certificate courses",
      "education",
      "courses & curriculum",
      "certificate courses",
      "प्रमाणपत्र अभ्यासक्रम"
    ]
  },
  {
    "id": "page_education-constituent-colleges",
    "title": {
      "en": "Constituent Colleges",
      "mr": "घटक महाविद्यालये"
    },
    "subtitle": {
      "en": "Colleges • MPKV Rahuri",
      "mr": "Colleges • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Constituent Colleges, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे घटक महाविद्यालये अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education constituent colleges",
      "education",
      "colleges",
      "constituent colleges",
      "घटक महाविद्यालये"
    ]
  },
  {
    "id": "page_education-courses-bachelors",
    "title": {
      "en": "Bachelor's",
      "mr": "पदवी अभ्यासक्रम"
    },
    "subtitle": {
      "en": "Courses & Curriculum • MPKV Rahuri",
      "mr": "Courses & Curriculum • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Bachelor's, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे पदवी अभ्यासक्रम अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-courses-bachelors",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education courses bachelors",
      "education",
      "courses & curriculum",
      "bachelor's",
      "पदवी अभ्यासक्रम"
    ]
  },
  {
    "id": "page_education-courses-diploma",
    "title": {
      "en": "Diploma (Agril. Tech. Schools/Agril. Polytechnics)",
      "mr": "पदविका (कृषि तंत्र विद्यालये / कृषि तंत्रनिकेतने)"
    },
    "subtitle": {
      "en": "Courses & Curricula • MPKV Rahuri",
      "mr": "Courses & Curricula • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Diploma programmes across Agricultural Technical Schools (Diploma in Agricultural Technology, 2 Years) and Agricultural Polytechnics (3 Years) under MPKV Courses & Curricula.",
      "mr": "मफुकृवि अभ्यासक्रम व पदव्या अंतर्गत कृषि तंत्र विद्यालये (२ वर्षे) व कृषि तंत्रनिकेतने (३ वर्षे) पदविका अभ्यासक्रम माहिती."
    },
    "href": "/education/diploma",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education courses diploma",
      "education",
      "courses & curricula",
      "diploma",
      "agricultural technical schools",
      "agricultural polytechnics",
      "पदविका"
    ]
  },
  {
    "id": "page_education-agricultural-technical-schools",
    "title": {
      "en": "Agricultural Technical Schools",
      "mr": "कृषि तंत्र विद्यालये"
    },
    "subtitle": {
      "en": "Diploma (Agril. Tech. Schools) • MPKV Rahuri",
      "mr": "पदविका (कृषि तंत्र विद्यालये) • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Dedicated directory and 2-year Marathi medium Diploma in Agricultural Technology syllabus across 9 constituent and 57 non-grant Agricultural Technical Schools.",
      "mr": "९ घटक व ५७ विनाअनुदानित कृषि तंत्र विद्यालये यादी व २ वर्षे मराठी माध्यम अभ्यासक्रम."
    },
    "href": "/education/agricultural-technical-schools",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "agricultural technical schools",
      "agril tech schools",
      "diploma in agricultural technology",
      "कृषि तंत्र विद्यालये"
    ]
  },
  {
    "id": "page_education-agricultural-polytechnics",
    "title": {
      "en": "Agricultural Polytechnics",
      "mr": "कृषि तंत्रनिकेतने"
    },
    "subtitle": {
      "en": "Diploma (Agril. Polytechnics) • MPKV Rahuri",
      "mr": "पदविका (कृषि तंत्रनिकेतने) • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Dedicated directory and 3-year English medium Diploma in Agricultural Polytechnic syllabus across 1 constituent and 21 non-grant Agricultural Polytechnics.",
      "mr": "१ घटक व २१ विनाअनुदानित कृषि तंत्रनिकेतने यादी व ३ वर्षे इंग्रजी माध्यम अभ्यासक्रम."
    },
    "href": "/education/agricultural-polytechnics",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "agricultural polytechnics",
      "agril polytechnics",
      "diploma in agricultural polytechnic",
      "कृषि तंत्रनिकेतने"
    ]
  },
  {
    "id": "page_education-courses-doctoral",
    "title": {
      "en": "Doctoral (Ph.D.) Eligibility",
      "mr": "आचार्य (Ph.D.) पात्रता"
    },
    "subtitle": {
      "en": "Admission Eligibility • MPKV Rahuri",
      "mr": "Admission Eligibility • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Doctoral (Ph.D.) Eligibility, under Students category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे आचार्य (Ph.D.) पात्रता अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-courses-doctoral",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "education courses doctoral",
      "students",
      "admission eligibility",
      "doctoral (ph.d.) eligibility",
      "आचार्य (Ph.D.) पात्रता"
    ]
  },
  {
    "id": "page_education-courses-masters-doctoral",
    "title": {
      "en": "Master's & Doctoral",
      "mr": "पदव्युत्तर व आचार्य पदवी"
    },
    "subtitle": {
      "en": "Colleges & Curriculum • MPKV Rahuri",
      "mr": "Colleges & Curriculum • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Master's & Doctoral, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे पदव्युत्तर व आचार्य पदवी अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-courses-masters-doctoral",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education courses masters doctoral",
      "education",
      "colleges & curriculum",
      "master's & doctoral",
      "पदव्युत्तर व आचार्य पदवी"
    ]
  },
  {
    "id": "page_education-courses-masters",
    "title": {
      "en": "Master's & Doctoral",
      "mr": "पदव्युत्तर व आचार्य पदवी"
    },
    "subtitle": {
      "en": "Courses & Curriculum • MPKV Rahuri",
      "mr": "Courses & Curriculum • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Master's & Doctoral, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे पदव्युत्तर व आचार्य पदवी अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-courses-masters",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education courses masters",
      "education",
      "courses & curriculum",
      "master's & doctoral",
      "पदव्युत्तर व आचार्य पदवी"
    ]
  },
  {
    "id": "page_education-faculty-agricultural-engineering",
    "title": {
      "en": "Agricultural Engineering Faculty",
      "mr": "कृषि अभियांत्रिकी शाखा"
    },
    "subtitle": {
      "en": "Faculty Branches • MPKV Rahuri",
      "mr": "Faculty Branches • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Agricultural Engineering Faculty, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कृषि अभियांत्रिकी शाखा अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-faculty-agricultural-engineering",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education faculty agricultural engineering",
      "education",
      "faculty branches",
      "agricultural engineering faculty",
      "कृषि अभियांत्रिकी शाखा"
    ]
  },
  {
    "id": "page_education-faculty-agricultural-science",
    "title": {
      "en": "Agricultural Science Faculty",
      "mr": "कृषि विज्ञान शाखा"
    },
    "subtitle": {
      "en": "Faculty Branches • MPKV Rahuri",
      "mr": "Faculty Branches • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Agricultural Science Faculty, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कृषि विज्ञान शाखा अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-faculty-agricultural-science",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education faculty agricultural science",
      "education",
      "faculty branches",
      "agricultural science faculty",
      "कृषि विज्ञान शाखा"
    ]
  },
  {
    "id": "page_education-organizational-profile",
    "title": {
      "en": "Organizational Profile",
      "mr": "संस्थात्मक संरचना"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "Overview & Profile • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Organizational Profile, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे संस्थात्मक संरचना अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-organizational-profile",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education organizational profile",
      "education",
      "overview & profile",
      "organizational profile",
      "संस्थात्मक संरचना"
    ]
  },
  {
    "id": "page_education-thrust-areas",
    "title": {
      "en": "Thrust Areas",
      "mr": "प्राधान्यक्रम"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "Overview & Profile • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Thrust Areas, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे प्राधान्यक्रम अधिकृत माहिती पृष्ठ."
    },
    "href": "/education-thrust-areas",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "education thrust areas",
      "education",
      "overview & profile",
      "thrust areas",
      "प्राधान्यक्रम"
    ]
  },
  {
    "id": "page_employee-corner",
    "title": {
      "en": "Employee Corner & Pension Desk",
      "mr": "कर्मचारी कक्ष व सेवानिवृत्ती मंच"
    },
    "subtitle": {
      "en": "Staff Services • MPKV Rahuri",
      "mr": "Staff Services • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Employee Corner & Pension Desk, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कर्मचारी कक्ष व सेवानिवृत्ती मंच अधिकृत माहिती पृष्ठ."
    },
    "href": "/employee-corner",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "employee corner",
      "officers",
      "staff services",
      "employee corner & pension desk",
      "कर्मचारी कक्ष व सेवानिवृत्ती मंच"
    ]
  },
  {
    "id": "page_events-convocation",
    "title": {
      "en": "Annual Convocation Ceremony",
      "mr": "वार्षिक पदवीदान समारंभ"
    },
    "subtitle": {
      "en": "Academic Events • MPKV Rahuri",
      "mr": "Academic Events • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Annual Convocation Ceremony, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे वार्षिक पदवीदान समारंभ अधिकृत माहिती पृष्ठ."
    },
    "href": "/events-convocation",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "events convocation",
      "education",
      "academic events",
      "annual convocation ceremony",
      "वार्षिक पदवीदान समारंभ"
    ]
  },
  {
    "id": "page_events-joint-agresco",
    "title": {
      "en": "Joint Agresco Research Meet",
      "mr": "संयुक्त अग्रेस्को संशोधन बैठक"
    },
    "subtitle": {
      "en": "Research Review Mechanism • MPKV Rahuri",
      "mr": "Research Review Mechanism • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Joint Agresco Research Meet, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे संयुक्त अग्रेस्को संशोधन बैठक अधिकृत माहिती पृष्ठ."
    },
    "href": "/events-joint-agresco",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "events joint agresco",
      "research",
      "research review mechanism",
      "joint agresco research meet",
      "संयुक्त अग्रेस्को संशोधन बैठक"
    ]
  },
  {
    "id": "page_events-vanmohotsav",
    "title": {
      "en": "Vanmohotsav & Tree Plantation",
      "mr": "वनमहोत्सव व वृक्षारोपण मोहीम"
    },
    "subtitle": {
      "en": "Community Events • MPKV Rahuri",
      "mr": "Community Events • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Vanmohotsav & Tree Plantation, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे वनमहोत्सव व वृक्षारोपण मोहीम अधिकृत माहिती पृष्ठ."
    },
    "href": "/events-vanmohotsav",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "events vanmohotsav",
      "extension",
      "community events",
      "vanmohotsav & tree plantation",
      "वनमहोत्सव व वृक्षारोपण मोहीम"
    ]
  },
  {
    "id": "page_executive-council",
    "title": {
      "en": "Executive Council",
      "mr": "कार्यकारी परिषद"
    },
    "subtitle": {
      "en": "Governance • MPKV Rahuri",
      "mr": "Governance • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Executive Council, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कार्यकारी परिषद अधिकृत माहिती पृष्ठ."
    },
    "href": "/executive-council",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "executive council",
      "officers",
      "governance",
      "executive council",
      "कार्यकारी परिषद"
    ]
  },
  {
    "id": "page_extension-adhoc-projects",
    "title": {
      "en": "Ad-hoc Extension Projects",
      "mr": "विस्तार विशेष प्रकल्प"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Ad-hoc Extension Projects, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विस्तार विशेष प्रकल्प अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-adhoc-projects",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension adhoc projects",
      "extension",
      "extension overview & centers",
      "ad-hoc extension projects",
      "विस्तार विशेष प्रकल्प"
    ]
  },
  {
    "id": "page_extension-at-a-glance",
    "title": {
      "en": "Extension at a Glance",
      "mr": "दृष्टीक्षेपात विस्तार शिक्षण"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Extension at a Glance, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे दृष्टीक्षेपात विस्तार शिक्षण अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-at-a-glance",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension at a glance",
      "extension",
      "extension overview & centers",
      "extension at a glance",
      "दृष्टीक्षेपात विस्तार शिक्षण"
    ]
  },
  {
    "id": "page_extension-atic",
    "title": {
      "en": "Agricultural Technology Information Centre (ATIC)",
      "mr": "कृषि तंत्रज्ञान माहिती केंद्र (ATIC)"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Agricultural Technology Information Centre (ATIC), under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कृषि तंत्रज्ञान माहिती केंद्र (ATIC) अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-atic",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension atic",
      "extension",
      "extension overview & centers",
      "agricultural technology information centre (atic)",
      "कृषि तंत्रज्ञान माहिती केंद्र (ATIC)"
    ]
  },
  {
    "id": "page_extension-communication-center",
    "title": {
      "en": "Community Radio, Phule Krishi Vahini 90.8 FM",
      "mr": "सामुदायिक रेडिओ, फुले कृषी वाहिनी ९०.८ एफएम"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Community Radio, Phule Krishi Vahini 90.8 FM, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे सामुदायिक रेडिओ, फुले कृषी वाहिनी ९०.८ एफएम अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-communication-center",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension communication center",
      "extension",
      "extension overview & centers",
      "community radio, phule krishi vahini 90.8 fm",
      "सामुदायिक रेडिओ, फुले कृषी वाहिनी ९०.८ एफएम"
    ]
  },
  {
    "id": "page_extension-district-centers",
    "title": {
      "en": "District Extension Centers",
      "mr": "जिल्हा विस्तार केंद्रे"
    },
    "subtitle": {
      "en": "Regional & District Centers • MPKV Rahuri",
      "mr": "Regional & District Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of District Extension Centers, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे जिल्हा विस्तार केंद्रे अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-district-centers",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension district centers",
      "extension",
      "regional & district centers",
      "district extension centers",
      "जिल्हा विस्तार केंद्रे"
    ]
  },
  {
    "id": "page_extension-krishi-vigyan-kendras",
    "title": {
      "en": "Krishi Vigyan Kendras (KVK)",
      "mr": "कृषि विज्ञान केंद्रे (KVK)"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Krishi Vigyan Kendras (KVK), under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कृषि विज्ञान केंद्रे (KVK) अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-krishi-vigyan-kendras",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension krishi vigyan kendras",
      "extension",
      "extension overview & centers",
      "krishi vigyan kendras (kvk)",
      "कृषि विज्ञान केंद्रे (KVK)"
    ]
  },
  {
    "id": "page_extension-organizational-profile",
    "title": {
      "en": "Organizational Profile",
      "mr": "संस्थात्मक संरचना"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Organizational Profile, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे संस्थात्मक संरचना अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-organizational-profile",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension organizational profile",
      "extension",
      "extension overview & centers",
      "organizational profile",
      "संस्थात्मक संरचना"
    ]
  },
  {
    "id": "page_extension-publications",
    "title": {
      "en": "Publications",
      "mr": "प्रकाशने"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Publications, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे प्रकाशने अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-publications",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "publications",
      "extension publications",
      "extension",
      "extension overview & centers",
      "प्रकाशने"
    ]
  },
  {
    "id": "page_extension-regional-centers",
    "title": {
      "en": "Regional Extension Centers",
      "mr": "विभागीय विस्तार केंद्रे"
    },
    "subtitle": {
      "en": "Regional & District Centers • MPKV Rahuri",
      "mr": "Regional & District Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Regional Extension Centers, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विभागीय विस्तार केंद्रे अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-regional-centers",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension regional centers",
      "extension",
      "regional & district centers",
      "regional extension centers",
      "विभागीय विस्तार केंद्रे"
    ]
  },
  {
    "id": "page_extension-thrust-areas",
    "title": {
      "en": "Thrust Areas",
      "mr": "विस्तार प्राधान्यक्रम"
    },
    "subtitle": {
      "en": "Extension Overview & Centers • MPKV Rahuri",
      "mr": "Extension Overview & Centers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Thrust Areas, under Extension category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विस्तार प्राधान्यक्रम अधिकृत माहिती पृष्ठ."
    },
    "href": "/extension-thrust-areas",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "extension thrust areas",
      "extension",
      "extension overview & centers",
      "thrust areas",
      "विस्तार प्राधान्यक्रम"
    ]
  },
  {
    "id": "page_faculty-directory",
    "title": {
      "en": "Faculty Directory",
      "mr": "प्राध्यापक निर्देशिका"
    },
    "subtitle": {
      "en": "Faculty Branches • MPKV Rahuri",
      "mr": "Faculty Branches • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Faculty Directory, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे प्राध्यापक निर्देशिका अधिकृत माहिती पृष्ठ."
    },
    "href": "/faculty-directory",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "faculty directory",
      "education",
      "faculty branches",
      "faculty directory",
      "प्राध्यापक निर्देशिका"
    ]
  },
  {
    "id": "page_farm-implements",
    "title": {
      "en": "Farm Implements & Machinery",
      "mr": "शेती अवजारे व यंत्रे"
    },
    "subtitle": {
      "en": "Technology & Releases • MPKV Rahuri",
      "mr": "Technology & Releases • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Farm Implements & Machinery, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे शेती अवजारे व यंत्रे अधिकृत माहिती पृष्ठ."
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "farm implements",
      "research",
      "technology & releases",
      "farm implements & machinery",
      "शेती अवजारे व यंत्रे"
    ]
  },
  {
    "id": "page_farmer-inputs",
    "title": {
      "en": "Bio-Fertilizers",
      "mr": "जैविक खते"
    },
    "subtitle": {
      "en": "Inputs • MPKV Rahuri",
      "mr": "Inputs • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Bio-Fertilizers, under Farmer Services category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे जैविक खते अधिकृत माहिती पृष्ठ."
    },
    "href": "/farmer-inputs",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "farmer inputs",
      "farmer services",
      "inputs",
      "bio-fertilizers",
      "जैविक खते"
    ]
  },
  {
    "id": "page_farmer-bakery-products",
    "title": {
      "en": "Bakery Products",
      "mr": "मफुकृवि बेकरी उत्पादने"
    },
    "subtitle": {
      "en": "Inputs & MPKV Products • MPKV Rahuri",
      "mr": "कृषि निविष्ठा व उत्पादने • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Nutritious value-added millet and agri-bakery products crafted under MPKV Food Science & Technology wing, with official price list PDF.",
      "mr": "कृषी विद्यापीठ विकसित पौष्टिक बेकरी उत्पादने व दरपत्रक."
    },
    "href": "/farmer/bakery-products",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "bakery products",
      "bakery",
      "mpkv products",
      "farmer inputs",
      "बेकरी उत्पादने"
    ]
  },
  {
    "id": "page_farmer-drinking-water",
    "title": {
      "en": "Phule Drinking Water",
      "mr": "फुले पिण्याचे पाणी"
    },
    "subtitle": {
      "en": "Inputs & MPKV Products • MPKV Rahuri",
      "mr": "कृषि निविष्ठा व उत्पादने • मफुकृवि राहुरी"
    },
    "description": {
      "en": "University packaged drinking water initiative listed under MPKV Rahuri Agro Inputs & Products portal.",
      "mr": "विद्यापीठ उत्पादने दालनातील 'फुले पिण्याचे पाणी' उपक्रम."
    },
    "href": "/farmer/drinking-water",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "phule drinking water",
      "drinking water",
      "water",
      "mpkv products",
      "farmer inputs",
      "फुले पिण्याचे पाणी",
      "पिण्याचे पाणी"
    ]
  },
  {
    "id": "page_farmer-kisan-aadhar",
    "title": {
      "en": "Kisan Aadhar Sammelan",
      "mr": "किसान आधार संमेलन"
    },
    "subtitle": {
      "en": "Sammelan & Success Stories • MPKV Rahuri",
      "mr": "Sammelan & Success Stories • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Kisan Aadhar Sammelan, under Farmer Services category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे किसान आधार संमेलन अधिकृत माहिती पृष्ठ."
    },
    "href": "/farmer-kisan-aadhar",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "farmer kisan aadhar",
      "farmer services",
      "sammelan & success stories",
      "kisan aadhar sammelan",
      "किसान आधार संमेलन"
    ]
  },
  {
    "id": "page_farmer-scientist-forum",
    "title": {
      "en": "Farmer Scientist Forum",
      "mr": "शेतकरी शास्त्रज्ञ मंच"
    },
    "subtitle": {
      "en": "Forums & Publications • MPKV Rahuri",
      "mr": "Forums & Publications • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Farmer Scientist Forum, under Farmer Services category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे शेतकरी शास्त्रज्ञ मंच अधिकृत माहिती पृष्ठ."
    },
    "href": "/farmer-scientist-forum",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "farmer scientist forum",
      "farmer services",
      "forums & publications",
      "farmer scientist forum",
      "शेतकरी शास्त्रज्ञ मंच"
    ]
  },
  {
    "id": "page_farmer-services",
    "title": {
      "en": "Services",
      "mr": "शेतकरी सुविधा व सेवा"
    },
    "subtitle": {
      "en": "Sammelan & Success Stories • MPKV Rahuri",
      "mr": "Sammelan & Success Stories • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Services, under Farmer Services category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे शेतकरी सुविधा व सेवा अधिकृत माहिती पृष्ठ."
    },
    "href": "/farmer-services",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "farmer services",
      "farmer services",
      "sammelan & success stories",
      "services",
      "शेतकरी सुविधा व सेवा"
    ]
  },
  {
    "id": "page_farmer-success-stories",
    "title": {
      "en": "Success Stories",
      "mr": "प्रगतीशील शेतकरी यशोगाथा"
    },
    "subtitle": {
      "en": "Sammelan & Success Stories • MPKV Rahuri",
      "mr": "Sammelan & Success Stories • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Success Stories, under Farmer Services category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे प्रगतीशील शेतकरी यशोगाथा अधिकृत माहिती पृष्ठ."
    },
    "href": "/farmer-success-stories",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "farmer success stories",
      "farmer services",
      "sammelan & success stories",
      "success stories",
      "प्रगतीशील शेतकरी यशोगाथा"
    ]
  },
  {
    "id": "page_finance",
    "title": {
      "en": "Finance & Accounts Division",
      "mr": "वित्त व लेखा विभाग"
    },
    "subtitle": {
      "en": "Comptroller • MPKV Rahuri",
      "mr": "Comptroller • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Finance & Accounts Division, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे वित्त व लेखा विभाग अधिकृत माहिती पृष्ठ."
    },
    "href": "/finance",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "finance",
      "officers",
      "comptroller",
      "finance & accounts division",
      "वित्त व लेखा विभाग"
    ]
  },
  {
    "id": "page_grievance-redressal",
    "title": {
      "en": "Grievance Redressal Portal",
      "mr": "तक्रार निवारण कक्ष"
    },
    "subtitle": {
      "en": "Public Services • MPKV Rahuri",
      "mr": "Public Services • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Grievance Redressal Portal, under Farmer Services category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे तक्रार निवारण कक्ष अधिकृत माहिती पृष्ठ."
    },
    "href": "/grievance-redressal",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "grievance redressal",
      "farmer services",
      "public services",
      "grievance redressal portal",
      "तक्रार निवारण कक्ष"
    ]
  },
  {
    "id": "page_home",
    "title": {
      "en": "Official University Portal",
      "mr": "विद्यापीठ अधिकृत पोर्टल"
    },
    "subtitle": {
      "en": "Home • MPKV Rahuri",
      "mr": "Home • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Official University Portal, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विद्यापीठ अधिकृत पोर्टल अधिकृत माहिती पृष्ठ."
    },
    "href": "/home",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "home",
      "home",
      "official university portal",
      "विद्यापीठ अधिकृत पोर्टल"
    ]
  },
  {
    "id": "page_iqac",
    "title": {
      "en": "Internal Quality Assurance Cell (IQAC)",
      "mr": "अंतर्गत गुणवत्ता हमी कक्ष (IQAC)"
    },
    "subtitle": {
      "en": "Academic Quality • MPKV Rahuri",
      "mr": "Academic Quality • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Internal Quality Assurance Cell (IQAC), under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे अंतर्गत गुणवत्ता हमी कक्ष (IQAC) अधिकृत माहिती पृष्ठ."
    },
    "href": "/iqac",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "iqac",
      "education",
      "academic quality",
      "internal quality assurance cell (iqac)",
      "अंतर्गत गुणवत्ता हमी कक्ष (IQAC)"
    ]
  },
  {
    "id": "page_library-about",
    "title": {
      "en": "About Central Library",
      "mr": "ग्रंथालयाविषयी"
    },
    "subtitle": {
      "en": "About & Collections • MPKV Rahuri",
      "mr": "About & Collections • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of About Central Library, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे ग्रंथालयाविषयी अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-about",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library about",
      "library",
      "about & collections",
      "about central library",
      "ग्रंथालयाविषयी"
    ]
  },
  {
    "id": "page_library-activities",
    "title": {
      "en": "Library Activities",
      "mr": "ग्रंथालय उपक्रम"
    },
    "subtitle": {
      "en": "Digital & Off-Campus • MPKV Rahuri",
      "mr": "Digital & Off-Campus • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Library Activities, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे ग्रंथालय उपक्रम अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-activities",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library activities",
      "library",
      "digital & off-campus",
      "library activities",
      "ग्रंथालय उपक्रम"
    ]
  },
  {
    "id": "page_library-collections",
    "title": {
      "en": "Book Collections",
      "mr": "ग्रंथसंग्रह व संदर्भ ग्रंथ"
    },
    "subtitle": {
      "en": "About & Collections • MPKV Rahuri",
      "mr": "About & Collections • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Book Collections, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे ग्रंथसंग्रह व संदर्भ ग्रंथ अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-collections",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library collections",
      "library",
      "about & collections",
      "book collections",
      "ग्रंथसंग्रह व संदर्भ ग्रंथ"
    ]
  },
  {
    "id": "page_library-contact",
    "title": {
      "en": "Library Contacts Desk",
      "mr": "ग्रंथालय संपर्क कक्ष"
    },
    "subtitle": {
      "en": "Digital & Off-Campus • MPKV Rahuri",
      "mr": "Digital & Off-Campus • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Library Contacts Desk, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे ग्रंथालय संपर्क कक्ष अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-contact",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library contact",
      "library",
      "digital & off-campus",
      "library contacts desk",
      "ग्रंथालय संपर्क कक्ष"
    ]
  },
  {
    "id": "page_library-facilities",
    "title": {
      "en": "Facilities & Reading Halls",
      "mr": "वाचक सुविधा व अभ्यासिका"
    },
    "subtitle": {
      "en": "About & Collections • MPKV Rahuri",
      "mr": "About & Collections • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Facilities & Reading Halls, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे वाचक सुविधा व अभ्यासिका अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-facilities",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library facilities",
      "library",
      "about & collections",
      "facilities & reading halls",
      "वाचक सुविधा व अभ्यासिका"
    ]
  },
  {
    "id": "page_library-links",
    "title": {
      "en": "Digital Links & CeRA Journals",
      "mr": "डिजिटल ई-रिसोर्सेस व CeRA"
    },
    "subtitle": {
      "en": "Digital & Off-Campus • MPKV Rahuri",
      "mr": "Digital & Off-Campus • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Digital Links & CeRA Journals, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे डिजिटल ई-रिसोर्सेस व CeRA अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-links",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library links",
      "library",
      "digital & off-campus",
      "digital links & cera journals",
      "डिजिटल ई-रिसोर्सेस व CeRA"
    ]
  },
  {
    "id": "page_library-news-events",
    "title": {
      "en": "News & Book Exhibitions",
      "mr": "बातम्या व ग्रंथ प्रदर्शन"
    },
    "subtitle": {
      "en": "Digital & Off-Campus • MPKV Rahuri",
      "mr": "Digital & Off-Campus • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of News & Book Exhibitions, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे बातम्या व ग्रंथ प्रदर्शन अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-news-events",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library news events",
      "library",
      "digital & off-campus",
      "news & book exhibitions",
      "बातम्या व ग्रंथ प्रदर्शन"
    ]
  },
  {
    "id": "page_library-off-campus",
    "title": {
      "en": "Off Campus Libraries",
      "mr": "विभागीय महाविद्यालय ग्रंथालये"
    },
    "subtitle": {
      "en": "Digital & Off-Campus • MPKV Rahuri",
      "mr": "Digital & Off-Campus • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Off Campus Libraries, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विभागीय महाविद्यालय ग्रंथालये अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-off-campus",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library off campus",
      "library",
      "digital & off-campus",
      "off campus libraries",
      "विभागीय महाविद्यालय ग्रंथालये"
    ]
  },
  {
    "id": "page_library-sections",
    "title": {
      "en": "Library Sections",
      "mr": "ग्रंथालय विभाग"
    },
    "subtitle": {
      "en": "About & Collections • MPKV Rahuri",
      "mr": "About & Collections • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Library Sections, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे ग्रंथालय विभाग अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-sections",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library sections",
      "library",
      "about & collections",
      "library sections",
      "ग्रंथालय विभाग"
    ]
  },
  {
    "id": "page_library-services",
    "title": {
      "en": "Library Services",
      "mr": "ग्रंथालय सेवा"
    },
    "subtitle": {
      "en": "About & Collections • MPKV Rahuri",
      "mr": "About & Collections • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Library Services, under Library category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे ग्रंथालय सेवा अधिकृत माहिती पृष्ठ."
    },
    "href": "/library-services",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "library services",
      "library",
      "about & collections",
      "library services",
      "ग्रंथालय सेवा"
    ]
  },
  {
    "id": "page_mpkv-at-a-glance",
    "title": {
      "en": "MPKV at a Glance",
      "mr": "दृष्टीक्षेपात म.फु.कृ.वि."
    },
    "subtitle": {
      "en": "About University • MPKV Rahuri",
      "mr": "About University • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of MPKV at a Glance, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे दृष्टीक्षेपात म.फु.कृ.वि. अधिकृत माहिती पृष्ठ."
    },
    "href": "/mpkv-at-a-glance",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "mpkv at a glance",
      "home",
      "about university",
      "mpkv at a glance",
      "दृष्टीक्षेपात म.फु.कृ.वि."
    ]
  },
  {
    "id": "page_nodal-cell",
    "title": {
      "en": "ICAR Nodal Cell",
      "mr": "भा.कृ.अनु.प. नोडल सेल"
    },
    "subtitle": {
      "en": "ICAR Affairs • MPKV Rahuri",
      "mr": "ICAR Affairs • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of ICAR Nodal Cell, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे भा.कृ.अनु.प. नोडल सेल अधिकृत माहिती पृष्ठ."
    },
    "href": "/nodal-cell",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "nodal cell",
      "education",
      "icar affairs",
      "icar nodal cell",
      "भा.कृ.अनु.प. नोडल सेल"
    ]
  },
  {
    "id": "page_nursery-stock",
    "title": {
      "en": "Planting Materials",
      "mr": "रोपवाटिका व कलमे"
    },
    "subtitle": {
      "en": "Inputs • MPKV Rahuri",
      "mr": "Inputs • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Planting Materials, under Farmer Services category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे रोपवाटिका व कलमे अधिकृत माहिती पृष्ठ."
    },
    "href": "/nursery-stock",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "nursery stock",
      "farmer services",
      "inputs",
      "planting materials",
      "रोपवाटिका व कलमे"
    ]
  },
  {
    "id": "page_officers-directory",
    "title": {
      "en": "Officers",
      "mr": "अधिकारी"
    },
    "subtitle": {
      "en": "Officers • MPKV Rahuri",
      "mr": "Officers • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Officers, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे अधिकारी अधिकृत माहिती पृष्ठ."
    },
    "href": "/officers-directory",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "officers directory",
      "officers",
      "officers",
      "अधिकारी"
    ]
  },
  {
    "id": "page_photo-gallery",
    "title": {
      "en": "Photo & Media Gallery",
      "mr": "छायाचित्रे व माध्यम दालन"
    },
    "subtitle": {
      "en": "Media • MPKV Rahuri",
      "mr": "Media • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Photo & Media Gallery, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे छायाचित्रे व माध्यम दालन अधिकृत माहिती पृष्ठ."
    },
    "href": "/photo-gallery",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "photo gallery",
      "home",
      "media",
      "photo & media gallery",
      "छायाचित्रे व माध्यम दालन"
    ]
  },
  {
    "id": "page_pme-cell",
    "title": {
      "en": "Priority Setting, Monitoring & Evaluation (PME) Cell",
      "mr": "प्राधान्यक्रम निर्धारण, सनियंत्रण व मूल्यमापन कक्ष (PME)"
    },
    "subtitle": {
      "en": "Overview & Schemes • MPKV Rahuri",
      "mr": "Overview & Schemes • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Priority Setting, Monitoring & Evaluation (PME) Cell, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे प्राधान्यक्रम निर्धारण, सनियंत्रण व मूल्यमापन कक्ष (PME) अधिकृत माहिती पृष्ठ."
    },
    "href": "/pme-cell",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "pme cell",
      "research",
      "overview & schemes",
      "priority setting, monitoring & evaluation (pme) cell",
      "प्राधान्यक्रम निर्धारण, सनियंत्रण व मूल्यमापन कक्ष (PME)"
    ]
  },
  {
    "id": "page_portal-login",
    "title": {
      "en": "Employee & Student Portal Login",
      "mr": "कर्मचारी व विद्यार्थी पोर्टल प्रवेश"
    },
    "subtitle": {
      "en": "University Portals • MPKV Rahuri",
      "mr": "University Portals • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Employee & Student Portal Login, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कर्मचारी व विद्यार्थी पोर्टल प्रवेश अधिकृत माहिती पृष्ठ."
    },
    "href": "/portal-login",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "portal login",
      "home",
      "university portals",
      "employee & student portal login",
      "कर्मचारी व विद्यार्थी पोर्टल प्रवेश"
    ]
  },
  {
    "id": "page_post-graduate-institute-rahuri",
    "title": {
      "en": "Government Post Graduate Institute, Rahuri",
      "mr": "शासकीय पदव्युत्तर संस्था, राहुरी"
    },
    "subtitle": {
      "en": "Colleges • MPKV Rahuri",
      "mr": "Colleges • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Government Post Graduate Institute, Rahuri, under Education category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे शासकीय पदव्युत्तर संस्था, राहुरी अधिकृत माहिती पृष्ठ."
    },
    "href": "/post-graduate-institute-rahuri",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "post graduate institute rahuri",
      "education",
      "colleges",
      "government post graduate institute, rahuri",
      "शासकीय पदव्युत्तर संस्था, राहुरी"
    ]
  },
  {
    "id": "page_privacy-policy",
    "title": {
      "en": "Website Policies & Terms",
      "mr": "वेबसाइट वापर नियमावली व धोरण"
    },
    "subtitle": {
      "en": "Policies • MPKV Rahuri",
      "mr": "Policies • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Website Policies & Terms, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे वेबसाइट वापर नियमावली व धोरण अधिकृत माहिती पृष्ठ."
    },
    "href": "/privacy-policy",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "privacy policy",
      "home",
      "policies",
      "website policies & terms",
      "वेबसाइट वापर नियमावली व धोरण"
    ]
  },
  {
    "id": "page_recruitment",
    "title": {
      "en": "Recruitment & Job Vacancies",
      "mr": "नोकरभरती व जाहिराती"
    },
    "subtitle": {
      "en": "Careers & Recruitment • MPKV Rahuri",
      "mr": "Careers & Recruitment • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Recruitment & Job Vacancies, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे नोकरभरती व जाहिराती अधिकृत माहिती पृष्ठ."
    },
    "href": "/recruitment",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "recruitment",
      "officers",
      "careers & recruitment",
      "recruitment & job vacancies",
      "नोकरभरती व जाहिराती"
    ]
  },
  {
    "id": "page_research-at-a-glance",
    "title": {
      "en": "Research at a Glance",
      "mr": "दृष्टीक्षेपात संशोधन"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "Overview & Profile • मफुकृवि राहुरी"
    },
    "description": {
      "en": "MPKV Rahuri Research at a Glance — 27 Research Stations, 342 Varieties, 1,907+ Agro Technologies, 13 Patents, 62 Apps, and Advance Digital Agriculture (CAAST-CSAWM, Drones, AI & AWS Irrigation).",
      "mr": "दृष्टीक्षेपात संशोधन — २७ संशोधन केंद्रे, ३४२ वाण, १९०७+ तंत्रज्ञान, १३ पेटंट्स, ६२ अ‍ॅप्स आणि प्रगत डिजिटल शेती (CAAST-CSAWM, ड्रोन, AI व AWS सिंचन)."
    },
    "href": "/research-at-a-glance",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research at a glance",
      "research",
      "overview & profile",
      "advance digital agriculture",
      "digital agriculture",
      "caast-csawm",
      "drone rpto",
      "precision farming",
      "प्रगत डिजिटल शेती",
      "दृष्टीक्षेपात संशोधन"
    ]
  },
  {
    "id": "page_research-central-plateau-zone",
    "title": {
      "en": "Central Plateau Zone",
      "mr": "मध्य पठार विभाग"
    },
    "subtitle": {
      "en": "Agro-Climatic Research Stations • MPKV Rahuri",
      "mr": "Agro-Climatic Research Stations • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Central Plateau Zone, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे मध्य पठार विभाग अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-central-plateau-zone",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research central plateau zone",
      "research",
      "agro-climatic research stations",
      "central plateau zone",
      "मध्य पठार विभाग"
    ]
  },
  {
    "id": "page_research-externally-funded-projects",
    "title": {
      "en": "Externally Funded Projects",
      "mr": "बाह्य अनुदानीत प्रकल्प"
    },
    "subtitle": {
      "en": "Research Schemes • MPKV Rahuri",
      "mr": "Research Schemes • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Externally Funded Projects, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे बाह्य अनुदानीत प्रकल्प अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-externally-funded-projects",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research externally funded projects",
      "research",
      "research schemes",
      "externally funded projects",
      "बाह्य अनुदानीत प्रकल्प"
    ]
  },
  {
    "id": "page_research-farm-implements",
    "title": {
      "en": "Farm Implements & Machinery",
      "mr": "शेती अवजारे व यंत्रे"
    },
    "subtitle": {
      "en": "Technology & Releases • MPKV Rahuri",
      "mr": "Technology & Releases • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Farm Implements & Machinery, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे शेती अवजारे व यंत्रे अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research farm implements",
      "research",
      "technology & releases",
      "farm implements & machinery",
      "शेती अवजारे व यंत्रे"
    ]
  },
  {
    "id": "page_research-icar-aicrp",
    "title": {
      "en": "ICAR-AICRP",
      "mr": "अखिल भारतीय समन्वित प्रकल्प (AICRP)"
    },
    "subtitle": {
      "en": "Research Schemes • MPKV Rahuri",
      "mr": "Research Schemes • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of ICAR-AICRP, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे अखिल भारतीय समन्वित प्रकल्प (AICRP) अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-icar-aicrp",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research icar aicrp",
      "research",
      "research schemes",
      "icar-aicrp",
      "अखिल भारतीय समन्वित प्रकल्प (AICRP)"
    ]
  },
  {
    "id": "page_research-non-plan-state-schemes",
    "title": {
      "en": "Non-Plan State Schemes",
      "mr": "राज्य शासन योजना"
    },
    "subtitle": {
      "en": "Research Schemes • MPKV Rahuri",
      "mr": "Research Schemes • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Non-Plan State Schemes, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे राज्य शासन योजना अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-non-plan-state-schemes",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research non plan state schemes",
      "research",
      "research schemes",
      "non-plan state schemes",
      "राज्य शासन योजना"
    ]
  },
  {
    "id": "page_research-organizational-profile",
    "title": {
      "en": "Organizational Profile",
      "mr": "संस्थात्मक संरचना"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "Overview & Profile • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Organizational Profile, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे संस्थात्मक संरचना अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-organizational-profile",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research organizational profile",
      "research",
      "overview & profile",
      "organizational profile",
      "संस्थात्मक संरचना"
    ]
  },
  {
    "id": "page_research-directorate",
    "title": {
      "en": "Directorate of Research — Officers & Faculty",
      "mr": "संशोधन संचालनालय — अधिकारी व तज्ज्ञ वृंद"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "संशोधन संचालनालय • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official directory of Associate Directors, Deputy Directors of Research, and Research Editor at Directorate of Research, MPKV Rahuri.",
      "mr": "महात्मा फुले कृषि विद्यापीठाच्या संशोधन संचालनालयातील सहयोगी संचालक, उप संशोधन संचालक व संशोधन संपादक यांचा अधिकृत संपर्क कक्ष."
    },
    "href": "/research/directorate",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "directorate of research",
      "dorfaculty",
      "associate director of research",
      "deputy director of research",
      "research editor",
      "dr balasaheb patil",
      "dr jitendra dorge",
      "dr bhaupatil gavit",
      "dr sanjay todmal",
      "संशोधन संचालनालय"
    ]
  },
  {
    "id": "page_research-patents",
    "title": {
      "en": "Registered Patents",
      "mr": "नोंदणीकृत पेटंट्स"
    },
    "subtitle": {
      "en": "Technology & Releases • MPKV Rahuri",
      "mr": "Technology & Releases • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Registered Patents, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे नोंदणीकृत पेटंट्स अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-patents",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research patents",
      "research",
      "technology & releases",
      "registered patents",
      "नोंदणीकृत पेटंट्स"
    ]
  },
  {
    "id": "page_research-plain-zone",
    "title": {
      "en": "Plain Zone",
      "mr": "पठार विभाग"
    },
    "subtitle": {
      "en": "Agro-Climatic Research Stations • MPKV Rahuri",
      "mr": "Agro-Climatic Research Stations • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Plain Zone, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे पठार विभाग अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-plain-zone",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research plain zone",
      "research",
      "agro-climatic research stations",
      "plain zone",
      "पठार विभाग"
    ]
  },
  {
    "id": "page_research-recommendations",
    "title": {
      "en": "Agro Recommendations",
      "mr": "कृषि शिफारसी"
    },
    "subtitle": {
      "en": "Technology & Releases • MPKV Rahuri",
      "mr": "Technology & Releases • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Agro Recommendations, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे कृषि शिफारसी अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-recommendations",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research recommendations",
      "research",
      "technology & releases",
      "agro recommendations",
      "कृषि शिफारसी"
    ]
  },
  {
    "id": "page_research-review-mechanism",
    "title": {
      "en": "Research Review Mechanism",
      "mr": "संशोधन पुनरावलोकन यंत्रणा"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "Overview & Profile • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Research Review Mechanism, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे संशोधन पुनरावलोकन यंत्रणा अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-review-mechanism",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research review mechanism",
      "research",
      "overview & profile",
      "research review mechanism",
      "संशोधन पुनरावलोकन यंत्रणा"
    ]
  },
  {
    "id": "page_research-scarcity-zone",
    "title": {
      "en": "Scarcity Zone",
      "mr": "अवर्षणग्रस्त विभाग"
    },
    "subtitle": {
      "en": "Agro-Climatic Research Stations • MPKV Rahuri",
      "mr": "Agro-Climatic Research Stations • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Scarcity Zone, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे अवर्षणग्रस्त विभाग अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-scarcity-zone",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research scarcity zone",
      "research",
      "agro-climatic research stations",
      "scarcity zone",
      "अवर्षणग्रस्त विभाग"
    ]
  },
  {
    "id": "page_research-sub-montane-zone",
    "title": {
      "en": "Sub-Montane Zone",
      "mr": "उप-पर्वतीय विभाग"
    },
    "subtitle": {
      "en": "Agro-Climatic Research Stations • MPKV Rahuri",
      "mr": "Agro-Climatic Research Stations • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Sub-Montane Zone, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे उप-पर्वतीय विभाग अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-sub-montane-zone",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research sub montane zone",
      "research",
      "agro-climatic research stations",
      "sub-montane zone",
      "उप-पर्वतीय विभाग"
    ]
  },
  {
    "id": "page_research-thrust-areas",
    "title": {
      "en": "Thrust Areas",
      "mr": "संशोधन प्राधान्यक्रम"
    },
    "subtitle": {
      "en": "Overview & Profile • MPKV Rahuri",
      "mr": "Overview & Profile • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Thrust Areas, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे संशोधन प्राधान्यक्रम अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-thrust-areas",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research thrust areas",
      "research",
      "overview & profile",
      "thrust areas",
      "संशोधन प्राधान्यक्रम"
    ]
  },
  {
    "id": "page_research-varieties",
    "title": {
      "en": "Crop Varieties Released",
      "mr": "विकसित पीक वाण"
    },
    "subtitle": {
      "en": "Technology & Releases • MPKV Rahuri",
      "mr": "Technology & Releases • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official catalog of 342 crop varieties released by MPKV Rahuri across 14 crop categories.",
      "mr": "महात्मा फुले कृषि विद्यापीठाने विकसित केलेल्या ३४२ पीक वाणांचे अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-varieties",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research varieties",
      "research",
      "technology & releases",
      "crop varieties released",
      "342 varieties",
      "३४२ वाण",
      "विकसित पीक वाण"
    ]
  },
  {
    "id": "page_national-honours-awards",
    "title": {
      "en": "National Honours & Awards",
      "mr": "राष्ट्रीय सन्मान व पुरस्कार"
    },
    "subtitle": {
      "en": "ICAR Standing, PPV&FRA & AICRP Recognitions",
      "mr": "ICAR मानांकन, PPV&FRA व AICRP पुरस्कार"
    },
    "description": {
      "en": "Official roll of honour showcasing MPKV Rahuri's ICAR Grade 'A' standing, PPV&FRA national awards, Best AICRP Research Centre honours, and Golden Jubilee laurels.",
      "mr": "महात्मा फुले कृषी विद्यापीठ राहुरीचे ICAR 'अ' श्रेणी मानांकन, PPV&FRA राष्ट्रीय पुरस्कार, सर्वोत्कृष्ट AICRP केंद्रे व सुवर्ण महोत्सवी सन्मान."
    },
    "href": "/national-honours-awards",
    "category": "pages",
    "categoryLabel": {
      "en": "University Honours",
      "mr": "विद्यापीठ सन्मान"
    },
    "keywords": [
      "national honours",
      "awards",
      "honours",
      "icar",
      "ppvfra",
      "aicrp",
      "accreditation",
      "recognitions",
      "राष्ट्रीय सन्मान",
      "पुरस्कार"
    ]
  },
  {
    "id": "page_research-western-ghat-zone",
    "title": {
      "en": "Western Ghat Zone",
      "mr": "पश्चिम घाट विभाग"
    },
    "subtitle": {
      "en": "Agro-Climatic Research Stations • MPKV Rahuri",
      "mr": "Agro-Climatic Research Stations • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Western Ghat Zone, under Research category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे पश्चिम घाट विभाग अधिकृत माहिती पृष्ठ."
    },
    "href": "/research-western-ghat-zone",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "research western ghat zone",
      "research",
      "agro-climatic research stations",
      "western ghat zone",
      "पश्चिम घाट विभाग"
    ]
  },
  {
    "id": "page_seeds-availability",
    "title": {
      "en": "Seeds",
      "mr": "बियाणे"
    },
    "subtitle": {
      "en": "Inputs • MPKV Rahuri",
      "mr": "Inputs • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Seeds, under Farmer Services category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे बियाणे अधिकृत माहिती पृष्ठ."
    },
    "href": "/seeds-availability",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "seeds availability",
      "farmer services",
      "inputs",
      "seeds",
      "बियाणे"
    ]
  },
  {
    "id": "page_student-admission-procedure",
    "title": {
      "en": "Admission Procedure",
      "mr": "प्रवेश प्रक्रिया"
    },
    "subtitle": {
      "en": "Welfare & Facilities • MPKV Rahuri",
      "mr": "Welfare & Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Admission Procedure, under Students category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे प्रवेश प्रक्रिया अधिकृत माहिती पृष्ठ."
    },
    "href": "/student-admission-procedure",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "student admission procedure",
      "students",
      "welfare & facilities",
      "admission procedure",
      "प्रवेश प्रक्रिया"
    ]
  },
  {
    "id": "page_student-circulars",
    "title": {
      "en": "Student Circulars & Notices",
      "mr": "विद्यार्थी परिपत्रके"
    },
    "subtitle": {
      "en": "Welfare & Facilities • MPKV Rahuri",
      "mr": "Welfare & Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Student Circulars & Notices, under Students category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विद्यार्थी परिपत्रके अधिकृत माहिती पृष्ठ."
    },
    "href": "/student-circulars",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "student circulars",
      "students",
      "welfare & facilities",
      "student circulars & notices",
      "विद्यार्थी परिपत्रके"
    ]
  },
  {
    "id": "page_student-complaints",
    "title": {
      "en": "Student Grievance & Complaints",
      "mr": "तक्रार निवारण व अँटी रॅगिंग"
    },
    "subtitle": {
      "en": "Welfare & Facilities • MPKV Rahuri",
      "mr": "Welfare & Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Student Grievance & Complaints, under Students category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे तक्रार निवारण व अँटी रॅगिंग अधिकृत माहिती पृष्ठ."
    },
    "href": "/student-complaints",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "student complaints",
      "students",
      "welfare & facilities",
      "student grievance & complaints",
      "तक्रार निवारण व अँटी रॅगिंग"
    ]
  },
  {
    "id": "page_student-hostels",
    "title": {
      "en": "Hostel Accommodation",
      "mr": "वसतिगृहे"
    },
    "subtitle": {
      "en": "Welfare & Facilities • MPKV Rahuri",
      "mr": "Welfare & Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Hostel Accommodation, under Students category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे वसतिगृहे अधिकृत माहिती पृष्ठ."
    },
    "href": "/student-hostels",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "student hostels",
      "students",
      "welfare & facilities",
      "hostel accommodation",
      "वसतिगृहे"
    ]
  },
  {
    "id": "page_student-international-cell",
    "title": {
      "en": "International Students Cell",
      "mr": "आंतरराष्ट्रीय विद्यार्थी कक्ष"
    },
    "subtitle": {
      "en": "Welfare & Facilities • MPKV Rahuri",
      "mr": "Welfare & Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of International Students Cell, under Students category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे आंतरराष्ट्रीय विद्यार्थी कक्ष अधिकृत माहिती पृष्ठ."
    },
    "href": "/student-international-cell",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "student international cell",
      "students",
      "welfare & facilities",
      "international students cell",
      "आंतरराष्ट्रीय विद्यार्थी कक्ष"
    ]
  },
  {
    "id": "page_student-pgi-form",
    "title": {
      "en": "Students Form (PGI)",
      "mr": "विद्यार्थी अर्ज (PGI)"
    },
    "subtitle": {
      "en": "Welfare & Facilities • MPKV Rahuri",
      "mr": "Welfare & Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Students Form (PGI), under Students category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विद्यार्थी अर्ज (PGI) अधिकृत माहिती पृष्ठ."
    },
    "href": "/student-pgi-form",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "student pgi form",
      "students",
      "welfare & facilities",
      "students form (pgi)",
      "विद्यार्थी अर्ज (PGI)"
    ]
  },
  {
    "id": "page_student-diploma-eligibility",
    "title": {
      "en": "Diploma Eligibility",
      "mr": "कृषि पदविका अभ्यासक्रम प्रवेश पात्रता"
    },
    "subtitle": {
      "en": "Admission Eligibility • MPKV Rahuri",
      "mr": "प्रवेश पात्रता निकष • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official eligibility criteria for Diploma in Agricultural Technology (Marathi Medium, 2 Years) — Maharashtra State Board Std. 10th (SSC) or equivalent examination pass.",
      "mr": "कृषि तंत्र पदविका (मराठी माध्यम, २ वर्षे) अभ्यासक्रम प्रवेश पात्रता — इयत्ता १० वी किंवा समकक्ष परीक्षा उत्तीर्ण."
    },
    "href": "/students/diploma-eligibility",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "diploma eligibility",
      "eligibility diploma",
      "कृषि पदविका अभ्यासक्रम प्रवेश पात्रता",
      "कृषि तंत्र पदविका",
      "10th ssc",
      "students"
    ]
  },
  {
    "id": "page_student-sports",
    "title": {
      "en": "Sports & Gymnasium",
      "mr": "क्रीडा व व्यायामशाळा"
    },
    "subtitle": {
      "en": "Welfare & Facilities • MPKV Rahuri",
      "mr": "Welfare & Facilities • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official MPKV Rahuri Sports, Gymnasium, Kridabhavan, Swimming Pool, NSS, 2002–2026 Sports Achievements, and 2025-26 Sports Circulars across 14 constituent and 86 affiliated colleges (21,802 students).",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे क्रीडाभवन, व्यायामशाळा, जलतरण तलाव, NSS, २००२–२०२६ क्रीडा यश व क्रीडा परिपत्रके."
    },
    "href": "/students/sports",
    "category": "academics",
    "categoryLabel": {
      "en": "Students Corner",
      "mr": "विद्यार्थी दालन"
    },
    "keywords": [
      "student sports",
      "students",
      "welfare & facilities",
      "sports & gymnasium",
      "kridabhavan",
      "aiu sport cal",
      "football selection trials",
      "national service scheme",
      "nss",
      "dr. v. r. awari",
      "dr. b. g. rathod",
      "क्रीडा व व्यायामशाळा"
    ]
  },
  {
    "id": "page_tenders",
    "title": {
      "en": "Tenders & e-Procurement",
      "mr": "ई-निविदा व खरेदी"
    },
    "subtitle": {
      "en": "Procurement • MPKV Rahuri",
      "mr": "Procurement • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Tenders & e-Procurement, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे ई-निविदा व खरेदी अधिकृत माहिती पृष्ठ."
    },
    "href": "/tenders",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "tenders",
      "officers",
      "procurement",
      "tenders & e-procurement",
      "ई-निविदा व खरेदी"
    ]
  },
  {
    "id": "page_transparency-and-grievance",
    "title": {
      "en": "Right to Public Services",
      "mr": "लोकसेवा हक्क कायदा"
    },
    "subtitle": {
      "en": "University • MPKV Rahuri",
      "mr": "University • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Right to Public Services, under Home category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे लोकसेवा हक्क कायदा अधिकृत माहिती पृष्ठ."
    },
    "href": "/transparency-and-grievance",
    "category": "pages",
    "categoryLabel": {
      "en": "University Pages",
      "mr": "विद्यापीठ पृष्ठे"
    },
    "keywords": [
      "transparency and grievance",
      "home",
      "university",
      "right to public services",
      "लोकसेवा हक्क कायदा"
    ]
  },
  {
    "id": "page_university-engineer-works",
    "title": {
      "en": "University Engineer & Works Division",
      "mr": "विद्यापीठ अभियंता व बांधकाम विभाग"
    },
    "subtitle": {
      "en": "Works & Infrastructure • MPKV Rahuri",
      "mr": "Works & Infrastructure • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of University Engineer & Works Division, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे विद्यापीठ अभियंता व बांधकाम विभाग अधिकृत माहिती पृष्ठ."
    },
    "href": "/university-engineer-works",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "university engineer works",
      "officers",
      "works & infrastructure",
      "university engineer & works division",
      "विद्यापीठ अभियंता व बांधकाम विभाग"
    ]
  },
  {
    "id": "page_vc-desk",
    "title": {
      "en": "Vice Chancellor's Desk",
      "mr": "मा. कुलगुरू कार्यालय"
    },
    "subtitle": {
      "en": "Leadership • MPKV Rahuri",
      "mr": "Leadership • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Official institutional portal section of Vice Chancellor's Desk, under Officers category.",
      "mr": "महात्मा फुले कृषि विद्यापीठाचे मा. कुलगुरू कार्यालय अधिकृत माहिती पृष्ठ."
    },
    "href": "/vc-desk",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "vc desk",
      "officers",
      "leadership",
      "vice chancellor's desk",
      "मा. कुलगुरू कार्यालय"
    ]
  },
  {
    "id": "portal_seeds_availability",
    "title": {
      "en": "Real-Time Seeds Availability & Booking",
      "mr": "थेट बियाणे उपलब्धता व नोंदणी कक्ष"
    },
    "subtitle": {
      "en": "Central Seed Desk • Live University Stock",
      "mr": "मध्यवर्ती बियाणे विक्री कक्ष • थेट विद्यापीठ साठा"
    },
    "description": {
      "en": "Check live university certified seed availability for Chickpea, Wheat, Soybean, Sorghum, Onion and other crop varieties.",
      "mr": "हरभरा, गहू, ज्वारी, सोयाबीन, कांदा व इतर पिकांच्या प्रमाणित बियाण्यांची थेट उपलब्धता तपासा."
    },
    "href": "/seeds-availability",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "seed availability",
      "seeds",
      "wheat seed",
      "gram seed",
      "chickpea",
      "phule vikram",
      "बियाणे",
      "बियाणे उपलब्धता",
      "गहू बियाणे",
      "हरभरा बियाणे",
      "साठा",
      "खरेदी"
    ],
    "badge": {
      "en": "Live Portal",
      "mr": "थेट पोर्टल"
    }
  },
  {
    "id": "portal_nursery_stock",
    "title": {
      "en": "Horticulture & Forestry Nursery Stock Availability",
      "mr": "फळझाडे व वनवृक्ष रोपवाटिका साठा उपलब्धता"
    },
    "subtitle": {
      "en": "Central Nursery Rahuri • Fruit Plants & Saplings",
      "mr": "मध्यवर्ती रोपवाटिका राहुरी • कलमे व रोपे"
    },
    "description": {
      "en": "Browse certified grafted fruit saplings including Pomegranate Bhagwa, Mango Kesar, Guava Sardar, Custard Apple, and agro-forestry species.",
      "mr": "डाळिंब भगवा, केशर आंबा, सरदार पेरू, सिताफळ व वनवृक्षांची दर्जेदार कलमे व रोपे उपलब्धतेची माहिती."
    },
    "href": "/nursery-stock",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "nursery",
      "saplings",
      "plants",
      "pomegranate",
      "mango",
      "fruit trees",
      "रोपवाटिका",
      "कलमे",
      "रोपे",
      "डाळिंब",
      "आंबा",
      "पेरू",
      "फळबाग"
    ],
    "badge": {
      "en": "Live Portal",
      "mr": "थेट पोर्टल"
    }
  },
  {
    "id": "portal_farm_implements",
    "title": {
      "en": "Agricultural Implements & Farm Machinery Rates",
      "mr": "कृषि अवजारे व यंत्रसामग्री दर व तपशील"
    },
    "subtitle": {
      "en": "Dr. AS CAET Rahuri • Implement Testing & Sales",
      "mr": "डॉ. अण्णासाहेब शिंदे कृषि अभियांत्रिकी महाविद्यालय"
    },
    "description": {
      "en": "Specifications and prices for university-developed farm equipment, tractor implements, sprayers, detrasher, and processing machines.",
      "mr": "विद्यापीठ विकसित कृषि अवजारे, ट्रॅक्टरचलित यंत्रे, पाचट कुट्टी यंत्र, फवारणी यंत्रे व प्रक्रिया यंत्रसामग्रीचे अधिकृत दर."
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "farm implements",
      "machinery",
      "tractor",
      "shredder",
      "cutter",
      "कृषि अवजारे",
      "यंत्रसामग्री",
      "ट्रॅक्टर",
      "अवजारे दर"
    ],
    "badge": {
      "en": "Equipment",
      "mr": "अवजारे"
    }
  },
  {
    "id": "service_seed_desk_phone",
    "title": {
      "en": "Central Seed Desk Hotline (02426-243338)",
      "mr": "मध्यवर्ती बियाणे विक्री कक्ष हेल्पलाईन (०२४२६-२४३३३८)"
    },
    "subtitle": {
      "en": "Direct Helpline • Monday to Friday 10 AM to 5 PM",
      "mr": "थेट हेल्पलाईन • सोमवार ते शुक्रवार सकाळी १० ते ५"
    },
    "description": {
      "en": "Contact Rahuri central seed store directly for booking queries, variety information and dispatch status.",
      "mr": "बियाणे बुकिंग, वाण माहिती व प्रेषण चौकशीसाठी राहुरी मध्यवर्ती बियाणे विक्री कक्षाशी थेट संपर्क साधा."
    },
    "href": "tel:02426243338",
    "category": "services",
    "categoryLabel": {
      "en": "Contacts & Helpline",
      "mr": "संपर्क व मदत कक्ष"
    },
    "keywords": [
      "seed phone",
      "seed helpline",
      "phone number",
      "contact seed",
      "02426243338",
      "बियाणे फोन",
      "हेल्पलाईन",
      "संपर्क क्रमांक"
    ],
    "badge": {
      "en": "Phone",
      "mr": "फोन"
    }
  },
  {
    "id": "portal_irins_faculty",
    "title": {
      "en": "Faculty Profile Portal (IRINS - INFLIBNET)",
      "mr": "प्राध्यापक माहिती व संशोधन पोर्टल (IRINS)"
    },
    "subtitle": {
      "en": "National Science & Faculty Research Network",
      "mr": "राष्ट्रीय संशोधन व प्राध्यापक नेटवर्क"
    },
    "description": {
      "en": "Search research publications, patents, scientific citations, and academic credentials of MPKV professors and scientists.",
      "mr": "मफुकृवि मधील शास्त्रज्ञ व प्राध्यापकांची संशोधन प्रकाशने, पेटंट्स व शैक्षणिक पार्श्वभूमीची माहिती."
    },
    "href": "https://mpkv.irins.org/",
    "external": true,
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "irins",
      "faculty",
      "professors",
      "scientists",
      "publications",
      "citations",
      "प्राध्यापक",
      "शास्त्रज्ञ",
      "संशोधन"
    ],
    "badge": {
      "en": "External",
      "mr": "बाह्य पोर्टल"
    }
  },
  {
    "id": "service_phule_radio",
    "title": {
      "en": "Phule Krishi Vahini 90.8 FM (Community Radio)",
      "mr": "फुले कृषि वाहिनी ९०.८ एफएम (कृषि कम्युनिटी रेडिओ)"
    },
    "subtitle": {
      "en": "Farmer Broadcast Station • Daily Audio Advisories",
      "mr": "शेतकरी प्रसारण केंद्र • दररोज कृषी मार्गदर्शन"
    },
    "description": {
      "en": "Daily community broadcasts for farmers on crop practices, pest advisories, livestock management, and rural youth guidance.",
      "mr": "शेतकऱ्यांसाठी पीक संरक्षण, पशुसंवर्धन, हवामान व आधुनिक तंत्रज्ञानावर आधारित दररोजचे रेडिओ प्रसारण."
    },
    "href": "/#farmer-first",
    "category": "extension",
    "categoryLabel": {
      "en": "Extension & KVKs",
      "mr": "विस्तार व केव्हीके"
    },
    "keywords": [
      "radio",
      "fm radio",
      "phule fm",
      "90.8 fm",
      "audio advisory",
      "रेडिओ",
      "फुले एफएम",
      "कृषि वाहिनी"
    ],
    "badge": {
      "en": "Media",
      "mr": "माध्यम"
    }
  },
  {
    "id": "service_audio_songs",
    "title": {
      "en": "National Anthem, MPKV University Song & Maharashtra Rajya Geet",
      "mr": "राष्ट्रगीत, मफुकृवि विद्यापीठ गीत व महाराष्ट्र राज्यगीत"
    },
    "subtitle": {
      "en": "Official Audio Center • MPKV Rahuri",
      "mr": "अधिकृत ऑडिओ कक्ष • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Listen to the National Anthem of India (Jana Gana Mana), official MPKV University anthem, and Maharashtra State song (Garja Maharashtra Majha).",
      "mr": "भारताचे राष्ट्रगीत (जन गण मन), महात्मा फुले कृषि विद्यापीठ अधिकृत विद्यापीठ गीत आणि गर्जा महाराष्ट्र माझा राज्यगीत ऐका."
    },
    "href": "/audio-center",
    "category": "facilities",
    "categoryLabel": {
      "en": "Library & Facilities",
      "mr": "ग्रंथालय व सुविधा"
    },
    "keywords": [
      "national anthem",
      "jana gana mana",
      "university song",
      "rajya geet",
      "audio",
      "anthem",
      "राष्ट्रगीत",
      "जन गण मन",
      "विद्यापीठ गीत",
      "राज्यगीत",
      "गाणे"
    ],
    "badge": {
      "en": "Audio",
      "mr": "ऑडिओ"
    }
  },
  {
    "id": "portal_alumni_caet",
    "title": {
      "en": "Dr. Annasaheb Shinde Government College of Agricultural Engineering & Technology, Rahuri Alumni Portal (Agroneers)",
      "mr": "डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी माजी विद्यार्थी संघ (Agroneers)"
    },
    "subtitle": {
      "en": "Official CAET Alumni Association • Global Network",
      "mr": "अधिकृत माजी विद्यार्थी संघटना • जागतिक नेटवर्क"
    },
    "description": {
      "en": "Official alumni web portal for Dr. Annasaheb Shinde Government College of Agricultural Engineering & Technology, Rahuri.",
      "mr": "डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी अधिकृत माजी विद्यार्थी वेब पोर्टल."
    },
    "href": "https://agroneers-rahuri.web.app/",
    "external": true,
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "alumni",
      "agroneers",
      "caet alumni",
      "engineering alumni",
      "rahuri alumni",
      "माजी विद्यार्थी",
      "अ‍ॅग्रोनियर्स"
    ],
    "badge": {
      "en": "External",
      "mr": "बाह्य पोर्टल"
    }
  },
  {
    "id": "page_alumni",
    "title": {
      "en": "University Alumni Association & College Networks",
      "mr": "विद्यापीठ माजी विद्यार्थी संघटना व नेटवर्क"
    },
    "subtitle": {
      "en": "Student & Stakeholder Desk • MPKV Rahuri",
      "mr": "विद्यार्थी व हितधारक कक्ष • मफुकृवि राहुरी"
    },
    "description": {
      "en": "Connect with alumni chapters across Pune, Dhule, Kolhapur, and Rahuri CAET.",
      "mr": "पुणे, धुळे, कोल्हापूर व राहुरी अभियांत्रिकी माजी विद्यार्थी संघटनांशी जोडा."
    },
    "href": "/alumni",
    "category": "governance",
    "categoryLabel": {
      "en": "Administration & Officers",
      "mr": "प्रशासन व अधिकारी"
    },
    "keywords": [
      "alumni",
      "alumni association",
      "alumni portal",
      "माजी विद्यार्थी",
      "माजी विद्यार्थी संघटना"
    ],
    "badge": {
      "en": "Portal",
      "mr": "दालन"
    }
  },
  {
    "id": "recruitment_rec_1",
    "title": {
      "en": "Notification for the post of Young Professional-II (contractual basis) at Dept of Agricultural Engineering, MPKV, Rahuri.",
      "mr": "कृषि अभियांत्रिकी विभाग, मफुकृवि, राहुरी येथे तरुण व्यावसायिक-२ (कंत्राटी पद्धत) पदाची भरती अधिसूचना."
    },
    "subtitle": {
      "en": "Department of Agricultural Engineering, Rahuri • 13 Nov 2026",
      "mr": "Department of Agricultural Engineering, Rahuri • 13 Nov 2026"
    },
    "description": {
      "en": "Application notification for post at Department of Agricultural Engineering, Rahuri. Published on 13 Nov 2026",
      "mr": "Department of Agricultural Engineering, Rahuri अंतर्गत पदासाठी भरती जाहिरात व अर्ज तपशील. दिनांक: 13 Nov 2026"
    },
    "href": "/media/docs/Young_Professional_II_Agril_Engg_Rahuri.pdf",
    "category": "notices",
    "categoryLabel": {
      "en": "Notices & Recruitment",
      "mr": "सूचना व भरती"
    },
    "keywords": [
      "recruitment",
      "job",
      "vacancy",
      "post",
      "young professional",
      "application",
      "भरती",
      "नोकरी",
      "जाहिरात",
      "पद"
    ],
    "badge": {
      "en": "Job",
      "mr": "भरती"
    }
  },
  {
    "id": "recruitment_rec_2",
    "title": {
      "en": "Notification for the post of Young Professional-I, Department of Agricultural Entomology, MPKV Rahuri",
      "mr": "जाहिरात - तरुण व्यावसायिक १, कीटकशास्त्र विभाग, मफुकृवि, राहुरी"
    },
    "subtitle": {
      "en": "Department of Agricultural Entomology, Rahuri • 05 Nov 2026",
      "mr": "Department of Agricultural Entomology, Rahuri • 05 Nov 2026"
    },
    "description": {
      "en": "Application notification for post at Department of Agricultural Entomology, Rahuri. Published on 05 Nov 2026",
      "mr": "Department of Agricultural Entomology, Rahuri अंतर्गत पदासाठी भरती जाहिरात व अर्ज तपशील. दिनांक: 05 Nov 2026"
    },
    "href": "/media/docs/Young_Professional_I_Entomology_Rahuri.pdf",
    "category": "notices",
    "categoryLabel": {
      "en": "Notices & Recruitment",
      "mr": "सूचना व भरती"
    },
    "keywords": [
      "recruitment",
      "job",
      "vacancy",
      "post",
      "young professional",
      "application",
      "भरती",
      "नोकरी",
      "जाहिरात",
      "पद"
    ],
    "badge": {
      "en": "Job",
      "mr": "भरती"
    }
  },
  {
    "id": "recruitment_rec_3",
    "title": {
      "en": "Notification of the posts of Senior Research Fellow (Contract Basis) in the DUS Network Mission Project on DUS Testing of Chickpea at Pulses Improvement Project, M.P.K.V. Rahuri.",
      "mr": "कडधान्य सुधार प्रकल्प, म.फु.कृ.वि. राहुरी येथील डीयुएस नेटवर्क मिशन प्रकल्पांतर्गत वरिष्ठ संशोधन फेलो (SRF) पदाची अधिसूचना."
    },
    "subtitle": {
      "en": "Pulses Improvement Project, Rahuri • 02 Nov 2026",
      "mr": "Pulses Improvement Project, Rahuri • 02 Nov 2026"
    },
    "description": {
      "en": "Application notification for post at Pulses Improvement Project, Rahuri. Published on 02 Nov 2026",
      "mr": "Pulses Improvement Project, Rahuri अंतर्गत पदासाठी भरती जाहिरात व अर्ज तपशील. दिनांक: 02 Nov 2026"
    },
    "href": "/media/docs/SRF_DUS_Chickpea_Pulses_Project_Rahuri.pdf",
    "category": "notices",
    "categoryLabel": {
      "en": "Notices & Recruitment",
      "mr": "सूचना व भरती"
    },
    "keywords": [
      "recruitment",
      "job",
      "vacancy",
      "post",
      "young professional",
      "application",
      "भरती",
      "नोकरी",
      "जाहिरात",
      "पद"
    ],
    "badge": {
      "en": "Job",
      "mr": "भरती"
    }
  },
  {
    "id": "tender_tnd_1",
    "title": {
      "en": "E-Tender for Central Farm Machinery & Laboratory Instruments at Rahuri Headquarters",
      "mr": "मफुकृवि राहुरी मध्यवर्ती प्रक्षेत्रासाठी अवजारे व प्रयोगशाळा उपकरणे खरेदी ई-निविदा"
    },
    "subtitle": {
      "en": "Tender • Last Date: ",
      "mr": "निविदा • अंतिम दिनांक: "
    },
    "description": {
      "en": "Official procurement e-tender published by MPKV Rahuri. Reference: ",
      "mr": "महात्मा फुले कृषि विद्यापीठ राहुरी अधिकृत खरेदी ई-निविदा. संदर्भ क्रमांक: "
    },
    "href": "/media/docs/MPKV_Rahuri_Tender_Notice.pdf",
    "category": "notices",
    "categoryLabel": {
      "en": "Notices & Recruitment",
      "mr": "सूचना व भरती"
    },
    "keywords": [
      "tender",
      "quotation",
      "procurement",
      "bidding",
      "निविदा",
      "कोटेशन",
      "खरेदी",
      "टेंडर"
    ],
    "badge": {
      "en": "Tender",
      "mr": "निविदा"
    }
  },
  {
    "id": "tender_tnd_2",
    "title": {
      "en": "Quotation Notice for Central University Library RFID Gate & Server Upgradation, Rahuri",
      "mr": "मध्यवर्ती ग्रंथालय राहुरी आर.एफ.आय.डी. व सर्व्हर आधुनिकीकरण दरपत्रक"
    },
    "subtitle": {
      "en": "Tender • Last Date: ",
      "mr": "निविदा • अंतिम दिनांक: "
    },
    "description": {
      "en": "Official procurement e-tender published by MPKV Rahuri. Reference: ",
      "mr": "महात्मा फुले कृषि विद्यापीठ राहुरी अधिकृत खरेदी ई-निविदा. संदर्भ क्रमांक: "
    },
    "href": "/media/docs/Central_Library_Quotation.pdf",
    "category": "notices",
    "categoryLabel": {
      "en": "Notices & Recruitment",
      "mr": "सूचना व भरती"
    },
    "keywords": [
      "tender",
      "quotation",
      "procurement",
      "bidding",
      "निविदा",
      "कोटेशन",
      "खरेदी",
      "टेंडर"
    ],
    "badge": {
      "en": "Tender",
      "mr": "निविदा"
    }
  },
  {
    "id": "seed_crop_0",
    "title": {
      "en": "Berseem - Phule Vardhan",
      "mr": "बरसीम - फुले -वरदान"
    },
    "subtitle": {
      "en": "Truthful Seed • Rate: 400/- Rs. (Per Bag 1 kg)",
      "mr": "सत्यप्रत  बियाणे • दर: ४००/-  रुपये   (  प्रती  बॅग १ किलो  )"
    },
    "description": {
      "en": "Available at Central Seed Store Rahuri. Stock: 150 Bags (1.5 Qtls)",
      "mr": "राहुरी मध्यवर्ती बियाणे कक्षात उपलब्ध. शिल्लक साठा: १५०  बॅगा (१.५  क्विं.)"
    },
    "href": "/seeds-availability",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "seed",
      "variety",
      "berseem",
      "phule vardhan",
      "बरसीम",
      "फुले -वरदान",
      "बियाणे",
      "वाण"
    ],
    "badge": {
      "en": "Seed Stock",
      "mr": "बियाणे साठा"
    }
  },
  {
    "id": "seed_crop_1",
    "title": {
      "en": "Chickpea (Gram) - Phule Vishwaraj",
      "mr": "हरभरा - फुले -विश्वराज"
    },
    "subtitle": {
      "en": "Certified Seed • Rate: 2400/- Rs. (Per Bag 30 kg)",
      "mr": "प्रमाणित बियाणे • दर: २४००/-  रुपये   (  प्रती  बॅग ३०किलो  )"
    },
    "description": {
      "en": "Available at Central Seed Store Rahuri. Stock: 58 Bags (17.4 Qtls)",
      "mr": "राहुरी मध्यवर्ती बियाणे कक्षात उपलब्ध. शिल्लक साठा: ५८ बॅगा (१७.४ क्विं.)"
    },
    "href": "/seeds-availability",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "seed",
      "variety",
      "chickpea (gram)",
      "phule vishwaraj",
      "हरभरा",
      "फुले -विश्वराज",
      "बियाणे",
      "वाण"
    ],
    "badge": {
      "en": "Seed Stock",
      "mr": "बियाणे साठा"
    }
  },
  {
    "id": "seed_crop_2",
    "title": {
      "en": "Wheat - Phule Anupam",
      "mr": "गहू - फुले - अनुपम"
    },
    "subtitle": {
      "en": "Truthful Seed • Rate: 2400/- Rs. (Per Bag 40 kg)",
      "mr": "सत्यप्रत  बियाणे • दर: २४००/-  रुपये   (  प्रती  बॅग ४०किलो  )"
    },
    "description": {
      "en": "Available at Central Seed Store Rahuri. Stock: 110 Bags (44 Qtls)",
      "mr": "राहुरी मध्यवर्ती बियाणे कक्षात उपलब्ध. शिल्लक साठा: ११० बॅगा (४४ क्विं.)"
    },
    "href": "/seeds-availability",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "seed",
      "variety",
      "wheat",
      "phule anupam",
      "गहू",
      "फुले - अनुपम",
      "बियाणे",
      "वाण"
    ],
    "badge": {
      "en": "Seed Stock",
      "mr": "बियाणे साठा"
    }
  },
  {
    "id": "seed_crop_3",
    "title": {
      "en": "Chickpea (Gram) - Phule Vikram",
      "mr": "हरभरा - फुले -विक्रम"
    },
    "subtitle": {
      "en": "Certified Seed • Rate: 2400/- Rs. (Per Bag 30 kg)",
      "mr": "प्रमाणित बियाणे • दर: २४००/-  रुपये   (  प्रती  बॅग ३०किलो  )"
    },
    "description": {
      "en": "Available at Central Seed Store Rahuri. Stock: 10 Bags (3 Qtls)",
      "mr": "राहुरी मध्यवर्ती बियाणे कक्षात उपलब्ध. शिल्लक साठा: १० बॅगा (३  क्विं.)"
    },
    "href": "/seeds-availability",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "seed",
      "variety",
      "chickpea (gram)",
      "phule vikram",
      "हरभरा",
      "फुले -विक्रम",
      "बियाणे",
      "वाण"
    ],
    "badge": {
      "en": "Seed Stock",
      "mr": "बियाणे साठा"
    }
  },
  {
    "id": "seed_crop_4",
    "title": {
      "en": "Wheat - Phule Samadhan",
      "mr": "गहू - फुले -समाधान"
    },
    "subtitle": {
      "en": "Truthful Seed • Rate: 2400/- Rs. (Per Bag 40 kg)",
      "mr": "सत्यप्रत  बियाणे • दर: २४००/-  रुपये   (  प्रती  बॅग ४०किलो  )"
    },
    "description": {
      "en": "Available at Central Seed Store Rahuri. Stock: 116 Bags (46.4 Qtls)",
      "mr": "राहुरी मध्यवर्ती बियाणे कक्षात उपलब्ध. शिल्लक साठा: ११६ बॅगा (४६.४  क्विं)"
    },
    "href": "/seeds-availability",
    "category": "farmer",
    "categoryLabel": {
      "en": "Farmer & Seeds",
      "mr": "शेतकरी व बियाणे"
    },
    "keywords": [
      "seed",
      "variety",
      "wheat",
      "phule samadhan",
      "गहू",
      "फुले -समाधान",
      "बियाणे",
      "वाण"
    ],
    "badge": {
      "en": "Seed Stock",
      "mr": "बियाणे साठा"
    }
  },
  {
    "id": "implement_0",
    "title": {
      "en": "Sugarcane Leaf Detrasher cun Shredder",
      "mr": "Sugarcane Leaf Detrasher cun Shredder"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹150000",
      "mr": "Tractor Operated • किंमत: ₹150000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "sugarcane leaf detrasher cun shredder",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_1",
    "title": {
      "en": "Orchard Grass Cutter",
      "mr": "Orchard Grass Cutter"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹130000",
      "mr": "Tractor Operated • किंमत: ₹130000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "orchard grass cutter",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_2",
    "title": {
      "en": "Hydro Mechanically Controlled Offset Orchard Manager",
      "mr": "Hydro Mechanically Controlled Offset Orchard Manager"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹225000",
      "mr": "Tractor Operated • किंमत: ₹225000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "hydro mechanically controlled offset orchard manager",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_3",
    "title": {
      "en": "Horizontal Two Side Discharge Shredder for Orchards",
      "mr": "Horizontal Two Side Discharge Shredder for Orchards"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹340000",
      "mr": "Tractor Operated • किंमत: ₹340000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "horizontal two side discharge shredder for orchards",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_4",
    "title": {
      "en": "Manure Spreader for Orchards",
      "mr": "Manure Spreader for Orchards"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹400000",
      "mr": "Tractor Operated • किंमत: ₹400000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "manure spreader for orchards",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_5",
    "title": {
      "en": "Spade Plough with Disc Harrow",
      "mr": "Spade Plough with Disc Harrow"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹230000",
      "mr": "Tractor Operated • किंमत: ₹230000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "spade plough with disc harrow",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_6",
    "title": {
      "en": "Banana Stem Shredder",
      "mr": "Banana Stem Shredder"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹170000",
      "mr": "Tractor Operated • किंमत: ₹170000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "banana stem shredder",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_7",
    "title": {
      "en": "Automatic Reversible Two Bottom MB Plough",
      "mr": "Automatic Reversible Two Bottom MB Plough"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹110000",
      "mr": "Tractor Operated • किंमत: ₹110000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "automatic reversible two bottom mb plough",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_8",
    "title": {
      "en": "Phule Two Row Forward-Reverse Rotavator for Sugarcane Crop",
      "mr": "Phule Two Row Forward-Reverse Rotavator for Sugarcane Crop"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹210000",
      "mr": "Tractor Operated • किंमत: ₹210000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "phule two row forward-reverse rotavator for sugarcane crop",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_9",
    "title": {
      "en": "Phule hydro Mechanically controlled Inter Row cum Intra Row Weeder for Orchards",
      "mr": "Phule hydro Mechanically controlled Inter Row cum Intra Row Weeder for Orchards"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹270000",
      "mr": "Tractor Operated • किंमत: ₹270000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "phule hydro mechanically controlled inter row cum intra row weeder for orchards",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_10",
    "title": {
      "en": "Phule Sugarcane Seedling Transplanter",
      "mr": "Phule Sugarcane Seedling Transplanter"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹250000",
      "mr": "Tractor Operated • किंमत: ₹250000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "phule sugarcane seedling transplanter",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_11",
    "title": {
      "en": "Tractor Drawn Nine Tyne Multicrop Planter",
      "mr": "Tractor Drawn Nine Tyne Multicrop Planter"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹95000",
      "mr": "Tractor Operated • किंमत: ₹95000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "tractor drawn nine tyne multicrop planter",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_12",
    "title": {
      "en": "Phule Check Basin Former",
      "mr": "Phule Check Basin Former"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹90000",
      "mr": "Tractor Operated • किंमत: ₹90000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "phule check basin former",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_13",
    "title": {
      "en": "Tractor Operated Phule Mole Plough",
      "mr": "Tractor Operated Phule Mole Plough"
    },
    "subtitle": {
      "en": "Tractor Operated • Price: ₹70000",
      "mr": "Tractor Operated • किंमत: ₹70000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Tractor Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Tractor Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "tractor operated phule mole plough",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_14",
    "title": {
      "en": "Groundnut Stripper",
      "mr": "Groundnut Stripper"
    },
    "subtitle": {
      "en": "Power Operated • Price: ₹65000",
      "mr": "Power Operated • किंमत: ₹65000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Power Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Power Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "groundnut stripper",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_15",
    "title": {
      "en": "Maize Dehusker cum Sheller (02 HP, Single Phase Electrical Motor)",
      "mr": "Maize Dehusker cum Sheller (02 HP, Single Phase Electrical Motor)"
    },
    "subtitle": {
      "en": "Power Operated • Price: ₹72000",
      "mr": "Power Operated • किंमत: ₹72000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Power Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Power Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "maize dehusker cum sheller (02 hp, single phase electrical motor)",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_16",
    "title": {
      "en": "Sugarcane Sett Cutter (04 Station, 01 HP, Single Phase Electrical Motor)",
      "mr": "Sugarcane Sett Cutter (04 Station, 01 HP, Single Phase Electrical Motor)"
    },
    "subtitle": {
      "en": "Power Operated • Price: ₹85000",
      "mr": "Power Operated • किंमत: ₹85000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Power Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Power Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "sugarcane sett cutter (04 station, 01 hp, single phase electrical motor)",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_17",
    "title": {
      "en": "Phule Groundnut Decorticator cum Sorter (01 HP, Single Phase Electrical Motor)",
      "mr": "Phule Groundnut Decorticator cum Sorter (01 HP, Single Phase Electrical Motor)"
    },
    "subtitle": {
      "en": "Power Operated • Price: ₹75000",
      "mr": "Power Operated • किंमत: ₹75000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Power Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Power Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "phule groundnut decorticator cum sorter (01 hp, single phase electrical motor)",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_18",
    "title": {
      "en": "Phule Mechanical Nut Sheller for Medicinal Nuts (01 HP, Single Phase Electrical Motor)",
      "mr": "Phule Mechanical Nut Sheller for Medicinal Nuts (01 HP, Single Phase Electrical Motor)"
    },
    "subtitle": {
      "en": "Power Operated • Price: ₹70000",
      "mr": "Power Operated • किंमत: ₹70000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Power Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Power Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "phule mechanical nut sheller for medicinal nuts (01 hp, single phase electrical motor)",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_19",
    "title": {
      "en": "Phule Chaff Cutter (01 HP, Single Phase Electrical Motor)",
      "mr": "Phule Chaff Cutter (01 HP, Single Phase Electrical Motor)"
    },
    "subtitle": {
      "en": "Power Operated • Price: ₹40000",
      "mr": "Power Operated • किंमत: ₹40000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Power Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Power Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "phule chaff cutter (01 hp, single phase electrical motor)",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_20",
    "title": {
      "en": "Bullocks Drawn Jyoti Multicrop Planter",
      "mr": "Bullocks Drawn Jyoti Multicrop Planter"
    },
    "subtitle": {
      "en": "Bullock Drawn • Price: ₹40000",
      "mr": "Bullock Drawn • किंमत: ₹40000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Bullock Drawn",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Bullock Drawn"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "bullocks drawn jyoti multicrop planter",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_21",
    "title": {
      "en": "Phule Lemon Harvester",
      "mr": "Phule Lemon Harvester"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹2500",
      "mr": "Manually Operated • किंमत: ₹2500"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "phule lemon harvester",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_22",
    "title": {
      "en": "Fig Plucker",
      "mr": "Fig Plucker"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹1100",
      "mr": "Manually Operated • किंमत: ₹1100"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "fig plucker",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_23",
    "title": {
      "en": "Coconut dehusker",
      "mr": "Coconut dehusker"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹400",
      "mr": "Manually Operated • किंमत: ₹400"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "coconut dehusker",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_24",
    "title": {
      "en": "Drumstick Harvester",
      "mr": "Drumstick Harvester"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹3500",
      "mr": "Manually Operated • किंमत: ₹3500"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "drumstick harvester",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_25",
    "title": {
      "en": "Vaibhav Sickle",
      "mr": "Vaibhav Sickle"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹150",
      "mr": "Manually Operated • किंमत: ₹150"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "vaibhav sickle",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_26",
    "title": {
      "en": "Laxmi Sickle",
      "mr": "Laxmi Sickle"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹150",
      "mr": "Manually Operated • किंमत: ₹150"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "laxmi sickle",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_27",
    "title": {
      "en": "Khurpee",
      "mr": "Khurpee"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹130",
      "mr": "Manually Operated • किंमत: ₹130"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "khurpee",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_28",
    "title": {
      "en": "Maize Sheller",
      "mr": "Maize Sheller"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹240",
      "mr": "Manually Operated • किंमत: ₹240"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "maize sheller",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_29",
    "title": {
      "en": "Groundnut Decorticator",
      "mr": "Groundnut Decorticator"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹3900",
      "mr": "Manually Operated • किंमत: ₹3900"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "groundnut decorticator",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_30",
    "title": {
      "en": "Cycle Hoe",
      "mr": "Cycle Hoe"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹2000",
      "mr": "Manually Operated • किंमत: ₹2000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "cycle hoe",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_31",
    "title": {
      "en": "Mango Harvester",
      "mr": "Mango Harvester"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹350",
      "mr": "Manually Operated • किंमत: ₹350"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "mango harvester",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_32",
    "title": {
      "en": "Bhendi Plucker",
      "mr": "Bhendi Plucker"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹260",
      "mr": "Manually Operated • किंमत: ₹260"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "bhendi plucker",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_33",
    "title": {
      "en": "Sapota Harvester",
      "mr": "Sapota Harvester"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹350",
      "mr": "Manually Operated • किंमत: ₹350"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "sapota harvester",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "implement_34",
    "title": {
      "en": "Sorghum Uprooter",
      "mr": "Sorghum Uprooter"
    },
    "subtitle": {
      "en": "Manually Operated • Price: ₹2000",
      "mr": "Manually Operated • किंमत: ₹2000"
    },
    "description": {
      "en": "Farm machinery developed and tested by MPKV Rahuri. Category: Manually Operated",
      "mr": "मफुकृवि राहुरी द्वारे विकसित व प्रमाणित कृषि अवजार. वर्ग: Manually Operated"
    },
    "href": "/farm-implements",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "implement",
      "machinery",
      "sorghum uprooter",
      "अवजार",
      "यंत्रसामग्री"
    ],
    "badge": {
      "en": "Machinery",
      "mr": "यंत्रसामग्री"
    }
  },
  {
    "id": "famous_var_0",
    "title": {
      "en": "Chickpea (Gram) - Phule Vikram",
      "mr": "हरभरा - फुले विक्रम"
    },
    "subtitle": {
      "en": "MPKV Landmark Crop Variety • Research Directorate",
      "mr": "मफुकृवि ऐतिहासिक पीक वाण • संशोधन संचालनालय"
    },
    "description": {
      "en": "High yielding wilt-resistant chickpea variety suitable for mechanized harvesting.",
      "mr": "मर रोग प्रतिकारक्षम व यांत्रिकी कापणीस अत्यंत योग्य अधिक उत्पादन देणारा हरभरा वाण."
    },
    "href": "/research/varieties",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "variety",
      "crop",
      "chickpea (gram)",
      "phule vikram",
      "हरभरा",
      "फुले विक्रम",
      "वाण",
      "पीक",
      "बियाणे"
    ],
    "badge": {
      "en": "Variety",
      "mr": "पीक वाण"
    }
  },
  {
    "id": "famous_var_1",
    "title": {
      "en": "Chickpea (Gram) - Phule Vishwaraj",
      "mr": "हरभरा - फुले विश्वराज"
    },
    "subtitle": {
      "en": "MPKV Landmark Crop Variety • Research Directorate",
      "mr": "मफुकृवि ऐतिहासिक पीक वाण • संशोधन संचालनालय"
    },
    "description": {
      "en": "Bold seeded Desi chickpea variety with high protein content and disease resistance.",
      "mr": "मोठ्या आकाराचा दाणा व रोगप्रतिकारक्षम अधिक उत्पादनक्षम हरभरा वाण."
    },
    "href": "/research/varieties",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "variety",
      "crop",
      "chickpea (gram)",
      "phule vishwaraj",
      "हरभरा",
      "फुले विश्वराज",
      "वाण",
      "पीक",
      "बियाणे"
    ],
    "badge": {
      "en": "Variety",
      "mr": "पीक वाण"
    }
  },
  {
    "id": "famous_var_2",
    "title": {
      "en": "Sugarcane - CoM 0265 (Phule 0265)",
      "mr": "ऊस - कोएम ०२६५ (फुले ०२६५)"
    },
    "subtitle": {
      "en": "MPKV Landmark Crop Variety • Research Directorate",
      "mr": "मफुकृवि ऐतिहासिक पीक वाण • संशोधन संचालनालय"
    },
    "description": {
      "en": "Mega sugarcane variety known for high cane yield, saline tolerance, and exceptional ratoonability across Maharashtra.",
      "mr": "महाराष्ट्रभर सर्वाधिक लोकप्रिय, क्षारपड जमिनीतही उत्तम उत्पादन व उत्तम खोडवा देणारा महा-वाण."
    },
    "href": "/research/varieties",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "variety",
      "crop",
      "sugarcane",
      "com 0265 (phule 0265)",
      "ऊस",
      "कोएम ०२६५ (फुले ०२६५)",
      "वाण",
      "पीक",
      "बियाणे"
    ],
    "badge": {
      "en": "Variety",
      "mr": "पीक वाण"
    }
  },
  {
    "id": "famous_var_3",
    "title": {
      "en": "Pomegranate - Bhagwa (Sindhuri)",
      "mr": "डाळिंब - भगवा (सिंदूरी)"
    },
    "subtitle": {
      "en": "MPKV Landmark Crop Variety • Research Directorate",
      "mr": "मफुकृवि ऐतिहासिक पीक वाण • संशोधन संचालनालय"
    },
    "description": {
      "en": "National benchmark pomegranate variety with attractive saffron red arils and high export market demand.",
      "mr": "देश-विदेशात लोकप्रिय, आकर्षक भगवा-लाल रंग व गोड दाण्यांचा राष्ट्रीय स्तरावरील अग्रगण्य वाण."
    },
    "href": "/research/varieties",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "variety",
      "crop",
      "pomegranate",
      "bhagwa (sindhuri)",
      "डाळिंब",
      "भगवा (सिंदूरी)",
      "वाण",
      "पीक",
      "बियाणे"
    ],
    "badge": {
      "en": "Variety",
      "mr": "पीक वाण"
    }
  },
  {
    "id": "famous_var_4",
    "title": {
      "en": "Onion - Phule Samarth",
      "mr": "कांदा - फुले समर्थ"
    },
    "subtitle": {
      "en": "MPKV Landmark Crop Variety • Research Directorate",
      "mr": "मफुकृवि ऐतिहासिक पीक वाण • संशोधन संचालनालय"
    },
    "description": {
      "en": "Kharif and late Kharif high yielding red onion variety with excellent storage capacity.",
      "mr": "खरीप व रांगडा हंगामासाठी अत्यंत योग्य, टिकाऊपणा व अधिक उत्पादन देणारा कांदा वाण."
    },
    "href": "/research/varieties",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "variety",
      "crop",
      "onion",
      "phule samarth",
      "कांदा",
      "फुले समर्थ",
      "वाण",
      "पीक",
      "बियाणे"
    ],
    "badge": {
      "en": "Variety",
      "mr": "पीक वाण"
    }
  },
  {
    "id": "famous_var_5",
    "title": {
      "en": "Sorghum (Jowar) - Phule Revati",
      "mr": "रब्बी ज्वारी - फुले रेवती"
    },
    "subtitle": {
      "en": "MPKV Landmark Crop Variety • Research Directorate",
      "mr": "मफुकृवि ऐतिहासिक पीक वाण • संशोधन संचालनालय"
    },
    "description": {
      "en": "Premier Rabi sorghum variety with lustrous pearly grains, drought tolerance and superior fodder quality.",
      "mr": "मोतीसारखा चमकदार दाणा, दुष्काळ प्रतिकारक्षम व उत्तम कडब्यासाठी प्रसिद्ध रब्बी ज्वारी वाण."
    },
    "href": "/research/varieties",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "variety",
      "crop",
      "sorghum (jowar)",
      "phule revati",
      "रब्बी ज्वारी",
      "फुले रेवती",
      "वाण",
      "पीक",
      "बियाणे"
    ],
    "badge": {
      "en": "Variety",
      "mr": "पीक वाण"
    }
  },
  {
    "id": "famous_var_6",
    "title": {
      "en": "Wheat - Phule Samadhan",
      "mr": "गहू - फुले समाधान"
    },
    "subtitle": {
      "en": "MPKV Landmark Crop Variety • Research Directorate",
      "mr": "मफुकृवि ऐतिहासिक पीक वाण • संशोधन संचालनालय"
    },
    "description": {
      "en": "Timely sown irrigated wheat variety with rust resistance and excellent chapati quality.",
      "mr": "वेळेवर पेरणीसाठी तांबेरा प्रतिकारक्षम व उत्कृष्ट चपाती गुणवत्तेचा गहू वाण."
    },
    "href": "/research/varieties",
    "category": "research",
    "categoryLabel": {
      "en": "Research & Schemes",
      "mr": "संशोधन व योजना"
    },
    "keywords": [
      "variety",
      "crop",
      "wheat",
      "phule samadhan",
      "गहू",
      "फुले समाधान",
      "वाण",
      "पीक",
      "बियाणे"
    ],
    "badge": {
      "en": "Variety",
      "mr": "पीक वाण"
    }
  },
  {
    "id": "college_co-agri-pune",
    "title": {
      "en": "Government College of Agriculture, Pune",
      "mr": "शासकीय कृषि महाविद्यालय, पुणे"
    },
    "subtitle": {
      "en": "Pune • Estd 1907 • Agriculture",
      "mr": "पुणे • स्थापना 1907 • कृषि"
    },
    "description": {
      "en": "Established in 1907, one of the oldest and most prestigious agricultural colleges in India, situated in Shivajinagar Pune on a historic 150-acre heritage campus.",
      "mr": "स्थापना १९०७. भारतातील सर्वात जुन्या व नामांकित कृषि महाविद्यालयांपैकी एक. पुण्यातील शिवाजीनगर येथील १५० एकरांच्या ऐतिहासिक संकुलात अत्याधुनिक शैक्षणिक सुविधा."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of agriculture, pune",
      "शासकीय कृषि महाविद्यालय, पुणे",
      "pune",
      "पुणे",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agriculture",
      "m.sc. (agri)",
      "m.sc. (hort)",
      "m.b.m. (agri)",
      "ph.d. (agril. meteorology)"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-agri-dhule",
    "title": {
      "en": "Government College of Agriculture, Dhule",
      "mr": "शासकीय कृषि महाविद्यालय, धुळे"
    },
    "subtitle": {
      "en": "Dhule • Estd 1960 • Agriculture",
      "mr": "धुळे • स्थापना 1960 • कृषि"
    },
    "description": {
      "en": "Founded in 1960 to serve the Khandesh agricultural belt with excellence in dryland farming, seed production technology, and agronomic research.",
      "mr": "स्थापना १९६०. खान्देश विभागातील शेती, कोरडवाहू तंत्रज्ञान, बियाणे उत्पादन व दर्जेदार कृषी शिक्षणासाठी अग्रगण्य शासकीय महाविद्यालय."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of agriculture, dhule",
      "शासकीय कृषि महाविद्यालय, धुळे",
      "dhule",
      "धुळे",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agriculture",
      "m.sc. (agri)",
      "m.sc. (hort)"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-agri-kolhapur",
    "title": {
      "en": "Rajarshee Chhatrapati Shahu Maharaj Government College of Agriculture, Kolhapur",
      "mr": "राजर्षी छत्रपती शाहू महाराज शासकीय कृषि महाविद्यालय, कोल्हापूर"
    },
    "subtitle": {
      "en": "Kolhapur • Estd 1963 • Agriculture",
      "mr": "कोल्हापूर • स्थापना 1963 • कृषि"
    },
    "description": {
      "en": "Established in 1963 on a historic 200-acre lush campus in Kolhapur, specializing in sugarcane production, sub-tropical horticulture, and organic farming.",
      "mr": "स्थापना १९६३. छत्रपती शाहू महाराजांच्या पावन नगरीतील २०० एकरांचे भव्य संकुल. ऊस उत्पादन तंत्रज्ञान, फलोत्पादन व सेंद्रिय शेतीतील प्रगत शिक्षण केंद्र."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "rajarshee chhatrapati shahu maharaj government college of agriculture, kolhapur",
      "राजर्षी छत्रपती शाहू महाराज शासकीय कृषि महाविद्यालय, कोल्हापूर",
      "kolhapur",
      "कोल्हापूर",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agriculture",
      "m.sc. (agri)",
      "m.sc. (hort)"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-agri-nandurbar",
    "title": {
      "en": "Government College of Agriculture, Nandurbar",
      "mr": "शासकीय कृषि महाविद्यालय, नंदुरबार"
    },
    "subtitle": {
      "en": "Nandurbar • Estd 2013 • Agriculture",
      "mr": "नंदुरबार • स्थापना 2013 • कृषि"
    },
    "description": {
      "en": "Dedicated constituent agricultural college established in 2013 catering to the tribal and agrarian youth of the Satpuda mountain tract and northern Maharashtra.",
      "mr": "स्थापना २०१३. सातपुडा डोंगररांगांतील आदिवासी व ग्रामीण भागातील विद्यार्थ्यांसाठी स्थापन झालेले शासकीय कृषि महाविद्यालय."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of agriculture, nandurbar",
      "शासकीय कृषि महाविद्यालय, नंदुरबार",
      "nandurbar",
      "नंदुरबार",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agriculture"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-agri-karad",
    "title": {
      "en": "Government College of Agriculture, Karad",
      "mr": "शासकीय कृषि महाविद्यालय, कराड"
    },
    "subtitle": {
      "en": "Satara • Estd 2013 • Agriculture",
      "mr": "सातारा • स्थापना 2013 • कृषि"
    },
    "description": {
      "en": "Established in 2013 in the Krishna-Koyna confluence valley at Karad (Dist. Satara), named in honour of Late Yashwantrao Chavan.",
      "mr": "स्थापना २०१३. कृष्णा-कोयनेच्या प्रीतीसंगमावरील कराड (जि. सातारा) येथे आधुनिक कृषी शिक्षणाची धुरा सांभाळणारे शासकीय महाविद्यालय."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of agriculture, karad",
      "शासकीय कृषि महाविद्यालय, कराड",
      "satara",
      "सातारा",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agriculture"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-agri-muktainagar",
    "title": {
      "en": "Government College of Agriculture, Muktainagar",
      "mr": "शासकीय कृषि महाविद्यालय, मुक्ताईनगर"
    },
    "subtitle": {
      "en": "Jalgaon • Estd 2018 • Agriculture",
      "mr": "जळगाव • स्थापना 2018 • कृषि"
    },
    "description": {
      "en": "Modern government constituent campus situated at Muktainagar in Jalgaon district, focusing on banana tissue culture, cotton agronomy, and watershed farming.",
      "mr": "स्थापना २०१८. जळगाव जिल्ह्यातील मुक्ताईनगर येथे केळी, कापूस, डाळवर्गीय पिके व आधुनिक शेती पद्धतींसाठी सज्ज शासकीय संकुल."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of agriculture, muktainagar",
      "शासकीय कृषि महाविद्यालय, मुक्ताईनगर",
      "jalgaon",
      "जळगाव",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agriculture"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-agri-halgaon",
    "title": {
      "en": "Punyashlok Ahilyadevi Holkar Government College of Agriculture, Halgaon",
      "mr": "पुण्यश्लोक अहिल्यादेवी होळकर शासकीय कृषि महाविद्यालय, हळगाव"
    },
    "subtitle": {
      "en": "Ahilyanagar • Estd 2018 • Agriculture",
      "mr": "अहिल्यानगर • स्थापना 2018 • कृषि"
    },
    "description": {
      "en": "Modern constituent campus situated at Halgaon (Tal. Jamkhed, Dist. Ahilyanagar) focused on scarcity zone dryland agriculture, soil conservation, and fodder crops.",
      "mr": "स्थापना २०१८. जामखेड तालुक्यातील हळगाव (जि. अहिल्यानगर) येथील दुष्काळप्रवण विभागासाठी कोरडवाहू शेती व पशुखाद्य पिकांचे प्रगत केंद्र."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "punyashlok ahilyadevi holkar government college of agriculture, halgaon",
      "पुण्यश्लोक अहिल्यादेवी होळकर शासकीय कृषि महाविद्यालय, हळगाव",
      "ahilyanagar",
      "अहिल्यानगर",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agriculture"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-abm-kashti",
    "title": {
      "en": "Government College of Agri. Business Management, Kashti, Malegaon",
      "mr": "शासकीय कृषि व्यवसाय व्यवस्थापन महाविद्यालय, काष्टी, मालेगाव"
    },
    "subtitle": {
      "en": "Nashik • Estd 2021 • Management",
      "mr": "नाशिक • स्थापना 2021 • कृषि व्यवसाय"
    },
    "description": {
      "en": "Premier government constituent institution for Agri-Business Management education, supply chain logistics, commodity trading, and rural entrepreneurship.",
      "mr": "स्थापना २०२१. कृषी व्यवस्थापन, शेतमाल पुरवठा साखळी, बाजारपेठ जोडणी आणि ग्रामीण कृषी उद्योजकतेचे शासकीय महाविद्यालय."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of agri. business management, kashti, malegaon",
      "शासकीय कृषि व्यवसाय व्यवस्थापन महाविद्यालय, काष्टी, मालेगाव",
      "nashik",
      "नाशिक",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agri. business management"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-food-kashti",
    "title": {
      "en": "Government College of Food Technology, Kashti, Malegaon",
      "mr": "शासकीय अन्नतंत्रज्ञान महाविद्यालय, काष्टी, मालेगाव"
    },
    "subtitle": {
      "en": "Nashik • Estd 2021 • FoodTech",
      "mr": "नाशिक • स्थापना 2021 • अन्नतंत्रज्ञान"
    },
    "description": {
      "en": "Specialized government food technology institute offering state-of-the-art food processing pilot plants, quality assurance labs, and post-harvest technology.",
      "mr": "स्थापना २०२१. अन्न प्रक्रिया, मूल्यवर्धन, गुणवत्ता नियंत्रण व काढणीपश्चात तंत्रज्ञानातील पदवी देणारे शासकीय महाविद्यालय."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of food technology, kashti, malegaon",
      "शासकीय अन्नतंत्रज्ञान महाविद्यालय, काष्टी, मालेगाव",
      "nashik",
      "नाशिक",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.tech. (food technology)"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-hort-pune",
    "title": {
      "en": "Government College of Horticulture, Pune",
      "mr": "शासकीय उद्यानविद्या महाविद्यालय, पुणे"
    },
    "subtitle": {
      "en": "Pune • Estd 2003 • Horticulture",
      "mr": "पुणे • स्थापना 2003 • उद्यानविद्या"
    },
    "description": {
      "en": "Dedicated government horticulture institute located on the Shivaji Nagar campus, Pune, training specialists in commercial floriculture, landscape gardening, and protected cultivation.",
      "mr": "स्थापना २००३. शिवाजीनगर पुणे संकुलातील शासकीय उद्यानविद्या महाविद्यालय. संरक्षित शेती, पुष्पशेती आणि फलोत्पादनातील उच्च शिक्षण."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of horticulture, pune",
      "शासकीय उद्यानविद्या महाविद्यालय, पुणे",
      "pune",
      "पुणे",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) horticulture"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-engg-rahuri",
    "title": {
      "en": "Dr. Annasaheb Shinde Government College of Agricultural Engineering & Technology, Rahuri",
      "mr": "डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी"
    },
    "subtitle": {
      "en": "Ahilyanagar • Estd 1969 • Engineering",
      "mr": "अहिल्यानगर • स्थापना 1969 • कृषि अभियांत्रिकी"
    },
    "description": {
      "en": "Established in 1969 at Rahuri Central Campus. AICTE Accredited and ICAR Approved pioneer agricultural engineering institution in Western India producing top farm mechanization engineers, precision robotics specialists, and scientists.",
      "mr": "स्थापना १९६९. राहुरी मध्यवर्ती संकुलातील एआयसीटीई (AICTE) मान्यताप्राप्त व आयसीएआर अधिस्वीकृत अग्रगण्य कृषी अभियांत्रिकी महाविद्यालय. ट्रॅक्टर, सिंचन तंत्रज्ञान, कृषी ड्रोन व अपारंपरिक ऊर्जेतील प्रगत संशोधन."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "dr. annasaheb shinde government college of agricultural engineering & technology, rahuri",
      "डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी",
      "ahilyanagar",
      "अहिल्यानगर",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.tech. (agricultural engineering)",
      "m.tech. (agricultural engineering)",
      "ph.d. (agricultural engineering)"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_pgi-rahuri",
    "title": {
      "en": "Government Post Graduate Institute, Rahuri",
      "mr": "शासकीय पदव्युत्तर संस्था, राहुरी"
    },
    "subtitle": {
      "en": "Ahilyanagar • Estd 1972 • PGInstitute",
      "mr": "अहिल्यानगर • स्थापना 1972 • पदव्युत्तर संस्था"
    },
    "description": {
      "en": "The apex postgraduate & doctoral research institute of MPKV Rahuri, offering Master's in 17 disciplines and Doctoral degrees in 14 disciplines with national ICAR accreditation.",
      "mr": "स्थापना १९७२. मफुकृवि राहुरीची सर्वोच्च पदव्युत्तर व डॉक्टरेट संशोधन संस्था. १७ विषयांत एम.एस्सी. व १४ विषयांत पीएच.डी. संशोधन मार्गदर्शन."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government post graduate institute, rahuri",
      "शासकीय पदव्युत्तर संस्था, राहुरी",
      "ahilyanagar",
      "अहिल्यानगर",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "m.sc. (agri) - 17 disciplines",
      "m.sc. (hort)",
      "m.sc. (agril. biotechnology)",
      "ph.d. (agriculture) - 14 disciplines"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-agri-kashti",
    "title": {
      "en": "Government College of Agriculture, Kashti, Malegaon",
      "mr": "शासकीय कृषि महाविद्यालय, काष्टी, मालेगाव"
    },
    "subtitle": {
      "en": "Nashik • Estd 2021 • Agriculture",
      "mr": "नाशिक • स्थापना 2021 • कृषि"
    },
    "description": {
      "en": "State-of-the-art multi-disciplinary agricultural campus at Kashti (Tal. Malegaon, Dist. Nashik), established to empower North Maharashtra farmers.",
      "mr": "स्थापना २०२१. नाशिक जिल्ह्यातील काष्टी (मालेगाव) येथील एकात्मिक कृषी संकुल. द्राक्ष, डाळिंब व आधुनिक शेती पद्धतींचे शिक्षण केंद्र."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of agriculture, kashti, malegaon",
      "शासकीय कृषि महाविद्यालय, काष्टी, मालेगाव",
      "nashik",
      "नाशिक",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) agriculture"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-hort-kashti",
    "title": {
      "en": "Government College of Horticulture, Kashti, Malegaon",
      "mr": "शासकीय उद्यानविद्या महाविद्यालय, काष्टी, मालेगाव"
    },
    "subtitle": {
      "en": "Nashik • Estd 2021 • Horticulture",
      "mr": "नाशिक • स्थापना 2021 • उद्यानविद्या"
    },
    "description": {
      "en": "Specialized constituent horticulture campus at Kashti, dedicated to arid and semi-arid fruit orchards, polyhouse cultivation, and export floriculture.",
      "mr": "स्थापना २०२१. काष्टी (मालेगाव) येथील शासकीय उद्यानविद्या महाविद्यालय. कोरडवाहू फळबागा, पॉलीहाऊस तंत्रज्ञान व निर्यातक्षम फुलोत्पादन."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of horticulture, kashti, malegaon",
      "शासकीय उद्यानविद्या महाविद्यालय, काष्टी, मालेगाव",
      "nashik",
      "नाशिक",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.sc. (hons) horticulture"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  },
  {
    "id": "college_co-engg-kashti",
    "title": {
      "en": "Government College of Agricultural Engineering and Technology, Kashti, Malegaon",
      "mr": "शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, काष्टी, मालेगाव"
    },
    "subtitle": {
      "en": "Nashik • Estd 2021 • Engineering",
      "mr": "नाशिक • स्थापना 2021 • कृषि अभियांत्रिकी"
    },
    "description": {
      "en": "Premier agricultural engineering college at Kashti providing cutting-edge education in micro-irrigation systems, farm machinery robotics, and renewable solar agro-power.",
      "mr": "स्थापना २०२१. काष्टी (मालेगाव) येथील शासकीय कृषी अभियांत्रिकी महाविद्यालय. सूक्ष्म सिंचन, आधुनिक कृषी यंत्रे आणि सौर ऊर्जेतील पदवी शिक्षण."
    },
    "href": "/education/constituent-colleges",
    "category": "academics",
    "categoryLabel": {
      "en": "Academics & Colleges",
      "mr": "शिक्षण व महाविद्यालये"
    },
    "keywords": [
      "college",
      "constituent college",
      "government college of agricultural engineering and technology, kashti, malegaon",
      "शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, काष्टी, मालेगाव",
      "nashik",
      "नाशिक",
      "महाविद्यालय",
      "शिक्षण",
      "प्रवेश",
      "b.tech. (agricultural engineering)"
    ],
    "badge": {
      "en": "College",
      "mr": "महाविद्यालय"
    }
  }
];
