// Every business fact on the website comes from this file. Edit here, then run: npm run build
export default {
  // The website's address. www should redirect to this.
  // If this is left empty, pages are built as "noindex" and cannot rank.
  siteUrl: process.env.SITE_URL || 'https://maajunglidevienterprises.com',

  name: 'Maa Jungli Devi Enterprises',
  proprietor: 'Vinay Vishnoi',
  phone: '9616915318',
  whatsapp: '9616915318', // change if WhatsApp runs on a different number
  email: 'vinayvishnoi84@gmail.com',
  gstin: '09AEIPV0018B1ZS',
  address: { street: '191 NLC Colony, Kidwai Nagar', city: 'Kanpur', state: 'Uttar Pradesh', pin: '208011' },
  years: '8+',
  monthly: '1,500–1,600',

  // Your company profile says client names may be used externally only with the client's permission.
  // Once you have permission, fill in name and place below and set this to true.
  // This repository is public, so do not write client names here before then.
  showClientNames: false,
  clients: [
    { name: '', place: '', anonymous: 'Industrial manufacturer', region: 'Uttar Pradesh', supply: 'Approx. 600–800 MT of sulphuric spent acid 75% per month' },
    { name: '', place: '', anonymous: 'Chemical manufacturer', region: 'Uttar Pradesh', supply: 'Industrial acid supply' },
  ],

  // Paste the code from Google Search Console / Bing Webmaster Tools (the content="..." value only)
  googleVerification: '',
  bingVerification: '',
  // Links to your Google Business Profile, IndiaMART, LinkedIn etc. Helps Google connect them to this site.
  profiles: [],
};
