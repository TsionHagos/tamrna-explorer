export const translations = {
  EN: {
    // HomeScreen
    scanTitle: "Scan a Date",
    scanDesc: "Camera or File Upload",
    exploreTitle: "Explore Species",
    exploreDesc: "Browse our collection",
    premiumTitle: "Premium Recipes",
    premiumDesc: "Unlock gourmet pairings",
    cultureTip: "Culture Tip",
    // Settings & Profile
    language: "Language",
    theme: "Theme",
    settings: "Settings",
    editProfile: "Edit Your Profile",
    logout: "Log Out",
    privacy: "Privacy Policy",
    support: "Support & FAQs",
    dark: "Dark",
    light: "Light",
    sepia: "Sepia",
    levels: "Heritage Levels",
    points: "XP",
    // Common
    back: "Back",
    save: "Save",
    cancel: "Cancel",
    error: "Error",
    loading: "Loading...",
    // ExploreScreen
    searchDates: "Search date varieties...",
    filter: "Filter",
    all: "All",
    // DateDetailScreen
    tasteProfile: "Taste Profile",
    texture: "Texture",
    originRegion: "Origin Region",
    heritageFact: "Heritage Fact",
    scannedMatch: "Scanned Match",
    bookVisit: "Book Farm Visit",
    // SubscriptionScreen
    subscribePremium: "Subscribe to Premium",
    priceYearly: "40 AED / Year",
    unlockFeatures: "Unlock exclusive Emirati recipes and coffee pairings.",
    securePayment: "Secure Payment",
    termsApply: "Terms and conditions apply.",
    processing: "Processing...",
    // AuthScreen
    signIn: "Sign In",
    createAccount: "Create Account",
    email: "Email Address",
    password: "Password",
    usernameOpt: "Username (Optional)",
    proceedGuest: "Proceed as Guest",
    // PremiumRecipesScreen
    generateRecipe: "Generate AI Recipe",
    ingredients: "Ingredients",
    instructions: "Instructions",
    cookTime: "Prep Time",
    generateNew: "Generate Another Recipe",
    generating: "AI is crafting your recipe...",
  },
  AR: {
    // HomeScreen
    scanTitle: "مسح تمرة",
    scanDesc: "الكاميرا أو تحميل ملف",
    exploreTitle: "استكشاف الأنواع",
    exploreDesc: "تصفح مجموعتنا",
    premiumTitle: "وصفات مميزة",
    premiumDesc: "فتح وصفات القهوة",
    cultureTip: "نصيحة ثقافية",
    // Settings & Profile
    language: "اللغة",
    theme: "المظهر",
    settings: "الإعدادات",
    editProfile: "تعديل ملفك الشخصي",
    logout: "تسجيل الخروج",
    privacy: "سياسة الخصوصية",
    support: "الدعم والأسئلة الشائعة",
    dark: "داكن",
    light: "فاتح",
    sepia: "بني داكن",
    levels: "مستويات التراث",
    points: "نقاط الخبرة",
    // Common
    back: "رجوع",
    save: "حفظ",
    cancel: "إلغاء",
    error: "خطأ",
    loading: "جاري التحميل...",
    // ExploreScreen
    searchDates: "البحث عن أنواع التمور...",
    filter: "تصفية",
    all: "الكل",
    // DateDetailScreen
    tasteProfile: "ملف التذوق",
    texture: "القوام",
    originRegion: "منطقة المنشأ",
    heritageFact: "حقيقة تراثية",
    scannedMatch: "تطابق المسح",
    bookVisit: "حجز زيارة للمزرعة",
    // SubscriptionScreen
    subscribePremium: "الاشتراك في الباقة المميزة",
    priceYearly: "٤٠ درهم / سنوياً",
    unlockFeatures: "افتح وصفات إماراتية حصرية وطرق تحضير القهوة.",
    securePayment: "دفع آمن",
    termsApply: "تطبق الشروط والأحكام.",
    processing: "جاري المعالجة...",
    // AuthScreen
    signIn: "تسجيل الدخول",
    createAccount: "إنشاء حساب",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    usernameOpt: "اسم المستخدم (اختياري)",
    proceedGuest: "المتابعة كضيف",
    // PremiumRecipesScreen
    generateRecipe: "توليد وصفة بالذكاء الاصطناعي",
    ingredients: "المكونات",
    instructions: "طريقة التحضير",
    cookTime: "وقت التحضير",
    generateNew: "توليد وصفة أخرى",
    generating: "الذكاء الاصطناعي يقوم بإعداد وصفتك...",
  }
};

export const t = (key: keyof typeof translations.EN, lang: 'EN' | 'AR' = 'EN') => {
  return translations[lang][key] || translations['EN'][key];
};
