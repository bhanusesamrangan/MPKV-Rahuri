export type EnggDeptId = 'ape' | 'ide' | 'fmpe' | 'swc' | 'ree';

export interface BilingualText {
  en: string;
  mr: string;
}

export interface EnggStaffProfileDetails {
  links?: {
    scholar?: string;
    orcid?: string;
    researchGate?: string;
  };
  qualifications: Array<{
    degree: string;
    specialization: string;
    university: string;
    year: string;
  }>;
  experience: Array<{
    role: string;
    period: string;
    organization: string;
  }>;
  awards: string[];
  publications: string[];
}

export interface EnggStaffMember {
  name: string;
  designation: BilingualText;
  roleType: 'teaching' | 'technical';
  specialization?: BilingualText;
  email?: string;
  phone?: string;
  photo?: string;
  profile?: EnggStaffProfileDetails;
}

export interface EnggLabItem {
  name: BilingualText;
  highlights: BilingualText;
  keyInstruments: string[];
}

export interface EnggProjectItem {
  title: string;
  agency: string;
  outlay: string;
  duration: string;
}

export interface EnggDepartmentProfile {
  id: EnggDeptId;
  code: string;
  anchorId: string;
  name: BilingualText;
  shortDesc: BilingualText;
  headName: string;
  degrees: string;
  papersStat: BilingualText;
  overview: BilingualText[];
  innovations: BilingualText[];
  mous: string[];
  achievements: BilingualText[];
  labs: EnggLabItem[];
  staff: EnggStaffMember[];
  projects: EnggProjectItem[];
  publicationsCount: number;
  syllabusPdf?: {
    title: BilingualText;
    href: string;
  };
  ascaetLinks: {
    about: string;
    staff: string;
    infra: string;
    degreeProg: string;
    projects: string;
    achievements: string;
    publications: string;
  };
}

export const ENGG_DEPARTMENTS: EnggDepartmentProfile[] = [
  {
    id: 'ape',
    code: 'APE',
    anchorId: 'collapseOne',
    name: {
      en: 'Agricultural Process Engineering',
      mr: 'कृषि प्रक्रिया अभियांत्रिकी विभाग',
    },
    shortDesc: {
      en: 'Post-harvest processing of cereals, pulses, oilseeds, fruits & dairy; 1 TPH Dal Mill, cold chain & Bamboo Handicraft Unit.',
      mr: 'तृणधान्य, कडधान्य, तेलबिया, फळे व दुग्ध प्रक्रिया; १ टन/तास डाळ मिल, शीत साखळी व बांबू हस्तकला केंद्र.',
    },
    headName: 'Dr. Kailash J. Kamble',
    degrees: 'B.Tech. / M.Tech. / Ph.D.',
    papersStat: {
      en: '19 International & 167 National Papers · 2 Patents Filed',
      mr: '१९ आंतरराष्ट्रीय व १६७ राष्ट्रीय शोधनिबंध · २ पेटंट दाखल',
    },
    overview: [
      {
        en: 'The Department of Agricultural Process Engineering offers UG, PG, and Ph.D. programmes and conducts applied research across processing of cereals, pulses, oilseeds, fruits, vegetables, milk products, bakery formulations, and cold-chain protocols.',
        mr: 'कृषि प्रक्रिया अभियांत्रिकी विभागात पदवी (B.Tech.), पदव्युत्तर (M.Tech.) व आचार्य (Ph.D.) अभ्यासक्रम चालवले जातात. तृणधान्य, कडधान्य, फळे-भाजीपाला व दुग्ध प्रक्रिया तंत्रज्ञानावर येथे प्रगत संशोधन केले जाते.',
      },
      {
        en: 'The department has filed two patents, released one machine and three farmer recommendations, completed two ICAR ad-hoc projects (pomegranate mechanical seed extractor & mango/sapota post-harvest handling), and operates a 500 LPH RTS/canning line, 1 tonne/hr Osaw Dal Milling Unit, cold storage, and Bamboo Handicraft & Art Unit (BHAU).',
        mr: 'विभागाने २ पेटंट दाखल करून १ यंत्र व ३ शिफारशी प्रसारित केल्या आहेत. ५०० लिटर प्रति तास RTS व कॅनिंग प्रकल्प, १ टन प्रति तास डाळ मिल, शीतगृह व महाराष्ट्र शासनाच्या सहकार्याने बांबू हस्तकला व कला केंद्र (BHAU) येथे कार्यरत आहे.',
      },
    ],
    innovations: [
      {
        en: 'Pomegranate mechanical aril/seed extractor, custard apple pulp flakes extractor, & aonla pricking machine',
        mr: 'डाळिंब दाणे वेगळे करणारे यंत्र, सीताफळ गर व आवळा टोचणी यंत्र',
      },
      {
        en: 'Convective & cabinet solar dryers, solar water heater, solar cooker, and low-cost on-farm evaporative cooler',
        mr: 'सौर कॅबिनेट ड्रायर, सौर कुकर, सौर जलतापक व कमी खर्चाचे बाष्पीभवन शीतगृह',
      },
      {
        en: 'Fruit sorter-cum-grader, mango/sapota grader, batch fruit washer, and sugarcane juice filtration system',
        mr: 'फळ प्रतवारी व धुलाई यंत्र आणि ऊस रस गाळणी प्रणाली',
      },
      {
        en: 'Standardized protocols for antioxidant extraction (pomegranate/kinnow), sprouted pulses, fig jam/dehydrated fig, and soy-fortified biscuits',
        mr: 'अंजीर प्रक्रिया, कडधान्य अंकुरण, सोया-मिश्रित बिस्किटे व फळांचे रस जतन तंत्रज्ञान',
      },
    ],
    mous: ['M/s. Sahyadri Farmers Producer Company Ltd., Nashik'],
    achievements: [
      {
        en: 'Filed 2 patents, released 1 processing machine and 3 university-level stakeholder recommendations',
        mr: '२ पेटंट दाखल, १ प्रक्रिया यंत्र व ३ कृषी शिफारशी प्रसारित',
      },
      {
        en: 'Inaugurated Bamboo Handicraft & Art Unit (BHAU) in Oct 2018 (Govt. of Maharashtra) training 20 students per batch',
        mr: 'ऑक्टोबर २०१८ मध्ये बांबू हस्तकला व कला केंद्राची स्थापना (प्रति बॅच २० विद्यार्थी प्रशिक्षण क्षमता)',
      },
      {
        en: 'Completed 2 ICAR ad-hoc projects on pomegranate processing and mango & sapota post-harvest management',
        mr: 'डाळिंब व आंबा-चिकू काढणीपश्चात तंत्रज्ञानावरील २ ICAR प्रकल्प पूर्ण',
      },
    ],
    labs: [
      {
        name: {
          en: 'Instrumentation & Rheological Laboratory',
          mr: 'उपकरणशास्त्र व रिओलॉजिकल प्रयोगशाळा',
        },
        highlights: {
          en: 'Hi-tech physico-chemical and rheological analysis of raw and finished food materials.',
          mr: 'अन्न पदार्थांचे भौतिक-रासायनिक व पोत विश्लेषण.',
        },
        keyInstruments: [
          'Texture Analyser',
          'Universal Testing Machine',
          'NIR Spectra Analyser',
          'Extensiograph & Farinograph',
          'Amylograph',
          'Colour Scanning Machine',
          'Soxhlet Apparatus',
        ],
      },
      {
        name: {
          en: 'Heat & Mass Transfer & Thermodynamics Laboratories',
          mr: 'उष्णता व वस्तुमान हस्तांतरण आणि थर्मोडायनामिक्स प्रयोगशाळा',
        },
        highlights: {
          en: 'Conduction, convection, radiation, boiler mountings, and fuel calorific studies.',
          mr: 'उष्णता वहन, संवहन, बाष्पयंत्रे व इंधन उष्मांक अभ्यास.',
        },
        keyInstruments: [
          'Parallel & Counter-Flow Heat Exchanger',
          'Stefan-Boltzmann & Emissivity Apparatus',
          'Lancashire, Babcock & Wilcox Boilers',
          'Bomb Calorimeter',
        ],
      },
      {
        name: {
          en: 'Crop Processing Lab & Post Harvest Technology Centre',
          mr: 'पीक प्रक्रिया प्रयोगशाळा व काढणीपश्चात तंत्रज्ञान केंद्र',
        },
        highlights: {
          en: '500 LPH RTS/canning line, cold storage, ripening chamber, 1 TPH Osaw Dal Mill, and Bamboo Handicraft Unit.',
          mr: '५०० LPH ज्यूस/कॅनिंग लाईन, १ टन/तास डाळ मिल, शीतगृह व बांबू कला केंद्र.',
        },
        keyInstruments: [
          'Spray Dryer & Freeze Dryer',
          'Tray Dryer & Vacuum Oven',
          'Mini Rice Mill & Mini Pulse Mill',
          '500 LPH Beverage & Canning Line',
          '1 TPH Osaw Dal Mill',
        ],
      },
    ],
    staff: [
      {
        name: 'Dr. Kailash J. Kamble',
        designation: { en: 'Associate Professor & I/c Head', mr: 'सहयोगी प्राध्यापक व प्रभारी विभाग प्रमुख' },
        roleType: 'teaching',
        specialization: { en: 'Agricultural Process Engineering', mr: 'कृषि प्रक्रिया अभियांत्रिकी' },
        email: 'kjkindian123@gmail.com',
        phone: '9403848029',
      },
      {
        name: 'Dr. Vikram P. Kad',
        designation: { en: 'Professor', mr: 'प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Agricultural Process Engineering', mr: 'कृषि प्रक्रिया अभियांत्रिकी' },
        email: 'vikramkad2014@gmail.com',
        phone: '7588024697',
      },
      {
        name: 'Dr. Ganesh Namdev Shelke',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Agricultural Process Engineering', mr: 'कृषि प्रक्रिया अभियांत्रिकी' },
        email: 'shelkeganesh838@gmail.com',
        phone: '8605957182',
      },
      {
        name: 'Mr. Shrikant Gadhave',
        designation: { en: 'Agricultural Assistant', mr: 'कृषि सहाय्यक' },
        roleType: 'technical',
      },
    ],
    projects: [
      {
        title: 'Bamboo Handicraft and Art Unit (BHAU)',
        agency: 'Ministry of Revenue & Forest, Govt. of Maharashtra',
        outlay: 'State Govt. Funded Unit',
        duration: 'Est. Oct 2018 (Ongoing)',
      },
    ],
    publicationsCount: 6,
    syllabusPdf: {
      title: {
        en: 'APE Course Outline & Syllabus (PDF)',
        mr: 'कृषि प्रक्रिया अभियांत्रिकी अभ्यासक्रम (PDF)',
      },
      href: 'https://mpkv.ac.in/Uploads/Education/APE_20210602043724.pdf',
    },
    ascaetLinks: {
      about: 'https://ascaet.ac.in/Academic/deptAPEAbout',
      staff: 'https://ascaet.ac.in/Academic/deptAPEStaff',
      infra: 'https://ascaet.ac.in/Academic/deptAPEInfra',
      degreeProg: 'https://ascaet.ac.in/Academic/deptAPEDgreeProg',
      projects: 'https://ascaet.ac.in/Academic/deptAPEOngoProj',
      achievements: 'https://ascaet.ac.in/Academic/deptAPEAcivement',
      publications: 'https://ascaet.ac.in/Academic/deptAPEPubli',
    },
  },
  {
    id: 'ide',
    code: 'IDE',
    anchorId: 'collapseTwo',
    name: {
      en: 'Irrigation & Drainage Engineering',
      mr: 'सिंचन व निचरा अभियांत्रिकी विभाग',
    },
    shortDesc: {
      en: 'Micro-irrigation impact across 12.00 lakh ha in 10 districts, PFDC, IWRAS, RS & GIS Lab, polyhouse & 2.80 ha instructional farm.',
      mr: '१० जिल्ह्यांत १२ लाख हेक्टरपेक्षा जास्त सूक्ष्म सिंचन विस्तार, PFDC, IWRAS, GIS प्रयोगशाळा व २.८० हेक्टर प्रात्यक्षिक प्रक्षेत्र.',
    },
    headName: 'Dr. Mahanand Shivajirao Mane',
    degrees: 'B.Tech. / M.Tech. / Ph.D.',
    papersStat: {
      en: '19 International & 167 National Papers · 6 Ad-hoc Projects Completed',
      mr: '१९ आंतरराष्ट्रीय व १६७ राष्ट्रीय शोधनिबंध · ६ प्रकल्प पूर्ण',
    },
    overview: [
      {
        en: 'Since 1985, the Department of Irrigation & Drainage Engineering has spearheaded water-saving micro-irrigation, fertigation, drainage, and precision protected cultivation technologies — contributing to over 12.00 lakh hectares under drip and sprinkler irrigation across 10 Western Maharashtra districts.',
        mr: '१९८५ पासून सिंचन व निचरा अभियांत्रिकी विभागाने ठिबक व तुषार सिंचन, विद्राव्य खत तंत्रज्ञान आणि संरक्षित शेतीमध्ये केलेले संशोधन १० जिल्ह्यांतील १२ लाख हेक्टरपेक्षा अधिक क्षेत्रापर्यंत पोहोचले आहे.',
      },
      {
        en: 'The department conducts UG, M.Tech., and Ph.D. programmes and leads major initiatives including Precision Farming Development Centre (PFDC), RKVY Irrigation Water Requirement Advisory Service (IWRAS, Rs. 4.99 Cr), spectral library & crop coefficient databanks, and subsurface drainage reclamation research.',
        mr: 'विभागात पदवी, एम.टेक. व पीएच.डी. शिक्षण असून PFDC, RKVY अंतर्गत सिंचन जलसल्ला सेवा (IWRAS), पिकांचे पाणी गुणांक व स्पेक्ट्रल लायब्ररी आणि निचरा प्रणालीवर सखोल संशोधन केले जाते.',
      },
    ],
    innovations: [
      {
        en: 'Regional micro-irrigation & fertigation recommendations enabling 12.00+ lakh ha adoption across 10 districts',
        mr: '१० जिल्ह्यांत १२ लाख+ हेक्टर ठिबक व तुषार सिंचन विस्तारास हातभार लावणाऱ्या शिफारशी',
      },
      {
        en: 'Irrigation Water Requirement Advisory Service (IWRAS) & Penman-Monteith weather-based scheduling',
        mr: 'सिंचन जलसल्ला सेवा (IWRAS) आणि स्वयंचलित हवामान केंद्रावर आधारित सिंचन वेळापत्रक',
      },
      {
        en: 'Protected cultivation irrigation guidelines for naturally ventilated polyhouses and colour-graded shade net houses',
        mr: 'पॉलीहाऊस व विविध शेडनेट हाऊससाठी संरक्षित सिंचन व फर्टिगेशन तंत्रज्ञान',
      },
      {
        en: 'Subsurface drainage design for waterlogged saline-alkali soils, groundwater recharge & solar PV pumping studies',
        mr: 'क्षारपड जमिनींसाठी भूगर्भ निचरा प्रणाली, भूजल पुनर्भरण व सौर कृषी पंप संशोधन',
      },
    ],
    mous: [
      'Jain Irrigation Systems Limited, Jalgaon',
      'Approtech Porous Pipe Irrigation System, Ahmedabad',
      'Delft Hydraulic Institute (DHI, Netherlands), New Delhi',
      'IIRS Dehradun, RRSC Nagpur & MRSAC Nagpur (In Progress)',
    ],
    achievements: [
      {
        en: 'Precision Farming Development Centre (PFDC) funded at Rs. 4 Crores (MoA&FW, GoI)',
        mr: 'केंद्र शासनाच्या कृषी मंत्रालयाचा ४ कोटी रुपयांचा प्रिसिजन फार्मिंग डेव्हलपमेंट सेंटर (PFDC) प्रकल्प',
      },
      {
        en: 'RKVY Irrigation Water Requirement Advisory Service (IWRAS) sanctioned at Rs. 4,99,82,400/-',
        mr: 'राष्ट्रीय कृषि विकास योजनेअंतर्गत रु. ४.९९ कोटींचा सिंचन जलसल्ला (IWRAS) प्रकल्प',
      },
      {
        en: 'Completed 6 state & national ad-hoc projects covering GIS/RS, groundwater pollution, and solar pumping',
        mr: 'GIS, भूजल प्रदूषण व सौर पंपांवरील ६ विशेष संशोधन प्रकल्प पूर्ण',
      },
    ],
    labs: [
      {
        name: {
          en: 'Fluid Mechanics & Hydraulics Laboratory',
          mr: 'द्रव यांत्रिकी व जलशास्त्र प्रयोगशाळा',
        },
        highlights: {
          en: 'Channel hydraulics tilting flumes, pump testing rig, weirs, notches, Venturi & Bernoulli verification.',
          mr: 'कालवा प्रवाह टिल्टिंग फ्ल्यूम, पंप चाचणी युनिट व जलमापन उपकरणे.',
        },
        keyInstruments: ['Tilting Flumes', 'Venturimeter & Orificemeter', 'Hydraulic Ram', 'Pump Testing Unit', 'Reynolds Apparatus'],
      },
      {
        name: {
          en: 'Hydroinformatics & Subsurface Drainage Labs',
          mr: 'हायड्रोइन्फॉर्मेटिक्स व भूगर्भ निचरा प्रयोगशाळा',
        },
        highlights: {
          en: 'Crop stress physiology, spectral signatures, subsurface drainage spacing, and hydraulic conductivity rigs.',
          mr: 'पिकांचा जलताण अभ्यास, स्पेक्ट्रल सिग्नेचर व भूगर्भ निचरा प्रणाली.',
        },
        keyInstruments: [
          'Spectroradiometer (GER-1500 & SVR-1024)',
          'Portable Gas Photosynthesis System & CO2 Analyser',
          'Pressure Plate Extractor & TDR Moisture Meter',
          'Root Scanner & Sand Tank Model',
        ],
      },
      {
        name: {
          en: 'Water Management Lab & 2.80 Ha Instructional Farm',
          mr: 'जल व्यवस्थापन प्रयोगशाळा व २.८० हेक्टर प्रात्यक्षिक प्रक्षेत्र',
        },
        highlights: {
          en: 'Drip, sprinkler, raingun evaluation rigs, 35 m² polyhouse, five shade-net houses & automatic weather station.',
          mr: 'ठिबक, तुषार, रेनगन चाचणी, पॉलीहाऊस, ५ शेडनेट व स्वयंचलित हवामान केंद्र.',
        },
        keyInstruments: ['Polyhouse (35 m²)', '4 Shade-Net Houses (288 m² each)', 'Automatic Weather Station', '1 HP SPV & 20 HP Submersible Pumps'],
      },
      {
        name: {
          en: 'Remote Sensing & GIS Laboratory',
          mr: 'रिमोट सेन्सिंग व जीआयएस (GIS) प्रयोगशाळा',
        },
        highlights: {
          en: '20-terminal spatial modeling centre with licensed geospatial and hydrologic simulation packages.',
          mr: '२० संगणक टर्मिनल्स व भू-स्थानिक उपग्रह विश्लेषण सॉफ्टवेअर सुविधा.',
        },
        keyInstruments: ['ArcGIS 9.3 (10 Licenses)', 'ERDAS IMAGINE 9.1', 'FEFLOW & MIKE SHE 11', 'HEC-HMS / HEC-RAS / AV-SWAT', 'Differential GPS (DGPS)'],
      },
    ],
    staff: [
      {
        name: 'Dr. Mahanand Shivajirao Mane',
        designation: { en: 'Professor of IDE and Head (I/c)', mr: 'प्राध्यापक व प्रभारी विभाग प्रमुख' },
        roleType: 'teaching',
        specialization: { en: 'Irrigation & Drainage Engineering', mr: 'सिंचन व निचरा अभियांत्रिकी' },
        email: 'mahanandmane9@gmail.com',
        phone: '9423295619',
      },
      {
        name: 'Dr. Sachin Krishanrao Dingre',
        designation: { en: 'Professor of IDE (CAS)', mr: 'प्राध्यापक (सिंचन व निचरा अभियांत्रिकी)' },
        roleType: 'teaching',
        specialization: { en: 'Irrigation & Drainage Engineering', mr: 'सिंचन व निचरा अभियांत्रिकी' },
        email: 'sachindingre@rediffmail.com',
        phone: '9763431346',
      },
      {
        name: 'Dr. Shailendra B. Gadge',
        designation: { en: 'Associate Professor of IDE', mr: 'सहयोगी प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Irrigation & Drainage Engineering', mr: 'सिंचन व निचरा अभियांत्रिकी' },
        email: 'gadge_shailendra@yahoo.com',
        phone: '9890769453',
      },
      {
        name: 'Dr. Dagadu Dashrath Pardhe',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Soil & Water Conservation Engineering', mr: 'मृद व जलसंधारण अभियांत्रिकी' },
        email: 'pardhedd@gmail.com',
        phone: '9850144809',
      },
    ],
    projects: [
      {
        title: 'RKVY Project on “Irrigation Water Requirement Advisory Service” (IWRAS)',
        agency: 'RKVY, Government of Maharashtra',
        outlay: 'Rs. 4,99,82,400/-',
        duration: '2014-15 Onwards',
      },
      {
        title: 'Precision Farming Development Centre (PFDC)',
        agency: 'DAC, Ministry of Agriculture & Farmers Welfare, GoI, New Delhi',
        outlay: 'Rs. 4 Crores',
        duration: '1987 – 2019',
      },
    ],
    publicationsCount: 31,
    syllabusPdf: {
      title: {
        en: 'IDE Course Outline & Syllabus (PDF)',
        mr: 'सिंचन व निचरा अभियांत्रिकी अभ्यासक्रम (PDF)',
      },
      href: 'https://mpkv.ac.in/Uploads/Education/IDE_20191223123058%20(1)_20200213010526.pdf',
    },
    ascaetLinks: {
      about: 'https://ascaet.ac.in/Academic/deptIDEAbout',
      staff: 'https://ascaet.ac.in/Academic/deptIDEStaff',
      infra: 'https://ascaet.ac.in/Academic/deptIDEInfra',
      degreeProg: 'https://ascaet.ac.in/Academic/deptIDEDgreeProg',
      projects: 'https://ascaet.ac.in/Academic/deptIDEOngoProj',
      achievements: 'https://ascaet.ac.in/Academic/deptIDEAcivement',
      publications: 'https://ascaet.ac.in/Academic/deptIDEPubli',
    },
  },
  {
    id: 'fmpe',
    code: 'FMPE',
    anchorId: 'collapseThree',
    name: {
      en: 'Farm Machinery & Power Engineering',
      mr: 'कृषि यंत्रे व शक्ती अभियांत्रिकी विभाग',
    },
    shortDesc: {
      en: 'Developer of Jyoti Multi-Crop Planter & Onion Transplanter; RKVY ₹4.5 Cr Testing Centre, 25-seat Pro/E CAD Lab & OEM MoUs.',
      mr: 'ज्योती बहुपीक टोकण यंत्र व कांदा रोप लावणी यंत्र निर्माते; ₹४.५ कोटी RKVY चाचणी केंद्र, CAD लॅब व उद्योग सामंजस्य करार.',
    },
    headName: 'Dr. Sachin M. Nalawade',
    degrees: 'B.Tech. / M.Tech. / Ph.D.',
    papersStat: {
      en: '362 UG & 43 PG Guided · 55 Research Papers',
      mr: '३६२ पदवी व ४३ पदव्युत्तर मार्गदर्शन · ५५ शोधनिबंध',
    },
    overview: [
      {
        en: 'The Department of Farm Machinery & Power Engineering develops and tests region-specific agricultural machinery to reduce farm drudgery, improve timeliness of operations, and lower cultivation costs across Maharashtra.',
        mr: 'कृषि यंत्रे व शक्ती अभियांत्रिकी विभाग महाराष्ट्रातील पिकांसाठी उपयुक्त सुधारित शेती अवजारे विकसित करून त्यांची चाचणी व प्रसार करतो, ज्यामुळे मजुरी खर्च व कष्ट कमी होतात.',
      },
      {
        en: 'Backed by strong industry MoUs, a GoM-funded Farm Machinery Testing Centre (Rs. 15.50 lakh), an RKVY Farm Machinery Training & Testing Centre (Rs. 4.5 crores), and a 25-client Pro/ENGINEER W/F 4.0 CAD laboratory, faculty have guided 362 UG and 43 PG research scholars.',
        mr: 'विभागात महाराष्ट्र शासनाचे यंत्र चाचणी केंद्र (रु. १५.५० लाख), RKVY अंतर्गत रु. ४.५ कोटींचे प्रशिक्षण व चाचणी केंद्र, २५ संगणकांची Pro/E CAD प्रयोगशाळा आणि अग्रगण्य ट्रॅक्टर कंपन्यांसोबत करार आहेत.',
      },
    ],
    innovations: [
      {
        en: 'Jyoti Multi-Crop Planter (Bullock-drawn, Power Tiller-drawn & Tractor-drawn models)',
        mr: 'ज्योती बहुपीक टोकण यंत्र (बैलचलित, पॉवर टिलर व ट्रॅक्टरचलित आवृत्त्या)',
      },
      {
        en: 'Tractor-drawn Onion Transplanter & Self-propelled Lucerne Harvester',
        mr: 'ट्रॅक्टरचलित कांदा रोप लावणी यंत्र आणि स्वयंचलित घास/लसूणघास कापणी यंत्र',
      },
      {
        en: 'Pedal-operated Groundnut Decorticator & NATP experimental plot mechanization suite (single ear-head thresher, multi-crop plot thresher, aero-blast sprayer)',
        mr: 'पायचलित भुईमूग शेंगा फोडणी यंत्र व प्रायोगिक प्लॉट थ्रेशर/स्प्रेअर मालिका',
      },
    ],
    mous: [
      'M/s. Mahindra & Mahindra Ltd., Mumbai',
      'M/s. New Holland Fiat India (Pvt.) Ltd., Delhi',
      'M/s. CLAAS India Ltd., Faridabad',
      'M/s. ASPEE Ltd., Mumbai',
      'M/s. Shravani Enterprises, Pune',
    ],
    achievements: [
      {
        en: 'RKVY Farm Machinery Training & Testing Centre sanctioned with Rs. 4.5 Crores outlay + Rs. 15.50 Lakh GoM Testing grant',
        mr: 'RKVY अंतर्गत रु. ४.५ कोटींचे शेती यंत्र प्रशिक्षण व चाचणी केंद्र मंजूर',
      },
      {
        en: 'CAD Laboratory established with Pro/ENGINEER Wildfire 4.0 server and 25 client workstations',
        mr: 'Pro/ENGINEER W/F 4.0 सॉफ्टवेअरसह २५ संगणकांची प्रगत CAD डिझाइन प्रयोगशाळा',
      },
      {
        en: 'Fabrication & Production Center sanctioned at Rs. 10,00,000/- under Workshop Technology Lab',
        mr: 'कार्यशाळा तंत्रज्ञान विभागात रु. १० लाखांचे उत्पादन व निर्मिती केंद्र स्थापित',
      },
    ],
    labs: [
      {
        name: {
          en: 'Farm Power & Tractor Systems Training Laboratories',
          mr: 'शेती शक्ती व ट्रॅक्टर प्रणाली प्रशिक्षण प्रयोगशाळा',
        },
        highlights: {
          en: 'Cutaway tractor & engine models, dynamometers, and hands-on prime mover diagnostics.',
          mr: 'ट्रॅक्टर व इंजिन कट-मॉडेल्स, डायनॅमोमीटर व प्रशिक्षण सुविधा.',
        },
        keyInstruments: ['Tractor Systems Cut Models', 'Engine Systems Cut Models', 'Hydraulic & Eddy-Current Dynamometers'],
      },
      {
        name: {
          en: 'Farm Machinery, Plant Protection & Testing Laboratories',
          mr: 'कृषि यंत्रे, पीक संरक्षण व चाचणी प्रयोगशाळा',
        },
        highlights: {
          en: 'Government-authorized farm implement evaluation, sprayer calibration, and NATP plot machinery.',
          mr: 'शासनमान्य अवजारे चाचणी, फवारणी यंत्र तपासणी व प्रायोगिक यंत्रे.',
        },
        keyInstruments: ['Pro/ENGINEER W/F 4.0 (25 Clients)', 'Aero-Blast & Orchard Sprayers', 'Multi-Crop & Plot Threshers', 'Planter Test Rig'],
      },
      {
        name: {
          en: 'Workshop Technology & Fabrication Production Centre',
          mr: 'कार्यशाळा तंत्रज्ञान व निर्मिती उत्पादन केंद्र',
        },
        highlights: {
          en: 'Machining, welding, carpentry, and prototype implement fabrication unit.',
          mr: 'प्रोटोटाईप शेती अवजारे निर्मिती, वेल्डिंग व फॅब्रिकेशन कार्यशाळा.',
        },
        keyInstruments: ['Lathe & Milling Units', 'Prototyping Fabrication Bays', 'Carpentry & Fitting Tools'],
      },
    ],
    staff: [
      {
        name: 'Dr. Sachin M. Nalawade',
        designation: { en: 'Professor and Head', mr: 'प्राध्यापक व विभाग प्रमुख' },
        roleType: 'teaching',
        specialization: { en: 'Farm Machinery & Power Engineering', mr: 'कृषि यंत्रे व शक्ती अभियांत्रिकी' },
        email: 'sm.nalawade@gov.in',
        phone: '9422382049',
      },
      {
        name: 'Dr. Pravin Bhaskar Kadam',
        designation: { en: 'Associate Professor', mr: 'सहयोगी प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Farm Machinery & Power Engineering', mr: 'कृषि यंत्रे व शक्ती अभियांत्रिकी' },
        email: 'pbkmpkv@gmail.com',
        phone: '9423438589',
      },
      {
        name: 'Dr. Avdhoot A. Walunj',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Mechanical Engineering', mr: 'यांत्रिकी अभियांत्रिकी' },
        email: 'aawalunj@gmail.com',
        phone: '9403188542',
      },
      {
        name: 'Dr. Pranav P. Pawase',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Farm Machinery and Power Engineering', mr: 'कृषि यंत्रे व शक्ती अभियांत्रिकी' },
        email: 'pawasepranav@gmail.com',
        phone: '7737585186',
      },
      {
        name: 'Shri S. Gadge',
        designation: { en: 'Junior Mechanic', mr: 'कनिष्ठ यांत्रिक' },
        roleType: 'technical',
      },
      {
        name: 'Shri Manoj B. Bhavsar',
        designation: { en: 'Draughtsman', mr: 'आरेखक (ड्राफ्ट्समन)' },
        roleType: 'technical',
      },
      {
        name: 'Shri G. T. Gaikwad',
        designation: { en: 'Carpenter', mr: 'सुतार' },
        roleType: 'technical',
      },
      {
        name: 'Shri S. R. Gaikwad',
        designation: { en: 'Fitter', mr: 'फिटर' },
        roleType: 'technical',
      },
    ],
    projects: [
      {
        title: 'Fabrication and Production Center in Workshop Technology Laboratory',
        agency: 'MPKV Rahuri (University Funded)',
        outlay: 'Rs. 10,00,000/-',
        duration: '2020-2021 Onwards',
      },
      {
        title: 'Farm Machinery Training and Testing Centre (RKVY)',
        agency: 'RKVY / Government of Maharashtra',
        outlay: 'Rs. 4.5 Crores + Rs. 15.50 Lakh (Testing Cell)',
        duration: 'Active Centre',
      },
    ],
    publicationsCount: 64,
    syllabusPdf: {
      title: {
        en: 'FMPE Course Outline & Syllabus (PDF)',
        mr: 'कृषि यंत्रे व शक्ती अभियांत्रिकी अभ्यासक्रम (PDF)',
      },
      href: 'https://mpkv.ac.in/Uploads/Education/FMPE_20191223123144.pdf',
    },
    ascaetLinks: {
      about: 'https://ascaet.ac.in/Academic/deptFMPEAbout',
      staff: 'https://ascaet.ac.in/Academic/deptFMPEStaff',
      infra: 'https://ascaet.ac.in/Academic/deptFMPEInfra',
      degreeProg: 'https://ascaet.ac.in/Academic/deptFMPEDgreeProg',
      projects: 'https://ascaet.ac.in/Academic/deptFMPEOngoProj',
      achievements: 'https://ascaet.ac.in/Academic/deptFMPEAcivement',
      publications: 'https://ascaet.ac.in/Academic/deptFMPEPubli',
    },
  },
  {
    id: 'swc',
    code: 'SWCE',
    anchorId: 'collapseFour',
    name: {
      en: 'Soil & Water Conservation Engineering',
      mr: 'मृद व जलसंधारण अभियांत्रिकी विभाग',
    },
    shortDesc: {
      en: '2 Granted IoT Sensor Patents, 2026 MCAER Best Scientist Award, 0.75 ha Runoff Farm, Rainfall Simulator & ₹1.14 Cr Watershed Works.',
      mr: '२ प्राप्त IoT सेन्सर पेटंट, २०२६ MCAER सर्वोत्कृष्ट शास्त्रज्ञ पुरस्कार, ०.७५ हेक्टर जलसंधारण प्रक्षेत्र व ₹१.१४ कोटी पाणलोट प्रकल्प.',
    },
    headName: 'Dr. Sachinkumar B. Nandgude',
    degrees: 'B.Tech. / M.Tech. / Ph.D.',
    papersStat: {
      en: '2 Granted Patents · 66 Listed Publications · Best Scientist Award 2026',
      mr: '२ प्राप्त पेटंट · ६६ शोधनिबंध · २०२६ सर्वोत्कृष्ट शास्त्रज्ञ पुरस्कार',
    },
    overview: [
      {
        en: 'The Department of Soil & Water Conservation Engineering focuses on watershed hydrology, in-situ rainwater harvesting, USLE erosion modeling, carbon sequestration, climate resilience, and RS/GIS & AI/ML applications for natural resource conservation across UG, M.Tech., and Ph.D. programmes.',
        mr: 'मृद व जलसंधारण अभियांत्रिकी विभाग पाणलोट क्षेत्र विकास, जलसंधारण, जमिनीची धूप नियंत्रण, कार्बन संचयन, रिमोट सेन्सिंग व मशीन लर्निंग आधारित नैसर्गिक संसाधन व्यवस्थापनात शिक्षण व संशोधन करतो.',
      },
      {
        en: 'Equipped with a 0.75 ha experimental watershed farm with rainfall simulator and multi-slot divisors, a 1,254 sq. ft. erosion & hydrology laboratory, tilting flume, and advanced PG modeling software, the department recently earned two granted patents and top 2026 Joint Agresco & IEI seminar honours.',
        mr: 'विभागाकडे रेनफॉल सिम्युलेटर व रनऑफ प्लॉट्ससह ०.७५ हेक्टर प्रात्यक्षिक प्रक्षेत्र, टिल्टिंग फ्ल्यूम व जलशास्त्र प्रयोगशाळा असून विभागाने २ पेटंट व २०२६ चे अनेक राष्ट्रीय पुरस्कार प्राप्त केले आहेत.',
      },
    ],
    innovations: [
      {
        en: 'Granted Patent #459558-001: IoT-enabled Real-Time Runoff Measuring Device',
        mr: 'प्राप्त पेटंट क्र. 459558-001: IoT आधारित रिअल-टाईम अपधाव (Runoff) मापन यंत्र',
      },
      {
        en: 'Granted Patent #459557-001: Sensor-based Real-Time Suspended Sediment Measuring Device',
        mr: 'प्राप्त पेटंट क्र. 459557-001: सेन्सर आधारित गाळ (Suspended Sediment) मापन यंत्र',
      },
      {
        en: 'Hydrological response & USLE parameter models, farm pond sizing, and AI/ML climate-resilient watershed planning tools',
        mr: 'पाणलोट प्रतिसाद मॉडेल्स, शेततळे डिझाइन आणि हवामान अनुकूल पाणलोट नियोजन प्रणाली',
      },
    ],
    mous: ['Adarsh Gaon Yojana, State Govt. of Maharashtra (MPKV Campus Watershed)'],
    achievements: [
      {
        en: 'Best Agricultural Scientist Award 2026 conferred on Dr. S. B. Nandgude at 54th Joint Agresco (MCAER)',
        mr: 'प्रा. डॉ. एस. बी. नांदगुडे यांना ५४ व्या जॉइंट अ‍ॅग्रेस्को (२०२६) मध्ये सर्वोत्कृष्ट कृषी शास्त्रज्ञ पुरस्कार',
      },
      {
        en: 'Two Granted Patents (459558-001 & 459557-001) on IoT real-time runoff & sediment monitoring sensors',
        mr: 'IoT आधारित रनऑफ व सेडिमेंट मापन उपकरणांसाठी २ पेटंट मंजूर',
      },
      {
        en: 'Seven Best Oral Paper Presentation awards won by faculty, Ph.D. & B.Tech. scholars at IEI All India Seminar 2026',
        mr: 'IEI अखिल भारतीय सेमिनार २०२६ मध्ये विभागातील प्राध्यापक व विद्यार्थ्यांना ७ सर्वोत्कृष्ट शोधनिबंध पुरस्कार',
      },
    ],
    labs: [
      {
        name: {
          en: 'Surveying & Levelling and Soil Mechanics Laboratories',
          mr: 'सर्वेक्षण व पातळीमापन आणि मृद यांत्रिकी प्रयोगशाळा',
        },
        highlights: {
          en: 'Full field instrumentation for 64 UG students across 3 batches + geotechnical soil testing.',
          mr: '६४ पदवी विद्यार्थ्यांसाठी सर्वेक्षण संच व सर्व मृद यांत्रिकी चाचणी उपकरणे.',
        },
        keyInstruments: ['Theodolite, Dumpy & Auto Levels', 'Garmin Handheld GPS', 'Universal & Compression Testing Machines', 'Proctor Compaction & Double-Ring Infiltrometer'],
      },
      {
        name: {
          en: 'Soil Conservation & Hydraulic Tilting Flume Laboratories',
          mr: 'मृद संधारण व हायड्रॉलिक टिल्टिंग फ्ल्यूम प्रयोगशाळा',
        },
        highlights: {
          en: '1,254 sq. ft. erosion control lab + variable-slope open channel & rainfall-simulation tilting flume.',
          mr: '१,२५४ चौ. फूट भूक्षरण व जलशास्त्र प्रयोगशाळा आणि टिल्टिंग फ्ल्यूम.',
        },
        keyInstruments: ['Coshocton Wheel & H/Parshall Flumes', 'Tipping Bucket & Self-Recording Rain Gauges', 'Stage Level Recorder & Data Loggers', 'Hydraulic Tilting Flume'],
      },
      {
        name: {
          en: 'PG Modeling Lab & 0.75 Ha Instructional Watershed Farm',
          mr: 'पदव्युत्तर मॉडेलिंग लॅब व ०.७५ हेक्टर प्रात्यक्षिक प्रक्षेत्र',
        },
        highlights: {
          en: 'Watershed simulation suite + outdoor runoff plots with multi-slot divisors & rainfall simulator.',
          mr: 'पाणलोट सॉफ्टवेअर सिम्युलेशन व मल्टी-स्लॉट डिव्हायझर रनऑफ प्रक्षेत्र.',
        },
        keyInstruments: ['TerrSet, WMS 10.1, Surfer 14, SWAT, MATLAB', 'Rainfall Simulator & Runoff Plots', 'Multi-Slot Divisor Field Plots', 'Automatic Weather Station'],
      },
    ],
    staff: [
      {
        name: 'Dr. Sachinkumar B. Nandgude',
        designation: { en: 'Professor and Head', mr: 'प्राध्यापक व विभाग प्रमुख' },
        roleType: 'teaching',
        specialization: { en: 'Watershed Management, Hydrological Modelling, Carbon Sequestration, RS & Machine Learning', mr: 'पाणलोट व्यवस्थापन, जलशास्त्र मॉडेलिंग, कार्बन संचयन व रिमोट सेन्सिंग' },
        email: 'sbnandgude1@gmail.com',
        phone: '02426-243266',
      },
      {
        name: 'Dr. Sangita S. Shinde',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Hydrological Modelling, RS & GIS, Python, R & Machine Learning', mr: 'जलशास्त्र मॉडेलिंग, जीआयएस, पायथन व मशीन लर्निंग' },
        email: 'sangitashinde047@gmail.com',
        phone: '9764749161',
      },
      {
        name: 'Dr. Himalaya S. Ganachari',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Watershed Management, RS & GIS & Farm Pond Design', mr: 'पाणलोट व्यवस्थापन, रिमोट सेन्सिंग व शेततळे डिझाइन' },
        email: '01swce14@gmail.com',
        phone: '9090071209',
      },
      {
        name: 'Er. Salunke Sunil Shamrao',
        designation: { en: 'Junior Research Assistant', mr: 'कनिष्ठ संशोधन सहाय्यक' },
        roleType: 'technical',
      },
      {
        name: 'Shri Kahar Santosh Punalal',
        designation: { en: 'Agricultural Assistant', mr: 'कृषि सहाय्यक' },
        roleType: 'technical',
      },
      {
        name: 'Smt. Kachole Bharti Manik',
        designation: { en: 'Lab Attendant', mr: 'प्रयोगशाळा परिचर' },
        roleType: 'technical',
      },
      {
        name: 'Shri Shaikh Anwar Akbar',
        designation: { en: 'Lab Attendant', mr: 'प्रयोगशाळा परिचर' },
        roleType: 'technical',
      },
    ],
    projects: [
      {
        title: 'Central Campus MPKV Watershed Development Works',
        agency: 'Adarsh Gaon Yojana, State Govt. of Maharashtra',
        outlay: 'Rs. 1.14 Cr.',
        duration: '2017 – 2021',
      },
      {
        title: 'Hydrological Studies in Agricultural Watershed',
        agency: 'ICAR, New Delhi',
        outlay: 'Rs. 7,97,200/-',
        duration: '1996 – 1999',
      },
    ],
    publicationsCount: 66,
    syllabusPdf: {
      title: {
        en: 'SWCE Course Outline & Syllabus (PDF)',
        mr: 'मृद व जलसंधारण अभियांत्रिकी अभ्यासक्रम (PDF)',
      },
      href: 'https://mpkv.ac.in/Uploads/Education/SWCE_20191223123023.pdf',
    },
    ascaetLinks: {
      about: 'https://ascaet.ac.in/Academic/deptSWCAbout',
      staff: 'https://ascaet.ac.in/Academic/deptSWCStaff',
      infra: 'https://ascaet.ac.in/Academic/deptSWCInfra',
      degreeProg: 'https://ascaet.ac.in/Academic/deptSWCDgreeProg',
      projects: 'https://ascaet.ac.in/Academic/deptSWCOngoProj',
      achievements: 'https://ascaet.ac.in/Academic/deptSWCAcivement',
      publications: 'https://ascaet.ac.in/Academic/deptSWCPubli',
    },
  },
  {
    id: 'ree',
    code: 'REE',
    anchorId: 'collapseFive',
    name: {
      en: 'Renewable Energy Engineering',
      mr: 'नवीकरणीय ऊर्जा अभियांत्रिकी विभाग',
    },
    shortDesc: {
      en: 'Solar, rural electrification, farm structures, electrical & instrumentation automation; electro-culture seed treatment & 70+ UG projects.',
      mr: 'सौर ऊर्जा, ग्रामीण विद्युतीकरण, प्रक्षेत्र बांधकाम, इलेक्ट्रिकल व इलेक्ट्रॉनिक्स प्रयोगशाळा आणि इलेक्ट्रो-कल्चर संशोधन.',
    },
    headName: 'Prof. Vikram Pandurang Patil',
    degrees: 'B.Tech. / PG Advisory',
    papersStat: {
      en: '70+ Graduate Projects Guided · 23 Listed Publications',
      mr: '७०+ पदवी प्रकल्प मार्गदर्शन · २३ शोधनिबंध',
    },
    overview: [
      {
        en: 'The Department of Renewable Energy Engineering anchors interdisciplinary teaching across Electrical Engineering, Electronics & Instrumentation, Civil Engineering, Applied Mathematics, Farm Structures, Rural Electrification, and Renewable Energy Conversion under the 5th Deans Committee B.Tech. curriculum.',
        mr: 'नवीकरणीय ऊर्जा अभियांत्रिकी विभागामार्फत विद्युत, इलेक्ट्रॉनिक्स व इन्स्ट्रुमेंटेशन, स्थापत्य, प्रक्षेत्र बांधकामे, ग्रामीण विद्युतीकरण आणि सौर-जैवऊर्जा या विषयांचे पदवी स्तरावर अध्यापन केले जाते.',
      },
      {
        en: 'Faculty have guided about 70 graduate student projects on farm structures, rural electrification, and farm automation, serve on M.Tech., M.Sc.(Agri.), and Ph.D. advisory committees, and conduct active research on electro-culture seed treatment to boost germination in tomato, onion, soybean, sorghum, and groundnut.',
        mr: 'विभागातील प्राध्यापकांनी ७० हून अधिक पदवी प्रकल्पांना मार्गदर्शन केले असून टोमॅटो, कांदा, सोयाबीन, ज्वारी व भुईमूग बियाण्यांच्या उगवण क्षमतेसाठी इलेक्ट्रो-कल्चर तंत्रज्ञानावर संशोधन सुरू आहे.',
      },
    ],
    innovations: [
      {
        en: 'Electro-culture technology: electrical field seed treatment boosting germination in tomato, onion, soybean, sorghum & groundnut',
        mr: 'इलेक्ट्रो-कल्चर तंत्रज्ञान: विद्युत क्षेत्र बीजोत्पादन उपचाराद्वारे भाजीपाला व कडधान्य उगवण क्षमता वाढ',
      },
      {
        en: 'Farm automation & instrumentation control kits for precision agricultural engineering applications',
        mr: 'शेती स्वयंचलितीकरण व नियंत्रण प्रणालीसाठी इन्स्ट्रुमेंटेशन किट्स',
      },
      {
        en: 'Rural electrification, farm structure planning, solar dryers, and renewable biomass energy systems',
        mr: 'ग्रामीण विद्युतीकरण, सौर ऊर्जा व बायोगॅस प्रणाली अभ्यास',
      },
    ],
    mous: ['5th Deans Committee National B.Tech. Curriculum Revision'],
    achievements: [
      {
        en: 'Guided 70+ undergraduate engineering research projects across rural electrification & farm structures',
        mr: 'ग्रामीण विद्युतीकरण व प्रक्षेत्र बांधकामांवरील ७०+ पदवी प्रकल्प यशस्वी',
      },
      {
        en: 'Interdisciplinary PG & Ph.D. advisory support across Agricultural Engineering and Agriculture programmes',
        mr: 'पदव्युत्तर व पीएच.डी. संशोधकांसाठी बहुविद्याशाखीय मार्गदर्शन योगदान',
      },
      {
        en: '1,841 sq. ft. dedicated Electrical Engineering Laboratory serving B.Tech. core engineering practicals',
        mr: '१,८४१ चौ. फूट सुसज्ज विद्युत अभियांत्रिकी प्रयोगशाळा स्थापित',
      },
    ],
    labs: [
      {
        name: {
          en: 'Electrical Engineering Laboratory (1,841 sq. ft.)',
          mr: 'विद्युत अभियांत्रिकी प्रयोगशाळा (१,८४१ चौ. फूट)',
        },
        highlights: {
          en: 'AC/DC motors, transformers, electrical drive testing, and rural electrification apparatus.',
          mr: 'AC/DC मोटर्स, ट्रान्सफॉर्मर्स व विद्युत मापन उपकरणे.',
        },
        keyInstruments: ['AC/DC Electrical Motors', 'Power Transformers', 'Electrical Measuring & Metering Rigs'],
      },
      {
        name: {
          en: 'Electronics & Instrumentation Laboratory',
          mr: 'इलेक्ट्रॉनिक्स व इन्स्ट्रुमेंटेशन प्रयोगशाळा',
        },
        highlights: {
          en: 'Measurement transducers, microcontroller kits, and farm automation control demonstrators.',
          mr: 'मापन ट्रान्सड्यूसर, कंट्रोलर किट्स व शेती ऑटोमेशन प्रात्यक्षिके.',
        },
        keyInstruments: ['Instrumentation Tutors', 'Controller & Sensor Kits', 'Electronic Circuit Demonstrators'],
      },
      {
        name: {
          en: 'Civil Engineering & Computer Laboratories',
          mr: 'स्थापत्य अभियांत्रिकी व संगणक प्रयोगशाळा',
        },
        highlights: {
          en: 'Spring testing, structural material testing equipment, and dedicated academic computing terminals.',
          mr: 'साहित्य चाचणी व स्थापत्य उपकरणे तसेच अद्ययावत संगणक प्रयोगशाळा.',
        },
        keyInstruments: ['Spring Testing Machine', 'Civil Material Testing Apparatus', 'Desktop Computers, Printers & Scanners'],
      },
    ],
    staff: [
      {
        name: 'Prof. Vikram Pandurang Patil',
        designation: { en: 'Associate Professor & I/c Head', mr: 'सहयोगी प्राध्यापक व प्रभारी विभाग प्रमुख' },
        roleType: 'teaching',
        specialization: { en: 'Applied Mathematics', mr: 'उपयोजित गणित' },
        email: 'vikram.patil1967@mpkv.ac.in',
        phone: '9420639636',
      },
      {
        name: 'Dr. Mrs. M. S. Patwardhan',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Electrical Engineering', mr: 'विद्युत अभियांत्रिकी' },
        email: 'patmam@rediffmail.com',
        phone: '9422081487',
      },
      {
        name: 'Prof. S. U. Fulsawange',
        designation: { en: 'Assistant Professor of English, ANO (NCC) & Security Officer I/c', mr: 'सहाय्यक प्राध्यापक (इंग्रजी), एनसीसी अधिकारी' },
        roleType: 'teaching',
        specialization: { en: 'English & Communication', mr: 'इंग्रजी व संवाद कौशल्य' },
        email: 'fulsawange2008@gmail.com',
        phone: '8888928737',
      },
      {
        name: 'Prof. Mahesh Sadashiv Sarode',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Civil Engineering', mr: 'स्थापत्य अभियांत्रिकी' },
        email: 'maheshsarode07@gmail.com',
        phone: '9730197218',
      },
      {
        name: 'Prof. Anil Kisan Rupnar',
        designation: { en: 'Assistant Professor', mr: 'सहाय्यक प्राध्यापक' },
        roleType: 'teaching',
        specialization: { en: 'Renewable Energy Engineering', mr: 'नवीकरणीय ऊर्जा अभियांत्रिकी' },
        email: 'anilrupnar@gmail.com',
        phone: '7737595060',
      },
      {
        name: 'Mr. Arun N. Mali',
        designation: { en: 'Civil Mistry', mr: 'स्थापत्य मिस्त्री' },
        roleType: 'technical',
      },
      {
        name: 'Shri Eknath K. Kadam',
        designation: { en: 'Agriculture Assistant', mr: 'कृषि सहाय्यक' },
        roleType: 'technical',
      },
      {
        name: 'Shri Sanjay Shedge',
        designation: { en: 'Wireman', mr: 'वायरमन' },
        roleType: 'technical',
      },
    ],
    projects: [],
    publicationsCount: 23,
    ascaetLinks: {
      about: 'https://ascaet.ac.in/Academic/deptREEAbout',
      staff: 'https://ascaet.ac.in/Academic/deptREEStaff',
      infra: 'https://ascaet.ac.in/Academic/deptREEInfra',
      degreeProg: 'https://ascaet.ac.in/Academic/deptREEDgreeProg',
      projects: 'https://ascaet.ac.in/Academic/deptREEOngoProj',
      achievements: 'https://ascaet.ac.in/Academic/deptREEAcivement',
      publications: 'https://ascaet.ac.in/Academic/deptREEPubli',
    },
  },
];

export const KASHTI_GCAET_COLLEGE = {
  title: {
    en: 'Government College of Agricultural Engineering and Technology, Kashti, Malegaon',
    mr: 'शासकीय कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, काष्टी, मालेगाव',
  },
  parentUnit: {
    en: 'Krishi Vidnyan Sankul, Kashti · MPKV Rahuri',
    mr: 'कृषि विज्ञान संकुल, काष्टी · मफुकृवि राहुरी',
  },
  established: {
    en: 'Academic Year 2022–23',
    mr: 'शैक्षणिक वर्ष २०२२–२३',
  },
  programme: {
    en: 'B.Tech. (Agricultural Engineering and Technology)',
    mr: 'बी.टेक. (कृषि अभियांत्रिकी व तंत्रज्ञान)',
  },
  intake: 40,
  landArea: {
    en: '249.04 Hectares (Sankul)',
    mr: '२४९.०४ हेक्टर (संकुल)',
  },
  distance: {
    en: '150 km North of MPKV Rahuri (NH-03, Nashik District)',
    mr: 'मफुकृवि राहुरीच्या उत्तरेस १५० किमी (महामार्ग क्र. ०३, नाशिक जिल्हा)',
  },
  history: {
    en: 'Started from academic year 2022-23 with an annual intake of 40 students for B.Tech. (Agricultural Engineering and Technology). Situated near National Highway 03 in Malegaon Municipal Corporation (Nashik District), 150 km north of MPKV Rahuri, the Krishi Vidnyan Sankul spans 249.04 hectares with ongoing development of College Building, Library, Hostels, Staff Quarters, Guest House, student demonstration plots, tree plantation, and farmer advisory outreach.',
    mr: 'शैक्षणिक वर्ष २०२२-२३ पासून वार्षिक ४० विद्यार्थी प्रवेश क्षमतेसह बी.टेक. (कृषि अभियांत्रिकी व तंत्रज्ञान) अभ्यासक्रमाची सुरुवात करण्यात आली. मफुकृवि राहुरीपासून १५० किमी अंतरावर राष्ट्रीय महामार्ग ०३ जवळील मालेगाव (जि. नाशिक) येथे २४९.०४ हेक्टर क्षेत्रावर हे कृषि विज्ञान संकुल विकसित होत असून महाविद्यालय इमारत, ग्रंथालय, वसतिगृहे, प्राध्यापक निवासस्थाने, अतिथीगृह आणि विद्यार्थ्यांसाठी प्रात्यक्षिक प्रक्षेत्रांची कामे प्रगतीपथावर आहेत.',
  },
  facultyNote: {
    en: 'Proposal for sanction of regular teaching staff positions as per ICAR V Deans Committee recommendations has been submitted to the Government of Maharashtra; currently, pooled and contractual faculty conduct teaching.',
    mr: 'पाचव्या डीन समितीच्या शिफारशींनुसार नियमित अध्यापक पदे मंजुरीचा प्रस्ताव महाराष्ट्र शासनाकडे सादर करण्यात आला असून सद्यस्थितीत पूल्ड व कंत्राटी प्राध्यापकांमार्फत अध्यापन सुरू आहे.',
  },
  mandates: [
    {
      en: 'To standardize technologies for crop production, protection, harvesting, marketing, post-harvest utilization, and livestock, poultry, and fisheries to improve the standard of living of farmers, farm workers, and women.',
      mr: 'शेतकरी, शेतमजूर व महिलांचे जीवनमान उंचावण्यासाठी पीक उत्पादन, संरक्षण, काढणी, विपणन, काढणीपश्चात वापर तसेच पशुसंवर्धन, कुक्कुटपालन व मत्स्यव्यवसाय तंत्रज्ञानाचे प्रमाणीकरण करणे.',
    },
    {
      en: 'To create confidence amongst graduates for entrepreneurship, consultancy, and self-employment.',
      mr: 'पदवीधरांमध्ये उद्योजकता, सल्लागार सेवा आणि स्वयंरोजगारासाठी आत्मविश्वास निर्माण करणे.',
    },
    {
      en: 'To create leadership amongst graduates for rural development and integrated environmental sustainability.',
      mr: 'ग्रामीण विकास व एकात्मिक पर्यावरणीय शाश्वततेसाठी पदवीधरांमध्ये नेतृत्वगुण विकसित करणे.',
    },
    {
      en: 'To ensure comprehensive and sustained physical, economic, and environmental access to food and livelihood security through generation, assessment, refinement, and adoption of appropriate technologies.',
      mr: 'योग्य तंत्रज्ञानाची निर्मिती, मूल्यमापन, सुधारणा व प्रसाराद्वारे अन्न व उपजीविका सुरक्षेसाठी सर्वांगीण आणि शाश्वत योगदान देणे.',
    },
  ],
  contact: {
    officer: {
      en: 'Associate Dean / Nodal Officer',
      mr: 'सहयोगी अधिष्ठाता / नोडल अधिकारी',
    },
    address: {
      en: 'College of Agricultural Engineering and Technology, ITI Technical School Campus, Malegaon Camp, Malegaon – 423105, Dist. Nashik',
      mr: 'कृषि अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, आयटीआय टेक्निकल स्कूल कॅम्पस, मालेगाव कॅम्प, मालेगाव – ४२३१०५, जि. नाशिक',
    },
    phone: '02554-294200',
    email: 'agrienggkashti@gmail.com',
    portalUrl: 'https://kvskashti.ac.in/index.php?navFile=bcwReadPDF&nm=web-site-info-ENGG',
    localPdfUrl: '/media/docs/kashti_gcaet_info.pdf',
  },
};

