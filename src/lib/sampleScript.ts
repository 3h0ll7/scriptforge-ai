import type { Localized, Paper } from "@/lib/papers";

export interface SampleScene {
  start: number;
  end: number;
  paper: Paper;
  name: Localized;
  say: Localized;
  show: Localized;
  broll?: Localized;
}

export const sampleTitle: Localized = {
  en: "Your tea is missing one thing",
  ar: "شايك ينقصه شيء واحد",
};

/** The example Reel on the home page. Papers follow the real order of script revisions. */
export const sampleScenes: SampleScene[] = [
  {
    start: 0,
    end: 3,
    paper: "blue",
    name: { en: "Hook", ar: "الخطّاف" },
    say: { en: "Your tea is missing one thing. It's probably in your kitchen.", ar: "شايك ينقصه شيء واحد، وهو على الأغلب في مطبخك." },
    show: { en: "An empty tea glass, close up, turning slowly.", ar: "كوب شاي فارغ، لقطة قريبة، يدور ببطء." },
  },
  {
    start: 3,
    end: 10,
    paper: "pink",
    name: { en: "Intro", ar: "المقدمة" },
    say: { en: "In Iraq we brew it slow, dark, and never in a hurry.", ar: "في العراق نحضّره على مهل: داكنًا، وبلا استعجال." },
    show: { en: "The teapot warming on top of the kettle at sunset.", ar: "إبريق الشاي فوق غلاية الماء وقت الغروب." },
    broll: { en: "Palm trees through the kitchen window", ar: "نخيل يظهر من نافذة المطبخ" },
  },
  {
    start: 10,
    end: 18,
    paper: "yellow",
    name: { en: "Step one", ar: "الخطوة الأولى" },
    say: { en: "Boil the water. Add loose black tea. Now turn the heat right down.", ar: "اغلِ الماء. أضف الشاي الأسود. ثم اخفض النار إلى أدنى درجة." },
    show: { en: "From above, tea leaves scatter into the pot.", ar: "من الأعلى، تتناثر أوراق الشاي في الإبريق." },
  },
  {
    start: 18,
    end: 27,
    paper: "green",
    name: { en: "The secret", ar: "السر" },
    say: { en: "Here it is. Crack two cardamom pods and drop them in.", ar: "ها هو السر: اكسر حبّتَي هيل وألقِهما في الإبريق." },
    show: { en: "Extreme close-up as a pod splits open.", ar: "لقطة قريبة جدًا لحبة هيل وهي تنفتح." },
    broll: { en: "Seeds rolling across the counter", ar: "بذور تتدحرج على الطاولة" },
  },
  {
    start: 27,
    end: 36,
    paper: "goldenrod",
    name: { en: "Payoff", ar: "الذروة" },
    say: { en: "Ten minutes later, pour. Look at that color.", ar: "بعد عشر دقائق، صُبّ الشاي. انظر إلى هذا اللون." },
    show: { en: "The pour, lit from behind, in slow motion.", ar: "لحظة الصبّ، بإضاءة خلفية وحركة بطيئة." },
  },
  {
    start: 36,
    end: 40,
    paper: "salmon",
    name: { en: "The ask", ar: "الطلب" },
    say: { en: "Save this for tonight. Sugar, or no sugar? Tell me below.", ar: "احفظ المقطع لهذه الليلة. بسكّر أم بلا سكّر؟ أخبرني في التعليقات." },
    show: { en: "Two glasses. A sugar cube drops into one.", ar: "كوبان، ومكعب سكّر يسقط في أحدهما." },
  },
];
