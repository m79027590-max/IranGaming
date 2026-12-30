export type SkinCategory = "knife" | "glove" | "rifle" | "pistol" | "sniper" | "case" | "sticker" | "agent";
export type Wear = "FN" | "MW" | "FT" | "WW" | "BS";
export type Rarity = "mil-spec" | "restricted" | "classified" | "covert" | "extraordinary";

export type MarketItem = {
  id: string;
  name: string;        // نام انگلیسی اسکین
  faName: string;      // نام فارسی یا توضیح کوتاه
  weapon: string;      // مثلاً AK-47 یا Karambit
  category: SkinCategory;
  wear?: Wear | undefined;
  float?: number | undefined;      // بین 0.00 تا 1.00
  rarity: Rarity;
  statTrak?: boolean;
  instantDelivery: boolean;
  tradeLockDays: number; // 0 یعنی قابل ترید فوری
  price: number;       // تومان
  oldPrice?: number | undefined;   // تومان (برای نمایش درصد تخفیف)
  stock: number;
  imageUrl?: string | undefined;   // لینک تصویر اختصاصی آیتم
};

export type OrderStatus = "pending" | "sending" | "completed" | "cancelled";

export type MarketOrder = {
  id: string;
  customer: string;
  tradeUrl: string;
  items: { itemId: string; title: string; qty: number; price: number }[];
  total: number;
  status: OrderStatus;
  createdAt: string;
};

export const skinCategories: { key: SkinCategory; label: string }[] = [
  { key: "knife", label: "چاقو" },
  { key: "glove", label: "دستکش" },
  { key: "rifle", label: "رایفل" },
  { key: "pistol", label: "پیستول" },
  { key: "sniper", label: "اسنایپ" },
  { key: "case", label: "کیس" },
  { key: "sticker", label: "استیکر" },
  { key: "agent", label: "ایجنت" },
];

export const wears: { key: Wear; label: string }[] = [
  { key: "FN", label: "Factory New (FN)" },
  { key: "MW", label: "Minimal Wear (MW)" },
  { key: "FT", label: "Field-Tested (FT)" },
  { key: "WW", label: "Well-Worn (WW)" },
  { key: "BS", label: "Battle-Scarred (BS)" },
];

export const rarityMeta: Record<Rarity, { label: string; className: string }> = {
  "mil-spec": { label: "Mil-Spec", className: "bg-chart-3/20 text-chart-3" },
  restricted: { label: "Restricted", className: "bg-secondary text-foreground" },
  classified: { label: "Classified", className: "bg-magenta/20 text-magenta" },
  covert: { label: "Covert", className: "bg-destructive/20 text-destructive" },
  extraordinary: { label: "Extraordinary", className: "bg-gold/20 text-gold" },
};

export const orderStatusMeta: Record<OrderStatus, { label: string; className: string }> = {
  pending: { label: "در انتظار", className: "bg-gold/15 text-gold" },
  sending: { label: "در حال ارسال", className: "bg-chart-3/15 text-chart-3" },
  completed: { label: "تکمیل‌شده", className: "bg-primary/15 text-primary" },
  cancelled: { label: "لغو شده", className: "bg-destructive/15 text-destructive" },
};

export const initialMarketItems: MarketItem[] = [
  {
    id: "m1",
    name: "Redline",
    faName: "اک‌اچ ۴۷ ردلاین",
    weapon: "AK-47",
    category: "rifle",
    wear: "FT",
    float: 0.2145,
    rarity: "classified",
    instantDelivery: true,
    tradeLockDays: 0,
    price: 2450000,
    oldPrice: 2890000,
    stock: 4,
  },
  {
    id: "m2",
    name: "Asiimov",
    faName: "ای‌دبلیو‌پی آسیموف",
    weapon: "AWP",
    category: "sniper",
    wear: "FT",
    float: 0.2681,
    rarity: "covert",
    statTrak: true,
    instantDelivery: true,
    tradeLockDays: 0,
    price: 16800000,
    oldPrice: 18500000,
    stock: 1,
  },
  {
    id: "m3",
    name: "Karambit | Doppler",
    faName: "چاقوی کارامبیت داپلر",
    weapon: "Karambit",
    category: "knife",
    wear: "FN",
    float: 0.0182,
    rarity: "extraordinary",
    instantDelivery: false,
    tradeLockDays: 5,
    price: 82000000,
    stock: 1,
  },
  {
    id: "m4",
    name: "Printstream",
    faName: "دزرت ایگل پرینت‌استریم",
    weapon: "Desert Eagle",
    category: "pistol",
    wear: "MW",
    float: 0.0942,
    rarity: "covert",
    instantDelivery: true,
    tradeLockDays: 0,
    price: 4950000,
    oldPrice: 5400000,
    stock: 3,
  },
  {
    id: "m5",
    name: "Sport Gloves | Vice",
    faName: "دستکش اسپرت وایس",
    weapon: "Sport Gloves",
    category: "glove",
    wear: "FT",
    float: 0.3412,
    rarity: "extraordinary",
    instantDelivery: false,
    tradeLockDays: 3,
    price: 94000000,
    stock: 1,
  },
  {
    id: "m6",
    name: "Kilowatt Case",
    faName: "کیس کیلووات",
    weapon: "Case",
    category: "case",
    rarity: "mil-spec",
    instantDelivery: true,
    tradeLockDays: 0,
    price: 98000,
    oldPrice: 120000,
    stock: 50,
  },
  {
    id: "m7",
    name: "Holo Sticker | Katowice",
    faName: "استیکر هولو",
    weapon: "Sticker",
    category: "sticker",
    rarity: "restricted",
    instantDelivery: true,
    tradeLockDays: 0,
    price: 620000,
    stock: 8,
  },
  {
    id: "m8",
    name: "Sir Bloody Darryl",
    faName: "ایجنت دریل",
    weapon: "Agent",
    category: "agent",
    rarity: "classified",
    instantDelivery: true,
    tradeLockDays: 0,
    price: 3850000,
    oldPrice: 4300000,
    stock: 2,
  },
];

export const tradeSteps = [
  {
    step: 1,
    title: "ورود به حساب استیم",
    desc: "وارد حساب استیم خود شوید و بخش Inventory و Trade Offers را باز کنید.",
  },
  {
    step: 2,
    title: "عمومی کردن موجودی",
    desc: "در تنظیمات حریم خصوصی استیم، وضعیت Inventory را روی Public قرار دهید.",
  },
  {
    step: 3,
    title: "کپی کردن Trade URL",
    desc: "از صفحه Who can send me Trade Offers، نشانی Trade URL خود را کپی کنید.",
  },
  {
    step: 4,
    title: "ثبت سفارش و دریافت آیتم",
    desc: "لینک ترید را در سبد خرید ثبت کنید تا پیشنهاد ترید برای شما ارسال شود.",
  },
];

export const faqs = [
  {
    q: "ارسال آنی یعنی چه؟",
    a: "آیتم‌هایی که قفل ترید ندارند (۰ روز) و برچسب «ارسال آنی» دارند بلافاصله پس از ثبت سفارش آماده ارسال هستند.",
  },
  {
    q: "چرا بعضی آیتم‌ها قفل ترید دارند؟",
    a: "طبق قوانین استیم، آیتم‌های جدیداً تریدشده تا ۷ روز قفل ترید دارند. زمان باقی‌مانده روی هر کارت نوشته می‌شود.",
  },
  {
    q: "اگر Trade URL اشتباه باشد چه می‌شود؟",
    a: "پیشنهاد ترید ارسال نمی‌شود و از طریق پنل مدیریت می‌توانید لینک را اصلاح و سفارش را دوباره پیگیری کنید.",
  },
];

export function discountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
