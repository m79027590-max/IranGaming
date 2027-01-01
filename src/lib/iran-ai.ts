import { faqs, tradeSteps } from "./market-data";

export type AiLink = "/market" | "/servers" | "/my-servers" | "/vip" | "/guide";

export type AiTopic = {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  to?: AiLink;
  toLabel?: string;
};

export function normalizeFa(text: string): string {
  return text
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u200c\u200f\u200e]/g, " ")
    .replace(/[؟?!.,،؛:«»()"'-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const tradeUrlAnswer = tradeSteps
  .map((s) => `${s.step}. ${s.title}: ${s.desc}`)
  .join("\n");

export const aiTopics: AiTopic[] = [
  {
    id: "buy",
    question: "چطور از شاپ مارکت خرید کنم؟",
    keywords: ["خرید", "بخرم", "بخر", "آیتم", "اسکین", "شاپ", "مارکت", "بازار", "سبد", "skin", "market"],
    answer:
      "وارد «شاپ مارکت» شو، آیتم را با جست‌وجو یا فیلتر پیدا کن و «افزودن به سبد» را بزن. قیمت، تخفیف و وضعیت ارسال روی هر کارت نوشته شده است.",
    to: "/market",
    toLabel: "رفتن به شاپ مارکت",
  },
  {
    id: "sell",
    question: "می‌توانم آیتم‌هایم را بفروشم؟",
    keywords: ["فروش", "بفروشم", "فروختن", "بفروش", "sell"],
    answer:
      "بخش فروش آیتم در شاپ مارکت آماده است و به‌محض اتصال پرداخت واقعی و ربات ترید فعال می‌شود.",
    to: "/market",
    toLabel: "دیدن شاپ مارکت",
  },
  {
    id: "trade-url",
    question: "Trade URL را از کجا بگیرم؟",
    keywords: ["trade", "url", "ترید", "لینک", "استیم", "steam", "inventory"],
    answer: `برای دریافت آیتم فقط Trade URL لازم است:\n${tradeUrlAnswer}\nرمز عبور یا کد Steam Guard را برای هیچ‌کس نفرست.`,
    to: "/guide",
    toLabel: "آموزش کامل",
  },
  {
    id: "payment",
    question: "پرداخت چطور انجام می‌شود؟",
    keywords: ["پرداخت", "درگاه", "پول", "کارت", "واریز", "هزینه", "قیمت", "تومان"],
    answer:
      "پرداخت آنلاین هنوز فعال نشده است؛ قیمت‌ها و سبد خرید فعلاً نمونه هستند و مبلغی از شما کم نمی‌شود.",
  },
  {
    id: "servers",
    question: "سرورها را چطور ببینم یا تهیه کنم؟",
    keywords: ["سرور", "سرورها", "server", "آیپی", "ip", "ریستارت", "روشن", "خاموش", "پینگ"],
    answer:
      "در بخش «سرور ها» پلن‌ها و مودها را می‌بینی و در «سرورهای من» وضعیت سرورها و دسترسی سریع نمایش داده می‌شود.",
    to: "/servers",
    toLabel: "رفتن به سرور ها",
  },
  {
    id: "vip",
    question: "اشتراک VIP چه امکاناتی دارد؟",
    keywords: ["vip", "وی آی پی", "وی‌آی‌پی", "اشتراک", "لول", "رنک"],
    answer:
      "در صفحه‌ی اشتراک VIP می‌توانی سرور و لول مورد نظرت را انتخاب کنی و امکانات هر سطح را ببینی.",
    to: "/vip",
    toLabel: "مشاهده اشتراک VIP",
  },
  {
    id: "games",
    question: "چه بازی‌هایی پشتیبانی می‌شود؟",
    keywords: ["بازی", "ماینکرفت", "ماینکرافت", "minecraft", "کالاف", "cod", "gta", "جی تی ای", "cs2", "کانتر", "بدوارز", "سروایول", "بدراک", "جاوا"],
    answer:
      "الان شاپ مارکت با آیتم‌های CS2 شروع شده است. کالاف دیوتی، ماینکرافت (جاوا و بدراک با مودهایی مثل بدوارز و سروایول)، GTA V آنلاین و GTA San Andreas آنلاین در برنامه هستند و به‌مرور اضافه می‌شوند.",
  },
  ...faqs.map((f, i): AiTopic => ({
    id: `faq-${i}`,
    question: f.q,
    keywords: normalizeFa(f.q)
      .split(" ")
      .filter((w) => w.length > 3),
    answer: f.a,
    to: "/guide",
    toLabel: "سوالات متداول",
  })),
];

export const aiStarters = aiTopics.slice(0, 6);

export function findAiTopic(message: string): AiTopic | null {
  const text = ` ${normalizeFa(message)} `;
  let best: AiTopic | null = null;
  let bestScore = 0;
  for (const topic of aiTopics) {
    let score = 0;
    for (const keyword of topic.keywords) {
      if (text.includes(normalizeFa(keyword))) score += 1;
    }
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  return best;
}

export const aiFallback =
  "جواب این سوال را هنوز بلد نیستم. یکی از سوال‌های آماده‌ی پایین را امتحان کن یا درباره‌ی شاپ مارکت، سرورها، VIP یا Trade URL بپرس.";
