'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  CloudSun,
  Droplets,
  Wind,
  Thermometer,
  Calendar,
  MapPin,
  FileText,
  Download,
  ExternalLink,
  Eye,
  X,
  Search,
  Filter,
  Sparkles,
  ShieldAlert,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  Info,
  Maximize2,
  RefreshCw,
  Layers,
  Sprout,
  Compass,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { FarmerBreadcrumb } from './components/FarmerBreadcrumb';

interface DistrictAdvisory {
  id: string;
  srNo: number;
  name: { en: string; mr: string };
  region: 'scarcity' | 'ghats' | 'plain';
  zone: { en: string; mr: string };
  station: { en: string; mr: string };
  keyCrops: { en: string; mr: string };
  contingentPlan: {
    title: { en: string; mr: string };
    pdfUrl: string;
    size: string;
  };
  weeklyAdvisoryEn: {
    title: { en: string; mr: string };
    pdfUrl: string;
    bulletinNo: string;
  };
  weeklyAdvisoryMr: {
    title: { en: string; mr: string };
    pdfUrl: string;
    bulletinNo: string;
  };
  advisoryHighlights: {
    en: string[];
    mr: string[];
  };
}

const DISTRICT_ADVISORIES_DATA: DistrictAdvisory[] = [
  {
    id: 'ahilyanagar',
    srNo: 1,
    name: { en: 'Ahilyanagar (Ahmednagar)', mr: 'अहिल्यानगर (अहमदनगर)' },
    region: 'scarcity',
    zone: { en: 'Scarcity Zone', mr: 'अवर्षण प्रवण क्षेत्र' },
    station: { en: 'Agromet Cell, Dr. Annasaheb Shinde Government College of Agricultural Engineering & Technology, Rahuri', mr: 'कृषि हवामान विभाग, डॉ. अण्णासाहेब शिंदे शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, राहुरी' },
    keyCrops: {
      en: 'Sugarcane, Pomegranate, Onion, Chickpea, Sorghum, Wheat',
      mr: 'ऊस, डाळिंब, कांदा, हरभरा, रब्बी ज्वारी, गहू',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Ahilyanagar', mr: 'जिल्हा आकस्मिक पीक नियोजन — अहिल्यानगर' },
      pdfUrl: '/media/docs/Ahmednagar.pdf',
      size: '3.2 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Ahilyanagar', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — अहिल्यानगर' },
      pdfUrl: '/media/docs/20261121_091007_589808323af5d541404fa8b0886491e6.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — अहिल्यानगर', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — अहिल्यानगर' },
      pdfUrl: '/media/docs/20261121_091007_02810ae5d3eaa3af51b90ce12ed8d88b.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Protect newly sprouted chickpea and wheat crops with light irrigation during cooler morning hours.',
        'Pomegranate orchards: spray Bordeaux mixture (1%) to prevent bacterial blight spread.',
        'Sugarcane: maintain soil moisture and apply trash mulching to reduce evaporative loss.',
      ],
      mr: [
        'हरभरा व गहू पिकांच्या वाढीच्या संवेदनशील अवस्थेत सकाळी हलके पाणी द्यावे.',
        'डाळिंब बागेत तेलकट डाग (बॅक्टेरियल ब्लाईट) नियंत्रणासाठी १% बोर्डो मिश्रणाची प्रतिबंधात्मक फवारणी करावी.',
        'ऊस पिकामध्ये पाचटाचे आच्छादन करून जमिनीतील ओलावा टिकवून ठेवावा.',
      ],
    },
  },
  {
    id: 'dhule',
    srNo: 2,
    name: { en: 'Dhule', mr: 'धुळे' },
    region: 'scarcity',
    zone: { en: 'Khandesh Scarcity Zone', mr: 'खानदेश अवर्षण प्रवण क्षेत्र' },
    station: { en: 'Zonal Agricultural Research Station (ZARS), Dhule', mr: 'विभागीय कृषी संशोधन केंद्र, धुळे' },
    keyCrops: {
      en: 'Cotton, Bajra, Groundnut, Maize, Chickpea',
      mr: 'कापूस, बाजरी, भुईमूग, मका, हरभरा',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Dhule', mr: 'जिल्हा आकस्मिक पीक नियोजन — धुळे' },
      pdfUrl: '/media/docs/Dhule.pdf',
      size: '3.0 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Dhule', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — धुळे' },
      pdfUrl: '/media/docs/20261121_091031_68f4ce2d6867aae3d3175740e8c6bcac.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — धुळे', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — धुळे' },
      pdfUrl: '/media/docs/20261121_091031_afd3a349bb814d8d577131aa3653ebda.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Cotton: complete the last picking dry and store in moisture-free sheds.',
        'Rabi Maize: monitor for Fall Armyworm (FAW) egg masses; spray Emamectin Benzoate 5 SG if ETL crossed.',
        'Cattle care: provide mineral mixture and deworming before winter temperature dips.',
      ],
      mr: [
        'कापूस वेचणी कोरड्या हवामानात पूर्ण करून कापूस सुरक्षित व कोरड्या जागी साठवावा.',
        'रब्बी मक्यावर लष्करी अळीचा प्रादुर्भाव आढळल्यास इमामेक्टिन बेन्झोएट ५ एस.जी. ची शिफारशीत फवारणी करावी.',
        'हिवाळ्यात जनावरांना लाळ-खुरकूत व जंतनाशक लसीकरण करून कोरडा चारा द्यावा.',
      ],
    },
  },
  {
    id: 'jalgaon',
    srNo: 3,
    name: { en: 'Jalgaon', mr: 'जळगाव' },
    region: 'plain',
    zone: { en: 'Tapi Basin Plain Zone', mr: 'तापी खोरे सुपीक सपाटी क्षेत्र' },
    station: { en: 'Oilseeds Research Station, Jalgaon', mr: 'तेलबिया संशोधन केंद्र, जळगाव' },
    keyCrops: {
      en: 'Banana, Cotton, Maize, Pulses, Wheat',
      mr: 'केळी, कापूस, मका, हरभरा/कडधान्ये, गहू',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Jalgaon', mr: 'जिल्हा आकस्मिक पीक नियोजन — जळगाव' },
      pdfUrl: '/media/docs/Jalgaon.pdf',
      size: '3.6 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Jalgaon', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — जळगाव' },
      pdfUrl: '/media/docs/20261121_091210_6c451b05261ef238ca68c69e0575ca9f.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — जळगाव', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — जळगाव' },
      pdfUrl: '/media/docs/20261121_091210_e9782344af5ce84901a1002bb0a8c9e3.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Banana: wrap developing bunches with perforated polyethylene sleeves to guard against low night temperature.',
        'Wheat: complete timely sowing of Phule Samadhan or NIAW-301 by late November.',
        'Protect Rabi oilseeds against aphid infestation with yellow sticky traps (15-20 per hectare).',
      ],
      mr: [
        'केळीच्या घडांना थंडीपासून वाचवण्यासाठी सच्छिद्र प्लॅस्टिक पिशव्यांचे आच्छादन (बंच कव्हर) करावे.',
        'गहू पिकाची पेरणी वेळेत पूर्ण करून ‘फुले समाधान’ किंवा ‘एनआयएडब्ल्यू-३०१’ वाणाची निवड करावी.',
        'मावा किडीच्या नियंत्रणासाठी शेतात एकरी १५-२० पिवळे चिकट सापळे लावावेत.',
      ],
    },
  },
  {
    id: 'kolhapur',
    srNo: 4,
    name: { en: 'Kolhapur', mr: 'कोल्हापूर' },
    region: 'ghats',
    zone: { en: 'Sub-Montane & High Rainfall Ghats', mr: 'उप-पर्वतीय व पश्चिम घाट अधिक पर्जन्य क्षेत्र' },
    station: { en: 'Regional Agril. Research Station, Shenda Park, Kolhapur', mr: 'प्रादेशिक कृषी संशोधन केंद्र, शेंडा पार्क, कोल्हापूर' },
    keyCrops: {
      en: 'Sugarcane, Paddy, Soybean, Groundnut, Jaggery',
      mr: 'ऊस, भात, सोयाबीन, भुईमूग, कोल्हापुरी गूळ',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Kolhapur', mr: 'जिल्हा आकस्मिक पीक नियोजन — कोल्हापूर' },
      pdfUrl: '/media/docs/Kolhapur.pdf',
      size: '5.0 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Kolhapur', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — कोल्हापूर' },
      pdfUrl: '/media/docs/20261121_091254_dda88b434910e12c719ec3ea02cd2a96.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — कोल्हापूर', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — कोल्हापूर' },
      pdfUrl: '/media/docs/20261121_091254_6db2a3f97f507679f78213d31f18e362.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Sugarcane: initiate planting of Pre-seasonal/Suru sugarcane (Co 86032 / Phule 0265) with seed treatment.',
        'Paddy stubble management: plough back residue with Trichoderma or Decomposer to enrich organic matter.',
        'Livestock: ensure clean, dry bedding to guard milking cattle against mastitis during humid winter mornings.',
      ],
      mr: [
        'सुरू / पूर्वहंगामी ऊस लागवडीसाठी ‘को ८६०३२’ किंवा ‘फुले ०२६५’ बेण्याची निवड करून बेणेप्रक्रिया अवश्य करावी.',
        'भात काढणीनंतर धसकटे शेतात न जाळता ट्रायकोडर्मा अथवा वेस्ट डिकंपोजर वापरून जमिनीत गाडून टाकावीत.',
        'थंड व दाट धुके असलेल्या दिवसांत दुभत्या जनावरांचा कासदाह (मॅस्टायटिस) पासून बचाव करण्यासाठी गोठा कोरडा ठेवावा.',
      ],
    },
  },
  {
    id: 'nandurbar',
    srNo: 5,
    name: { en: 'Nandurbar', mr: 'नंदुरबार' },
    region: 'scarcity',
    zone: { en: 'Satpuda Hilly & Scarcity Zone', mr: 'सातपुडा डोंगरी आदिवासी व अवर्षण क्षेत्र' },
    station: { en: 'Agricultural Research Station, Nandurbar', mr: 'कृषी संशोधन केंद्र, नंदुरबार' },
    keyCrops: {
      en: 'Red Chilli, Cotton, Soybean, Pulses, Mango',
      mr: 'मिरची, कापूस, सोयाबीन, कडधान्ये, आंबा',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Nandurbar', mr: 'जिल्हा आकस्मिक पीक नियोजन — नंदुरबार' },
      pdfUrl: '/media/docs/Nandurbar.pdf',
      size: '3.1 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Nandurbar', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — नंदुरबार' },
      pdfUrl: '/media/docs/20261121_091325_af2fae5edde87fa6fd0099871ad2d187.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — नंदुरबार', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — नंदुरबार' },
      pdfUrl: '/media/docs/20261121_091325_6f333eb7cc631a6ac4277c347c5c7b97.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Red Chilli: monitor for thrips and mites in chilly weather; spray neem oil (5 ml/L) as first prophylactic step.',
        'Gram/Chickpea: apply micro-irrigation at flowering and pod development stages to enhance pod filling.',
        'Water conservation: construct farm pond outlets and trench bunds across Satpuda slope fields.',
      ],
      mr: [
        'नवापूर व तळोदा परिसरातील मिरची पिकावर थ्रिप्स (फुलकिडे) नियंत्रणासाठी निंबोळी अर्क ५% किंवा ५ मिली निमतेल फवारावे.',
        'हरभरा पिकाला फुलोरा व घाटे भरण्याच्या अवस्थेत तुषार सिंचनाने पाणी द्यावे.',
        'डोंगरउतारावरील शेतांमध्ये जलसंधारणासाठी समपातळी चर व शेततळ्यांच्या सांडव्यांची डागडुजी करावी.',
      ],
    },
  },
  {
    id: 'nashik',
    srNo: 6,
    name: { en: 'Nashik', mr: 'नाशिक' },
    region: 'ghats',
    zone: { en: 'Western Ghats & High Plain Transition', mr: 'पश्चिम घाट व संक्रमण मैदानी फलोत्पादन क्षेत्र' },
    station: { en: 'Zonal Agricultural Research Station, Igatpuri / Niphad', mr: 'विभागीय कृषी संशोधन केंद्र, इगतपुरी / निफाड' },
    keyCrops: {
      en: 'Grapes, Onion, Tomato, Pomegranate, Vegetables',
      mr: 'द्राक्षे, कांदा, टोमॅटो, भाजीपाला, डाळिंब',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Nashik', mr: 'जिल्हा आकस्मिक पीक नियोजन — नाशिक' },
      pdfUrl: '/media/docs/Nashik.pdf',
      size: '3.6 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Nashik', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — नाशिक' },
      pdfUrl: '/media/docs/20261121_091411_55135ada7da34810450e18a1cf6732e1.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — नाशिक', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — नाशिक' },
      pdfUrl: '/media/docs/20261121_091411_4613aeeaf056e16df8abed7364e181b9.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Grapes: during forward pruning/flowering stage, guard against Downy Mildew with systemic fungicides during cloudy spells.',
        'Late Kharif/Rangda Onion: apply Trichoderma enriched FYM before transplanting to prevent damping-off.',
        'Vegetables: spray micronutrient grade-II during active vegetative development.',
      ],
      mr: [
        'द्राक्ष बागेत फळ छाटणीनंतर ढगाळ हवामान राहिल्यास डाऊनी मिल्ड्यू (केवडा) नियंत्रणासाठी शिफारशीत आंतरप्रवाही बुरशीनाशकाची फवारणी करावी.',
        'रांगडा/रब्बी कांदा पुनर्लागवडीपूर्वी रोपांच्या मुळ्या कार्बेन्डाझिम द्रावणात बुडवून पुनर्लागवड करावी.',
        'भाजीपाला पिकांवर फुले मायक्रो ग्रेड-२ सूक्ष्म अन्नद्रव्यांची फवारणी करावी.',
      ],
    },
  },
  {
    id: 'pune',
    srNo: 7,
    name: { en: 'Pune', mr: 'पुणे' },
    region: 'plain',
    zone: { en: 'Western Ghats, Sub-Montane & Transition', mr: 'पश्चिम घाट, उप-पर्वतीय व मध्य संक्रमण क्षेत्र' },
    station: { en: 'Government College of Agriculture, Pune / IMD Shivajinagar', mr: 'शासकीय कृषि महाविद्यालय, पुणे व भारतीय हवामान विभाग, शिवाजीनगर' },
    keyCrops: {
      en: 'Sugarcane, Vegetables, Floriculture, Soybean, Wheat',
      mr: 'ऊस, भाजीपाला, फुलशेती, सोयाबीन, गहू',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Pune', mr: 'जिल्हा आकस्मिक पीक नियोजन — पुणे' },
      pdfUrl: '/media/docs/Pune.pdf',
      size: '4.1 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Pune', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — पुणे' },
      pdfUrl: '/media/docs/20261121_091529_efb2870addef2e82dd066993935dabe4.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — पुणे', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — पुणे' },
      pdfUrl: '/media/docs/20261121_091529_101909c3d965c585c4bdcdc0b854a7cd.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Floriculture (Polyhouse Carnation & Rose): monitor humidity to prevent Powdery Mildew and Thrips outbreak.',
        'Wheat: irrigate at crown root initiation (CRI) stage (21 days after sowing).',
        'Fodder management: sow Multicut Sorghum (Phule Ruchira) or Berseem for green forage.',
      ],
      mr: [
        'हरितगृहातील गुलाब व कार्नेशन फुलांवर भुरी रोगाचा प्रादुर्भाव टाळण्यासाठी आर्द्रता नियंत्रित ठेवावी.',
        'गव्हाच्या पिकाला मुकुट मुळे फुटण्याच्या (CRI) वेळी (पेरणीनंतर २१ दिवसांनी) पहिले महत्त्वाचे पाणी द्यावे.',
        'दुभत्या जनावरांसाठी ‘फुले रुचिरा’ बहुकापणी चारा ज्वारी किंवा बरसीमची पेरणी करावी.',
      ],
    },
  },
  {
    id: 'sangli',
    srNo: 8,
    name: { en: 'Sangli', mr: 'सांगली' },
    region: 'scarcity',
    zone: { en: 'Krishna Basin Transition & Scarcity', mr: 'कृष्णा खोरे संक्रमण व पूर्व अवर्षण क्षेत्र' },
    station: { en: 'Agril. Research Station, Kasbe Digraj, Sangli', mr: 'कृषी संशोधन केंद्र, कसबे डिग्रज, सांगली' },
    keyCrops: {
      en: 'Grapes, Turmeric, Sugarcane, Pomegranate, Soyabean',
      mr: 'द्राक्षे, हळद, ऊस, डाळिंब, सोयाबीन',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Sangli', mr: 'जिल्हा आकस्मिक पीक नियोजन — सांगली' },
      pdfUrl: '/media/docs/Sangli.pdf',
      size: '3.7 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Sangli', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — सांगली' },
      pdfUrl: '/media/docs/20261121_091602_58b6d0fb9a070e28451a819a76184c0c.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — सांगली', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — सांगली' },
      pdfUrl: '/media/docs/20261121_091602_3ccc9b410fec41e9faff6d62539c3a54.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Turmeric: avoid water stagnation in rhizome maturation stage; ensure deep drainage furrows.',
        'Grapes: apply gibberellic acid (GA3) in recommended concentration strictly according to cluster size.',
        'Pomegranate: follow Mrig bahar harvest management and maintain clean sanitary orchard floor.',
      ],
      mr: [
        'हळद पिकामध्ये कंद पक्वतेच्या काळात शेतात पाणी साचू न देता पाण्याचा निचरा तात्काळ करावा.',
        'द्राक्ष घडांच्या मणी विकासाच्या टप्प्यावर जिब्रेलिक ऍसिड (GA3) ची मात्रा मणी आकाराच्या नियमानुसारच वापरावी.',
        'डाळिंब बागेत मृग बहार काढणीनंतर बागेची स्वच्छता ठेवून गळलेली फळे नष्ट करावीत.',
      ],
    },
  },
  {
    id: 'satara',
    srNo: 9,
    name: { en: 'Satara', mr: 'सातारा' },
    region: 'ghats',
    zone: { en: 'Western Ghats, Sub-Montane & Drought-Prone East', mr: 'पश्चिम घाट, उप-पर्वतीय व पूर्व दुष्काळी पट्टा' },
    station: { en: 'Agril. Research Station, Karad / Mahabaleshwar', mr: 'कृषी संशोधन केंद्र, कराड / महाबळेश्वर' },
    keyCrops: {
      en: 'Strawberry, Ginger, Sugarcane, Soybean, Sorghum',
      mr: 'स्ट्रॉबेरी, आले, ऊस, सोयाबीन, रब्बी ज्वारी',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Satara', mr: 'जिल्हा आकस्मिक पीक नियोजन — सातारा' },
      pdfUrl: '/media/docs/Satara.pdf',
      size: '4.9 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Satara', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — सातारा' },
      pdfUrl: '/media/docs/20261121_091628_b1a878bafc0ce49e1987a5a0e4873883.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — सातारा', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — सातारा' },
      pdfUrl: '/media/docs/20261121_091628_7d50893bdbdd65064f24ad8d37ca7e03.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Strawberry (Mahabaleshwar-Wai): protect runner beds with silver-black mulch; ensure drip fertigation in morning.',
        'Ginger: inspect for rhizome rot; drench with metalaxyl-mancozeb if wilt symptoms appear.',
        'Rabi Jowar: protect earheads against grain mould with timely harvest as grain hardens.',
      ],
      mr: [
        'महाबळेश्वर-वाई पट्ट्यातील स्ट्रॉबेरी बागेत सिल्व्हर-ब्लॅक मल्चिंगवर ठिबकद्वारे सूक्ष्म खतांचा पुरवठा करावा.',
        'आले पिकामध्ये कंदकुजव्या रोगाची लक्षणे दिसताच कॉपर ऑक्सिक्लोराईड किंवा मेटॅलॅक्सिलची आळवणी करावी.',
        'रब्बी ज्वारीचे दाणे पक्व होताच कणसांची काढणी करून कोरड्या हवेत वाळवावीत.',
      ],
    },
  },
  {
    id: 'solapur',
    srNo: 10,
    name: { en: 'Solapur', mr: 'सोलापूर' },
    region: 'scarcity',
    zone: { en: 'Core Scarcity Zone (Dryland Farming)', mr: 'मध्य महाराष्ट्र अवर्षण प्रवण केंद्र (कोरडवाहू शेती)' },
    station: { en: 'Zonal Agricultural Research Station (ZARS), Solapur', mr: 'विभागीय कृषी संशोधन केंद्र (कोरडवाहू संशोधन), सोलापूर' },
    keyCrops: {
      en: 'Rabi Sorghum (Maldandi), Pomegranate, Pigeonpea, Chickpea, Ber',
      mr: 'रब्बी ज्वारी (मालदांडी-३५-१), डाळिंब, तूर, हरभरा, बोर',
    },
    contingentPlan: {
      title: { en: 'District Contingent Crop Plan — Solapur', mr: 'जिल्हा आकस्मिक पीक नियोजन — सोलापूर' },
      pdfUrl: '/media/docs/Solapur.pdf',
      size: '8.4 MB',
    },
    weeklyAdvisoryEn: {
      title: { en: 'Weekly Agromet Advisory Bulletin (English) — Solapur', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (इंग्रजी) — सोलापूर' },
      pdfUrl: '/media/docs/20261121_091701_15bdeb91df9f7279743589c8fb813c09.pdf',
      bulletinNo: 'GKMS/MPKV/94/2026',
    },
    weeklyAdvisoryMr: {
      title: { en: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — सोलापूर', mr: 'साप्ताहिक कृषी हवामान सल्ला बुलेटिन (मराठी) — सोलापूर' },
      pdfUrl: '/media/docs/20261121_091701_6798315e317ec03bbb3a6b1cfbee3df0.pdf',
      bulletinNo: 'ग्रामिण कृषी मौसम सेवा/मफुकृवि/९४/२०२६',
    },
    advisoryHighlights: {
      en: [
        'Rabi Jowar (Maldandi 35-1): spray 1% potassium nitrate (KNO3) during grain filling to mitigate terminal moisture stress.',
        'Pomegranate: monitor pin-hole borer and wilt complex; inject chlorpyrifos emulsion into fresh borer holes.',
        'Livestock: keep sheep and goat flocks sheltered from cold northerly night winds.',
      ],
      mr: [
        'रब्बी ज्वारीवर ओलाव्याचा ताण कमी करण्यासाठी दाणे भरण्याच्या टप्प्यावर १% पोटॅशियम नायट्रेट (१३:००:४५) फवारावे.',
        'डाळिंबावर खोडकिडा व पिनहोल बोररचा प्रादुर्भाव टाळण्यासाठी खोडावर क्लोरोपायरीफॉसची पेस्ट लावावी.',
        'मेंढ्या व शेळ्यांच्या कळपांना उत्तरेकडून येणाऱ्या थंड रात्रीच्या वाऱ्यांपासून संरक्षण मिळावे म्हणून आडोसा करावा.',
      ],
    },
  },
];

const WEATHER_ALERT_TIERS = [
  {
    level: 'green',
    title: { en: 'Normal / No Warning', mr: 'हिरवा — सामान्य हवामान' },
    desc: {
      en: 'Favorable conditions for routine intercultural operations, spraying, and fertilizer application.',
      mr: 'शेतीची दैनंदिन मशागत, खते देणे व फवारणी करण्यासाठी हवामान अनुकूल व सुरक्षित आहे.',
    },
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
  {
    level: 'yellow',
    title: { en: 'Watch / Be Updated', mr: 'पिवळा — हवामानाचे निरीक्षण ठेवा' },
    desc: {
      en: 'Light scattered rainfall or abrupt temperature swings expected. Plan harvesting and drying with caution.',
      mr: 'तुरळक पाऊस किंवा तापमानातील चढ-उतार संभवतो. पीक काढणी व धान्य सुकवताना सावधगिरी बाळगावी.',
    },
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    level: 'orange',
    title: { en: 'Alert / Be Prepared', mr: 'केशरी — सतर्क व सज्ज राहा' },
    desc: {
      en: 'Moderate to heavy spells or gusty winds likely. Postpone chemical sprays; secure harvested heaps.',
      mr: 'मध्यम ते मुसळधार पाऊस अथवा सोसाट्याचा वारा अपेक्षित. फवारणी पुढे ढकला व काढलेले धान्य सुरक्षित ठेवा.',
    },
    badgeColor: 'bg-orange-100 text-orange-900 border-orange-300',
  },
  {
    level: 'red',
    title: { en: 'Warning / Take Action', mr: 'लाल — अत्यंत दक्ष राहा' },
    desc: {
      en: 'Extremely heavy rainfall or severe squall warning. Open drainage channels and move livestock to high shelters.',
      mr: 'अतिवृष्टी किंवा गारपिटीचा गंभीर इशारा. शेतातून अतिरिक्त पाण्याचा निचरा करा व जनावरांना सुरक्षित निवाऱ्यात हलवा.',
    },
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
  },
];

export const AgroAdvisoryView: React.FC<{ pageData?: any }> = ({ pageData }) => {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'all' | 'scarcity' | 'ghats' | 'plain'>('all');
  const [previewPdf, setPreviewPdf] = useState<{ url: string; title: string } | null>(null);

  const filteredDistricts = useMemo(() => {
    return DISTRICT_ADVISORIES_DATA.filter((district) => {
      const matchesRegion = regionFilter === 'all' || district.region === regionFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        district.name.en.toLowerCase().includes(q) ||
        district.name.mr.toLowerCase().includes(q) ||
        district.zone.en.toLowerCase().includes(q) ||
        district.zone.mr.toLowerCase().includes(q) ||
        district.keyCrops.en.toLowerCase().includes(q) ||
        district.keyCrops.mr.toLowerCase().includes(q);
      return matchesRegion && matchesSearch;
    });
  }, [searchQuery, regionFilter]);

  return (
    <div className="w-full min-h-screen bg-[#f3f7f5] text-slate-800">
      <FarmerBreadcrumb
        currentTitle={{
          en: 'Weekly Agro-Met Advisory & Contingency Crop Plans',
          mr: 'साप्ताहिक कृषी हवामान सल्ला व आकस्मिक पीक नियोजन',
        }}
      />

      {/* HERO BANNER: GKMS & AICRP AGROMETEOROLOGY */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#07292a] via-[#0f4749] to-[#115e59] text-white border-b-4 border-emerald-400">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-10 sm:py-14 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-4xl">
              {/* Partner Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-200 text-xs font-bold uppercase tracking-wider">
                  <CloudSun className="w-3.5 h-3.5 text-emerald-300" />
                  <span>GKMS — IMD & ICAR</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-medium">
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  <span>
                    {language === 'mr'
                      ? 'अखिल भारतीय समन्वित कृषी हवामान संशोधन प्रकल्प'
                      : 'AICRP on Agrometeorology — Rahuri'}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {language === 'mr' ? 'दर मंगळवारी व शुक्रवारी अद्यतनित' : 'Issued Every Tuesday & Friday'}
                  </span>
                </span>
              </div>

              {/* Title & Subtitle */}
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.45]">
                {language === 'mr'
                  ? 'साप्ताहिक कृषी हवामान सल्ला व आकस्मिक पीक नियोजन'
                  : 'Weekly Agro-Met Advisory & Contingency Crop Plans'}
              </h1>
              <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed font-normal">
                {language === 'mr'
                  ? 'महात्मा फुले कृषि विद्यापीठ, राहुरी कार्यक्षेत्रातील १० जिल्ह्यांसाठी भारतीय हवामान विभाग (IMD) च्या सहकार्याने तयार केलेला अधिकृत कृषी हवामान सल्ला बुलेटिन व दुष्काळ/अतिवृष्टी आकस्मिक पीक नियोजन आराखडा.'
                  : 'Official district-wise meteorological advisory bulletins and drought/excess-rainfall contingency crop plans prepared by MPKV Rahuri Agrometeorology Division in partnership with the India Meteorological Department (IMD Pune).'}
              </p>

              {/* Quick Summary Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-teal-100/80">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-300" />
                  <span>{language === 'mr' ? '१० जिल्हे समाविष्ट' : '10 Districts Covered'}</span>
                </div>
                <span className="text-teal-400/60">•</span>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-300" />
                  <span>{language === 'mr' ? '३० अधिकृत PDF दस्तऐवज' : '30 Official PDF Documents'}</span>
                </div>
                <span className="text-teal-400/60">•</span>
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-emerald-300" />
                  <span>{language === 'mr' ? 'शेतकरी मोफत हेल्पलाइन: १८०० २३३ ४०००' : 'Kisan Toll Free: 1800-233-4000'}</span>
                </div>
              </div>
            </div>

            {/* Quick Action Card in Hero */}
            <div className="shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 max-w-sm w-full space-y-3.5 shadow-lg">
              <div className="flex items-center gap-2.5 text-white">
                <div className="p-2 rounded-xl bg-emerald-400/20 text-emerald-300 border border-emerald-300/30">
                  <CloudSun className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">
                    {language === 'mr' ? 'हवामान अंदाज केंद्र' : 'Agromet Forecast Desk'}
                  </h4>
                  <p className="text-xs text-teal-200">
                    {language === 'mr' ? 'डॉ. अ.शि. कृषि अभियांत्रिकी, राहुरी' : 'Dr. AS CAET, MPKV Rahuri'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-teal-100/90 leading-relaxed">
                {language === 'mr'
                  ? 'हवामानावर आधारित पीक नियोजन, कीड-रोग प्रतिबंधक उपाय व जनावरांचे रक्षण करण्यासाठी खालील आपल्या जिल्ह्याचे बुलेटिन तपासा.'
                  : 'Check the bulletins below for real-time weather outlook, prophylactic crop protection, and livestock care.'}
              </p>
              <div className="pt-1 flex items-center justify-between border-t border-white/15 text-[11px] text-teal-200">
                <span>{language === 'mr' ? 'अद्यतन चक्र: द्विसाप्ताहिक' : 'Cycle: Bi-weekly'}</span>
                <span className="font-semibold text-emerald-300">
                  {language === 'mr' ? 'मंगळवार / शुक्रवार' : 'Tue / Fri Updates'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-[50px] py-10 space-y-10">

        {/* SEARCH & REGION FILTER BAR */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-2xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'mr'
                    ? 'जिल्हा, पीक किंवा हवामान विभाग शोधा (उदा. पुणे, डाळिंब, ऊस)...'
                    : 'Search district, crop or zone (e.g., Pune, Sugarcane, Onion)...'
                }
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-stone-200 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-stone-50/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Region Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
                <Filter className="w-3.5 h-3.5" />
                {language === 'mr' ? 'विभाग:' : 'Region:'}
              </span>
              {[
                { id: 'all', label: { en: 'All 10 Districts', mr: 'सर्व १० जिल्हे' } },
                { id: 'scarcity', label: { en: 'Scarcity Zone', mr: 'अवर्षण प्रवण क्षेत्र' } },
                { id: 'ghats', label: { en: 'Ghats / Sub-Montane', mr: 'पश्चिम घाट / उप-पर्वतीय' } },
                { id: 'plain', label: { en: 'Tapi / Krishna Plain', mr: 'मैदानी सुपीक पट्टा' } },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setRegionFilter(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    regionFilter === tab.id
                      ? 'bg-emerald-800 text-white shadow-2xs'
                      : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                  }`}
                >
                  {language === 'mr' ? tab.label.mr : tab.label.en}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Notice */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-stone-100">
            <span>
              {language === 'mr'
                ? `दर्शवित आहे: ${filteredDistricts.length} पैकी ${filteredDistricts.length} जिल्हे`
                : `Showing: ${filteredDistricts.length} of ${DISTRICT_ADVISORIES_DATA.length} MPKV Districts`}
            </span>
            <span className="font-medium text-emerald-800">
              {language === 'mr' ? 'सर्व PDF मोफत उपलब्ध व डाउनलोडयोग्य' : 'All PDFs are free & downloadable'}
            </span>
          </div>
        </div>

        {/* DISTRICT CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredDistricts.map((district) => (
            <div
              key={district.id}
              className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Header */}
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center justify-center shrink-0">
                        {district.srNo}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">
                        {language === 'mr' ? district.name.mr : district.name.en}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{language === 'mr' ? district.station.mr : district.station.en}</span>
                    </p>
                  </div>

                  <span className="px-2.5 py-1 rounded-md bg-stone-100 border border-stone-200 text-slate-700 text-[11px] font-semibold shrink-0">
                    {language === 'mr' ? district.zone.mr : district.zone.en}
                  </span>
                </div>

                {/* Major Crops */}
                <div className="p-3 rounded-xl bg-[#f8faf8] border border-stone-100 space-y-1">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Sprout className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{language === 'mr' ? 'प्रमुख पिके' : 'Major Crops'}</span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">
                    {language === 'mr' ? district.keyCrops.mr : district.keyCrops.en}
                  </p>
                </div>

                {/* Seasonal Agro Advisory Highlights */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{language === 'mr' ? 'चालू हवामान सल्ला ठळक बाबी' : 'Current Advisory Highlights'}</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {(language === 'mr' ? district.advisoryHighlights.mr : district.advisoryHighlights.en).map(
                      (highlight, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 leading-snug">
                          <span className="text-emerald-600 font-bold shrink-0 mt-0.5">›</span>
                          <span>{highlight}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* Action Buttons Toolbar */}
              <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200/80 space-y-2.5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  {language === 'mr' ? 'अधिकृत दस्तऐवज व बुलेटिन डाउनलोड' : 'Official Documents & Bulletins'}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  
                  {/* 1. Contingent Plan Button */}
                  <div className="flex flex-col gap-1">
                    <a
                      href={district.contingentPlan.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/90 text-amber-950 text-xs font-semibold transition-colors"
                      title={language === 'mr' ? 'जिल्हा आकस्मिक पीक नियोजन आराखडा PDF' : 'District Contingent Crop Plan PDF'}
                    >
                      <span className="truncate">{language === 'mr' ? 'आकस्मिक योजना' : 'Contingent Plan'}</span>
                      <ExternalLink className="w-3 h-3 text-amber-700 shrink-0 ml-1" />
                    </a>
                    <div className="flex items-center justify-between px-1 text-[10px] text-slate-500">
                      <span>PDF ({district.contingentPlan.size})</span>
                      <button
                        onClick={() =>
                          setPreviewPdf({
                            url: district.contingentPlan.pdfUrl,
                            title: language === 'mr' ? district.contingentPlan.title.mr : district.contingentPlan.title.en,
                          })
                        }
                        className="text-amber-800 hover:underline font-medium inline-flex items-center gap-0.5"
                      >
                        <Eye className="w-2.5 h-2.5" />
                        <span>{language === 'mr' ? 'प्रीव्ह्यू' : 'Preview'}</span>
                      </button>
                    </div>
                  </div>

                  {/* 2. Marathi Bulletin Button */}
                  <div className="flex flex-col gap-1">
                    <a
                      href={district.weeklyAdvisoryMr.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-950 text-xs font-semibold transition-colors"
                      title={language === 'mr' ? 'साप्ताहिक मराठी हवामान सल्ला बुलेटिन' : 'Marathi Weekly Advisory Bulletin'}
                    >
                      <span className="truncate">{language === 'mr' ? 'मराठी बुलेटिन' : 'Marathi Bulletin'}</span>
                      <ExternalLink className="w-3 h-3 text-emerald-700 shrink-0 ml-1" />
                    </a>
                    <div className="flex items-center justify-between px-1 text-[10px] text-slate-500">
                      <span>{language === 'mr' ? 'साप्ताहिक सल्ला' : 'Weekly Agro-Met'}</span>
                      <button
                        onClick={() =>
                          setPreviewPdf({
                            url: district.weeklyAdvisoryMr.pdfUrl,
                            title: language === 'mr' ? district.weeklyAdvisoryMr.title.mr : district.weeklyAdvisoryMr.title.en,
                          })
                        }
                        className="text-emerald-800 hover:underline font-medium inline-flex items-center gap-0.5"
                      >
                        <Eye className="w-2.5 h-2.5" />
                        <span>{language === 'mr' ? 'प्रीव्ह्यू' : 'Preview'}</span>
                      </button>
                    </div>
                  </div>

                  {/* 3. English Bulletin Button */}
                  <div className="flex flex-col gap-1">
                    <a
                      href={district.weeklyAdvisoryEn.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-950 text-xs font-semibold transition-colors"
                      title={language === 'mr' ? 'इंग्रजी हवामान सल्ला बुलेटिन' : 'English Weekly Advisory Bulletin'}
                    >
                      <span className="truncate">{language === 'mr' ? 'इंग्रजी बुलेटिन' : 'English Bulletin'}</span>
                      <ExternalLink className="w-3 h-3 text-teal-700 shrink-0 ml-1" />
                    </a>
                    <div className="flex items-center justify-between px-1 text-[10px] text-slate-500">
                      <span>IMD / GKMS</span>
                      <button
                        onClick={() =>
                          setPreviewPdf({
                            url: district.weeklyAdvisoryEn.pdfUrl,
                            title: language === 'mr' ? district.weeklyAdvisoryEn.title.mr : district.weeklyAdvisoryEn.title.en,
                          })
                        }
                        className="text-teal-800 hover:underline font-medium inline-flex items-center gap-0.5"
                      >
                        <Eye className="w-2.5 h-2.5" />
                        <span>{language === 'mr' ? 'प्रीव्ह्यू' : 'Preview'}</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* WEATHER WARNING LEGEND / COLOR PROTOCOL */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200">
              <ShieldAlert className="w-6 h-6 text-emerald-800" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {language === 'mr'
                  ? 'भारतीय हवामान विभाग (IMD) चेतावणी रंगसंकेत व शेतकरी मार्गदर्शक'
                  : 'IMD Weather Warning Alert Protocol & Farmer Guidelines'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'mr'
                  ? 'हवामानाच्या तीव्रतेनुसार शेतकऱ्यांनी करावयाच्या उपाययोजनांचा अधिकृत प्रोटोकॉल'
                  : 'Standardized operational procedures for farmers corresponding to IMD meteorological warning levels'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WEATHER_ALERT_TIERS.map((tier) => (
              <div
                key={tier.level}
                className={`p-4 rounded-2xl border ${tier.badgeColor} space-y-2 flex flex-col justify-between`}
              >
                <div className="space-y-1.5">
                  <div className="font-bold text-xs sm:text-sm tracking-tight">
                    {language === 'mr' ? tier.title.mr : tier.title.en}
                  </div>
                  <p className="text-xs leading-relaxed opacity-95">
                    {language === 'mr' ? tier.desc.mr : tier.desc.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HELPLINE & EXTENSION CONTACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Agromet Cell Rahuri */}
          <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">
                  {language === 'mr' ? 'कृषी हवामान संशोधन विभाग' : 'AICRP on Agrometeorology'}
                </h4>
                <p className="text-xs text-slate-500">
                  {language === 'mr' ? 'डॉ. अ.शि. कृषि अभियांत्रिकी, राहुरी' : 'Dr. AS CAET, MPKV Rahuri'}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'mr'
                ? 'कृषी हवामान सल्ला बुलेटिन व आकस्मिक पीक नियोजनाबाबत तांत्रिक सल्ला व मार्गदर्शनासाठी मध्यवर्ती संशोधन केंद्राशी संपर्क साधा.'
                : 'Contact the central Agrometeorology division for specialized technical guidance on crop weather modeling and district contingency.'}
            </p>
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-slate-700">
              <span className="font-semibold">{language === 'mr' ? 'फोन:' : 'Phone:'}</span>
              <span className="font-bold text-emerald-900">02426-243261</span>
            </div>
          </div>

          {/* Card 2: ATIC Rahuri Single Window */}
          <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-100">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">
                  {language === 'mr' ? 'ॲटिक (ATIC) शेतकरी हेल्पलाईन' : 'ATIC Rahuri Single Window'}
                </h4>
                <p className="text-xs text-slate-500">
                  {language === 'mr' ? 'कृषि तंत्रज्ञान माहिती केंद्र, राहुरी' : 'Agril. Tech Information Centre'}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'mr'
                ? 'बियाणे उपलब्धता, शेती अवजारे, जैविक खते, व हवामान संकटात तज्ज्ञ शास्त्रज्ञांशी थेट सल्लामसलत करण्यासाठी.'
                : 'Direct assistance on seed availability, farm implements, bio-inputs, and immediate agronomist guidance.'}
            </p>
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-slate-700">
              <span className="font-semibold">{language === 'mr' ? 'हेल्पलाईन:' : 'Helpline:'}</span>
              <span className="font-bold text-amber-900">02426-243861 / 243208</span>
            </div>
          </div>

          {/* Card 3: Kisan Call Center & Meghdoot App */}
          <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-teal-50 text-teal-800 border border-teal-100">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">
                  {language === 'mr' ? 'मेघदूत व किसान कॉल सेंटर' : 'Meghdoot & Kisan Call Center'}
                </h4>
                <p className="text-xs text-slate-500">
                  {language === 'mr' ? 'भारत सरकार व महाराष्ट्र शासन' : 'Govt. of India & IMD'}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'mr'
                ? 'स्मार्टफोनवर थेट गावाचा हवामान अंदाज मिळवण्यासाठी ‘Meghdoot’ व विजेच्या इशाऱ्यासाठी ‘Damini’ ॲप गुगल प्लेस्टोअरवरून डाउनलोड करा.'
                : 'Download "Meghdoot" for location-based agromet forecasts and "Damini" for lightning alerts from Google Play.'}
            </p>
            <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-slate-700">
              <span className="font-semibold">{language === 'mr' ? 'टोल फ्री:' : 'Toll Free:'}</span>
              <span className="font-bold text-teal-900">1800-180-1551</span>
            </div>
          </div>

        </div>

      </div>

      {/* IN-PAGE PDF PREVIEW MODAL */}
      {previewPdf && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-xs">
          <div className="relative w-full max-w-5xl h-[85vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-stone-300">
            {/* Modal Header */}
            <div className="px-5 py-3.5 bg-stone-100 border-b border-stone-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-5 h-5 text-emerald-800 shrink-0" />
                <h3 className="font-bold text-sm sm:text-base text-slate-900 truncate">
                  {previewPdf.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewPdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-semibold hover:bg-emerald-900 transition-colors inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{language === 'mr' ? 'नवीन टॅबमध्ये उघडा' : 'Open Full Tab'}</span>
                </a>
                <a
                  href={previewPdf.url}
                  download
                  className="px-3 py-1.5 rounded-lg bg-stone-200 text-slate-800 text-xs font-semibold hover:bg-stone-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{language === 'mr' ? 'डाउनलोड' : 'Download'}</span>
                </a>
                <button
                  onClick={() => setPreviewPdf(null)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-stone-200 transition-colors"
                  aria-label="Close Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Iframe */}
            <div className="flex-1 w-full bg-stone-200">
              <iframe
                src={`${previewPdf.url}#view=FitH`}
                title={previewPdf.title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
