export interface DirectorateOfficer {
  id: string;
  name: { en: string; mr: string };
  designation: { en: string; mr: string };
  roleGroup: 'director' | 'editorial';
  emails: string[];
  mobile: string;
  address: { en: string; mr: string };
  photo: string;
}

export const DIRECTORATE_ADDRESS = {
  en: 'Directorate of Research, Mahatma Phule Krishi Vidyapeeth, Rahuri, Dist. Ahilyanagar, M.S. 413722',
  mr: 'संशोधन संचालनालय, महात्मा फुले कृषि विद्यापीठ, राहुरी, जि. अहिल्यानगर, महाराष्ट्र ४१३७२२',
};

export const DIRECTOR_OF_RESEARCH = {
  name: { en: 'Dr. Prashant S. Bodake', mr: 'डॉ. प्रशांत एस. बोडके' },
  designation: { en: 'I/c Director of Research', mr: 'प्रभारी संचालक संशोधन' },
  emails: ['dor.mpkv@mpkv.ac.in', 'dormpkv@rediffmail.com'],
  phone: '+91-02426-243223',
  address: DIRECTORATE_ADDRESS,
  photo: '/media/images/Dr_PS_Bodake.jpg',
};

/**
 * Official Directorate of Research officers & faculty profiles
 * from https://mpkv.ac.in/Research/dorFaculty.
 */
export const DOR_FACULTY_PROFILES: DirectorateOfficer[] = [
  {
    id: 'dor_bdp_adr',
    name: { en: 'Dr. Balasaheb D. Patil', mr: 'डॉ. बाळासाहेब डी. पाटील' },
    designation: {
      en: 'Associate Director of Research (Additional Charge)',
      mr: 'सहयोगी संशोधन संचालक (अतिरिक्त कार्यभार)',
    },
    roleGroup: 'director',
    emails: ['dormpkv_adr@rediffmail.com', 'dormpkv@rediffmail.com'],
    mobile: '9423560916',
    address: DIRECTORATE_ADDRESS,
    photo: '/media/images/research/directorate/dr_bdp_adr.png',
  },
  {
    id: 'dor_bdp_ddr2',
    name: { en: 'Dr. Balasaheb D. Patil', mr: 'डॉ. बाळासाहेब डी. पाटील' },
    designation: {
      en: 'Deputy Director of Research - II',
      mr: 'उप संशोधन संचालक - २',
    },
    roleGroup: 'director',
    emails: ['dormpkv_adr@rediffmail.com', 'dormpkv@rediffmail.com'],
    mobile: '9423560916',
    address: DIRECTORATE_ADDRESS,
    photo: '/media/images/research/directorate/dr_bdp_ddr2.png',
  },
  {
    id: 'dor_jtd_ddr3',
    name: { en: 'Dr. Jitendra T. Dorge', mr: 'डॉ. जितेंद्र टी. दोरगे' },
    designation: {
      en: 'Deputy Director of Research - III (Additional Charge)',
      mr: 'उप संशोधन संचालक - ३ (अतिरिक्त कार्यभार)',
    },
    roleGroup: 'director',
    emails: ['dormpkv_adr@rediffmail.com', 'dormpkv@rediffmail.com'],
    mobile: '9422227572',
    address: DIRECTORATE_ADDRESS,
    photo: '/media/images/research/directorate/dr_jtd.jpg',
  },
  {
    id: 'dor_bkg_ddr4',
    name: { en: 'Dr. Bhaupatil K. Gavit', mr: 'डॉ. भाऊपाटील के. गवित' },
    designation: {
      en: 'Deputy Director of Research - IV',
      mr: 'उप संशोधन संचालक - ४',
    },
    roleGroup: 'director',
    emails: ['dormpkv_adr@rediffmail.com', 'dormpkv@rediffmail.com'],
    mobile: '9421700302',
    address: DIRECTORATE_ADDRESS,
    photo: '/media/images/research/directorate/dr_bkg.png',
  },
  {
    id: 'dor_smt_editor',
    name: { en: 'Dr. Sanjay M. Todmal', mr: 'डॉ. संजय एम. तोडमल' },
    designation: {
      en: 'Research Editor (Services pooled from PGI, MPKV, Rahuri)',
      mr: 'संशोधन संपादक (सेवा पदव्युत्तर संस्था, मफुकृवि, राहुरी मधून वर्ग)',
    },
    roleGroup: 'editorial',
    emails: ['dormpkv_adr@rediffmail.com', 'dormpkv@rediffmail.com'],
    mobile: '9403630300',
    address: DIRECTORATE_ADDRESS,
    photo: '/media/images/research/directorate/dr_smt.png',
  },
];
