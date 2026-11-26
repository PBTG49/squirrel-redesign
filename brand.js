// ===== EDIT ME: every placeholder for the redesign lives in this one file =====
window.SQUIRREL_BRAND = {
  name: 'Squirrel Education',
  // Logo per theme: an image path/URL (e.g. 'logos/logo-dark.png'), or '' to show the 🐿️ placeholder.
  logo: { dark: 'logos/logo-dark.png', white: 'logos/logo-white.png', colourful: 'logos/logo-colour.png' },
  // Links to the FULL documents. Empty = onboarding says "link not set yet".
  links: { terms: '', privacy: '' },
  // true = people must tick "I agree" in onboarding. Turn on once the full documents are linked above.
  requireConsent: false,
  // Short summaries shown in onboarding. PLACEHOLDERS: make them match your real documents.
  privacy: {
    bn: ['অ্যাকাউন্ট চালাতে আমরা তোমার ইমেইল রাখি।', 'স্কুল অ্যাডমিনরা শুধু ইউজারনেম দেখতে পায়, ইমেইল নয়।', 'অ্যাকাউন্ট মুছলে পোস্ট থাকে, কিন্তু লেখকের নাম মুছে যায়।', 'নিরাপত্তার জন্য সাইট মডারেটররা প্রাইভেট কমিউনিটি ও একই ব্যক্তির আলাদা অ্যাকাউন্ট দেখতে পারেন।'],
    en: ['We keep your email to run your account.', 'School admins see usernames only, never emails.', 'Deleting your account keeps your posts but removes your name from them.', 'For safety, site moderators can view private communities and see alternate accounts.']
  },
  terms: {
    bn: ['সবকিছু বিনামূল্যে।', 'তুমি যা যোগ করো তা যাচাই না হওয়া পর্যন্ত "যাচাই হয়নি" দেখাবে।', 'অন্যদের সম্মান করো। রিপোর্ট, ব্লক ও নিষেধাজ্ঞা আছে, মডারেটররা কনটেন্ট লুকাতে পারেন।'],
    en: ['Everything is free.', 'Content you add shows as Unverified until a reviewer checks it.', 'Be respectful. Reports, blocks and bans exist, and moderators can hide content.']
  }
};
