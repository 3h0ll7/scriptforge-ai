import type { ScriptInput } from "@/components/ScriptForm";
import type { Localized } from "@/lib/papers";

export interface IdeaTemplate {
  id: string;
  title: Localized;
  /** Short text set large on the poster. */
  headline: Localized;
  audience: Localized;
  values: Pick<ScriptInput, "platform" | "targetDuration" | "tone">;
}

export const ideaTemplates: IdeaTemplate[] = [
  {
    id: "morning-habits",
    headline: { en: "5 habits", ar: "5 عادات" },
    title: { en: "5 morning habits that changed my life", ar: "5 عادات صباحية غيّرت حياتي" },
    audience: { en: "Young professionals building routines", ar: "موظفون شباب يبنون روتيناً يومياً" },
    values: { platform: "youtube", targetDuration: "5min", tone: "motivational" },
  },
  {
    id: "ai-tools",
    headline: { en: "10 hours", ar: "10 ساعات" },
    title: { en: "3 AI tools that save me 10 hours a week", ar: "3 أدوات ذكاء اصطناعي توفر لي 10 ساعات أسبوعياً" },
    audience: { en: "Freelancers and creators", ar: "المستقلون وصنّاع المحتوى" },
    values: { platform: "tiktok", targetDuration: "60s", tone: "entertaining" },
  },
  {
    id: "nurse-shift",
    headline: { en: "Night shift", ar: "الشفت الليلي" },
    title: { en: "A night shift nurse's survival kit", ar: "عدة البقاء لممرض الشفت الليلي" },
    audience: { en: "Nursing students and new nurses", ar: "طلاب التمريض والممرضون الجدد" },
    values: { platform: "reels", targetDuration: "30s", tone: "casual" },
  },
  {
    id: "budget",
    headline: { en: "50/30/20", ar: "50/30/20" },
    title: { en: "The 50/30/20 budget explained simply", ar: "شرح ميزانية 50/30/20 ببساطة" },
    audience: { en: "Students with their first income", ar: "طلاب لديهم أول دخل" },
    values: { platform: "youtube", targetDuration: "3min", tone: "educational" },
  },
  {
    id: "startup",
    headline: { en: "7-day test", ar: "اختبار 7 أيام" },
    title: { en: "How I validated my SaaS idea in 7 days", ar: "كيف اختبرت فكرة مشروعي SaaS في 7 أيام" },
    audience: { en: "Indie hackers and founders", ar: "روّاد الأعمال والمؤسسون" },
    values: { platform: "youtube", targetDuration: "10min", tone: "dramatic" },
  },
  {
    id: "home-workout",
    headline: { en: "10 minutes", ar: "10 دقائق" },
    title: { en: "A 10-minute workout with zero equipment", ar: "تمرين 10 دقائق بدون أي معدات" },
    audience: { en: "Busy people who train at home", ar: "المشغولون الذين يتمرنون في المنزل" },
    values: { platform: "tiktok", targetDuration: "60s", tone: "motivational" },
  },
  {
    id: "study",
    headline: { en: "Study less", ar: "ادرس أقل" },
    title: { en: "Active recall: study less, remember more", ar: "الاسترجاع النشط: ادرس أقل وتذكّر أكثر" },
    audience: { en: "University students before exams", ar: "طلاب الجامعة قبل الامتحانات" },
    values: { platform: "course", targetDuration: "15min+", tone: "educational" },
  },
  {
    id: "travel",
    headline: { en: "Hidden gems", ar: "أماكن مخفية" },
    title: { en: "Hidden gems most tourists miss", ar: "أماكن مخفية يفوتها أغلب السيّاح" },
    audience: { en: "Budget travelers", ar: "المسافرون بميزانية محدودة" },
    values: { platform: "reels", targetDuration: "60s", tone: "entertaining" },
  },
  {
    id: "launch",
    headline: { en: "Launch day", ar: "يوم الإطلاق" },
    title: { en: "Launch day: what we learned shipping v1", ar: "يوم الإطلاق: ما تعلمناه من الإصدار الأول" },
    audience: { en: "Product teams and early customers", ar: "فرق المنتجات والعملاء الأوائل" },
    values: { platform: "webinar", targetDuration: "15min+", tone: "casual" },
  },
  {
    id: "photo",
    headline: { en: "Pro shots", ar: "لقطات احترافية" },
    title: { en: "Phone photography tricks pros use", ar: "حيل تصوير بالهاتف يستخدمها المحترفون" },
    audience: { en: "Beginner content creators", ar: "صنّاع المحتوى المبتدئون" },
    values: { platform: "tiktok", targetDuration: "30s", tone: "educational" },
  },
  {
    id: "reading",
    headline: { en: "One book", ar: "كتاب واحد" },
    title: { en: "One book that rewired how I think", ar: "كتاب واحد غيّر طريقة تفكيري" },
    audience: { en: "Self-improvement readers", ar: "قرّاء تطوير الذات" },
    values: { platform: "youtube", targetDuration: "5min", tone: "dramatic" },
  },
  {
    id: "exam-course",
    headline: { en: "Module 4", ar: "الوحدة 4" },
    title: { en: "Exam prep module: mastering priority questions", ar: "وحدة تحضير: إتقان أسئلة الأولويات" },
    audience: { en: "Students preparing for licensing exams", ar: "طلاب يستعدون لامتحانات الترخيص" },
    values: { platform: "course", targetDuration: "10min", tone: "educational" },
  },
];
