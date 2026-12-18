export interface BilingualText {
  en: string;
  mr: string;
}

export interface BioPesticideProduct {
  id: string;
  sr: number;
  name: BilingualText;
  scientificName: string;
  formulation: string;
  price: BilingualText;
  shelfLife: BilingualText;
  sourceTag: BilingualText;
  image?: string;
  targetPests: BilingualText;
  shortInfo: BilingualText;
  dosage: BilingualText;
}

export interface BioPesticidePdfSpecRow {
  sr: string;
  name: BilingualText;
  activeAgent: string;
  rate: BilingualText;
  shelfLife: BilingualText;
  usageSummary: BilingualText;
}

export interface BioFertilizerRateRow {
  sr: string;
  name: BilingualText;
  crops: BilingualText;
  powderPrice: string;
  liquidPrice: string;
}

export interface BioFertilizerMethodRow {
  method: BilingualText;
  cultures: BilingualText;
  dosage: BilingualText;
}

export interface TrichodermaMethodRow {
  crops: BilingualText;
  diseases: BilingualText;
  method: BilingualText;
  dosage: BilingualText;
}

export const BIO_PESTICIDES_CHART1_PRODUCTS: BioPesticideProduct[] = [
  {
    id: 'c1-phule-metarhizium',
    sr: 1,
    name: { en: 'Phule Metarhizium', mr: 'फुले मेटा-ऱ्हिझीअम' },
    scientificName: 'Metarhizium anisopliae',
    formulation: '1.15% WP (1 × 10⁸ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    sourceTag: { en: 'Chart 1 & PDF', mr: 'चार्ट १ व PDF' },
    image: '/media/images/farmer/biopesticides/real/metarhizium-real.jpg',
    targetPests: {
      en: 'White grubs, thrips, hoppers, mealybugs, aphids, caterpillars & termites',
      mr: 'हुमणी, फुलकिडे, तुडतुडे, मिलीबग, मावा, अळ्या व वाळवी नियंत्रण',
    },
    shortInfo: {
      en: 'Biopesticide controlling sucking, Lepidopterous & Coleopterous pests in sugarcane, onion, pomegranate, groundnut & vegetables.',
      mr: 'ऊस, कांदा, डाळिंब, भुईमूग व भाजीपाला पिकांवरील रसशोषक व जमिनीतील कीटकांच्या प्रभावी जैविक नियंत्रणासाठी उपयुक्त.',
    },
    dosage: {
      en: '5 g/L water (500 g/100 L) foliar spray; 5 kg/acre drenching; 25 g/kg seed treatment.',
      mr: '५ ग्रॅम/लि. पाणी (५०० ग्रॅम/१०० लि.) फवारणी; ५ किलो/एकर आळवणी; २५ ग्रॅम/किलो बीजप्रक्रिया.',
    },
  },
  {
    id: 'c1-phule-beauveria',
    sr: 2,
    name: { en: 'Phule Beauveria', mr: 'फुले बिव्हेरिया' },
    scientificName: 'Beauveria bassiana',
    formulation: '1.15% WP (1 × 10⁸ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    sourceTag: { en: 'Chart 1 & PDF', mr: 'चार्ट १ व PDF' },
    image: '/media/images/farmer/biopesticides/real/beauveria-real.jpg',
    targetPests: {
      en: 'Pod borers, fruit borers, leaf-eating caterpillars, thrips & whiteflies',
      mr: 'शेंगा पोखरणारी अळी, फळ पोखरणाऱ्या अळ्या, पाने खाणाऱ्या अळ्या व रसशोषक कीड',
    },
    shortInfo: {
      en: 'Broad-spectrum fungal bio-insecticide recommended for grapes, pomegranate, citrus, guava, custard apple, pulses, cotton & vegetables.',
      mr: 'द्राक्षे, डाळिंब, पेरू, सिताफळ, कडधान्ये, कापूस व भाजीपाल्यावरील विविध अळ्या व रसशोषक किडींच्या नियंत्रणासाठी.',
    },
    dosage: {
      en: '5 g/L water (500 g/100 L) high-volume spray in evening; avoid chemical insecticides.',
      mr: '५ ग्रॅम/लि. पाणी (५०० ग्रॅम/१०० लि.) सायंकाळी फवारणी; रासायनिक कीटकनाशकांत मिसळू नये.',
    },
  },
  {
    id: 'c1-phule-trichoderma',
    sr: 3,
    name: { en: 'Phule Trichoderma', mr: 'फुले ट्रायकोडर्मा' },
    scientificName: 'Trichoderma viride',
    formulation: '1.15% WP (2 × 10⁶ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: 'Reg. CIR-1065/2010', mr: 'नोंदणी CIR-1065/2010' },
    sourceTag: { en: 'Chart 1 & PDF', mr: 'चार्ट १ व PDF' },
    image: '/media/images/farmer/biopesticides/real/trichoderma-real.jpg',
    targetPests: {
      en: 'Root rot, collar rot, stem rot, Fusarium wilt & damping off',
      mr: 'मर रोग, मुळकुज, खोडकुज व रोपांचा नाश (डॅम्पिंग ऑफ)',
    },
    shortInfo: {
      en: 'Eco-friendly antagonistic biofungicide controlling soil-borne & seed-borne fungal diseases across pulses, oilseeds, vegetables & orchards.',
      mr: 'जमिनीतून व बियाण्यापासून होणारे मर, मुळकुज व खोडकुज यांसारखे बुरशीजन्य रोग रोखणारे पर्यावरणपूरक जैविक बुरशीनाशक.',
    },
    dosage: {
      en: 'Seed: 5–6 g/kg • Soil: 1–2.5 kg + 25–30 kg FYM/acre • Drench: 10–15 g/L water.',
      mr: 'बीजप्रक्रिया: ५–६ ग्रॅम/किलो • माती: १–२.५ किलो + २५–३० किलो शेणखत/एकर • आळवणी: १०–१५ ग्रॅम/लि.',
    },
  },
  {
    id: 'c1-phule-pseudomonas',
    sr: 4,
    name: { en: 'Phule Pseudomonas', mr: 'फुले स्युडोमोनास' },
    scientificName: 'Pseudomonas fluorescens',
    formulation: '0.5% WP (1 × 10⁸ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: 'Cool & dry store', mr: 'थंड व कोरडी साठवण' },
    sourceTag: { en: 'Chart 1 & PDF', mr: 'चार्ट १ व PDF' },
    image: '/media/images/farmer/biopesticides/real/pseudomonas-real.jpg',
    targetPests: {
      en: 'Leaf blight, sheath blight, Panama wilt, late leaf spot, rust & wilt',
      mr: 'पानांवरील करपा, पनामा मर, टिक्या रोग, तांबेरा व रोपकुज नियंत्रण',
    },
    shortInfo: {
      en: 'Bio-bactericide & bio-fungicide effective on rice, banana, chillies, tomato, chickpea, black gram, sesame, groundnut & sugarcane.',
      mr: 'भात, केळी, मिरची, टोमॅटो, हरभरा, उडीद, तीळ, भुईमूग व ऊस या पिकांवरील जिवाणू व बुरशीजन्य रोगांचे नियंत्रण.',
    },
    dosage: {
      en: 'Seed: 5–10 g/kg • Foliar spray: 5 g/L water • Soil with FYM: 2–2.5 kg/acre.',
      mr: 'बीजप्रक्रिया: ५–१० ग्रॅम/किलो • फवारणी: ५ ग्रॅम/लि. पाणी • शेणखतातून: २–२.५ किलो/एकर.',
    },
  },
  {
    id: 'c1-phule-bugicide',
    sr: 5,
    name: { en: 'Phule Bugicide', mr: 'फुले बगीसाईड' },
    scientificName: 'Verticillium lecanii (Lecanicillium)',
    formulation: '1.15% WP (2 × 10⁸ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    sourceTag: { en: 'Chart 1 & PDF', mr: 'चार्ट १ व PDF' },
    image: '/media/images/farmer/biopesticides/real/bugicide-real.jpg',
    targetPests: {
      en: 'Mealybugs, scale insects, whiteflies, aphids, thrips & mites',
      mr: 'मिलीबग (पिठ्या ढेकूण), खवले कीड, पांढरी माशी, मावा, फुलकिडे व कोळी',
    },
    shortInfo: {
      en: 'Proven biocontrol fungus against sucking pests in grapes, pomegranate, citrus, mango, cotton & vegetable crops.',
      mr: 'द्राक्षे, डाळिंब, लिंबूवर्गीय फळे, आंबा, कापूस व भाजीपाला पिकांवरील पिठ्या ढेकूण व रसशोषक किडींवर प्रभावी.',
    },
    dosage: {
      en: '5 g/L water (500 g/100 L) evening spray; avoid synthetic pyrethroids 7 days before/after.',
      mr: '५ ग्रॅम/लि. पाणी (५०० ग्रॅम/१०० लि.) सायंकाळी फवारणी; ७ दिवस रासायनिक फवारणी टाळावी.',
    },
  },
  {
    id: 'c1-heliokill',
    sr: 6,
    name: { en: 'Heliokill (HaNPV)', mr: 'हेलिओकिल (एच.ए.एन.पी.व्ही.)' },
    scientificName: 'Helicoverpa armigera NPV',
    formulation: '3% AS (1000M POB/ml)',
    price: { en: '₹1,600 / L', mr: '₹१६०० / लिटर' },
    shelfLife: { en: 'Cool & dark store', mr: 'थंड व अंधारी जागा' },
    sourceTag: { en: 'Chart 1 & PDF', mr: 'चार्ट १ व PDF' },
    image: '/media/images/farmer/biopesticides/real/heliokill-real.jpg',
    targetPests: {
      en: 'Helicoverpa armigera (Gram pod borer / American bollworm)',
      mr: 'घाटे अळी / बोंड अळी (हेलिकोव्हर्पा आर्मिजेरा) नियंत्रण',
    },
    shortInfo: {
      en: 'Viral bio-insecticide offering targeted control of Helicoverpa caterpillars on chickpea, pigeonpea, cotton, tomato & vegetables.',
      mr: 'हरभरा, तूर, कापूस, टोमॅटो व भाजीपाल्यावरील घाटे अळीच्या (बोंड अळी) अचूक नियंत्रणासाठी प्रभावी विषाणूजन्य कीटकनाशक.',
    },
    dosage: {
      en: '₹400 / 250 ml • ₹800 / 500 ml; spray in evening at early larval instar.',
      mr: '₹४०० / २५० मि.ली. • ₹८०० / ५०० मि.ली.; लहान अळी अवस्थेत सायंकाळी फवारणी करावी.',
    },
  },
  {
    id: 'c1-magic',
    sr: 7,
    name: { en: 'Magic (SlNPV)', mr: 'मॅजिक (एस.एल.एन.पी.व्ही.)' },
    scientificName: 'Spodoptera litura NPV',
    formulation: '3% AS (1000M POB/ml)',
    price: { en: '₹1,600 / L', mr: '₹१६०० / लिटर' },
    shelfLife: { en: 'Cool & dark store', mr: 'थंड व अंधारी जागा' },
    sourceTag: { en: 'Chart 1 & PDF', mr: 'चार्ट १ व PDF' },
    image: '/media/images/farmer/biopesticides/real/magic-real.jpg',
    targetPests: {
      en: 'Spodoptera litura (Tobacco leaf-eating caterpillar / armyworm)',
      mr: 'पाने खाणारी अळी / तंबाखूची अळी (स्पोडोप्टेरा लिट्युरा)',
    },
    shortInfo: {
      en: 'Targeted viral bio-insecticide controlling Spodoptera caterpillars on soybean, groundnut, cotton, cabbage, chillies & leafy crops.',
      mr: 'सोयाबीन, भुईमूग, कापूस, कोबी व मिरचीवरील पाने खाणाऱ्या अळीच्या प्रभावी जैविक नियंत्रणासाठी उपयुक्त.',
    },
    dosage: {
      en: '₹400 / 250 ml • ₹800 / 500 ml; spray in evening on young larvae.',
      mr: '₹४०० / २५० मि.ली. • ₹८०० / ५०० मि.ली.; सुरुवातीच्या अळी अवस्थेत सायंकाळी फवारणी करावी.',
    },
  },
];

export const BIO_PESTICIDES_PRODUCTS: BioPesticideProduct[] = [
  {
    id: 'phule-metarhizium',
    sr: 1,
    name: { en: 'Phule Metarhizium', mr: 'फुले मेटाऱ्हिझीअम' },
    scientificName: 'Metarhizium anisopliae',
    formulation: '1.15% WP (1 × 10⁸ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    sourceTag: { en: 'Chart 1, 2 & PDF', mr: 'चार्ट १, २ व PDF' },
    image: '/media/images/farmer/biopesticides/phule-metarhizium.png',
    targetPests: {
      en: 'White grubs, thrips, hoppers, mealybugs, aphids, caterpillars & termites',
      mr: 'हुमणी, फुलकिडे, तुडतुडे, मिलीबग, मावा, अळ्या व वाळवी नियंत्रण',
    },
    shortInfo: {
      en: 'Entomopathogenic biopesticide for sucking, Lepidopterous & Coleopterous pests in sugarcane, onion, pomegranate, groundnut & vegetables.',
      mr: 'ऊस, कांदा, डाळिंब, भुईमूग व भाजीपाला पिकांवरील रसशोषक व जमिनीतील कीटकांच्या प्रभावी जैविक नियंत्रणासाठी उपयुक्त.',
    },
    dosage: {
      en: '5 g/L water (500 g/100 L) foliar spray; 5 kg/acre drenching; 25 g/kg seed treatment.',
      mr: '५ ग्रॅम/लिटर पाणी (५०० ग्रॅम/१०० लि.) फवारणी; ५ किलो/एकर आळवणी; २५ ग्रॅम/किलो बीजप्रक्रिया.',
    },
  },
  {
    id: 'phule-bugicide',
    sr: 2,
    name: { en: 'Phule Bugicide', mr: 'फुले बगीसाईड' },
    scientificName: 'Lecanicillium (Verticillium) lecanii',
    formulation: '1.15% WP (2 × 10⁸ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    sourceTag: { en: 'Chart 1 & PDF', mr: 'चार्ट १ व PDF' },
    targetPests: {
      en: 'Mealybugs, scale insects, whiteflies, aphids, thrips & mites',
      mr: 'मिलीबग (पिठ्या ढेकूण), खवले कीड, पांढरी माशी, मावा, फुलकिडे व कोळी',
    },
    shortInfo: {
      en: 'Listed in Bio-Pesticides-3.pdf & Chart 1 against mealybugs, scales, whiteflies & mites in grapes, pomegranate, citrus, mango, cotton & vegetables.',
      mr: 'द्राक्षे, डाळिंब, लिंबूवर्गीय फळे, आंबा, कापूस व भाजीपाला पिकांवरील पिठ्या ढेकूण व रसशोषक किडींवर प्रभावी (PDF व चार्ट १ मधून).',
    },
    dosage: {
      en: '5 g/L water (500 g/100 L) foliar spray in evening/night; release 1500 Cryptolaemus beetles for heavy mealybug.',
      mr: '५ ग्रॅम/लिटर पाणी (५०० ग्रॅम/१०० लि.) सायंकाळी/रात्री फवारणी; तीव्र प्रादुर्भावात क्रिप्टोलिमस भुंगे सोडावेत.',
    },
  },
  {
    id: 'phule-bacicide',
    sr: 3,
    name: { en: 'Phule Bacicide', mr: 'फुले बॅसीसाईड' },
    scientificName: 'Bacillus formulation',
    formulation: '1.15% WP',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    sourceTag: { en: '2nd Chart', mr: 'दुसरा चार्ट' },
    image: '/media/images/farmer/biopesticides/phule-bacicide.png',
    targetPests: {
      en: 'Caterpillars, sucking pests & crop foliage protection',
      mr: 'पाने खाणाऱ्या अळ्या व रसशोषक कीड नियंत्रण',
    },
    shortInfo: {
      en: 'Eco-friendly bacterial bio-pesticide for biological pest management across field & vegetable crops.',
      mr: 'शेती व भाजीपाला पिकांवरील अळ्या व रसशोषक किडींच्या पर्यावरणपूरक जैविक नियंत्रणासाठी उपयुक्त.',
    },
    dosage: {
      en: '5 g/L water (500 g/100 L) foliar spray during cooler evening hours.',
      mr: '५ ग्रॅम/लिटर पाणी (५०० ग्रॅम/१०० लि.) सायंकाळच्या वेळी फवारणी करावी.',
    },
  },
  {
    id: 'phule-beauveria',
    sr: 4,
    name: { en: 'Phule Beauveria', mr: 'फुले ब्युव्हेरिया' },
    scientificName: 'Beauveria bassiana',
    formulation: '1.15% WP (1 × 10⁸ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    sourceTag: { en: 'Chart 1, 2 & PDF', mr: 'चार्ट १, २ व PDF' },
    image: '/media/images/farmer/biopesticides/phule-beauveria.png',
    targetPests: {
      en: 'Pod borers, fruit borers, leaf-eating caterpillars, thrips & whiteflies',
      mr: 'शेंगा पोखरणारी अळी, फळ पोखरणाऱ्या अळ्या, पाने खाणाऱ्या अळ्या व रसशोषक कीड',
    },
    shortInfo: {
      en: 'Broad-spectrum fungal bio-insecticide recommended for grapes, pomegranate, citrus, guava, custard apple, pulses, cotton & vegetables.',
      mr: 'द्राक्षे, डाळिंब, पेरू, सिताफळ, कडधान्ये, कापूस व भाजीपाल्यावरील विविध अळ्या व रसशोषक किडींच्या नियंत्रणासाठी.',
    },
    dosage: {
      en: '5 g/L water (500 g/100 L) high-volume spray in evening; do not mix with chemical insecticides.',
      mr: '५ ग्रॅम/लिटर पाणी (५०० ग्रॅम/१०० लि.) सायंकाळी फवारणी; रासायनिक कीटकनाशकांत मिसळू नये.',
    },
  },
  {
    id: 'phule-trichoderma',
    sr: 5,
    name: { en: 'Phule Trichoderma+', mr: 'फुले ट्रायकोडर्मा+' },
    scientificName: 'Trichoderma viride',
    formulation: '1.15% WP / 1% WP (2 × 10⁶ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: 'As per label (CIR-1065/2010)', mr: 'लेबलनुसार (CIR-1065/2010)' },
    sourceTag: { en: 'Chart 1, 2 & PDF', mr: 'चार्ट १, २ व PDF' },
    image: '/media/images/farmer/biopesticides/phule-trichoderma.png',
    targetPests: {
      en: 'Root rot, collar rot, stem rot, Fusarium wilt & damping off',
      mr: 'मर रोग, मुळकुज, खोडकुज व रोपांचा नाश (डॅम्पिंग ऑफ)',
    },
    shortInfo: {
      en: 'Eco-friendly antagonistic biofungicide controlling soil-borne & seed-borne fungal diseases across pulses, oilseeds, vegetables & orchards.',
      mr: 'जमिनीतून व बियाण्यापासून होणारे मर, मुळकुज व खोडकुज यांसारखे बुरशीजन्य रोग रोखणारे पर्यावरणपूरक जैविक बुरशीनाशक.',
    },
    dosage: {
      en: 'Seed: 5–6 g/kg • Soil: 1–2.5 kg + 25–30 kg FYM/acre • Drench: 10–15 g/L water.',
      mr: 'बीजप्रक्रिया: ५–६ ग्रॅम/किलो • माती: १–२.५ किलो + २५–३० किलो शेणखत/एकर • आळवणी: १०–१५ ग्रॅम/लि.',
    },
  },
  {
    id: 'phule-pseufluoro',
    sr: 6,
    name: { en: 'Phule Pseufluoro', mr: 'फुले स्युडोफ्लुरो (सुफ्लुरो)' },
    scientificName: 'Pseudomonas fluorescens',
    formulation: '0.5% WP (1 × 10⁸ CFU/g)',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: 'As per label', mr: 'लेबलनुसार' },
    sourceTag: { en: 'Chart 1, 2 & PDF', mr: 'चार्ट १, २ व PDF' },
    image: '/media/images/farmer/biopesticides/phule-pseufluoro.png',
    targetPests: {
      en: 'Leaf blight, sheath blight, Panama wilt, late leaf spot, rust & wilt',
      mr: 'पानांवरील करपा, पनामा मर, टिक्या रोग, तांबेरा व रोपकुज नियंत्रण',
    },
    shortInfo: {
      en: 'Bio-bactericide & bio-fungicide effective on rice, banana, chillies, tomato, chickpea, black gram, sesame, groundnut & sugarcane.',
      mr: 'भात, केळी, मिरची, टोमॅटो, हरभरा, उडीद, तीळ, भुईमूग व ऊस या पिकांवरील जिवाणू व बुरशीजन्य रोगांचे नियंत्रण.',
    },
    dosage: {
      en: 'Seed: 5–10 g/kg • Foliar spray: 5 g/L water • Soil with FYM: 2–2.5 kg/acre.',
      mr: 'बीजप्रक्रिया: ५–१० ग्रॅम/किलो • फवारणी: ५ ग्रॅम/लि. पाणी • शेणखतातून: २–२.५ किलो/एकर.',
    },
  },
  {
    id: 'purpureocillium-lilacinum',
    sr: 7,
    name: { en: 'Purpureocillium lilacinum', mr: 'पर्प्युरिओसिलियम लिलॅसिनम' },
    scientificName: 'Purpureocillium lilacinum',
    formulation: '1.15% WP',
    price: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    sourceTag: { en: '2nd Chart & PDF', mr: 'दुसरा चार्ट व PDF' },
    image: '/media/images/farmer/biopesticides/purpureocillium-lilacinum.png',
    targetPests: {
      en: 'Root-knot nematodes & plant-parasitic soil nematodes',
      mr: 'मुळांवरील गाठी करणारे सूत्रकृमी (निमॅटोड्स) नियंत्रण',
    },
    shortInfo: {
      en: 'Nematophagous biocontrol fungus specifically targeting root-knot nematodes in pomegranate, banana, vegetables & protected cultivation.',
      mr: 'डाळिंब, केळी, भाजीपाला व पॉलीहाऊस पिकांमधील मुळांवर गाठी करणाऱ्या सूत्रकृमींच्या (निमॅटोड्स) जैविक नियंत्रणासाठी उपयुक्त.',
    },
    dosage: {
      en: 'Apply with well-decomposed FYM or through drip drenching around the crop root zone.',
      mr: 'चांगल्या कुजलेल्या शेणखतात मिसळून किंवा ठिबक/आळवणीद्वारे मुळांशी द्यावे.',
    },
  },
  {
    id: 'heliokill',
    sr: 8,
    name: { en: 'Heliokill 3% AS (HaNPV)', mr: 'हेलिओकिल ३% ए.एस. (HaNPV)' },
    scientificName: 'Helicoverpa armigera NPV',
    formulation: '3% AS (1000M POB/ml)',
    price: { en: '₹1,600 / L (₹400/250ml • ₹800/500ml)', mr: '₹१,६०० / लि. (₹४००/२५० मि.ली. • ₹८००/५०० मि.ली.)' },
    shelfLife: { en: 'Store cool & dark', mr: 'थंड व अंधाऱ्या जागी ठेवावे' },
    sourceTag: { en: 'Chart 1, 2 & PDF', mr: 'चार्ट १, २ व PDF' },
    image: '/media/images/farmer/biopesticides/heliokill.png',
    targetPests: {
      en: 'Helicoverpa armigera (Gram pod borer / American bollworm)',
      mr: 'घाटे अळी / बोंड अळी (हेलिकोव्हर्पा आर्मिजेरा) नियंत्रण',
    },
    shortInfo: {
      en: 'Viral bio-insecticide offering targeted control of Helicoverpa caterpillars on chickpea, pigeonpea, cotton, tomato & vegetables.',
      mr: 'हरभरा, तूर, कापूस, टोमॅटो व भाजीपाल्यावरील घाटे अळीच्या (बोंड अळी) अचूक नियंत्रणासाठी प्रभावी विषाणूजन्य कीटकनाशक.',
    },
    dosage: {
      en: 'Foliar spray at early larval instar during evening hours; safe to beneficial insects.',
      mr: 'लहान अळी अवस्थेत सायंकाळच्या वेळी फवारणी करावी; मित्र कीटकांसाठी सुरक्षित.',
    },
  },
  {
    id: 'magic',
    sr: 9,
    name: { en: 'Magic 3% AS (SlNPV)', mr: 'मॅजिक ३% ए.एस. (SlNPV)' },
    scientificName: 'Spodoptera litura NPV',
    formulation: '3% AS (1000M POB/ml)',
    price: { en: '₹1,600 / L (₹400/250ml • ₹800/500ml)', mr: '₹१,६०० / लि. (₹४००/२५० मि.ली. • ₹८००/५०० मि.ली.)' },
    shelfLife: { en: 'Store cool & dark', mr: 'थंड व अंधाऱ्या जागी ठेवावे' },
    sourceTag: { en: 'Chart 1, 2 & PDF', mr: 'चार्ट १, २ व PDF' },
    image: '/media/images/farmer/biopesticides/magic.png',
    targetPests: {
      en: 'Spodoptera litura (Tobacco leaf-eating caterpillar / armyworm)',
      mr: 'पाने खाणारी अळी / तंबाखूची अळी (स्पोडोप्टेरा लिट्युरा)',
    },
    shortInfo: {
      en: 'Targeted viral bio-insecticide controlling Spodoptera caterpillars on soybean, groundnut, cotton, cabbage, chillies & leafy crops.',
      mr: 'सोयाबीन, भुईमूग, कापूस, कोबी व मिरचीवरील पाने खाणाऱ्या अळीच्या (स्पोडोप्टेरा) प्रभावी जैविक नियंत्रणासाठी उपयुक्त.',
    },
    dosage: {
      en: 'Foliar spray during evening hours at early larval stage; eco-safe & residue-free.',
      mr: 'अळीच्या सुरुवातीच्या अवस्थेत सायंकाळी फवारणी करावी; अवशेषमुक्त व पर्यावरणपूरक.',
    },
  },
];

export const BIO_PESTICIDES_PDF_DIRECTORY: BioPesticidePdfSpecRow[] = [
  {
    sr: '1',
    name: { en: 'Phule Metarhizium (1.15% WP)', mr: 'फुले मेटा-ऱ्हिझीअम (1.15% WP)' },
    activeAgent: 'Metarhizium anisopliae • 1×10⁸ CFU/g',
    rate: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    usageSummary: {
      en: 'White grub, thrips, hoppers, mealybugs & caterpillars (500 g/100 L spray or 5 kg/acre drench).',
      mr: 'हुमणी, फुलकिडे, तुडतुडे, मिलीबग व अळ्या (५०० ग्रॅम/१०० लि. फवारणी किंवा ५ किलो/एकर आळवणी).',
    },
  },
  {
    sr: '2',
    name: { en: 'Phule Bugicide (1.15% WP)', mr: 'फुले बगीसाईड (1.15% WP)' },
    activeAgent: 'Lecanicillium lecanii • 2×10⁸ CFU/g',
    rate: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    usageSummary: {
      en: 'Mealybugs, scales, whiteflies, aphids & mites (5 g/L evening spray; avoid synthetic pyrethroids).',
      mr: 'मिलीबग, खवले कीड, पांढरी माशी, मावा व कोळी (५ ग्रॅम/लि. सायंकाळी फवारणी).',
    },
  },
  {
    sr: '3',
    name: { en: 'Phule Bacicide (1.15% WP)', mr: 'फुले बॅसीसाईड (1.15% WP)' },
    activeAgent: 'Bacillus formulation • 1.15% WP',
    rate: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    usageSummary: {
      en: 'Biological caterpillar & sucking pest control across field and vegetable crops.',
      mr: 'शेती व भाजीपाला पिकांवरील अळ्या व रसशोषक कीड नियंत्रणासाठी.',
    },
  },
  {
    sr: '4',
    name: { en: 'Phule Beauveria (1.15% WP)', mr: 'फुले बिव्हेरिया / ब्युव्हेरिया (1.15% WP)' },
    activeAgent: 'Beauveria bassiana • 1×10⁸ CFU/g',
    rate: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    usageSummary: {
      en: 'Pod/fruit borers, caterpillars & sucking pests in orchards, pulses & cotton (500 g/100 L spray).',
      mr: 'फळ/शेंगा पोखरणाऱ्या अळ्या व रसशोषक किडींवर (५०० ग्रॅम/१०० लि. फवारणी).',
    },
  },
  {
    sr: '5',
    name: { en: 'Phule Trichoderma+ (1.15% / 1% WP)', mr: 'फुले ट्रायकोडर्मा+ (1.15% WP)' },
    activeAgent: 'Trichoderma viride • 2×10⁶ CFU/g',
    rate: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: 'Reg. CIR-1065/2010', mr: 'नोंदणी CIR-1065/2010' },
    usageSummary: {
      en: 'Root rot, collar rot, wilt & damping off (5–6 g/kg seed; 1–2.5 kg/acre with FYM; 10–15 g/L drench).',
      mr: 'मर, मुळकुज व खोडकुज नियंत्रण (५–६ ग्रॅम/किलो बीजप्रक्रिया; १–२.५ किलो/एकर शेणखतातून).',
    },
  },
  {
    sr: '6',
    name: { en: 'Phule Pseufluoro (0.5% WP)', mr: 'फुले सुफ्लुरो / स्युडोफ्लुरो (0.5% WP)' },
    activeAgent: 'Pseudomonas fluorescens • 1×10⁸ CFU/g',
    rate: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: 'Cool & dry place', mr: 'थंड व कोरड्या जागी' },
    usageSummary: {
      en: 'Leaf/sheath blight, Panama wilt, late leaf spot & rust (5–10 g/kg seed; 5 g/L spray).',
      mr: 'करपा, पनामा मर, टिक्या रोग व तांबेरा नियंत्रण (५–१० ग्रॅम/किलो बीज; ५ ग्रॅम/लि. फवारणी).',
    },
  },
  {
    sr: '7',
    name: { en: 'Purpureocillium lilacinum (1.15% WP)', mr: 'पर्प्युरिओसिलियम लिलॅसिनम (1.15% WP)' },
    activeAgent: 'Purpureocillium lilacinum • 1.15% WP',
    rate: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: '5 Months', mr: '५ महिने' },
    usageSummary: {
      en: 'Root-knot & plant-parasitic nematodes in pomegranate, banana, vegetables & polyhouses.',
      mr: 'डाळिंब, केळी, भाजीपाला व पॉलीहाऊसमधील मुळांवरील गाठी करणाऱ्या सूत्रकृमींचे नियंत्रण.',
    },
  },
  {
    sr: '8',
    name: { en: 'Heliokill 3% AS (HaNPV)', mr: 'हेलिओकील ३% ए.एस. (HaNPV)' },
    activeAgent: 'Helicoverpa armigera NPV • 1000M POB/ml',
    rate: { en: '₹1,600 / L (₹400/250ml)', mr: '₹१,६०० / लि. (₹४००/२५० मि.ली.)' },
    shelfLife: { en: 'Cool & dark storage', mr: 'थंड व अंधाऱ्या जागी' },
    usageSummary: {
      en: 'Targeted viral control of gram pod borer / bollworm (Helicoverpa) on chickpea, pigeonpea & cotton.',
      mr: 'हरभरा, तूर, कापूस व टोमॅटोवरील घाटे अळीच्या (बोंड अळी) अचूक नियंत्रणासाठी.',
    },
  },
  {
    sr: '9',
    name: { en: 'Magic 3% AS (SlNPV)', mr: 'मॅजिक ३% ए.एस. (SlNPV)' },
    activeAgent: 'Spodoptera litura NPV • 1000M POB/ml',
    rate: { en: '₹1,600 / L (₹400/250ml)', mr: '₹१,६०० / लि. (₹४००/२५० मि.ली.)' },
    shelfLife: { en: 'Cool & dark storage', mr: 'थंड व अंधाऱ्या जागी' },
    usageSummary: {
      en: 'Targeted viral control of tobacco caterpillar / armyworm (Spodoptera) on soybean, groundnut & vegetables.',
      mr: 'सोयाबीन, भुईमूग, कोबी व मिरचीवरील पाने खाणाऱ्या अळीच्या नियंत्रणासाठी.',
    },
  },
  {
    sr: '10',
    name: { en: 'Phule Nomuraea', mr: 'फुले नुमोरीया' },
    activeAgent: 'Nomuraea rileyi (ARS Niphad)',
    rate: { en: '₹200 / kg', mr: '₹२०० / किलो' },
    shelfLife: { en: 'Available at ARS Niphad', mr: 'निफाड केंद्रावर उपलब्ध' },
    usageSummary: {
      en: 'Entomopathogenic biocontrol agent available at ARS Niphad for caterpillar management.',
      mr: 'कृषी संशोधन केंद्र, निफाड येथे अळी नियंत्रणासाठी उपलब्ध जैविक कीटकनाशक.',
    },
  },
];

export const BIO_PESTICIDES_PRECAUTIONS: BilingualText[] = [
  {
    en: 'Spray only in cooler evening/late afternoon hours (or before sunrise) and avoid spraying during bright sunlight.',
    mr: 'फवारणी केवळ सायंकाळी किंवा कमी सूर्यप्रकाशात करावी; प्रखर उन्हात फवारणी टाळावी.',
  },
  {
    en: 'Do not mix fungal/bacterial bio-pesticides with chemical fungicides or synthetic pyrethroids; keep a 5–7 day gap.',
    mr: 'जैविक कीटकनाशके रासायनिक बुरशीनाशके किंवा सिंथेटिक पायरेथ्रॉइड्ससोबत मिसळू नयेत (५–७ दिवसांचे अंतर ठेवावे).',
  },
  {
    en: 'Use before expiry (5 months from manufacture for WP pouches) and store in a cool, dry, shaded place.',
    mr: 'पावडर उत्पादने निर्मितीपासून ५ महिन्यांच्या आत वापरावीत व थंड, कोरड्या व सावलीच्या जागी साठवावीत.',
  },
];

export const BIO_PESTICIDES_CENTRES: BilingualText[] = [
  { en: 'Biocontrol Lab, Dept. of Entomology, MPKV Rahuri (02426-243911 / 9421737705)', mr: 'जैविक कीड नियंत्रण प्रयोगशाळा, राहुरी (०२४२६-२४३९११ / ९४२१७३७७०५)' },
  { en: 'Biocontrol Lab, College of Agriculture, Pune (9423050458 / 7588955501)', mr: 'जैविक कीड नियंत्रण प्रयोगशाळा, पुणे (९४२३०५०४५८ / ७५८८९५५५०१)' },
  { en: 'Biocontrol Lab, College of Agriculture, Dhule (7588520264)', mr: 'जैविक कीड नियंत्रण प्रयोगशाळा, धुळे (७५८८५२०२६४)' },
  { en: 'Biocontrol Lab, Govt. College of Agriculture, Nandurbar', mr: 'जैविक कीड नियंत्रण प्रयोगशाळा, शासकीय कृषी महाविद्यालय, नंदुरबार' },
  { en: 'Biocontrol Lab, College of Agriculture, Kolhapur (9423297027)', mr: 'जैविक कीड नियंत्रण प्रयोगशाळा, कोल्हापूर (९४२३२९७०२७)' },
  { en: 'Biocontrol Lab, ARS Kasbe Digraj, Sangli (9421128333)', mr: 'जैविक कीड नियंत्रण प्रयोगशाळा, कसबे डिग्रस, सांगली (९४२११२८३३३)' },
  { en: 'Biocontrol Lab, ARS Niphad, Nashik (9850243426 / 9420364447)', mr: 'जैविक कीड नियंत्रण प्रयोगशाळा, निफाड, नाशिक (९८५०२४३४२६ / ९४२०३६४४४७)' },
  { en: 'Biocontrol Lab, KVS Kashti, Nashik', mr: 'जैविक कीड नियंत्रण प्रयोगशाळा, कृषी विज्ञान संकुल, काष्टी' },
];

export const BIO_FERTILIZER_RATES: BioFertilizerRateRow[] = [
  {
    sr: '1',
    name: { en: 'Phule Liquid Rhizobium', mr: 'फुले द्रवरूप रायझोबियम जिवाणू' },
    crops: { en: 'Soybean, Cowpea & Pea pulse groups', mr: 'सोयाबीन गट, चवळी गट, वाटाणा गट' },
    powderPrice: '₹100',
    liquidPrice: '₹250',
  },
  {
    sr: '2',
    name: { en: 'Phule Liquid Azotobacter', mr: 'फुले द्रवरूप अॅझोटोबॅक्टर जिवाणू' },
    crops: {
      en: 'Sorghum, Bajra, Sugarcane, Wheat, Maize, Cotton, Sunflower, Chilli, Brinjal, Pomegranate, Guava, Mango',
      mr: 'ज्वारी, बाजरी, ऊस, गहू, मका, कापूस, सूर्यफूल, मिरची, वांगी, डाळिंब, पेरू व आंबा',
    },
    powderPrice: '₹100',
    liquidPrice: '₹250',
  },
  {
    sr: '3',
    name: { en: 'Phule Liquid Azospirillum', mr: 'फुले द्रवरूप अॅझोस्पिरिलम जिवाणू' },
    crops: { en: 'Sorghum, Bajra, Sugarcane, Wheat & Maize', mr: 'ज्वारी, बाजरी, ऊस, गहू आणि मका' },
    powderPrice: '₹100',
    liquidPrice: '₹250',
  },
  {
    sr: '4',
    name: { en: 'Phule Liquid Acetobacter', mr: 'फुले द्रवरूप अॅसिटोबॅक्टर जिवाणू' },
    crops: { en: 'Sugarcane, Sugarbeet & Sweet Potato', mr: 'ऊस, साखरबीट आणि रताळे' },
    powderPrice: '₹100',
    liquidPrice: '₹250',
  },
  {
    sr: '5',
    name: { en: 'Azolla', mr: 'अझोला' },
    crops: { en: 'Paddy (Rice)', mr: 'भात' },
    powderPrice: '₹60',
    liquidPrice: '—',
  },
  {
    sr: '6',
    name: { en: 'Phule Compost Culture', mr: 'फुले कंपोस्ट कल्चर' },
    crops: { en: 'Decomposing all organic matter (1 kg / 1 ton)', mr: 'सर्व प्रकारचे सेंद्रिय पदार्थ कुजवणे (१ किलो / १ टन)' },
    powderPrice: '₹100',
    liquidPrice: '—',
  },
  {
    sr: '7',
    name: { en: 'Phule Liquid PSB (Phosphate Solubilizer)', mr: 'फुले द्रवरूप स्फुरद जिवाणू (PSB)' },
    crops: { en: 'All cereals, oilseeds, cash, fodder, vegetables & orchards', mr: 'सर्व तृणधान्ये, गळीतधान्ये, नगदी, चारा पिके, भाजीपाला व फळझाडे' },
    powderPrice: '₹100',
    liquidPrice: '₹250',
  },
  {
    sr: '8',
    name: { en: 'Phule Liquid KSB (Potash Mobilizer)', mr: 'फुले द्रवरूप पालाश जिवाणू (KSB)' },
    crops: { en: 'All cereals, oilseeds, vegetables & fruit crops', mr: 'सर्व तृणधान्ये, गळीतधान्ये, भाजीपाला व फळपिके' },
    powderPrice: '₹100',
    liquidPrice: '₹250',
  },
  {
    sr: '9',
    name: { en: 'Phule Super Biomix', mr: 'फुले सुपर बायोमिक्स' },
    crops: { en: 'All crops (beneficial fungi & bacteria consortium)', mr: 'सर्व प्रकारची पिके (उपयुक्त बुरशी व जिवाणू मिश्रण)' },
    powderPrice: '₹250',
    liquidPrice: '₹300',
  },
  {
    sr: '10',
    name: { en: 'Phule Trichoderma', mr: 'फुले ट्रायकोडर्मा' },
    crops: { en: 'All crops (soil-borne disease control)', mr: 'सर्व प्रकारची पिके' },
    powderPrice: '₹200',
    liquidPrice: '—',
  },
];

export const BIO_FERTILIZER_METHODS: BioFertilizerMethodRow[] = [
  {
    method: { en: 'Seed Treatment', mr: 'बीजप्रक्रिया' },
    cultures: { en: 'Rhizobium, Azotobacter, Azospirillum, PSB, KSB', mr: 'रायझोबियम, अॅझोटोबॅक्टर, अॅझोस्पिरिलम, स्फुरद व पालाश जिवाणू' },
    dosage: { en: '25 g or 25 ml per kg seed', mr: '२५ ग्रॅम किंवा २५ मि.ली. प्रति किलो बियाणे' },
  },
  {
    method: { en: 'Sett Treatment', mr: 'बेणेप्रक्रिया' },
    cultures: { en: 'Acetobacter', mr: 'अॅसिटोबॅक्टर' },
    dosage: { en: '1 Litre per acre', mr: '१ लिटर प्रति एकर' },
  },
  {
    method: { en: 'Drip Irrigation', mr: 'ठिबक सिंचन' },
    cultures: { en: 'Rhizobium, Azotobacter, Azospirillum, Acetobacter, PSB, KSB', mr: 'सर्व नत्र, स्फुरद व पालाश जिवाणू खते' },
    dosage: { en: '2 kg or 2 Litres per acre', mr: '२ किलो किंवा २ लिटर प्रति एकर' },
  },
  {
    method: { en: 'Soil Application', mr: 'जमिनीत देण्यासाठी' },
    cultures: { en: 'Rhizobium, Azotobacter, Azospirillum, Acetobacter, PSB, KSB', mr: 'सर्व जिवाणू खते' },
    dosage: { en: '2 kg mixed in 50 kg FYM per acre', mr: '२ किलो जिवाणू खत ५० किलो शेणखतात मिसळून' },
  },
  {
    method: { en: 'Root Dipping (Transplanting)', mr: 'पुनर्लागवड (रोपे बुडविणे)' },
    cultures: { en: 'Azotobacter, Azospirillum, PSB, KSB', mr: 'अॅझोटोबॅक्टर, अॅझोस्पिरिलम, स्फुरद व पालाश जिवाणू' },
    dosage: { en: '500 g or 500 ml per acre', mr: '५०० ग्रॅम किंवा ५०० मि.ली. प्रति एकर' },
  },
];

export const BIO_FERTILIZER_BENEFITS: BilingualText[] = [
  { en: 'Enhances seed germination percentage and seedling vigour.', mr: 'बियाण्याची उगवण क्षमता वाढवते.' },
  { en: 'Promotes vigorous root growth and healthy crop stand.', mr: 'झाडांची मुळे जोमदार वाढतात आणि पिके निरोगी राहतात.' },
  { en: 'Improves nutrient uptake efficiency from soil.', mr: 'पिकांची जमिनीतील अन्नद्रव्ये खेचून घेण्याची क्षमता वाढते.' },
  { en: 'Saves 25% to 50% of chemical nitrogenous fertilizers.', mr: 'नत्र खतांची २५ ते ५० टक्के बचत होते.' },
  { en: 'Increases overall crop yield by 15% to 20%.', mr: 'पिकांच्या उत्पादनात १५ ते २० टक्के वाढ होते.' },
  { en: 'Eco-friendly and improves long-term soil health & structure.', mr: 'पर्यावरणास उपयुक्त असून जमिनीचे आरोग्य चांगले राहते.' },
];

export const BIO_FERTILIZER_TRICHODERMA_METHODS: TrichodermaMethodRow[] = [
  {
    crops: { en: 'All Crops', mr: 'सर्व पिकांसाठी' },
    diseases: { en: 'Wilt, root rot, collar rot, damping off', mr: 'मर, मुळकुज, खोडकुज, रोपांचा नाश' },
    method: { en: 'Seed Treatment', mr: 'बीजप्रक्रिया' },
    dosage: {
      en: 'Rub 5–6 g Trichoderma powder per kg seed by hand before sowing.',
      mr: 'पेरणीच्या वेळेस ५–६ ग्रॅम ट्रायकोडर्मा पावडर प्रति किलो बियाण्यास हाताने चोळावी.',
    },
  },
  {
    crops: { en: 'All Crops', mr: 'सर्व पिकांसाठी' },
    diseases: { en: 'Wilt, root rot, collar rot, damping off', mr: 'मर, मुळकुज, खोडकुज, रोपांचा नाश' },
    method: { en: 'Soil Application', mr: 'माती प्रक्रिया' },
    dosage: {
      en: 'Mix 1–2.5 kg powder in 25–30 kg well-decomposed FYM per acre & irrigate immediately.',
      mr: '१ ते २.५ किलो पावडर २५–३० किलो कुजलेल्या शेणखतात मिसळून एक एकर क्षेत्रात मिसळावी व लगेच पाणी द्यावे.',
    },
  },
  {
    crops: { en: 'Pomegranate & Fruit Crops', mr: 'डाळिंब व इतर फळझाडे' },
    diseases: { en: 'Wilt & root rot', mr: 'मर व मुळकुज' },
    method: { en: 'Root-Zone Drenching', mr: 'बुंध्यापाशी द्रावण' },
    dosage: {
      en: 'Dissolve 10–15 g Trichoderma powder in 1 L water, pour near trunk base & cover with soil.',
      mr: '१०–१५ ग्रॅम पावडर + १ लिटर पाणी द्रावण झाडाच्या बुंध्यापाशी टाकून मातीने झाकावे.',
    },
  },
];

export const PHULE_SUPER_BIOMIX_PROTOCOLS: BilingualText[] = [
  {
    en: 'Drenching: 200 g or 200 ml Phule Super Biomix in 10 L water for soil-borne wilt, collar rot & root rot.',
    mr: 'आळवणीसाठी: २०० ग्रॅम किंवा २०० मि.ली. प्रति १० लिटर पाण्यात मिसळून आळवणी करावी.',
  },
  {
    en: 'Foliar Spray: 100 g or 100 ml in 10 L water; for leaf & fruit blight, spray 200 g per 10 L water.',
    mr: 'फवारणीसाठी: १०० ग्रॅम किंवा १०० मि.ली. प्रति १० लि. पाण्यात (करपा नियंत्रणासाठी २०० ग्रॅम / १० लि.).',
  },
  {
    en: 'Drip Irrigation: Apply 4 L Phule Super Biomix in 200 L water per acre through drip.',
    mr: 'ठिबक सिंचन: ४ लिटर फुले सुपर बायोमिक्स २०० लिटर पाण्यातून एक एकर क्षेत्रासाठी द्यावे.',
  },
  {
    en: 'Soil Application: Mix 4 kg or 4 L in 20 kg FYM and spread uniformly over 1 acre.',
    mr: 'जमिनीतून देण्यासाठी: ४ किलो किंवा ४ लिटर २० किलो शेणखतात मिसळून एक एकर क्षेत्रात समप्रमाणात द्यावे.',
  },
  {
    en: 'Seed & Sett Treatment: 10 g or 10 ml per kg seed; for sugarcane setts, dip 4 hours in 5% solution before planting.',
    mr: 'बीजप्रक्रिया व बेणेप्रक्रिया: १० ग्रॅम/मि.ली. प्रति किलो बियाणे; बेणे ५% द्रावणात ४ तास बुडवून लावावे.',
  },
  {
    en: 'White Grub Control: Ring-drench 200 g in 10 L water around stems of sugarcane, ginger, turmeric, banana, cotton & pomegranate.',
    mr: 'हुमणी नियंत्रण: ऊस, आले, हळद, केळी, कापूस व डाळिंब पिकांच्या खोडाभोवती आळे करून २०० ग्रॅम / १० लि. पाणी आळवणी करावी.',
  },
];

export const BIO_FERTILIZER_CENTRES: BilingualText[] = [
  { en: 'Mahatma Phule Krishi Vidyapeeth, Rahuri', mr: 'महात्मा फुले कृषि विद्यापीठ, राहुरी' },
  { en: 'BNF Scheme, College of Agriculture, Pune', mr: 'बी.एन.एफ योजना, पुणे' },
  { en: 'College of Agriculture, Kolhapur', mr: 'कृषि महाविद्यालय, कोल्हापूर' },
  { en: 'Agricultural Research Station, Kasbe Digraj', mr: 'कृषि संशोधन केंद्र, कसबे डिग्रज' },
  { en: 'Zonal Agricultural Research Station, Solapur', mr: 'विभागीय कृषि संशोधन केंद्र, सोलापूर' },
  { en: 'College of Agriculture, Dhule', mr: 'कृषि महाविद्यालय, धुळे' },
  { en: 'Agricultural Research Station, Niphad', mr: 'कृषि संशोधन केंद्र, निफाड' },
  { en: 'College of Agriculture, Kashti', mr: 'कृषि महाविद्यालय, काष्टी' },
];
