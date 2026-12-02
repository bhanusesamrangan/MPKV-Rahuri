'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Scale,
  ExternalLink,
  FileText,
  Download,
  Printer,
  ChevronRight,
  Home,
  CheckCircle2,
  Building2,
  AlertCircle,
  Eye,
  Clock,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface PrivacyPolicyViewProps {
  pageData?: any;
}

export const PrivacyPolicyView: React.FC<PrivacyPolicyViewProps> = ({ pageData }) => {
  const { language, getBilingual } = useLanguage();
  const [activeTab, setActiveTab] = useState<'all' | 'privacy' | 'disclaimer' | 'linking' | 'charter' | 'copyright'>('all');

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="w-full bg-[#fcfdfc] min-h-screen text-slate-800 antialiased selection:bg-emerald-100 selection:text-emerald-900 pb-16">
      {/* 1. Header / Hero Section */}
      <section className="relative w-full bg-gradient-to-b from-[#eaf2ec] via-[#f3f7f4] to-[#fcfdfc] border-b border-stone-200/90 pt-8 pb-10">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-[50px] space-y-4">
          
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Link href="/" className="hover:text-emerald-700 transition-colors flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-slate-400" />
              <span>{language === 'mr' ? 'मुख्यपृष्ठ' : 'Home'}</span>
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <Link href="/administration-profile" className="hover:text-emerald-700 transition-colors">
              {language === 'mr' ? 'प्रशासन व वैधानिक धोरणे' : 'Governance & Policies'}
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-emerald-900 font-semibold">
              {language === 'mr' ? 'वेबसाइट धोरणे व नियम' : 'Website Policies & Terms'}
            </span>
          </nav>

          {/* Title & Action Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-950 text-xs font-bold uppercase tracking-wider shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>{language === 'mr' ? 'GIGW ३.० व डिजिटल इंडिया प्रमाणित' : 'GIGW 3.0 & Digital India Compliant'}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight font-serif leading-[1.45]">
                {language === 'mr' ? 'वेबसाइट वापर नियमावली, गोपनीयता धोरण व नागरिकांची सनद' : 'Website Policies, Terms of Use & Citizens Charter'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
                {language === 'mr'
                  ? 'महात्मा फुले कृषि विद्यापीठ, राहुरी — अधिकृत डिजिटल दालन वापर नियमावली, माहिती सुरक्षा, कायदेशीर अस्वीकरण, बाह्य दुवे व लोकसेवा सनद.'
                  : 'Mahatma Phule Krishi Vidyapeeth, Rahuri — Official web governance, data privacy safeguards, hyperlinking terms, legal disclaimers & public service commitments.'}
              </p>
            </div>

            {/* Print & Action Button */}
            <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 text-slate-700 border border-stone-200/90 text-xs sm:text-sm font-semibold shadow-2xs transition-colors"
                title="Print Policy Document"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                <span>{language === 'mr' ? 'मुद्रित करा' : 'Print'}</span>
              </button>
              <a
                href="/media/docs/transparency/Citizens_Charter_2019.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>{language === 'mr' ? 'नागरिकांची सनद (PDF)' : 'Citizens Charter (PDF)'}</span>
                <Download className="w-3.5 h-3.5 ml-0.5 opacity-80" />
              </a>
            </div>
          </div>

          {/* Quick Filter Pill Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 select-none">
            {[
              { id: 'all', label: language === 'mr' ? 'सर्व विभाग' : 'All Sections' },
              { id: 'privacy', label: language === 'mr' ? '१. गोपनीयता धोरण' : '1. Privacy Policy' },
              { id: 'disclaimer', label: language === 'mr' ? '२. कायदेशीर अस्वीकरण' : '2. Legal Disclaimer' },
              { id: 'linking', label: language === 'mr' ? '३. बाह्य दुवे धोरण' : '3. Linking Policy' },
              { id: 'charter', label: language === 'mr' ? '४. नागरिकांची सनद' : '4. Citizens Charter' },
              { id: 'copyright', label: language === 'mr' ? '५. कॉपीराइट व श्रेय' : '5. Copyright & AKMU' },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-emerald-900 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-stone-100 border border-stone-200/80 shadow-2xs'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Main Content Cards Grid */}
      <main className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-[50px] pt-8 space-y-6">
        
        {/* Section 1: Privacy Policy */}
        {(activeTab === 'all' || activeTab === 'privacy') && (
          <section id="privacy" className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5 border-b border-stone-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-200/70">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-850">
                  {language === 'mr' ? 'कलम १ — माहिती सुरक्षा' : 'Section 1 — Data Privacy Safeguard'}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
                  {language === 'mr' ? 'गोपनीयता धोरण (Privacy Policy)' : 'Privacy Policy & Personal Data Protection'}
                </h2>
              </div>
            </div>

            <div className="space-y-3.5 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">
              <p>
                {language === 'mr'
                  ? 'महात्मा फुले कृषि विद्यापीठ (मफुकृवि), राहुरी हे अधिकृत संकेतस्थळ वापरकर्त्याची कोणतीही वैयक्तिक माहिती (जसे की नाव, संपर्क क्रमांक, किंवा ई-मेल पत्ता) वापरकर्त्याच्या पूर्वपरवानगीशिवाय आपोआप संकलित करत नाही. आपण कोणत्याही वैयक्तिक तपशिलांशिवाय हे संकेतस्थळ मुक्तपणे पाहू शकता.'
                  : 'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri does not automatically capture any specific personal information from you (such as name, phone number, or e-mail address) that allows us to identify you individually. You can generally visit this site without revealing personal information unless you choose to provide such details.'}
              </p>
              <p>
                {language === 'mr'
                  ? 'विद्यापीठ पोर्टलवर विशिष्ट ऑनलाइन सेवांसाठी (जसे की तक्रार निवारण, ऑनलाइन प्रवेश प्रक्रिया, बियाणे नोंदणी, परीक्षा अर्ज अथवा शेतकरी सल्लामसलत) वैयक्तिक माहिती मागितली गेल्यास, माहिती संकलनाचा अचूक हेतू स्पष्ट केला जातो आणि माहितीच्या संरक्षणासाठी पुरेशी सायबर सुरक्षा व्यवस्था ठेवली जाते. विद्यापीठाकडे नोंदवलेली वैयक्तिक माहिती कोणत्याही तृतीय पक्षाला (सार्वजनिक किंवा खाजगी) विकली किंवा दिली जात नाही.'
                  : 'If the MPKV Portal requests you to provide personal information for specific online services (such as grievance registration, academic admission, seed booking, examination forms, or farmer advisories), you will be informed of the particular purpose for which the information is gathered, and robust security measures will be implemented to safeguard your personal data. We do not sell or share any personally identifiable information volunteered on the MPKV Portal site to any third party (public or private).'}
              </p>
              <p>
                {language === 'mr'
                  ? 'कोणत्याही माहितीचे नुकसान, गैरवापर, अनधिकृत वापर किंवा प्रकटीकरण, बदल अथवा विनाश यांपासून संरक्षण केले जाते. सुरक्षिततेसाठी व तांत्रिक संचलनासाठी केवळ इंटरनेट प्रोटोकॉल (IP) पत्ते, डोमेन नाव, ब्राउझर प्रकार, तारीख व वेळ आणि भेट दिलेल्या पृष्ठांची नोंद ठेवली जाते. विद्यापीठाच्या सुरक्षिततेस बाधा पोहोचवण्याचा प्रयत्न आढळल्याशिवाय ही माहिती वापरकर्त्याच्या वैयक्तिक ओळखीशी जोडली जात नाही.'
                  : 'Any information provided to this Portal will be protected from loss, misuse, unauthorized access or disclosure, alteration, or destruction. Standard server log data (such as Internet Protocol addresses, domain name, browser type, operating system, the date and time of the visit, and the pages visited) is collected solely for security auditing, network performance monitoring, and defense against malicious access attempts.'}
              </p>
            </div>
          </section>
        )}

        {/* Section 2: Disclaimer */}
        {(activeTab === 'all' || activeTab === 'disclaimer') && (
          <section id="disclaimer" className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5 border-b border-stone-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 border border-amber-200/70">
                <Scale className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-850">
                  {language === 'mr' ? 'कलम २ — दायित्व मर्यादा' : 'Section 2 — Limitation of Liability'}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
                  {language === 'mr' ? 'कायदेशीर अस्वीकरण व वापर अटी (Disclaimer & Terms of Use)' : 'Disclaimer & Terms of Use'}
                </h2>
              </div>
            </div>

            <div className="space-y-3.5 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">
              <p>
                {language === 'mr'
                  ? 'या अधिकृत संकेतस्थळावरील माहिती केवळ कृषी शिक्षण, संशोधन, विस्तार आणि जनमाहितीच्या उद्देशाने प्रसिद्ध करण्यात आलेली आहे. या संकेतस्थळावरील माहितीच्या अचूकतेबाबत, परिपूर्णतेबाबत अथवा अद्ययावततेबाबत विद्यापीठ कोणतेही कायदेशीर दायित्व स्वीकारत नाही.'
                  : 'The information published on this official portal of Mahatma Phule Krishi Vidyapeeth, Rahuri is intended strictly for non-commercial educational, scientific research, agricultural extension, and public administrative guidance. The information on this website does not warrant or assume any legal liability or responsibility for the accuracy, completeness, or usefulness of any information.'}
              </p>
              <p>
                {language === 'mr'
                  ? 'सर्व वैधानिक, प्रशासकीय व परीक्षाविषयक अधिकृत माहितीसाठी सक्षम अधिकाऱ्यांच्या स्वाक्षरीने निर्गमित झालेली परिपत्रके, राजपत्रे आणि अधिसूचित निर्णयच अंतिम व कायदेशीरदृष्ट्या बंधनकारक समजले जातील. या संकेतस्थळाचा वापर करून, आपण विद्यापीठाच्या सर्व अस्वीकरण अटींशी व वापर नियमावलीशी सहमत आहात.'
                  : 'For all statutory matters, government notifications, service rules, and examination regulations, original university gazettes, circulars, and notifications signed by competent university authorities remain authoritative and legally binding. By using our website, you agree to all disclaimers and terms of use governing this website.'}
              </p>
            </div>
          </section>
        )}

        {/* Section 3: Linking Policy */}
        {(activeTab === 'all' || activeTab === 'linking') && (
          <section id="linking" className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5 border-b border-stone-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 border border-blue-200/70">
                <ExternalLink className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-850">
                  {language === 'mr' ? 'कलम ३ — बाह्य जोडणी' : 'Section 3 — Hyperlinking Policy'}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
                  {language === 'mr' ? 'बाह्य दुवे धोरण (Linking Policy)' : 'Linking Policy & Hyperlink Terms'}
                </h2>
              </div>
            </div>

            <div className="space-y-3.5 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">
              <div>
                <h3 className="font-semibold text-slate-900 text-sm sm:text-base mb-1">
                  {language === 'mr' ? 'अ. बाह्य संकेतस्थळांचे दुवे (Links to External Websites):' : 'A. Links to External Websites/Portals:'}
                </h3>
                <p>
                  {language === 'mr'
                    ? 'वापरकर्त्यांच्या सोयीसाठी या पोर्टलवर विविध ठिकाणी इतर शासकीय व संलग्न संस्थांची (उदा. महाराष्ट्र शासन, आयसीएआर नवी दिल्ली, एमसीएईआर पुणे, यूजीसी, आपले सरकार, कृषिकोष आणि अकॅडेमिक बँक ऑफ क्रेडिट) संकेतस्थळे दिली आहेत. मफुकृवि त्या बाह्य संकेतस्थळांवरील मजकूर, उपलब्धता अथवा कार्यक्षमतेबाबत जबाबदार नाही. अशा दुव्यांच्या अस्तित्वाचा अर्थ त्यांचे विद्यापीठाने समर्थन केले आहे असा होत नाही.'
                    : 'At many places in this Portal, you shall find links to other websites/portals (such as Govt. of Maharashtra, ICAR, MCAER, UGC, Aaple Sarkar, Krishikosh, and Academic Bank of Credit). These links have been placed for your convenience. MPKV is not responsible for the contents and reliability of the linked websites and does not necessarily endorse the views expressed in them. Mere presence of the link or its listing on this Portal should not be assumed as endorsement of any kind. We cannot guarantee that these links will work all the time and we have no control over availability of linked pages.'}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 text-sm sm:text-base mb-1">
                  {language === 'mr' ? 'ब. मफुकृवि पोर्टलचे दुवे देण्याबाबत (Links to MPKV Portal by Other Websites):' : 'B. Links to MPKV Portal by Other Websites:'}
                </h3>
                <p>
                  {language === 'mr'
                    ? 'इतर शासकीय अथवा शैक्षणिक संकेतस्थळांनी मफुकृवि राहुरी पोर्टलचे थेट दुवे देण्यास कोणतीही पूर्वपरवानगी आवश्यक नाही; तथापि, विद्यापीठास अशा दुव्यांविषयी सूचित करावे जेणेकरून बदलांविषयी माहिती देता येईल. तसेच, कोणत्याही बाह्य संकेतस्थळावरील फ्रेम्स (Frames) मध्ये विद्यापीठाची पृष्ठे उघडण्यास सक्त मनाई आहे. पोर्टलची पृष्ठे नेहमी नवीन ब्राउझर विंडोमध्येच उघडली पाहिजेत.'
                    : 'We do not object to you linking directly to the information hosted on this Portal and no prior permission is required for the same. However, we request you to inform us about any links provided to this Portal so that you can be informed of any changes or updates therein. Also, we do not permit our pages to be loaded into frames on your site. The pages belonging to this Portal must load into a newly opened browser window of the User.'}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Section 4: Citizens Charter & RTS */}
        {(activeTab === 'all' || activeTab === 'charter') && (
          <section id="charter" className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5 border-b border-stone-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-800 flex items-center justify-center shrink-0 border border-rose-200/70">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-850">
                  {language === 'mr' ? 'कलम ४ — लोकसेवा हमी' : 'Section 4 — Public Service Guarantee'}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
                  {language === 'mr' ? 'नागरिकांची सनद व लोकसेवा हक्क (Citizens Charter & Right to Public Services)' : 'Citizens Charter & Maharashtra Right to Public Services'}
                </h2>
              </div>
            </div>

            <div className="space-y-3.5 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">
              <p>
                {language === 'mr'
                  ? 'महाराष्ट्र लोकसेवा हक्क अधिनियम २०१५ (आपले सरकार) व माहितीचा अधिकार अधिनियम २००५ (RTI) अन्वये, महात्मा फुले कृषि विद्यापीठ पारदर्शक, उत्तरदायी आणि विहित मुदतीत सेवा प्रदान करण्यास बांधील आहे. कृषी उच्च शिक्षण, पदवी पडताळणी, शेतकरी मार्गदर्शन, प्रमाणित बियाणे पुरवठा व मृद/जल चाचणी सेवा नागरिकांना निश्चित कालमर्यादेत पुरवल्या जातात.'
                  : 'Under the Maharashtra Right to Public Services Act 2015 (Aaple Sarkar) and the Right to Information Act 2005 (RTI), Mahatma Phule Krishi Vidyapeeth, Rahuri is strictly committed to transparent, accountable, and time-bound delivery of higher agricultural education, degree verification, farmer advisory services, certified seed supply, and soil/water testing diagnostics.'}
              </p>
            </div>

            {/* Official Document Download Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50/70 to-teal-50/50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-800 text-white font-bold text-[10px] uppercase">
                    Official Document
                  </span>
                  <span className="text-xs text-slate-500 font-medium">509 KB • PDF</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                  {language === 'mr' ? 'नागरिकांची सनद २०१९ — अधिकृत विद्यापीठ राजपत्र' : 'Citizens Charter 2019 — Official MPKV University Charter'}
                </h4>
                <p className="text-xs text-slate-600">
                  {language === 'mr'
                    ? 'विद्यापीठाच्या सर्व अधिसूचित सेवा, पदनिर्देशित अधिकारी व विहित मुदतींची अधिकृत सनद.'
                    : 'Complete roster of notified university citizen services, designated authorities and time limits.'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/media/docs/transparency/Citizens_Charter_2019.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>{language === 'mr' ? 'सनद डाउनलोड करा' : 'Download Charter'}</span>
                </a>
                <Link
                  href="/transparency-and-grievance"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 text-slate-700 border border-stone-200 text-xs sm:text-sm font-semibold shadow-2xs transition-colors"
                >
                  <span>{language === 'mr' ? 'तक्रार निवारण कक्ष' : 'Grievance Desk'}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Section 5: Copyright & AKMU Maintenance Notice */}
        {(activeTab === 'all' || activeTab === 'copyright') && (
          <section id="copyright" className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5 border-b border-stone-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center shrink-0 border border-purple-200/70">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-purple-850">
                  {language === 'mr' ? 'कलम ५ — बौद्धिक संपदा व श्रेय' : 'Section 5 — Intellectual Property & Attribution'}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
                  {language === 'mr' ? 'कॉपीराइट, तांत्रिक देखभाल व श्रेय (Copyright & Maintenance)' : 'Copyright, AKMU Maintenance & Development Credits'}
                </h2>
              </div>
            </div>

            <div className="space-y-3.5 text-slate-700 text-sm sm:text-base leading-relaxed text-justify">
              <p>
                {language === 'mr'
                  ? '© २०२६ महात्मा फुले कृषि विद्यापीठ, राहुरी, अहिल्यानगर, महाराष्ट्र-४१३७२२. भारत. सर्व हक्क राखीव. या संकेतस्थळावरील मजकूर, चित्रे, राजपत्रे व डेटा विद्यापीठाची बौद्धिक संपदा असून विनापरवानगी कोणत्याही व्यावसायिक वापरास बंदी आहे.'
                  : '© 2026 Mahatma Phule Krishi Vidyapeeth, Rahuri, Ahilyanagar, Maharashtra-413722. India. All rights reserved. Content, imagery, official seals, gazettes, and databases hosted on this portal remain the intellectual property of MPKV Rahuri and may not be reproduced for commercial purposes without prior authorization.'}
              </p>
              <p>
                {language === 'mr'
                  ? 'या अधिकृत संकेतस्थळाचे संचलन व सामग्री सनियंत्रण कृषी ज्ञान व्यवस्थापन कक्ष (AKMU), मफुकृवि राहुरी यांच्या समन्वयाने केले जाते. हे पोर्टल ॲनालिटिका बिझनेस सोल्युशन्स (Analytica Business Solutions) द्वारे GIGW ३.० व WCAG २.१ AA मानकांनुसार विकसित व उच्च सुरक्षिततेवर होस्ट केलेले आहे.'
                  : 'Content monitoring and digital dissemination on this portal are administered in collaboration with the Agriculture Knowledge Management Unit (AKMU), MPKV Rahuri. Designed, developed, and cloud-hosted by Analytica Business Solutions in strict compliance with GIGW 3.0 and WCAG 2.1 AA standards.'}
              </p>
            </div>
          </section>
        )}

      </main>
    </div>
  );
};
