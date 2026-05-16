export const PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 2499,
    displayPrice: '₹2,499',
    duration: '1 Month',
    durationLabel: 'Billed monthly',
    savings: '',
    features: [
      'Daily NSE & BSE F&O Signals',
      'Pre-Market Briefing (9 AM IST)',
      'Entry, Target & Stop Loss on Every Signal',
      'Risk:Reward Ratio Included',
      'Telegram Channel Access',
      'Admin Support (Mon–Fri)',
      'Weekly Market Outlook'
    ],
    badge: null,
    popular: false,
    perDay: 83
  },
  {
    id: '6months',
    name: '6 Months',
    price: 11999,
    displayPrice: '₹11,999',
    duration: '6 Months',
    durationLabel: 'Billed semi-annually',
    savings: 'saves ₹2,995 vs monthly',
    features: [
      'Daily NSE & BSE F&O Signals',
      'Pre-Market Briefing (9 AM IST)',
      'Entry, Target & Stop Loss on Every Signal',
      'Risk:Reward Ratio Included',
      'Telegram Channel Access',
      'Admin Support (Mon–Fri)',
      'Weekly Market Outlook'
    ],
    badge: 'MOST POPULAR',
    popular: true,
    perDay: 66
  },
  {
    id: '12months',
    name: '12 Months',
    price: 19999,
    displayPrice: '₹19,999',
    duration: '12 Months',
    durationLabel: 'Billed annually',
    savings: 'saves ₹9,989 vs monthly',
    features: [
      'Daily NSE & BSE F&O Signals',
      'Pre-Market Briefing (9 AM IST)',
      'Entry, Target & Stop Loss on Every Signal',
      'Risk:Reward Ratio Included',
      'Telegram Channel Access',
      'Admin Support (Mon–Fri)',
      'Weekly Market Outlook',
      'Priority Verification'
    ],
    badge: 'BEST VALUE',
    popular: false,
    perDay: 55
  }
];

export const SUPPORT = {
  email: 'mahir@thecapitalguru.net',
  telegram: '@TheCapitalGuruSupport',
  whatsapp: '+919106713107',
  phone: '+919106713107'
};

export const UPI = {
  id: process.env.NEXT_PUBLIC_UPI_ID || 'mahirkureshi78-1@okhdfcbank',
  name: process.env.NEXT_PUBLIC_UPI_NAME || 'The Capital Guru',
  qrImage: 'https://i.ibb.co/MyxDxpfR/UPI-QR.png'
};

export const SITE_META = {
  name: 'The Capital Guru',
  tagline: "India's Most Ruthless F&O Signal Platform",
  description: "Stop guessing. Start winning. Premium NSE & BSE Futures & Options signals delivered to your Telegram — every single trading day.",
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://thecapitalguru.net',
  ogImage: 'https://i.ibb.co/pjjQcHqd/OG-IMAGE.png'
};

export const ASSETS = {
  telegramProfile: "https://i.ibb.co/BHNy24K6/TELEGRAM.png",
  logoIcon: "https://i.ibb.co/B5D5jjQG/122151.png",
  logoHeader: "https://i.ibb.co/YJYqBgy/EMAIL-HEADER.png",
  paytmIcon: "https://i.ibb.co/1fSfdg8c/icons8-paytm-48.png",
  phonePeIcon: "https://i.ibb.co/4Z0SysDM/icons8-phone-pe-48.png",
  gPayIcon: "https://i.ibb.co/0pGTCSHM/icons8-google-pay-48-1.png"
};

export const FEATURES = [
  'Daily NSE & BSE F&O Signals',
  'Pre-Market Briefing (9 AM IST)',
  'Entry, Target & Stop Loss on Every Signal',
  'Risk:Reward Ratio Included',
  'Telegram Channel Access',
  'Admin Support (Mon–Fri)',
  'Weekly Market Outlook',
  'Rule-based Execution'
];

export const STATS = [
  { value: '2400', label: '+ Active Members' },
  { value: '94.3', label: '% Signal Accuracy', suffix: '%' },
  { value: '2.1', label: 'Cr+ Member Profits', prefix: '₹', suffix: 'Cr' },
  { value: '847', label: 'Signals Delivered' }
];

export const FAQS = [
  {
    question: "Are the signals SEBI registered?",
    answer: "We operate as an educational and informational platform. Our signals are for educational purposes. We recommend consulting a SEBI-registered advisor for personalized financial advice. Please read our full SEBI disclaimer before subscribing."
  },
  {
    question: "How quickly will I get access after payment?",
    answer: "Our team verifies payments Monday–Friday, 9 AM to 6 PM IST. Most members get access within 2–4 hours of submitting. Weekend payments are processed Monday morning."
  },
  {
    question: "Which broker should I use?",
    answer: "Any NSE/BSE registered broker works — Zerodha, Upstox, Angel One, Groww, etc. We provide the signals; you execute on your preferred platform."
  },
  {
    question: "What markets do you cover?",
    answer: "We cover Nifty 50, Bank Nifty, Fin Nifty, and select high-liquidity stocks in the F&O segment on NSE and BSE."
  },
  {
    question: "Is there a refund policy?",
    answer: "Given the digital nature of our service and that signals are delivered immediately upon access, we do not offer refunds. Please read our Terms & Conditions carefully before subscribing."
  },
  {
    question: "How many signals per day?",
    answer: "Typically 2–4 signals per trading day depending on market conditions. Quality over quantity — we never force trades."
  },
  {
    question: "Can I pay via bank transfer / NEFT / RTGS?",
    answer: "Yes. Any UPI payment method works (GPay, PhonePe, Paytm, BHIM). You can also do IMPS/NEFT to our bank account. Contact support for bank details."
  },
  {
    question: "What if I have questions after joining?",
    answer: "Admin support available Mon–Fri on Telegram @TheCapitalGuruSupport. For urgent queries: WhatsApp +91 91067 13107."
  }
];
