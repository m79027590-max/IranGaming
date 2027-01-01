import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Copy,
  Crown,
  Flame,
  Gamepad2,
  Plus,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

type GameId = "minecraft" | "gtav" | "mta" | "cs2" | "cs16" | "cs";

const GAME_IDS: GameId[] = ["minecraft", "gtav", "mta", "cs2", "cs16", "cs"];

export const Route = createFileRoute("/my-servers")({
  validateSearch: (search: Record<string, unknown>): { game?: GameId } => {
    const raw = typeof search.game === "string" ? search.game : undefined;
    if (raw && GAME_IDS.includes(raw as GameId)) {
      return { game: raw as GameId };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "سرور ها | Iran Gaming" },
      {
        name: "description",
        content:
          "لیست گیم سرورهای ماینکرافت، جی تی ای وی آنلاین، MTA، سی اس 2، سی اس 1.6 و کانتر در Iran Gaming و خرید جایگاه ویژه برای ثبت سرور.",
      },
    ],
  }),
  component: ServersHubPage,
});

type GameCategory = {
  id: GameId;
  title: string;
  english: string;
  badge: string;
  image: string;
  gradient: string;
  border: string;
  glow: string;
  accent: string;
  address: string;
  players: number;
  serversCount: number;
  modes: string[];
};

type GameServer = {
  id: string;
  gameId: GameId;
  name: string;
  ip: string;
  mode: string;
  players: number;
  maxPlayers: number;
  ping: number;
  promoted?: "gold" | "silver";
  edition?: string;
};

type SlotPlan = {
  id: "standard" | "silver" | "gold";
  title: string;
  price: string;
  period: string;
  desc: string;
  highlight?: boolean;
  features: string[];
};

const GAMES: GameCategory[] = [
  {
    id: "minecraft",
    title: "ماینکرافت",
    english: "MINECRAFT",
    badge: "چندحالته",
    image: "/images/games/minecraft.webp",
    gradient: "from-emerald-950 via-emerald-900/90 to-[#0d1c16]",
    border: "border-emerald-400/50 hover:border-emerald-300",
    glow: "shadow-[0_10px_30px_rgba(16,185,129,0.25)]",
    accent: "text-emerald-300",
    address: "mc.irangaming.ir",
    players: 1240,
    serversCount: 18,
    modes: ["همه", "بدوارز", "سروایول", "اسکای‌بلاک", "جاوا", "بدراک"],
  },
  {
    id: "gtav",
    title: "جی تی ای وی آنلاین",
    english: "GTA V ONLINE",
    badge: "رول‌پلی",
    image: "/images/games/gtav.webp",
    gradient: "from-amber-950 via-orange-900/80 to-[#1f130d]",
    border: "border-amber-400/50 hover:border-amber-300",
    glow: "shadow-[0_10px_30px_rgba(245,158,11,0.25)]",
    accent: "text-amber-300",
    address: "gtav.irangaming.ir",
    players: 890,
    serversCount: 11,
    modes: ["همه", "Roleplay", "Free Roam", "مسابقه"],
  },
  {
    id: "mta",
    title: "MTA آنلاین",
    english: "MTA:SA",
    badge: "محبوب",
    image: "/images/games/mta.webp",
    gradient: "from-fuchsia-950 via-purple-900/85 to-[#170d24]",
    border: "border-fuchsia-400/50 hover:border-fuchsia-300",
    glow: "shadow-[0_10px_30px_rgba(217,70,239,0.25)]",
    accent: "text-fuchsia-300",
    address: "mta.irangaming.ir",
    players: 615,
    serversCount: 9,
    modes: ["همه", "RP", "دریفت", "DayZ"],
  },
  {
    id: "cs2",
    title: "سی اس 2",
    english: "COUNTER-STRIKE 2",
    badge: "رقابتی",
    image: "/images/games/cs2.webp",
    gradient: "from-orange-950 via-slate-900 to-[#121626]",
    border: "border-orange-400/50 hover:border-orange-300",
    glow: "shadow-[0_10px_30px_rgba(249,115,22,0.25)]",
    accent: "text-orange-300",
    address: "cs2.irangaming.ir",
    players: 540,
    serversCount: 12,
    modes: ["همه", "Competitive", "DM", "Retake"],
  },
  {
    id: "cs16",
    title: "سی اس 1.6",
    english: "COUNTER-STRIKE 1.6",
    badge: "کلاسیک",
    image: "/images/games/cs16.webp",
    gradient: "from-yellow-950 via-lime-950/70 to-[#14170d]",
    border: "border-yellow-400/50 hover:border-yellow-300",
    glow: "shadow-[0_10px_30px_rgba(250,204,21,0.22)]",
    accent: "text-yellow-300",
    address: "cs16.irangaming.ir",
    players: 310,
    serversCount: 8,
    modes: ["همه", "Public", "Dust2", "Zombie"],
  },
  {
    id: "cs",
    title: "کانتر",
    english: "COUNTER-STRIKE",
    badge: "موددار",
    image: "/images/games/cs.webp",
    gradient: "from-cyan-950 via-sky-950 to-[#0c1824]",
    border: "border-cyan-400/50 hover:border-cyan-300",
    glow: "shadow-[0_10px_30px_rgba(34,211,238,0.25)]",
    accent: "text-cyan-300",
    address: "cs.irangaming.ir",
    players: 225,
    serversCount: 6,
    modes: ["همه", "کلاسیک", "Surf", "JailBreak"],
  },
];

// سرورهای نمونه — بعداً با اتصال به بک‌اند، سرورهای ثبت‌شده توسط کاربران واقعی اینجا می‌آیند
const SAMPLE_SERVERS: GameServer[] = [
  {
    id: "s1",
    gameId: "minecraft",
    name: "IranCraft Bedwars Pro",
    ip: "play.irancraft.ir",
    mode: "بدوارز",
    edition: "جاوا",
    players: 312,
    maxPlayers: 500,
    ping: 28,
    promoted: "gold",
  },
  {
    id: "s2",
    gameId: "minecraft",
    name: "ParsSurvival Season 4",
    ip: "mc.parssurvival.ir",
    mode: "سروایول",
    edition: "جاوا / بدراک",
    players: 184,
    maxPlayers: 300,
    ping: 34,
    promoted: "silver",
  },
  {
    id: "s3",
    gameId: "minecraft",
    name: "Bedrock SkyBlock Hub",
    ip: "pe.iransky.ir:19132",
    mode: "اسکای‌بلاک",
    edition: "بدراک",
    players: 96,
    maxPlayers: 200,
    ping: 41,
  },
  {
    id: "s4",
    gameId: "gtav",
    name: "Tehran Life RP",
    ip: "connect rp.tehranlife.ir",
    mode: "Roleplay",
    players: 245,
    maxPlayers: 300,
    ping: 39,
    promoted: "gold",
  },
  {
    id: "s5",
    gameId: "gtav",
    name: "Iran FreeRoam & Drift",
    ip: "connect fr.irangaming.ir",
    mode: "Free Roam",
    players: 118,
    maxPlayers: 200,
    ping: 44,
  },
  {
    id: "s6",
    gameId: "mta",
    name: "Persia MTA Roleplay",
    ip: "mtasa://rp.persiamta.ir:22003",
    mode: "RP",
    players: 210,
    maxPlayers: 350,
    ping: 31,
    promoted: "gold",
  },
  {
    id: "s7",
    gameId: "mta",
    name: "Night Drift Club",
    ip: "mtasa://drift.irangaming.ir:22003",
    mode: "دریفت",
    players: 74,
    maxPlayers: 120,
    ping: 36,
  },
  {
    id: "s8",
    gameId: "cs2",
    name: "IranGaming CS2 Competitive",
    ip: "connect cs2.irangaming.ir:27015",
    mode: "Competitive",
    players: 18,
    maxPlayers: 20,
    ping: 22,
    promoted: "gold",
  },
  {
    id: "s9",
    gameId: "cs2",
    name: "AIM & DM Arena 128",
    ip: "connect dm.irangaming.ir:27016",
    mode: "DM",
    players: 21,
    maxPlayers: 24,
    ping: 24,
    promoted: "silver",
  },
  {
    id: "s10",
    gameId: "cs16",
    name: "OldSchool Dust2 Only",
    ip: "connect d2.irangaming.ir:27015",
    mode: "Dust2",
    players: 28,
    maxPlayers: 32,
    ping: 26,
    promoted: "silver",
  },
  {
    id: "s11",
    gameId: "cs16",
    name: "Iran Zombie Plague",
    ip: "connect zm.irangaming.ir:27018",
    mode: "Zombie",
    players: 19,
    maxPlayers: 32,
    ping: 29,
  },
  {
    id: "s12",
    gameId: "cs",
    name: "Classic Counter Public",
    ip: "connect pub.irangaming.ir:27015",
    mode: "کلاسیک",
    players: 22,
    maxPlayers: 32,
    ping: 27,
  },
];

const SLOT_PLANS: SlotPlan[] = [
  {
    id: "standard",
    title: "جایگاه عادی",
    price: "رایگان",
    period: "ثبت پایه",
    desc: "نمایش سرور در لیست معمولی بازی",
    features: ["نمایش نام، آی‌پی و مود", "دکمه‌ی کپی سریع آی‌پی", "قرارگیری بعد از سرورهای ویژه"],
  },
  {
    id: "silver",
    title: "جایگاه ویژه نقره‌ای",
    price: "۹۹,۰۰۰ تومان",
    period: "ماهانه",
    desc: "بالاتر از لیست عادی با برچسب ویژه",
    features: ["نمایش بالاتر از سرورهای عادی", "کادر نقره‌ای و نشان ویژه", "اولویت در فیلتر مودها"],
  },
  {
    id: "gold",
    title: "جایگاه طلایی پین‌شده",
    price: "۱۹۹,۰۰۰ تومان",
    period: "ماهانه",
    desc: "اولین جایگاه بازی با تاج طلایی",
    highlight: true,
    features: [
      "پین شدن در صدر لیست همان بازی",
      "کادر درخشان طلایی + نشان تاج",
      "بیشترین بازدید و کلیک بازیکنان",
    ],
  },
];

function GamePosterCard({
  game,
  onSelect,
}: {
  game: GameCategory;
  onSelect: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex flex-col text-right transition active:scale-[0.98]"
    >
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-2xl border bg-gradient-to-br transition ${game.gradient} ${game.border} ${game.glow}`}
      >
        {!imgFailed && (
          <img
            src={game.image}
            alt={game.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.14),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

        <div className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
          <Flame className={`size-3 ${game.accent}`} />
          <span>{game.badge}</span>
        </div>

        {imgFailed && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
            <Gamepad2 className="size-24 text-white" />
          </div>
        )}

        <div className="absolute inset-x-0 bottom-3 px-3 text-center">
          <div className="font-[Lalezar,sans-serif] text-2xl leading-none tracking-wide text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
            {game.english}
          </div>
        </div>
      </div>

      <div className="mt-2 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-black text-white">{game.title}</span>
          <span className="flex shrink-0 items-center gap-1 text-[11px] font-bold text-white/75 tabular-nums">
            <Users className="size-3.5 text-cyan-300" />
            {game.players.toLocaleString("en-US")}
          </span>
        </div>
        <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/55" dir="ltr">
          <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          <span className="truncate">{game.address}</span>
        </div>
      </div>
    </button>
  );
}

function ServersHubPage() {
  const { game: gameParam } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });

  const [activeMode, setActiveMode] = useState("همه");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [submitOpen, setSubmitOpen] = useState(false);

  // فرم ثبت سرور / خرید جایگاه
  const [plan, setPlan] = useState<SlotPlan["id"]>("gold");
  const [formGame, setFormGame] = useState<GameId>("minecraft");
  const [formName, setFormName] = useState("");
  const [formIp, setFormIp] = useState("");
  const [formMode, setFormMode] = useState("بدوارز");
  const [submitted, setSubmitted] = useState(false);

  const selectedGame = gameParam
    ? (GAMES.find((g) => g.id === gameParam) ?? null)
    : null;

  // هر بار که صفحه‌ی بازی عوض شود، فیلترها ریست و صفحه مستقیم به بالای محتوا می‌رود
  useEffect(() => {
    setActiveMode("همه");
    setSearch("");
    const mainEl = document.querySelector("main");
    if (mainEl) {
      const top = Math.max(0, mainEl.offsetTop - 78);
      window.scrollTo({ top, behavior: "auto" });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [gameParam]);

  const openGamePage = (id: GameId) => {
    navigate({ search: { game: id } });
  };

  const backToAllGames = () => {
    navigate({ search: {} });
  };

  const handleCopy = async (id: string, ip: string) => {
    try {
      await navigator.clipboard.writeText(ip);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const openSubmitFor = (id: GameId) => {
    setFormGame(id);
    setSubmitted(false);
    setSubmitOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formIp.trim()) return;
    setSubmitted(true);
  };

  const filteredServers = selectedGame
    ? SAMPLE_SERVERS.filter((s) => {
        if (s.gameId !== selectedGame.id) return false;
        if (activeMode !== "همه" && s.mode !== activeMode) return false;
        if (search.trim()) {
          const q = search.trim().toLowerCase();
          return (
            s.name.toLowerCase().includes(q) ||
            s.ip.toLowerCase().includes(q) ||
            s.mode.toLowerCase().includes(q)
          );
        }
        return true;
      }).sort((a, b) => {
        const rank = { gold: 0, silver: 1, none: 2 };
        return rank[a.promoted ?? "none"] - rank[b.promoted ?? "none"];
      })
    : [];

  return (
    <div className="space-y-6 pb-8">
      {/* صفحه‌ی اختصاصی بازی انتخاب‌شده */}
      {selectedGame ? (
        <>
          <section
            className={`relative overflow-hidden rounded-3xl border bg-gradient-to-br p-5 shadow-[0_14px_40px_rgba(0,0,0,0.45)] ${selectedGame.gradient} ${selectedGame.border}`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_55%)]" />

            <div className="relative space-y-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={backToAllGames}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/40 px-3.5 py-2 text-xs font-bold text-white backdrop-blur transition hover:bg-black/60 active:scale-95"
                >
                  <ArrowRight className="size-4" />
                  <span>برگشت به همه‌ی بازی‌ها</span>
                </button>

                <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[10px] font-bold text-white">
                  <Flame className={`size-3 ${selectedGame.accent}`} />
                  {selectedGame.badge}
                </span>
              </div>

              <div>
                <div className="font-[Lalezar,sans-serif] text-xs tracking-widest text-white/60">
                  {selectedGame.english}
                </div>
                <h1 className="mt-1 font-[Lalezar,sans-serif] text-3xl text-white sm:text-4xl">
                  سرورهای {selectedGame.title}
                </h1>
                <p className="mt-1 text-xs text-white/75">
                  {selectedGame.serversCount} سرور فعال •{" "}
                  {selectedGame.players.toLocaleString("en-US")} بازیکن آنلاین (نمونه)
                </p>
              </div>

              <button
                type="button"
                onClick={() => openSubmitFor(selectedGame.id)}
                className="inline-flex items-center gap-2 rounded-2xl border border-amber-300/40 bg-gradient-to-l from-amber-500 via-orange-500 to-fuchsia-600 px-4 py-2.5 text-xs font-black text-white shadow-[0_0_20px_rgba(245,158,11,0.3)] transition active:scale-95"
              >
                <Crown className="size-4" />
                <span>خرید جایگاه و ثبت سرور {selectedGame.title}</span>
              </button>
            </div>
          </section>

          {/* مودها، جست‌وجو و لیست سرورهای همین بازی */}
          <section className="rounded-3xl border border-white/10 bg-[#131022]/90 p-4 shadow-[0_12px_36px_rgba(0,0,0,0.4)]">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {selectedGame.modes.map((mode) => {
                const active = activeMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setActiveMode(mode)}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-cyan-300/60 bg-cyan-400/20 text-cyan-200"
                        : "border-white/10 bg-white/[0.04] text-white/65 hover:text-white"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            <div className="relative mt-3">
              <Search className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`جست‌وجوی نام یا آی‌پی در ${selectedGame.title}...`}
                className="w-full rounded-2xl border border-white/10 bg-[#0d0b18] py-2.5 pl-4 pr-10 text-xs text-white placeholder:text-white/40 focus:border-cyan-400/50 focus:outline-none"
              />
            </div>

            <div className="mt-4 space-y-2.5">
              {filteredServers.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-8 text-center text-xs text-white/55">
                  سروری با این فیلتر پیدا نشد. می‌توانی اولین سرور این بخش را ثبت کنی!
                </div>
              ) : (
                filteredServers.map((srv) => {
                  const isGold = srv.promoted === "gold";
                  const isSilver = srv.promoted === "silver";
                  return (
                    <div
                      key={srv.id}
                      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3 transition ${
                        isGold
                          ? "border-amber-400/60 bg-gradient-to-l from-amber-500/15 via-[#181326] to-[#131022] shadow-[0_0_24px_rgba(245,158,11,0.16)]"
                          : isSilver
                            ? "border-slate-300/40 bg-gradient-to-l from-slate-400/10 via-[#151226] to-[#131022]"
                            : "border-white/10 bg-[#0e0c18]/80"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="truncate text-sm font-black text-white">
                            {srv.name}
                          </span>
                          {isGold && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 ring-1 ring-amber-400/40">
                              <Crown className="size-3" />
                              جایگاه طلایی
                            </span>
                          )}
                          {isSilver && (
                            <span className="rounded-full bg-slate-300/15 px-2 py-0.5 text-[10px] font-bold text-slate-200 ring-1 ring-slate-300/30">
                              ویژه
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/60">
                          <span className="rounded-md bg-white/[0.06] px-2 py-0.5 font-bold text-cyan-200">
                            {srv.mode}
                          </span>
                          {srv.edition && (
                            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-bold text-emerald-200">
                              {srv.edition}
                            </span>
                          )}
                          <span className="flex items-center gap-1 tabular-nums">
                            <Users className="size-3.5 text-cyan-300" />
                            {srv.players}/{srv.maxPlayers}
                          </span>
                          <span className="flex items-center gap-1 text-emerald-300 tabular-nums">
                            <Wifi className="size-3.5" />
                            {srv.ping}ms
                          </span>
                        </div>

                        <div className="mt-1.5 text-left font-mono text-[11px] text-white/75" dir="ltr">
                          {srv.ip}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(srv.id, srv.ip)}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition active:scale-95 ${
                          copiedId === srv.id
                            ? "bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40"
                            : "bg-violet-600/25 text-white ring-1 ring-violet-400/35 hover:bg-violet-600/40"
                        }`}
                      >
                        {copiedId === srv.id ? (
                          <>
                            <Check className="size-3.5" />
                            <span>کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" />
                            <span>کپی آی‌پی</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </>
      ) : (
        /* صفحه‌ی اصلی انتخاب بازی‌ها */
        <>
          <section className="relative overflow-hidden rounded-3xl border border-violet-400/25 bg-gradient-to-b from-[#1a1333] via-[#120e22] to-[#0e0c18] px-4 py-6 text-center shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
            <div className="pointer-events-none absolute -top-20 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-violet-600/25 blur-3xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-bold text-cyan-200">
                <Sparkles className="size-3.5" />
                <span>گیم سرورهای آنلاین ایران</span>
              </div>

              <h1 className="mt-3 font-[Lalezar,sans-serif] text-3xl tracking-wide text-white sm:text-4xl">
                گیم سرور های Iran Gaming
              </h1>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/70">
                بازی مورد علاقه‌ات را انتخاب کن تا صفحه‌ی سرورهاش باز شود، یا جایگاه
                اختصاصی بخر و سرورت را صدر لیست بگذار.
              </p>

              <button
                type="button"
                onClick={() => openSubmitFor("minecraft")}
                className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-amber-300/40 bg-gradient-to-l from-amber-500 via-orange-500 to-fuchsia-600 px-5 py-3 text-sm font-black text-white shadow-[0_0_24px_rgba(245,158,11,0.35)] transition active:scale-95"
              >
                <Plus className="size-4" />
                <span>خرید جایگاه و ثبت سرور</span>
              </button>
            </div>
          </section>

          <section>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:gap-5">
              {GAMES.map((game) => (
                <GamePosterCard
                  key={game.id}
                  game={game}
                  onSelect={() => openGamePage(game.id)}
                />
              ))}
            </div>
          </section>
        </>
      )}

      {/* بنر معرفی پلن‌های خرید جایگاه */}
      <section className="rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#1f162e] via-[#131022] to-[#1a1518] p-4">
        <div className="flex items-center gap-2 text-amber-300">
          <Server className="size-5" />
          <h2 className="text-base font-black text-white">
            جایگاه اختصاصی بخر، سرورت را اول لیست بگذار
          </h2>
        </div>
        <p className="mt-1 text-xs text-white/65">
          صاحبان سرور می‌توانند برای بیشتر دیده شدن، جایگاه نقره‌ای یا طلایی ماهانه تهیه کنند.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {SLOT_PLANS.map((p) => (
            <div
              key={p.id}
              className={`rounded-2xl border p-3.5 ${
                p.highlight
                  ? "border-amber-400/60 bg-amber-500/10"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-black text-white">{p.title}</span>
                {p.highlight && (
                  <span className="rounded-full bg-amber-400/25 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                    پیشنهادی
                  </span>
                )}
              </div>
              <div className="mt-1.5 text-lg font-black text-cyan-300">
                {p.price}{" "}
                <span className="text-[11px] font-medium text-white/55">/ {p.period}</span>
              </div>
              <p className="mt-1 text-[11px] text-white/65">{p.desc}</p>
              <ul className="mt-2.5 space-y-1 text-[11px] text-white/75">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 shrink-0 text-emerald-300" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setPlan(p.id);
                  openSubmitFor(selectedGame?.id ?? "minecraft");
                }}
                className={`mt-3 w-full rounded-xl py-2 text-xs font-extrabold transition active:scale-95 ${
                  p.highlight
                    ? "bg-gradient-to-l from-amber-500 to-orange-500 text-white"
                    : "border border-white/15 bg-white/[0.06] text-white hover:bg-white/10"
                }`}
              >
                انتخاب این جایگاه
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* مودال ثبت سرور و خرید جایگاه */}
      {submitOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-2 backdrop-blur-sm sm:items-center">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-violet-400/35 bg-[#141026] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Crown className="size-5 text-amber-300" />
                <h3 className="text-base font-black text-white">خرید جایگاه و ثبت سرور</h3>
              </div>
              <button
                type="button"
                aria-label="بستن"
                onClick={() => setSubmitOpen(false)}
                className="flex size-8 items-center justify-center rounded-xl bg-white/10 text-white/80 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40">
                  <Check className="size-7" />
                </div>
                <h4 className="mt-3 text-base font-black text-white">
                  پیش‌درخواست ثبت سرور آماده شد
                </h4>
                <p className="mt-2 text-xs leading-6 text-white/70">
                  سرور <strong className="text-cyan-200">{formName}</strong> با پلن{" "}
                  <strong className="text-amber-200">
                    {SLOT_PLANS.find((p) => p.id === plan)?.title}
                  </strong>{" "}
                  در حالت پیش‌نمایش ثبت شد. پرداخت آنلاین واقعی و انتشار خودکار در لیست بعد از
                  اتصال درگاه پرداخت فعال می‌شود.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitOpen(false)}
                  className="mt-4 w-full rounded-2xl bg-violet-600 py-2.5 text-sm font-bold text-white"
                >
                  بستن
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-white/80">
                    انتخاب بازی
                  </label>
                  <select
                    value={formGame}
                    onChange={(e) => setFormGame(e.target.value as GameId)}
                    className="w-full rounded-xl border border-white/15 bg-[#0d0b18] px-3 py-2.5 text-xs text-white focus:border-cyan-400/60 focus:outline-none"
                  >
                    {GAMES.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.title}
                      </option>
                    ))}
                  </select>
                </div>

                {formGame === "minecraft" && (
                  <div>
                    <label className="mb-1 block text-xs font-bold text-white/80">
                      حالت سرور ماینکرافت
                    </label>
                    <select
                      value={formMode}
                      onChange={(e) => setFormMode(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0d0b18] px-3 py-2.5 text-xs text-white focus:border-cyan-400/60 focus:outline-none"
                    >
                      <option>بدوارز</option>
                      <option>سروایول</option>
                      <option>اسکای‌بلاک</option>
                      <option>جاوا</option>
                      <option>بدراک</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs font-bold text-white/80">
                    نام سرور
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="مثلاً: IranCraft Bedwars"
                    className="w-full rounded-xl border border-white/15 bg-[#0d0b18] px-3 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-white/80">
                    آی‌پی یا آدرس اتصال
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={formIp}
                    onChange={(e) => setFormIp(e.target.value)}
                    placeholder="play.example.ir"
                    className="w-full rounded-xl border border-white/15 bg-[#0d0b18] px-3 py-2.5 text-left font-mono text-xs text-white placeholder:text-white/35 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-white/80">
                    انتخاب جایگاه
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {SLOT_PLANS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPlan(p.id)}
                        className={`rounded-xl border px-2 py-2 text-center text-[11px] font-bold transition ${
                          plan === p.id
                            ? "border-amber-400 bg-amber-500/20 text-amber-200"
                            : "border-white/10 bg-white/[0.03] text-white/65"
                        }`}
                      >
                        <div>{p.title.replace("جایگاه ", "")}</div>
                        <div className="mt-0.5 text-[10px] opacity-80">{p.price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <p className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[10px] leading-5 text-white/60">
                  در حال حاضر این فرم به‌صورت پیش‌نمایش است؛ پرداخت واقعی و ذخیره‌سازی سرور
                  بعد از فعال شدن درگاه پرداخت اضافه می‌شود.
                </p>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-l from-amber-500 via-orange-500 to-fuchsia-600 py-3 text-sm font-black text-white shadow-[0_0_20px_rgba(245,158,11,0.3)] transition active:scale-95"
                >
                  ثبت پیش‌درخواست جایگاه
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
