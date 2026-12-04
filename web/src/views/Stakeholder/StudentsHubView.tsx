'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Building2,
  Trophy,
  ShieldAlert,
  Globe2,
  FileText,
  Bell,
  Award,
  Phone,
  Mail,
  ExternalLink,
  ChevronRight,
  Home,
  BookOpen,
  DollarSign,
  ArrowRight,
  Camera,
  CheckCircle2,
  Users,
  Sparkles,
  Download
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface StudentsHubViewProps {
  pageData?: any;
}

type StudentTab = 'admissions' | 'campus' | 'scholarships' | 'support';

export const StudentsHubView: React.FC<StudentsHubViewProps> = ({ pageData }) => {
  const { language, getBilingual } = useLanguage();
  const isMr = language === 'mr';
  const [activeTab, setActiveTab] = useState<StudentTab>('admissions');

  const studentActionCards = [
    {
      id: 'admission',
      category: { en: 'Admissions', mr: 'प्रवेश' },
      title: { en: 'Admission Procedure', mr: 'प्रवेश प्रक्रिया व पात्रता' },
      subtitle: {
        en: 'MCAER CAP (UG, PG, Ph.D.), University UG (ABM & AH), Diplomas & Mali Training.',
        mr: 'MCAER कॅप (पदवी, पदव्युत्तर, आचार्य), ABM/पशुपालन, कृषी तंत्र पदविका व माळी प्रशिक्षण.'
      },
      icon: BookOpen,
      href: '/students/admission',
      topBar: 'from-emerald-700 to-teal-600',
      iconBg: 'bg-emerald-700 text-white',
      badge: { en: 'MCAER & Univ. CAP', mr: 'MCAER व विद्यापीठ' }
    },
    {
      id: 'hostels',
      category: { en: 'Residential', mr: 'निवास' },
      title: { en: 'Hostels & Accommodation', mr: 'विद्यापीठ वसतिगृहे' },
      subtitle: {
        en: '3,538 constituent hostel seats (2,224 Boys / 1,314 Girls) + 33 International seats.',
        mr: '३,५३८ घटक महाविद्यालयीन जागा (२,२२४ मुले / १,३१४ मुली) व ३३ आंतरराष्ट्रीय जागा.'
      },
      icon: Building2,
      href: '/students/hostels',
      topBar: 'from-teal-700 to-cyan-600',
      iconBg: 'bg-teal-700 text-white',
      badge: { en: '3,571 Total Seats', mr: '३,५७१ एकूण जागा' }
    },
    {
      id: 'sports',
      category: { en: 'Athletics', mr: 'क्रीडा' },
      title: { en: 'Sports, Gymkhana & NSS', mr: 'क्रीडा संकुल, जिमखाना व NSS' },
      subtitle: {
        en: '400m 8-lane track, floodlit courts, Swimming Pool, Boys/Girls Gym & NSS wing.',
        mr: '४०० मी. धावपट्टी, फ्लडलाईट कोर्ट्स, जलतरण तलाव, मुला-मुलींची व्यायामशाळा व NSS.'
      },
      icon: Trophy,
      href: '/students/sports',
      topBar: 'from-amber-600 to-orange-500',
      iconBg: 'bg-amber-600 text-white',
      badge: { en: 'Agrisports & NSS', mr: 'कृषी क्रीडा महोत्सव' }
    },
    {
      id: 'circulars',
      category: { en: 'Academics', mr: 'सूचना' },
      title: { en: 'Student Circulars & Notices', mr: 'विद्यार्थी परिपत्रके व आदेश' },
      subtitle: {
        en: 'Fee structures for Degree/Migration certificates, Diploma rounds & exam notices.',
        mr: 'पदवी व स्थलांतरण प्रमाणपत्र शुल्क, पदविका प्रवेश विशेष फेरी व अधिकृत सूचना.'
      },
      icon: Bell,
      href: '/students/circulars',
      topBar: 'from-blue-700 to-indigo-600',
      iconBg: 'bg-blue-700 text-white',
      badge: { en: 'Academic Branch', mr: 'शैक्षणिक शाखा' }
    },
    {
      id: 'scholarships',
      category: { en: 'Financial Aid', mr: 'शिष्यवृत्ती' },
      title: { en: 'Scholarship Portals', mr: 'शिष्यवृत्ती व सवलती दुवे' },
      subtitle: {
        en: 'Official links to TRTI, SARTHI, MAHAJYOTI, BARTI, MSCE, NSP, MahaDBT & ICAR NTS.',
        mr: 'TRTI, SARTHI, MAHAJYOTI, BARTI, MSCE, NSP, महाडीबीटी आणि ICAR शिष्यवृत्ती.'
      },
      icon: DollarSign,
      href: '/students/scholarships',
      topBar: 'from-violet-700 to-purple-600',
      iconBg: 'bg-violet-700 text-white',
      badge: { en: '7+ Official Portals', mr: '७+ अधिकृत पोर्टल्स' }
    },
    {
      id: 'pgi_forms',
      category: { en: 'Downloads', mr: 'अर्ज डाउनलोड' },
      title: { en: "Student's Forms (PGI)", mr: 'पदव्युत्तर विद्यार्थी अर्ज (PGI)' },
      subtitle: {
        en: '10 downloadable forms: Bonafide, Migration, Character, TC, Re-evaluation & No Dues.',
        mr: 'बोनाफाईड, स्थलांतरण, चारित्र्य, टीसी, पुनर्मूल्यांकन व ना-देय प्रमाणपत्र अर्ज.'
      },
      icon: FileText,
      href: '/students/pgi-form',
      topBar: 'from-emerald-800 to-green-600',
      iconBg: 'bg-emerald-800 text-white',
      badge: { en: '10 Official Forms', mr: '१० अधिकृत अर्ज' }
    },
    {
      id: 'international',
      category: { en: 'Global Cell', mr: 'आंतरराष्ट्रीय कक्ष' },
      title: { en: 'International Students Cell', mr: 'आंतरराष्ट्रीय विद्यार्थी कक्ष' },
      subtitle: {
        en: '15% MEA/MHRD quota, ICAR & ICCR coordination, Registrar single-window & Advisor Desk.',
        mr: '१५% विशेष कोटा, ICAR व ICCR समन्वय, कुलसचिव एक खिडकी व सल्लागार दालन.'
      },
      icon: Globe2,
      href: '/students/international',
      topBar: 'from-sky-700 to-blue-600',
      iconBg: 'bg-sky-700 text-white',
      badge: { en: 'ICCR / ICAR Desk', mr: 'ICCR / ICAR कक्ष' }
    },
    {
      id: 'complaints',
      category: { en: 'Grievance', mr: 'तक्रार निवारण' },
      title: { en: 'Students Complaints & Safety', mr: 'विद्यार्थी तक्रार व रॅगिंग विरोधी कक्ष' },
      subtitle: {
        en: 'Confidential 6-field complaint submission & 24×7 Anti-Ragging Helpline (1800-180-5522).',
        mr: 'गोपनीय विद्यार्थी तक्रार नोंदणी व २४ तास रॅगिंग विरोधी हेल्पलाइन (1800-180-5522).'
      },
      icon: ShieldAlert,
      href: '/students/complaints',
      topBar: 'from-rose-700 to-red-600',
      iconBg: 'bg-rose-700 text-white',
      badge: { en: '24×7 Confidential', mr: '२४ तास गोपनीय' }
    },
    {
      id: 'gallery',
      category: { en: 'Campus Life', mr: 'छायाचित्रे' },
      title: { en: 'Students Corner Photo Gallery', mr: 'विद्यार्थी दालन छायाचित्र संग्रह' },
      subtitle: {
        en: '31 curated moments of NCC parades, Youth Festival, Agrisports & campus celebrations.',
        mr: 'एनसीसी संचलन, युवक महोत्सव, क्रीडा स्पर्धा व विद्यार्थी उपक्रमांची ३१ छायाचित्रे.'
      },
      icon: Camera,
      href: '/students/photo-gallery',
      topBar: 'from-amber-700 to-yellow-600',
      iconBg: 'bg-amber-700 text-white',
      badge: { en: '31 Campus Photos', mr: '३१ छायाचित्रे' }
    }
  ];

  const admissionStreams = [
    {
      level: { en: 'MCAER Centralized CAP Admissions', mr: 'MCAER केंद्रीभूत प्रवेश प्रक्रिया' },
      courses: { en: 'U.G., P.G. & Ph.D. Degree Programmes', mr: 'पदवी (U.G.), पदव्युत्तर (P.G.) व आचार्य (Ph.D.)' },
      portalUrl: 'http://www.mcaer.org/admissions.html',
      cta: { en: 'MCAER Admission Portal', mr: 'MCAER प्रवेश पोर्टल' }
    },
    {
      level: { en: 'University-Level UG Admissions', mr: 'विद्यापीठ स्तरीय पदवी प्रवेश' },
      courses: {
        en: 'U.G. (Agril. Business Management & Animal Husbandry)',
        mr: 'पदवी (कृषी व्यवसाय व्यवस्थापन व पशुसंवर्धन)'
      },
      portalUrl: '/students/admission',
      cta: { en: 'View Admission Procedure', mr: 'प्रवेश प्रक्रिया पहा' }
    },
    {
      level: { en: 'Non-Degree & Skill Courses', mr: 'पदविका व व्यावसायिक अभ्यासक्रम' },
      courses: {
        en: 'Diploma in Agricultural Technology, Agril. Polytechnic & Mali Training Course',
        mr: 'कृषी तंत्रज्ञान पदविका, कृषी तंत्रनिकेतन व माळी प्रशिक्षण अभ्यासक्रम'
      },
      portalUrl: '/students/admission',
      cta: { en: 'Eligibility & Circulars', mr: 'पात्रता व परिपत्रके' }
    }
  ];

  const pgiFormsPreview = [
    { en: 'Academic Information Form', mr: 'शैक्षणिक माहिती अर्ज' },
    { en: 'ACD Work & Time Form', mr: 'एसीडी कामकाज व वेळ प्रपत्र' },
    { en: 'Bonafide Certificate Form', mr: 'बोनाफाईड प्रमाणपत्र अर्ज' },
    { en: 'Caution Money Refund Form', mr: 'अनामत रक्कम परतावा अर्ज' },
    { en: 'Character Certificate Form', mr: 'चारित्र्य प्रमाणपत्र अर्ज' },
    { en: 'Migration & Transfer Certificate', mr: 'स्थलांतरण व दाखला अर्ज' },
    { en: 'Re-evaluation & Original Doc Form', mr: 'पुनर्मूल्यांकन व मूळ कागदपत्रे अर्ज' },
    { en: 'Convocation Degree & No Dues Form', mr: 'दीक्षांत पदवी व ना-देय प्रमाणपत्र' }
  ];

  const hostelBreakdown = [
    { college: { en: 'College of Agriculture, Pune', mr: 'कृषि महाविद्यालय, पुणे' }, boys: 590, girls: 432, intl: 18 },
    { college: { en: 'College of Agriculture, Dhule', mr: 'कृषि महाविद्यालय, धुळे' }, boys: 436, girls: 92, intl: 0 },
    { college: { en: 'R.C.S.M. College of Agriculture, Kolhapur', mr: 'रा.छ.शा.म. कृषि महाविद्यालय, कोल्हापूर' }, boys: 384, girls: 332, intl: 0 },
    { college: { en: 'Dr. AS CAET (Agril. Engg.), Rahuri', mr: 'डॉ. अ.शिं. कृषि अभियांत्रिकी, राहुरी' }, boys: 250, girls: 104, intl: 0 },
    { college: { en: 'Govt. Post Graduate Institute, Rahuri', mr: 'शासकीय पदव्युत्तर संस्था, राहुरी' }, boys: 384, girls: 174, intl: 15 },
    { college: { en: 'Colleges of Agriculture, Nandurbar & Karad', mr: 'कृषि महाविद्यालये, नंदुरबार व कराड' }, boys: 180, girls: 180, intl: 0 }
  ];

  const scholarshipPortals = [
    {
      name: { en: 'TRTI — Tribal Research & Training Institute', mr: 'TRTI — आदिवासी संशोधन व प्रशिक्षण संस्था' },
      agency: { en: 'Govt. of Maharashtra ST Fellowships & Pre/Post-Matric Support', mr: 'अनुसूचित जमाती शिष्यवृत्ती व फेलोशिप' },
      portal: 'https://trti.maharashtra.gov.in',
      displayUrl: 'trti.maharashtra.gov.in',
      tag: { en: 'State Portal', mr: 'राज्य पोर्टल' }
    },
    {
      name: { en: 'SARTHI — Chhatrapati Shahu Maharaj Research Institute', mr: 'सारथी (SARTHI) — छत्रपती शाहू महाराज संस्था' },
      agency: { en: 'Maratha, Kunbi Fellowships, Hostels & Ph.D. Assistance', mr: 'फेलोशिप, वसतिगृह व संशोधन सहाय्य' },
      portal: 'https://sarthi.maharashtra.gov.in',
      displayUrl: 'sarthi-maharashtragov.in',
      tag: { en: 'State Portal', mr: 'राज्य पोर्टल' }
    },
    {
      name: { en: 'MAHAJYOTI — Mahatma Jyotiba Phule Research Institute', mr: 'महाज्योती (MAHAJYOTI) — नागपूर' },
      agency: { en: 'OBC, VJNT & SBC Research Fellowships & Freeships', mr: 'इतर मागासवर्गीय व भटक्या जमाती फेलोशिप' },
      portal: 'https://mahajyoti.org.in',
      displayUrl: 'mahajyoti.org.in',
      tag: { en: 'State Portal', mr: 'राज्य पोर्टल' }
    },
    {
      name: { en: 'BARTI — Dr. Babasaheb Ambedkar Research Institute', mr: 'बार्टी (BARTI) — डॉ. बाबासाहेब आंबेडकर संस्था' },
      agency: { en: 'Scheduled Caste Research Fellowships (BANRF) & Guidance', mr: 'अनुसूचित जाती फेलोशिप व प्रशिक्षण' },
      portal: 'https://barti.maharashtra.gov.in',
      displayUrl: 'barti.maharashtra.gov.in',
      tag: { en: 'State Portal', mr: 'राज्य पोर्टल' }
    },
    {
      name: { en: 'MSCE Pune — PUP / PSS Scholarship Portal', mr: 'महाराष्ट्र राज्य परीक्षा परिषद (MSCE Pune)' },
      agency: { en: 'Maharashtra State Council of Examination State Scholarship Wing', mr: 'राज्यस्तरीय शिष्यवृत्ती परीक्षा दालन' },
      portal: 'https://www.mscepuppss.in',
      displayUrl: 'mscepuppss.in',
      tag: { en: 'State Portal', mr: 'राज्य पोर्टल' }
    },
    {
      name: { en: 'National Scholarship Portal (NSP)', mr: 'राष्ट्रीय शिष्यवृत्ती पोर्टल (NSP)' },
      agency: { en: 'Central Sector, Minority & Merit-cum-Means Scholarships (Govt. of India)', mr: 'केंद्र शासन व राष्ट्रीय शिष्यवृत्ती योजना' },
      portal: 'https://scholarships.gov.in',
      displayUrl: 'scholarships.gov.in',
      tag: { en: 'National Portal', mr: 'राष्ट्रीय पोर्टल' }
    },
    {
      name: { en: 'MahaDBT Post-Matric Scholarship Portal', mr: 'महाडीबीटी (MahaDBT) राज्य पोर्टल' },
      agency: { en: '100% / 50% Tuition, Exam Fee & EBC Rajarshi Shahu Freeships', mr: 'शुल्क प्रतिपूर्ती, आरक्षित व आर्थिक दुर्बल सवलत' },
      portal: 'https://mahadbt.maharashtra.gov.in',
      displayUrl: 'mahadbt.maharashtra.gov.in',
      tag: { en: 'Direct Benefit', mr: 'थेट लाभ योजना' }
    },
    {
      name: { en: 'ICAR National Talent Scholarship (NTS)', mr: 'भा.कृ.अनु.प. राष्ट्रीय प्रतिभा शिष्यवृत्ती' },
      agency: { en: '₹3,000/mo (UG) & ₹5,000/mo (PG) for ICAR All-India Quota Scholars', mr: 'अखिल भारतीय कोट्यातील विद्यार्थ्यांसाठी मासिक शिष्यवृत्ती' },
      portal: 'https://icar.org.in',
      displayUrl: 'icar.org.in',
      tag: { en: 'ICAR New Delhi', mr: 'भा.कृ.अनु.प.' }
    }
  ];

  const officialContacts = [
    {
      role: { en: 'Deputy Registrar (Academic)', mr: 'उपकुलसचिव (शैक्षणिक)' },
      scope: { en: 'Admissions, Eligibility, Circulars & PGI Forms', mr: 'प्रवेश प्रक्रिया, पात्रता, परिपत्रके व अर्ज' },
      phone: '02426-243215',
      email: 'dracdmpkv2013@rediffmail.com'
    },
    {
      role: { en: "Dr. V. R. Awari — Students' Welfare & Sport Officer", mr: 'डॉ. व्ही. आर. आवारी — विद्यार्थी कल्याण व क्रीडा अधिकारी' },
      scope: { en: 'Hostels, Sports Complex, Cultural & NSS Activities', mr: 'वसतिगृहे, क्रीडा संकुल, सांस्कृतिक व NSS उपक्रम' },
      phone: '02426-243250 / 243274',
      email: ''
    },
    {
      role: { en: 'Dr. A. R. Aher — Foreign Students Advisor', mr: 'डॉ. ए. आर. आहेर — विदेशी विद्यार्थी सल्लागार' },
      scope: { en: 'International Students Cell, ICCR & FRO Guidance', mr: 'आंतरराष्ट्रीय विद्यार्थी कक्ष, ICCR व मार्गदर्शन' },
      phone: '+91-02426-243578 / 9404114623',
      email: 'araher76@gmail.com',
      photo: '/media/images/students/advisor_dr_aher.jpeg'
    },
    {
      role: { en: 'Office of the Registrar (Nodal Agency)', mr: 'कुलसचिव कार्यालय (मध्यवर्ती समन्वयक)' },
      scope: { en: 'Central University Administration & International Single-Window', mr: 'विद्यापीठ मध्यवर्ती प्रशासन व आंतरराष्ट्रीय प्रवेश कक्ष' },
      phone: '02426-243216',
      email: 'registrar.mpkv@nic.in'
    }
  ];

  const campusPreviewPhotos = [
    {
      src: '/media/images/students/SportNew.jpg',
      caption: { en: 'Central Sports Pavilion & Athletic Track', mr: 'मध्यवर्ती क्रीडा संकुल व धावपट्टी' }
    },
    {
      src: '/media/images/students/corner_12_ncc2.jpg',
      caption: { en: 'NCC Cadets & Campus Youth Activities', mr: 'एनसीसी छात्रसेना व युवक उपक्रम' }
    },
    {
      src: '/media/images/students/international.jpeg',
      caption: { en: 'International Students Community', mr: 'आंतरराष्ट्रीय विद्यार्थी समुदाय' }
    },
    {
      src: '/media/images/students/corner_01_IMG-20260604-WA0006.jpg',
      caption: { en: 'Students Corner Celebrations & Events', mr: 'विद्यार्थी दालन सांस्कृतिक सोहळे' }
    }
  ];

  return (
    <div className="w-full bg-[#f8faf8] min-h-screen text-slate-800">
      {/* 1. Breadcrumb Strip */}
      <div className="w-full bg-[#f4f7f2] border-b border-stone-200/80 py-2.5 px-4 sm:px-8 lg:px-[50px]">
        <div className="w-full max-w-[1720px] mx-auto flex items-center flex-wrap gap-1.5 sm:gap-2 text-xs sm:text-[13px] text-stone-600 font-medium">
          <Link href="/" className="hover:text-emerald-800 flex items-center gap-1.5 transition-colors">
            <Home className="w-3.5 h-3.5 text-emerald-700" />
            <span>{isMr ? 'मुख्यपृष्ठ' : 'Home'}</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          <span className="text-emerald-950 font-bold truncate max-w-[280px] sm:max-w-md">
            {pageData?.title ? getBilingual(pageData.title) : isMr ? 'विद्यार्थी दालन' : 'Students Hub'}
          </span>
        </div>
      </div>

      {/* 2. Split Hero Showcase (Live mpkv.ac.in/Student Data + Campus Photography) */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] pt-5 sm:pt-6 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#082519] via-[#0e3927] to-[#061c12] text-white p-6 sm:p-8 lg:p-10 shadow-xl border border-emerald-700/50">
          <div className="absolute -top-16 -right-16 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Editorial Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>
                  {isMr ? 'विद्यार्थी कल्याण व शैक्षणिक सेवा केंद्र' : 'Students Welfare & Academic Services Division'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-[1.2]">
                {isMr
                  ? 'विद्यार्थी दालन: प्रवेश, वसतिगृहे, शिष्यवृत्ती व क्रीडा सुविधा'
                  : 'Students Hub: Admissions, Hostels, Scholarships & Campus Life'}
              </h1>

              <p className="text-emerald-100/90 text-xs sm:text-sm md:text-[15px] leading-relaxed max-w-2xl">
                {isMr
                  ? 'महात्मा फुले कृषि विद्यापीठाचे अधिकृत विद्यार्थी दालन — MCAER व विद्यापीठ प्रवेश प्रक्रिया, ३,५७१ वसतिगृह क्षमता, क्रीडा संकुल, ७ शिष्यवृत्ती पोर्टल्स, पदव्युत्तर (PGI) अर्ज, आंतरराष्ट्रीय विद्यार्थी कक्ष आणि २४ तास रॅगिंग विरोधी सहाय्य.'
                  : 'Unified gateway mirroring MPKV Rahuri’s Student Portal — centralized MCAER & university admissions, 3,571 residential hostel seats, Sports Complex & NSS, 7 official scholarship portals, PGI academic forms, International Cell, and 24×7 grievance redressal.'}
              </p>

              {/* Key Verified Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {[
                  { value: '3,571', label: isMr ? 'एकूण वसतिगृह जागा' : 'Total Hostel Seats' },
                  { value: '9', label: isMr ? 'अधिकृत विद्यार्थी दालने' : 'Official Student Portals' },
                  { value: '7+', label: isMr ? 'शिष्यवृत्ती पोर्टल दुवे' : 'Scholarship Gateways' },
                  { value: '24×7', label: isMr ? 'रॅगिंग विरोधी हेल्पलाइन' : 'Anti-Ragging Support' }
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15"
                  >
                    <div className="text-lg sm:text-xl font-black text-amber-300 leading-none">{stat.value}</div>
                    <div className="text-[11px] text-emerald-100/90 mt-1 font-medium leading-snug">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Hero Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/students/admission"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors shadow-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isMr ? 'प्रवेश प्रक्रिया पहा' : 'Admission Procedure'}</span>
                </Link>
                <Link
                  href="/students/scholarships"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  <DollarSign className="w-4 h-4 text-amber-300" />
                  <span>{isMr ? 'शिष्यवृत्ती पोर्टल्स (७)' : 'Scholarship Portals (7)'}</span>
                </Link>
                <Link
                  href="/students/complaints"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>{isMr ? 'तक्रार निवारण / अँटी-रॅगिंग' : 'Complaints & Anti-Ragging'}</span>
                </Link>
              </div>
            </div>

            {/* Right Authentic Campus Photo Collage */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <Link
                href="/students/sports"
                className="col-span-2 relative h-40 sm:h-44 rounded-2xl overflow-hidden border border-white/20 group shadow-md"
              >
                <img
                  src="/media/images/students/SportNew.jpg"
                  alt="MPKV Rahuri Central Sports Complex"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-white">
                    {isMr ? 'मध्यवर्ती क्रीडा संकुल व जिमखाना' : 'Central Sports Complex & Gymkhana'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-300 shrink-0" />
                </div>
              </Link>

              <Link
                href="/students/international"
                className="relative h-32 sm:h-36 rounded-2xl overflow-hidden border border-white/20 group shadow-md"
              >
                <img
                  src="/media/images/students/international.jpeg"
                  alt="MPKV International Students Cell"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute bottom-2.5 left-3 right-3 text-[11px] font-bold text-white leading-tight">
                  {isMr ? 'आंतरराष्ट्रीय विद्यार्थी कक्ष' : 'International Students Cell'}
                </span>
              </Link>

              <Link
                href="/students/photo-gallery"
                className="relative h-32 sm:h-36 rounded-2xl overflow-hidden border border-white/20 group shadow-md"
              >
                <img
                  src="/media/images/students/corner_12_ncc2.jpg"
                  alt="MPKV Students Corner NCC & Cultural Life"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute bottom-2.5 left-3 right-3 text-[11px] font-bold text-white leading-tight">
                  {isMr ? 'छायाचित्र दालन (३१ फोटो)' : 'Photo Gallery (31 Photos)'}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. All 9 Official Student Portals Grid (Mirroring mpkv.ac.in/Student/ Sidenav) */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] pb-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>{isMr ? 'अधिकृत विद्यार्थी मेनू संच' : 'MPKV Student Sidenav Directory'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isMr ? 'सर्व ९ विद्यार्थी सेवा व थेट दालने' : 'All 9 Official Student Portals & Services'}
            </h2>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
            {isMr ? '९ थेट विद्यार्थी विभाग' : '9 Live Portals Linked'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {studentActionCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={card.href}
                className="rounded-2xl bg-white border border-stone-200/90 shadow-2xs hover:shadow-md hover:border-emerald-300 transition-all duration-200 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className={`h-1.5 w-full bg-gradient-to-r ${card.topBar}`} />
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                          {getBilingual(card.category)}
                        </span>
                      </div>
                      <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-stone-100 text-slate-700 border border-stone-200">
                        {getBilingual(card.badge)}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                        {getBilingual(card.title)}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {getBilingual(card.subtitle)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3 bg-stone-50/70 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-emerald-950">
                  <span>{isMr ? 'दालन उघडा' : 'Open Section'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Deep-Dive Tabbed Student Resource Explorer */}
      <section className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] pb-12">
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          {/* Tab Strip */}
          <div className="flex items-center border-b border-stone-200 bg-stone-50/90 px-4 sm:px-8 pt-3 gap-2 sm:gap-5 overflow-x-auto">
            {[
              { id: 'admissions' as StudentTab, icon: BookOpen, labelEn: 'Admissions & PGI Forms', labelMr: 'प्रवेश व PGI अर्ज', accent: 'text-emerald-700' },
              { id: 'campus' as StudentTab, icon: Building2, labelEn: 'Hostels, Sports & Gallery', labelMr: 'वसतिगृहे, क्रीडा व गॅलरी', accent: 'text-teal-700' },
              { id: 'scholarships' as StudentTab, icon: DollarSign, labelEn: '7+ Scholarship Portals', labelMr: '७+ शिष्यवृत्ती पोर्टल्स', accent: 'text-amber-600' },
              { id: 'support' as StudentTab, icon: Phone, labelEn: 'Key Contacts & Anti-Ragging', labelMr: 'संपर्क व रॅगिंग प्रतिबंध', accent: 'text-rose-600' }
            ].map((tab) => {
              const TabIcon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3.5 px-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                    active
                      ? 'border-emerald-700 text-emerald-950 font-extrabold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${tab.accent}`} />
                  <span>{isMr ? tab.labelMr : tab.labelEn}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Admissions & PGI Forms */}
          {activeTab === 'admissions' && (
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-200">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {isMr ? 'प्रवेश स्तर व अभ्यासक्रम रचना' : 'Admission Pathways & Eligibility'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {isMr
                      ? 'MCAER राज्यस्तरीय प्रवेश तसेच विद्यापीठ स्तरीय पदवी, पदविका व माळी प्रशिक्षण प्रवेश माहिती.'
                      : 'Conducted at MCAER CAP level and MPKV University level across degree and diploma streams.'}
                  </p>
                </div>

                <div className="space-y-3">
                  {admissionStreams.map((stream, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                          {getBilingual(stream.level)}
                        </div>
                        <div className="text-sm font-bold text-slate-900 mt-0.5">
                          {getBilingual(stream.courses)}
                        </div>
                      </div>
                      {stream.portalUrl.startsWith('http') ? (
                        <a
                          href={stream.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shrink-0 transition-colors"
                        >
                          <span>{getBilingual(stream.cta)}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={stream.portalUrl}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-800 hover:text-white text-emerald-900 text-xs font-bold shrink-0 transition-colors"
                        >
                          <span>{getBilingual(stream.cta)}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: PGI Student Forms Quick Index */}
              <div className="lg:col-span-5 rounded-2xl bg-stone-50 border border-stone-200 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-extrabold text-slate-900">
                      {isMr ? "पदव्युत्तर विद्यार्थी अर्ज (PGI Forms)" : "Student's Forms (PGI) Directory"}
                    </h4>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                      10 PDFs
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pgiFormsPreview.map((form, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-slate-700 bg-white px-3 py-2 rounded-xl border border-stone-200/80 font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{getBilingual(form)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/students/pgi-form"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>{isMr ? 'सर्व अधिकृत PGI अर्ज डाउनलोड करा' : 'Download All Official PGI Forms'}</span>
                </Link>
              </div>
            </div>
          )}

          {/* TAB 2: Hostels, Sports & Campus Gallery */}
          {activeTab === 'campus' && (
            <div className="p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Verified Hostel Intake Capacity Table */}
                <div className="lg:col-span-7 rounded-2xl border border-stone-200 overflow-hidden">
                  <div className="px-5 py-4 bg-emerald-50/70 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-emerald-950">
                        {isMr ? 'घटक महाविद्यालय व आंतरराष्ट्रीय वसतिगृह क्षमता' : 'Verified Hostel Intake Capacity'}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {isMr
                          ? 'मुले: २,२२४ • मुली: १,३१४ • आंतरराष्ट्रीय: ३३ (एकूण ३,५७१ जागा)'
                          : 'Boys: 2,224 • Girls: 1,314 • International: 33 (3,571 Total Residential Seats)'}
                      </p>
                    </div>
                    <Link
                      href="/students/hostels"
                      className="text-xs font-bold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1"
                    >
                      <span>{isMr ? 'संपूर्ण यादी' : 'Full Hostels Page'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-stone-50 text-slate-600 border-b border-stone-200">
                        <tr>
                          <th className="py-2.5 px-4 font-bold">{isMr ? 'महाविद्यालय / संकुल' : 'Campus / College'}</th>
                          <th className="py-2.5 px-3 font-bold text-right">{isMr ? 'मुले' : 'Boys'}</th>
                          <th className="py-2.5 px-3 font-bold text-right">{isMr ? 'मुली' : 'Girls'}</th>
                          <th className="py-2.5 px-4 font-bold text-right">{isMr ? 'आंतरराष्ट्रीय' : 'Intl.'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {hostelBreakdown.map((row, idx) => (
                          <tr key={idx} className="hover:bg-emerald-50/30">
                            <td className="py-2.5 px-4 font-semibold text-slate-800">{getBilingual(row.college)}</td>
                            <td className="py-2.5 px-3 text-right font-bold text-emerald-800">{row.boys}</td>
                            <td className="py-2.5 px-3 text-right font-bold text-teal-800">{row.girls}</td>
                            <td className="py-2.5 px-4 text-right font-semibold text-slate-600">
                              {row.intl > 0 ? row.intl : '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Right: Sports Facilities + Central Library */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-3 flex-1">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-xl bg-amber-600 text-white">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <Link
                        href="/students/sports"
                        className="text-xs font-bold text-amber-900 hover:underline inline-flex items-center gap-1"
                      >
                        <span>{isMr ? 'क्रीडा व NSS दालन' : 'Sports & NSS Page'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900">
                      {isMr ? 'क्रीडा संकुल, जलतरण व NSS सुविधा' : 'Sports Complex, Pool & NSS Infrastructure'}
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {isMr
                        ? '४०० मी. ८-लेन धावपट्टी, फ्लडलाईट बास्केटबॉल व व्हॉलीबॉल मैदाने (प्रत्येकी २), खो-खो, कबड्डी, बॅडमिंटन, टेबल टेनिस, योग हॉल, क्रिकेट व फुटबॉल मैदान, मुला-मुलींची स्वतंत्र व्यायामशाळा व जलतरण तलाव.'
                        : 'Includes a 400m 8-lane athletic track, 2 floodlit basketball & volleyball courts, kho-kho, kabaddi, badminton (4 boys / 2 girls courts), table tennis, yoga hall, cricket & football grounds, swimming pool, and NSS wing.'}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-xl bg-sky-700 text-white">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <Link
                        href="/central-library-rahuri"
                        className="text-xs font-bold text-sky-900 hover:underline inline-flex items-center gap-1"
                      >
                        <span>{isMr ? 'सेंट्रल लायब्ररी' : 'Explore Library'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <h4 className="text-base font-extrabold text-slate-900">
                      {isMr ? 'सेंट्रल लायब्ररी व डिजिटल ई-संसाधने' : 'Central Library & CeRA e-Resources'}
                    </h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {isMr
                        ? 'अद्ययावत ग्रंथसंग्रह, कृषीकोश डिजिटल प्रबंध व आंतरराष्ट्रीय संशोधन जर्नल्सची वाचन कक्ष सुविधा.'
                        : 'Rich print & digital repository with Krishikosh theses access, CeRA consortium journals, and reading halls.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Authentic Student Gallery Preview Strip */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-extrabold text-slate-900">
                    {isMr ? 'विद्यार्थी जीवन व कॅम्पस झलक' : 'Campus Life Highlights (Students Corner Gallery)'}
                  </h4>
                  <Link
                    href="/students/photo-gallery"
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1"
                  >
                    <span>{isMr ? 'सर्व ३१ छायाचित्रे पहा' : 'View All 31 Photos'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {campusPreviewPhotos.map((photo, idx) => (
                    <Link
                      key={idx}
                      href="/students/photo-gallery"
                      className="relative h-32 rounded-2xl overflow-hidden border border-stone-200 group"
                    >
                      <img
                        src={photo.src}
                        alt={getBilingual(photo.caption)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-semibold text-white line-clamp-1">
                        {getBilingual(photo.caption)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Official 7+ Scholarship Portals */}
          {activeTab === 'scholarships' && (
            <div className="p-6 sm:p-8 space-y-5 animate-in fade-in duration-200">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {isMr ? 'राज्य व राष्ट्रीय शिष्यवृत्ती पोर्टल संच' : 'Official State & National Scholarship Portals'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {isMr
                      ? 'mpkv.ac.in/Student/scoler वरून संकलित सर्व अधिकृत शिष्यवृत्ती व फेलोशिप पोर्टल्स.'
                      : 'All official state and national scholarship portals listed on the MPKV Student Scholarship Desk.'}
                  </p>
                </div>
                <Link
                  href="/students/scholarships"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition-colors"
                >
                  <span>{isMr ? 'पूर्ण शिष्यवृत्ती दालन' : 'Full Scholarships Page'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {scholarshipPortals.map((sch, i) => (
                  <a
                    key={i}
                    href={sch.portal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-stone-50 border border-stone-200 hover:border-emerald-400 hover:bg-white transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-200">
                          {getBilingual(sch.tag)}
                        </span>
                        <Award className="w-4 h-4 text-amber-500" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 leading-snug">
                        {getBilingual(sch.name)}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {getBilingual(sch.agency)}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-stone-200/70 flex items-center justify-between text-[11px] font-bold text-emerald-800">
                      <span className="truncate">{sch.displayUrl}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Verified Contacts & Anti-Ragging Helpline */}
          {activeTab === 'support' && (
            <div className="p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
              {/* Statutory Anti-Ragging Banner */}
              <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-2 text-rose-800 font-extrabold text-base sm:text-lg">
                    <ShieldAlert className="w-5 h-5 text-rose-700" />
                    <span>{isMr ? 'रॅगिंग प्रतिबंध वैधानिक नियम व २४ तास हेल्पलाइन' : 'Statutory Zero-Tolerance Anti-Ragging & Student Safety'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-rose-950 leading-relaxed">
                    {isMr
                      ? 'विद्यापीठ व घटक महाविद्यालय परिसरात रॅगिंग कायद्याने दंडनीय गुन्हा आहे. राष्ट्रीय २४ तास टोल-फ्री हेल्पलाइन 1800-180-5522 किंवा विद्यापीठ तक्रार निवारण पोर्टलवर गोपनीय तक्रार नोंदवा.'
                      : 'Ragging across campus hostels, classrooms, or sports grounds is strictly prohibited under UGC/ICAR regulations. Reach the 24×7 Toll-Free National Anti-Ragging Helpline (1800-180-5522) or submit a confidential student complaint online.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href="https://www.antiragging.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    <span>antiragging.in</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/students/complaints"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition-colors"
                  >
                    <span>{isMr ? 'तक्रार नोंदवा' : 'File Student Complaint'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Verified MPKV Student Officials Contacts */}
              <div>
                <h3 className="text-base font-extrabold text-slate-900 mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-700" />
                  <span>{isMr ? 'अधिकृत विद्यार्थी साहाय्य व प्रशासन संपर्क' : 'Official Student Support & Advisory Contacts'}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {officialContacts.map((contact, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-start gap-3.5"
                    >
                      {contact.photo ? (
                        <img
                          src={contact.photo}
                          alt={getBilingual(contact.role)}
                          className="w-14 h-14 rounded-xl object-cover border border-stone-300 shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                          <Phone className="w-5 h-5" />
                        </div>
                      )}
                      <div className="min-w-0 space-y-1">
                        <div className="text-sm font-bold text-slate-900 leading-snug">
                          {getBilingual(contact.role)}
                        </div>
                        <div className="text-xs text-slate-600">{getBilingual(contact.scope)}</div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-semibold text-emerald-900">
                          <span className="inline-flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-emerald-700" />
                            {contact.phone}
                          </span>
                          {contact.email && (
                            <span className="inline-flex items-center gap-1 break-all">
                              <Mail className="w-3.5 h-3.5 text-emerald-700" />
                              {contact.email}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
