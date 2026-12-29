export type MatchResult = "win" | "loss";

export const player = {
  name: "محسن",
  tag: "Mohsen#521",
  level: 47,
  xp: 7350,
  xpNext: 10000,
  rank: "الماس ۲",
  streak: 5,
};

export const stats = [
  { label: "نرخ برد", value: "۶۸٪", delta: "+۴٪", up: true },
  { label: "نسبت K/D", value: "۲٫۴۱", delta: "+۰٫۱۸", up: true },
  { label: "ساعت بازی", value: "۳۱۲", delta: "+۱۴", up: true },
  { label: "رتبه جهانی", value: "#۱٬۲۰۴", delta: "−۸۶", up: true },
];

export const week = [
  { day: "ش", hours: 2.5 },
  { day: "ی", hours: 1 },
  { day: "د", hours: 3.5 },
  { day: "س", hours: 2 },
  { day: "چ", hours: 4.5 },
  { day: "پ", hours: 6 },
  { day: "ج", hours: 5 },
];

export const matches: {
  id: number;
  game: string;
  mode: string;
  result: MatchResult;
  score: string;
  kda: string;
  when: string;
}[] = [
  { id: 1, game: "نئون استرایک", mode: "رقابتی", result: "win", score: "۱۳ - ۹", kda: "۲۴/۱۱/۶", when: "۲ ساعت پیش" },
  { id: 2, game: "نئون استرایک", mode: "رقابتی", result: "win", score: "۱۳ - ۷", kda: "۱۹/۸/۹", when: "۴ ساعت پیش" },
  { id: 3, game: "آسمان آهنین", mode: "بتل رویال", result: "loss", score: "رتبه ۱۲", kda: "۵/۱/۲", when: "دیروز" },
  { id: 4, game: "لیگ افسانه", mode: "رتبه‌بندی", result: "win", score: "۲ - ۱", kda: "۱۱/۳/۱۴", when: "دیروز" },
  { id: 5, game: "نئون استرایک", mode: "عادی", result: "loss", score: "۱۰ - ۱۳", kda: "۱۵/۱۶/۴", when: "۲ روز پیش" },
  { id: 6, game: "آسمان آهنین", mode: "بتل رویال", result: "win", score: "رتبه ۱", kda: "۹/۰/۳", when: "۳ روز پیش" },
];

export const achievements = [
  { title: "تک‌تیرانداز", desc: "۱۰۰ هدشات", progress: 100 },
  { title: "شکست‌ناپذیر", desc: "۱۰ برد پیاپی", progress: 50 },
  { title: "جان‌سخت", desc: "۵۰ بازی بدون مرگ", progress: 72 },
  { title: "کلکسیونر", desc: "۲۰۰ اسکین", progress: 34 },
];

export const leaderboard = [
  { pos: 1, name: "ShadowFox", points: "۹٬۸۴۰" },
  { pos: 2, name: "آرش‌کمانگیر", points: "۹٬۶۱۲" },
  { pos: 3, name: "Mohsen#521", points: "۹٬۴۰۵", me: true },
  { pos: 4, name: "NightOwl", points: "۹٬۲۲۰" },
  { pos: 5, name: "سپهر", points: "۸٬۹۷۴" },
];

export type ServerStatus = "online" | "offline" | "restarting";

export type GameServer = {
  id: string;
  name: string;
  game: string;
  region: string;
  ip: string;
  status: ServerStatus;
  players: number;
  maxPlayers: number;
  cpu: number;
  ram: number;
  ping: number;
};

export const initialServers: GameServer[] = [
  { id: "s1", name: "تهران رقابتی #۱", game: "Counter-Strike 2", region: "تهران", ip: "185.12.40.11:27015", status: "online", players: 18, maxPlayers: 20, cpu: 62, ram: 71, ping: 12 },
  { id: "s2", name: "سروایول ایران", game: "Minecraft", region: "تهران", ip: "185.12.40.12:25565", status: "online", players: 84, maxPlayers: 120, cpu: 48, ram: 83, ping: 14 },
  { id: "s3", name: "رول‌پلی پارس", game: "FiveM", region: "شیراز", ip: "185.12.41.20:30120", status: "online", players: 143, maxPlayers: 200, cpu: 77, ram: 64, ping: 21 },
  { id: "s4", name: "راست وایپ هفتگی", game: "Rust", region: "تبریز", ip: "185.12.42.7:28015", status: "offline", players: 0, maxPlayers: 150, cpu: 0, ram: 0, ping: 0 },
  { id: "s5", name: "دث‌مچ شبانه", game: "Counter-Strike 2", region: "مشهد", ip: "185.12.43.3:27015", status: "online", players: 9, maxPlayers: 16, cpu: 31, ram: 40, ping: 18 },
  { id: "s6", name: "ARK قبیله‌ها", game: "ARK", region: "تهران", ip: "185.12.40.30:7777", status: "offline", players: 0, maxPlayers: 70, cpu: 0, ram: 0, ping: 0 },
];

export type ShopCategory = "server" | "coin" | "account" | "gift" | "skin";

export const categories: { key: ShopCategory; label: string }[] = [
  { key: "server", label: "سرور بازی" },
  { key: "coin", label: "شارژ و جم" },
  { key: "account", label: "اکانت" },
  { key: "gift", label: "گیفت کارت" },
  { key: "skin", label: "اسکین" },
];

export type Product = {
  id: string;
  title: string;
  desc: string;
  category: ShopCategory;
  price: number;
  oldPrice?: number;
  badge?: string;
};

export const products: Product[] = [
  { id: "p1", title: "سرور ماینکرفت ۸ گیگ", desc: "تا ۱۰۰ بازیکن · پینگ زیر ۲۰ · ماهانه", category: "server", price: 890000, oldPrice: 1100000, badge: "پرفروش" },
  { id: "p2", title: "سرور CS2 بیست نفره", desc: "تیک‌ریت ۱۲۸ · ضد حمله · ماهانه", category: "server", price: 650000 },
  { id: "p3", title: "سرور FiveM حرفه‌ای", desc: "۲۰۰ اسلات · ۱۶ گیگ رم · ماهانه", category: "server", price: 2400000, badge: "جدید" },
  { id: "p4", title: "سرور Rust ۱۵۰ نفره", desc: "دیسک NVMe · بکاپ روزانه · ماهانه", category: "server", price: 1750000 },
  { id: "p5", title: "۱۰۰۰ ولورانت پوینت", desc: "تحویل فوری با آیدی بازی", category: "coin", price: 520000 },
  { id: "p6", title: "۲۴۰۰ سی‌پی کالاف", desc: "شارژ مستقیم روی اکانت", category: "coin", price: 1280000, oldPrice: 1400000 },
  { id: "p7", title: "۸۸۰ جم کلش", desc: "تحویل در کمتر از ۱۰ دقیقه", category: "coin", price: 430000 },
  { id: "p8", title: "اکانت ماینکرفت اورجینال", desc: "نسخه جاوا و بدراک · دسترسی کامل", category: "account", price: 1450000, badge: "پرفروش" },
  { id: "p9", title: "اکانت استیم سطح ۲۰", desc: "دارای CS2 پرایم", category: "account", price: 980000 },
  { id: "p10", title: "گیفت کارت استیم ۲۰ دلاری", desc: "ریجن آمریکا · کد دیجیتال", category: "gift", price: 1390000 },
  { id: "p11", title: "گیفت کارت پلی‌استیشن ۲۵ دلاری", desc: "ریجن آمریکا · کد دیجیتال", category: "gift", price: 1720000 },
  { id: "p12", title: "اسکین AK-47 نئون", desc: "Field-Tested · ترید فوری", category: "skin", price: 760000, oldPrice: 900000 },
  { id: "p13", title: "چاقوی کارامبیت", desc: "Minimal Wear · کمیاب", category: "skin", price: 14500000, badge: "ویژه" },
  { id: "p14", title: "پک اسکین فورتنایت", desc: "۵ اسکین فصل جدید", category: "skin", price: 610000 },
];

export const team = {
  name: "تیم پارس",
  members: [
    { name: "Mohsen#521", role: "کاپیتان", kd: "۲٫۴۱" },
    { name: "رضا", role: "اسنایپر", kd: "۱٫۹۸" },
    { name: "Kian_X", role: "ساپورت", kd: "۱٫۳۵" },
    { name: "سارا", role: "انتری", kd: "۲٫۱۰" },
    { name: "امیر", role: "ذخیره", kd: "۱٫۱۲" },
  ],
};

export const tournaments = [
  { id: "t1", title: "جام زمستانه CS2", date: "۱۵ دی", prize: 50000000, teams: 12, maxTeams: 16, game: "Counter-Strike 2" },
  { id: "t2", title: "لیگ ولورانت ایران", date: "۲۲ دی", prize: 120000000, teams: 28, maxTeams: 32, game: "Valorant" },
  { id: "t3", title: "بیلد بتل ماینکرفت", date: "۳ بهمن", prize: 15000000, teams: 6, maxTeams: 24, game: "Minecraft" },
];

export const friends = [
  { name: "رضا", status: "در حال بازی: نئون استرایک", online: true },
  { name: "Kian_X", status: "در لابی", online: true },
  { name: "سارا", status: "آنلاین", online: true },
  { name: "امیر", status: "آخرین بازدید: ۳ ساعت پیش", online: false },
];
