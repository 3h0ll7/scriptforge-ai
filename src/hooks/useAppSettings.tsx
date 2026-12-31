import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "light" | "dark";
type Language = "en" | "ar";

interface AppSettings {
  theme: Theme;
  language: Language;
  setTheme: (t: Theme) => void;
  setLanguage: (l: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  "nav_label": { en: "Main", ar: "الرئيسية" },
  "nav_example": { en: "See one", ar: "شاهد مثالًا" },
  "nav_ideas": { en: "Ideas", ar: "أفكار" },
  "nav_write": { en: "Write a script", ar: "اكتب سكربت" },
  "theme": { en: "Time of day", ar: "وقت المشهد" },
  "light": { en: "Day", ar: "نهار" },
  "dark": { en: "Night", ar: "ليل" },
  "app_language": { en: "Language", ar: "اللغة" },
  "skip": { en: "Skip to the brief", ar: "انتقل إلى نموذج الكتابة" },

  // Hero
  "hero_title": { en: "Write me a video about", ar: "اكتب لي فيديو عن" },
  "hero_sub": {
    en: "You get a timed script you can film today. Free, no sign-up, in English or Arabic.",
    ar: "ستحصل على سكربت موقّت يمكنك تصويره اليوم. مجانًا، بلا تسجيل، بالعربية أو الإنجليزية.",
  },
  "hero_platform": { en: "Where will it play?", ar: "أين سيُعرض؟" },
  "write_script": { en: "Write the script", ar: "اكتب السكربت" },
  "more_details": { en: "Add more detail first", ar: "أضف تفاصيل أولًا" },
  "slug_day": { en: "EXT. YOUR IDEA - DAY", ar: "خارجي. فكرتك - نهار" },
  "slug_night": { en: "EXT. YOUR IDEA - NIGHT", ar: "خارجي. فكرتك - ليل" },
  "beat_hook": { en: "Hook", ar: "الخطّاف" },
  "beat_hook_note": { en: "Stops the scroll in three seconds.", ar: "يوقف التمرير في ثلاث ثوانٍ." },
  "beat_points": { en: "Points", ar: "النقاط" },
  "beat_points_note": { en: "What to say, what to show, B-roll.", ar: "ماذا تقول وماذا تعرض ولقطات إضافية." },
  "beat_cta": { en: "The ask", ar: "الطلب" },
  "beat_cta_note": { en: "One clear thing for viewers to do.", ar: "فعل واحد واضح يقوم به المشاهد." },

  // Example film
  "film_title": { en: "Watch a script become a video", ar: "شاهد السكربت يتحول إلى فيديو" },
  "film_sub": {
    en: "This is an example: a 40-second Reel about Iraqi tea. Scroll to play it.",
    ar: "هذا مثال: مقطع Reels مدته 40 ثانية عن الشاي العراقي. مرّر الصفحة لتشغيله.",
  },
  "you_show": { en: "You show", ar: "تعرض" },
  "you_say": { en: "You say", ar: "تقول" },
  "b_roll": { en: "B-roll", ar: "لقطات إضافية" },
  "film_timeline": { en: "Example timeline", ar: "الخط الزمني للمثال" },

  // Ideas
  "ideas_title": { en: "No idea yet? Take one of these.", ar: "لا فكرة لديك بعد؟ خذ واحدة من هذه." },
  "ideas_sub": { en: "Each frame has the shape of the platform it is made for. Pick one and the brief fills itself in.", ar: "لكل إطار شكل المنصة التي صُمّم لها. اختر واحدًا وسيُملأ النموذج تلقائيًا." },
  "own_idea": { en: "Your idea", ar: "فكرتك أنت" },
  "own_idea_cta": { en: "Write it yourself", ar: "اكتبها بنفسك" },
  "filter_by_platform": { en: "Filter by platform", ar: "التصفية حسب المنصة" },
  "all": { en: "All", ar: "الكل" },

  // Brief
  "brief_title": { en: "The brief", ar: "الموجز" },
  "brief_write": { en: "Write a", ar: "اكتب سكربت مدته" },
  "brief_script_for": { en: "script for", ar: "ومخصّص لـ" },
  "brief_in": { en: "in", ar: "باللغة" },
  "brief_about": { en: "about", ar: "عن" },
  "brief_tone_pre": { en: "", ar: "بأسلوب" },
  "platform": { en: "Platform", ar: "المنصة" },
  "duration": { en: "Length", ar: "المدة" },
  "tone": { en: "Tone", ar: "الأسلوب" },
  "language": { en: "Script language", ar: "لغة السكربت" },
  "topic": { en: "What is the video about?", ar: "عمّ يتحدث الفيديو؟" },
  "topic_placeholder": { en: "how Iraqi tea is made", ar: "طريقة تحضير الشاي العراقي" },
  "target_audience": { en: "Who is it for?", ar: "لمن هذا الفيديو؟" },
  "audience_placeholder": { en: "People who drink tea every day", ar: "أشخاص يشربون الشاي كل يوم" },
  "key_message": { en: "What should they remember?", ar: "ما الذي يجب أن يتذكروه؟" },
  "key_message_placeholder": { en: "Cardamom changes everything", ar: "الهيل يغيّر كل شيء" },
  "attachments": { en: "Add source material", ar: "أضف مصادر" },
  "attachments_help": { en: "A link, your notes or a picture. The script will draw on them.", ar: "رابط أو ملاحظات أو صورة، وسيستند السكربت إليها." },
  "video_link": { en: "Video link", ar: "رابط فيديو" },
  "source_text": { en: "Article, notes or transcript", ar: "مقال أو ملاحظات أو تفريغ نصي" },
  "upload_image": { en: "Add a picture", ar: "أضف صورة" },
  "attached_image": { en: "Your picture", ar: "صورتك" },
  "remove": { en: "Remove", ar: "إزالة" },
  "image_too_large": { en: "That picture is over 5 megabytes. Choose a smaller one.", ar: "حجم الصورة أكبر من 5 ميغابايت. اختر صورة أصغر." },
  "generating_script": { en: "Writing your script", ar: "نكتب سكربتك الآن" },
  "generating_note": { en: "Stay on this page. It opens here as soon as it is done.", ar: "ابقَ في هذه الصفحة، وسيظهر السكربت هنا فور اكتماله." },
  "generation_failed": { en: "The script did not come through", ar: "لم يكتمل السكربت" },
  "error_busy": { en: "Too many people are writing at once. Wait a minute, then try again. Your brief is still here.", ar: "عدد كبير يكتب في الوقت نفسه. انتظر دقيقة ثم حاول مجددًا. ما كتبته محفوظ هنا." },
  "error_generic": { en: "Something broke on our side or the connection dropped. Your brief is still here, so try again.", ar: "حدث خلل لدينا أو انقطع الاتصال. ما كتبته محفوظ هنا، فحاول مجددًا." },
  "try_again_script": { en: "Try again", ar: "حاول مرة أخرى" },

  // Script
  "title_options": { en: "Pick your title", ar: "اختر العنوان" },
  "hook": { en: "Hook", ar: "الخطّاف" },
  "first_seconds": { en: "Say this first", ar: "ابدأ بهذه الجملة" },
  "full_script": { en: "Script", ar: "السكربت" },
  "time": { en: "Time", ar: "الوقت" },
  "words": { en: "words", ar: "كلمة" },
  "call_to_action": { en: "End with this", ar: "اختم بهذا" },
  "seo_tags": { en: "Tags", ar: "الوسوم" },
  "retention_strategy": { en: "Why people will keep watching", ar: "لماذا سيواصل الناس المشاهدة" },
  "copy_script": { en: "Copy script", ar: "انسخ السكربت" },
  "copy_tags": { en: "Copy tags", ar: "انسخ الوسوم" },
  "copied": { en: "Copied", ar: "تم النسخ" },
  "copy": { en: "Copy", ar: "انسخ" },
  "copy_failed": { en: "Your browser blocked copying. Select the text and copy it by hand.", ar: "منع المتصفح النسخ. حدّد النص وانسخه يدويًا." },
  "download_script": { en: "Download", ar: "تنزيل" },

  // Teleprompter
  "prompter_open": { en: "Open teleprompter", ar: "افتح الملقّن" },
  "prompter": { en: "Teleprompter", ar: "الملقّن" },
  "prompter_help": { en: "Space plays and pauses. Escape closes.", ar: "مفتاح المسافة للتشغيل والإيقاف، وEscape للإغلاق." },
  "play": { en: "Play", ar: "تشغيل" },
  "pause": { en: "Pause", ar: "إيقاف" },
  "speed": { en: "Speed", ar: "السرعة" },
  "text_size": { en: "Text size", ar: "حجم النص" },
  "mirror": { en: "Mirror", ar: "عكس" },
  "close": { en: "Close", ar: "إغلاق" },

  // Video prompt
  "video_prompt_builder": { en: "Turn it into a prompt for a video generator", ar: "حوّله إلى برومبت لمولّد فيديو" },
  "video_prompt_builder_help": { en: "Edit the hook or the script if you like. You get one detailed, shot-by-shot prompt to paste into your video tool.", ar: "عدّل الخطّاف أو السكربت إن أردت. ستحصل على برومبت مفصّل لقطة بلقطة تلصقه في أداة الفيديو." },
  "hook_for_video": { en: "Hook", ar: "الخطّاف" },
  "script_for_video": { en: "Script", ar: "السكربت" },
  "build_detailed_prompt": { en: "Build the video prompt", ar: "أنشئ برومبت الفيديو" },
  "building_detailed_prompt": { en: "Building the prompt", ar: "ننشئ البرومبت الآن" },
  "detailed_video_prompt": { en: "Your video prompt", ar: "برومبت الفيديو" },

  // Close
  "final_title": { en: "Your first page is still blank.", ar: "صفحتك الأولى ما زالت بيضاء." },
  "final_cta": { en: "Write the first line", ar: "اكتب السطر الأول" },
  "developed_by": { en: "Developed by", ar: "تطوير" },
  "author": { en: "Hassan Salman", ar: "حسن سلمان" },

  // Not found
  "lost_title": { en: "This page was cut from the script.", ar: "حُذفت هذه الصفحة من السكربت." },
  "lost_cta": { en: "Back to ScriptForge", ar: "العودة إلى ScriptForge" },

  // Accounts and plans (screens not routed at the moment)
  "pricing": { en: "Pricing", ar: "الأسعار" },
  "sign_in": { en: "Sign In", ar: "تسجيل الدخول" },
  "sign_out": { en: "Sign Out", ar: "تسجيل الخروج" },
  "settings": { en: "Settings", ar: "الإعدادات" },
  "pro_plan": { en: "Pro Plan", ar: "الخطة الاحترافية" },
  "free_plan": { en: "Free Plan", ar: "الخطة المجانية" },
  "home": { en: "Home", ar: "الرئيسية" },

  // Settings
  "account": { en: "Account", ar: "الحساب" },
  "email": { en: "Email", ar: "البريد الإلكتروني" },
  "name": { en: "Name", ar: "الاسم" },
  "subscription": { en: "Subscription", ar: "الاشتراك" },
  "active_until": { en: "Active until", ar: "نشط حتى" },
  "scripts_generated": { en: "scripts generated this month", ar: "نصوص تم إنشاؤها هذا الشهر" },
  "upgrade_to_pro": { en: "Upgrade to Pro", ar: "الترقية إلى Pro" },
  "script_history": { en: "Script History", ar: "سجل النصوص" },
  "no_scripts": { en: "No scripts generated yet.", ar: "لم يتم إنشاء أي نصوص بعد." },
  "preferences": { en: "Preferences", ar: "التفضيلات" },
  "english": { en: "English", ar: "English" },
  "arabic": { en: "العربية", ar: "العربية" },

  // Pricing
  "choose_plan": { en: "Choose Your Plan", ar: "اختر خطتك" },
  "monthly": { en: "Monthly", ar: "شهري" },
  "yearly": { en: "Yearly", ar: "سنوي" },
  "free": { en: "Free", ar: "مجاني" },
  "pro": { en: "Pro", ar: "احترافي" },
  "per_month": { en: "/month", ar: "/شهر" },
  "per_year": { en: "/year", ar: "/سنة" },
  "current_plan": { en: "Current Plan", ar: "الخطة الحالية" },
  "get_started": { en: "Get Started", ar: "ابدأ الآن" },

  // Auth
  "create_account": { en: "Create Account", ar: "إنشاء حساب" },
  "sign_in_account": { en: "Sign in to your account", ar: "سجّل دخولك" },
  "password": { en: "Password", ar: "كلمة المرور" },
  "no_account": { en: "Don't have an account?", ar: "ليس لديك حساب؟" },
  "have_account": { en: "Already have an account?", ar: "لديك حساب بالفعل؟" },
  "sign_up": { en: "Sign Up", ar: "إنشاء حساب" },

  // Usage
  "scripts_left": { en: "left", ar: "متبقي" },
  "unlimited": { en: "Unlimited", ar: "غير محدود" },

  // Pricing page
  "simple_pricing": { en: "Simple Pricing", ar: "أسعار بسيطة" },
  "pricing_subtitle": { en: "Start free, upgrade when you need more power.", ar: "ابدأ مجانًا، وقم بالترقية عندما تحتاج المزيد." },
  "save": { en: "Save", ar: "وفّر" },
  "start_free": { en: "Start Free", ar: "ابدأ مجانًا" },
  "most_popular": { en: "Most Popular", ar: "الأكثر شيوعًا" },
  "best_value": { en: "Best Value", ar: "أفضل قيمة" },
  "upgrade_to_pro_btn": { en: "Upgrade to Pro", ar: "الترقية إلى Pro" },
  "loading": { en: "Loading...", ar: "جارٍ التحميل..." },
  "mastercard_visa": { en: "Mastercard & Visa", ar: "Mastercard و Visa" },
  "faq_title": { en: "Frequently Asked Questions", ar: "الأسئلة الشائعة" },
  "just": { en: "Just", ar: "فقط" },
  "mo": { en: "/mo", ar: "/شهر" },
  "yr": { en: "/yr", ar: "/سنة" },

  // Plan features - Free
  "feat_5_scripts": { en: "5 scripts per month", ar: "5 نصوص شهريًا" },
  "feat_yt_tt_reels": { en: "YouTube, TikTok, Reels", ar: "YouTube و TikTok و Reels" },
  "feat_basic_hooks": { en: "Basic hooks and CTAs", ar: "خطافات ودعوات عمل أساسية" },
  "feat_3_titles": { en: "3 title suggestions", ar: "3 اقتراحات للعنوان" },
  "feat_course_webinar": { en: "Course & Webinar platforms", ar: "منصات الدورات والندوات" },
  "feat_multi_lang": { en: "Multi-language support", ar: "دعم متعدد اللغات" },
  "feat_export": { en: "Export as PDF/JSON", ar: "تصدير كـ PDF/JSON" },
  "feat_retention": { en: "Retention strategy analysis", ar: "تحليل استراتيجية الاحتفاظ" },

  // Plan features - Pro
  "feat_unlimited": { en: "Unlimited scripts", ar: "نصوص غير محدودة" },
  "feat_all_platforms": { en: "All platforms including Course & Webinar", ar: "جميع المنصات بما فيها الدورات والندوات" },
  "feat_advanced_hooks": { en: "Advanced hook types", ar: "أنواع خطافات متقدمة" },
  "feat_broll": { en: "B-roll & visual direction", ar: "B-roll وتوجيه بصري" },
  "feat_seo": { en: "SEO tags & descriptions", ar: "وسوم SEO والأوصاف" },
  "feat_en_ar": { en: "English + Arabic support", ar: "دعم الإنجليزية + العربية" },

  // FAQ
  "faq_cancel_q": { en: "Can I cancel anytime?", ar: "هل يمكنني الإلغاء في أي وقت؟" },
  "faq_cancel_a": { en: "Yes, cancel anytime from your account settings.", ar: "نعم، يمكنك الإلغاء في أي وقت من إعدادات حسابك." },
  "faq_payment_q": { en: "What payment methods do you accept?", ar: "ما طرق الدفع المقبولة؟" },
  "faq_payment_a": { en: "Mastercard, Visa, and all major credit/debit cards worldwide.", ar: "Mastercard و Visa وجميع بطاقات الائتمان/الخصم الرئيسية حول العالم." },
  "faq_billing_q": { en: "When does my billing cycle reset?", ar: "متى تتم إعادة تعيين دورة الفوترة؟" },
  "faq_billing_a": { en: "Your free script count resets on the 1st of each month.", ar: "يتم إعادة تعيين عدد النصوص المجانية في الأول من كل شهر." },
  "faq_downgrade_q": { en: "Do I lose my scripts if I downgrade?", ar: "هل أفقد نصوصي إذا خفّضت الخطة؟" },
  "faq_downgrade_a": { en: "No, all your previously generated scripts remain in your history.", ar: "لا، جميع النصوص التي أنشأتها سابقًا تبقى في سجلك." },

  // Auth page
  "welcome_back": { en: "Welcome Back", ar: "مرحبًا بعودتك" },
  "join_scriptforge": { en: "Join ScriptForge AI today", ar: "انضم إلى ScriptForge AI اليوم" },
  "sign_in_continue": { en: "Sign in to continue generating scripts", ar: "سجّل الدخول لمتابعة إنشاء النصوص" },
  "continue_google": { en: "Continue with Google", ar: "المتابعة مع Google" },
  "or": { en: "or", ar: "أو" },
  "full_name": { en: "Full name", ar: "الاسم الكامل" },
  "email_address": { en: "Email address", ar: "البريد الإلكتروني" },
  "please_wait": { en: "Please wait...", ar: "يرجى الانتظار..." },
  "back_to_home": { en: "Back to home", ar: "العودة للرئيسية" },
  "check_email": { en: "Check your email to verify your account!", ar: "تحقق من بريدك الإلكتروني لتأكيد حسابك!" },
  "welcome_back_toast": { en: "Welcome back!", ar: "مرحبًا بعودتك!" },
  "forgot_password": { en: "Forgot password?", ar: "نسيت كلمة المرور؟" },
  "reset_password": { en: "Reset password", ar: "إعادة تعيين كلمة المرور" },
  "send_reset_link": { en: "Send reset link", ar: "إرسال رابط الاستعادة" },
  "reset_link_sent": { en: "Password reset link sent to your email.", ar: "تم إرسال رابط استعادة كلمة المرور إلى بريدك." },
  "new_password": { en: "New password", ar: "كلمة المرور الجديدة" },
  "update_password": { en: "Update password", ar: "تحديث كلمة المرور" },
  "password_updated": { en: "Password updated successfully!", ar: "تم تحديث كلمة المرور بنجاح!" },
  "sign_in_to_generate": { en: "Sign in to generate scripts", ar: "سجّل الدخول لإنشاء النصوص" },

  // Payment Success
  "pro_member": { en: "You are now a Pro member! 🎉", ar: "أنت الآن عضو Pro! 🎉" },
  "enjoy_unlimited": { en: "Enjoy unlimited script generation, all platforms, and advanced features.", ar: "استمتع بإنشاء نصوص غير محدودة وجميع المنصات والميزات المتقدمة." },
  "start_creating": { en: "Start Creating Scripts", ar: "ابدأ بإنشاء النصوص" },

  // Payment Cancel
  "payment_cancelled": { en: "Payment Cancelled", ar: "تم إلغاء الدفع" },
  "no_worries": { en: "No worries! You can upgrade anytime.", ar: "لا تقلق! يمكنك الترقية في أي وقت." },
  "try_again": { en: "Try Again", ar: "حاول مرة أخرى" },
  "continue_free": { en: "Continue with Free", ar: "المتابعة بالخطة المجانية" },

  "build_video_from_script_instruction": { en: "Create a detailed, scene-by-scene video generation prompt from this hook and script.", ar: "أنشئ برومبت فيديو تفصيلياً مشهداً بمشهد اعتماداً على هذا الهوك والسكربت." },

  // PaywallModal
  "paywall_title": { en: "You've used all 5 free scripts this month", ar: "لقد استخدمت جميع النصوص المجانية الـ 5 هذا الشهر" },
  "paywall_subtitle": { en: "Upgrade to Pro for unlimited scripts, all platforms, and advanced features", ar: "قم بالترقية إلى Pro للحصول على نصوص غير محدودة وجميع المنصات والميزات المتقدمة" },
  "paywall_feat_1": { en: "Unlimited script generation", ar: "إنشاء نصوص غير محدود" },
  "paywall_feat_2": { en: "All platforms (YouTube, TikTok, Reels, Course, Webinar)", ar: "جميع المنصات (YouTube, TikTok, Reels, الدورات, الندوات)" },
  "paywall_feat_3": { en: "Multi-language (English + Arabic)", ar: "متعدد اللغات (إنجليزي + عربي)" },
  "paywall_feat_4": { en: "Export as PDF/JSON", ar: "تصدير كـ PDF/JSON" },
  "paywall_upgrade_btn": { en: "Upgrade to Pro — $3/month", ar: "الترقية إلى Pro — $3/شهر" },
  "maybe_later": { en: "Maybe Later", ar: "ربما لاحقًا" },
  "join_creators": { en: "Join 500+ creators already using Pro", ar: "انضم لأكثر من 500 صانع محتوى يستخدمون Pro" },
  "or_yearly": { en: "or", ar: "أو" },
  "save_yearly": { en: "(save 33%)", ar: "(وفّر 33%)" },
};

/** Storage can be missing or blocked; the page must still open. */
const remembered = <T extends string>(key: string, allowed: readonly T[]): T | null => {
  try {
    const value = localStorage.getItem(key) as T | null;
    return value && allowed.includes(value) ? value : null;
  } catch {
    return null;
  }
};
const remember = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Not remembered this time.
  }
};

/** Arabic for visitors whose browser asks for it first, English otherwise. */
const preferredLanguage = (): Language => (navigator.language?.toLowerCase().startsWith("ar") ? "ar" : "en");

const AppSettingsContext = createContext<AppSettings | null>(null);

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => remembered("sf-theme", ["light", "dark"] as const) ?? "light");
  const [language, setLanguageState] = useState<Language>(() => remembered("sf-language", ["en", "ar"] as const) ?? preferredLanguage());

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    remember("sf-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
    remember("sf-language", language);
  }, [language]);

  const setTheme = (t: Theme) => setThemeState(t);
  const setLanguage = (l: Language) => setLanguageState(l);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <AppSettingsContext.Provider value={{ theme, language, setTheme, setLanguage, t }}>
      {children}
    </AppSettingsContext.Provider>
  );
}

export function useAppSettings() {
  const ctx = useContext(AppSettingsContext);
  if (!ctx) throw new Error("useAppSettings must be used within AppSettingsProvider");
  return ctx;
}
