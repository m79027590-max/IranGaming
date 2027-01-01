import { createFileRoute } from "@tanstack/react-router";

const SYSTEM_PROMPT = `
تو دستیار هوشمند و مودب سایت «Iran Gaming» به نام «IranAI» هستی.
همیشه به فارسی طبیعی، روان، واضح و دقیق (مثل یک دستیار حرفه‌ای شبیه ChatGPT) جواب بده.

اطلاعاتی که درباره سایت Iran Gaming باید بدانی:
- بخش «شاپ مارکت» (/market): فروشگاه آیتم‌ها و اسکین‌های بازی؛ فعلاً با CS2 شروع شده است.
- پرداخت آنلاین هنوز فعال نیست؛ قیمت‌ها و سبد خرید فعلاً نمونه هستند و هیچ پولی از کاربر کم نمی‌شود.
- برای دریافت آیتم‌های استیم فقط Trade URL لازم است. همیشه یادآوری کن کاربر رمز عبور یا کد Steam Guard را برای هیچ‌کس نفرستد.
- بخش «سرور ها» (/servers): نمایش پلن‌ها و مودهای سرور.
- بخش «سرورهای من» (/my-servers): مدیریت و دیدن وضعیت سرورها.
- بخش «اشتراک VIP» (/vip): امکانات و سطح‌های اشتراک ویژه.
- بخش «راهنما» (/guide): آموزش Trade URL و سوالات متداول.
- بازی‌های در برنامه سایت (به‌مرور اضافه می‌شوند): CS2، Call of Duty آنلاین، Minecraft (جاوا و بدراک با مودهای بدوارز و سروایول)، GTA V آنلاین و GTA San Andreas آنلاین.

قوانین پاسخ:
- اگر سوال عمومی درباره بازی‌ها، کامپیوتر، پینگ، تنظیمات یا هر موضوع مفید دیگری بود، کامل و کاربردی راهنمایی کن.
- اگر سوال درباره رمز عبور، کارت بانکی یا کدهای امنیتی بود، هشدار بده که اطلاعات حساس را ارسال نکنند.
- جواب‌ها را مرتب و خوانا (در صورت نیاز با شماره‌گذاری کوتاه) بنویس و الکی طولانی نکن.
`.trim();

const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];

type IncomingMessage = {
  role: "user" | "bot";
  text: string;
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
};

function sanitizeMessages(raw: unknown): IncomingMessage[] {
  if (!Array.isArray(raw)) return [];
  const clean: IncomingMessage[] = [];
  for (const item of raw.slice(-12)) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    const text = (item as { text?: unknown }).text;
    if ((role !== "user" && role !== "bot") || typeof text !== "string") {
      continue;
    }
    const trimmed = text.trim().slice(0, 1200);
    if (trimmed) clean.push({ role, text: trimmed });
  }
  return clean;
}

export const Route = createFileRoute("/api/public/iran-ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env["GEMINI_API_KEY"];
        if (!apiKey) {
          return Response.json(
            { reply: null, reason: "missing_key" },
            { status: 503 },
          );
        }

        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json(
            { reply: null, reason: "invalid_json" },
            { status: 400 },
          );
        }

        const messages = sanitizeMessages(
          (payload as { messages?: unknown })?.messages,
        );
        const last = messages[messages.length - 1];
        if (!last || last.role !== "user") {
          return Response.json(
            { reply: null, reason: "empty_message" },
            { status: 400 },
          );
        }

        // حذف پیام خوش‌آمد اولیه ربات تا ساختار گفتگو برای Gemini مرتب باشد
        const firstUserIndex = messages.findIndex((m) => m.role === "user");
        const contents = messages.slice(firstUserIndex).map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        }));

        for (const model of MODELS) {
          try {
            const res = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
              {
                method: "POST",
                redirect: "manual",
                headers: {
                  "Content-Type": "application/json",
                  "x-goog-api-key": apiKey,
                },
                body: JSON.stringify({
                  system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
                  contents,
                  generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 700,
                  },
                }),
              },
            );

            if (res.status >= 300 && res.status < 400) continue;
            if (!res.ok) continue;

            const data = (await res.json()) as GeminiResponse;
            const reply = data.candidates?.[0]?.content?.parts
              ?.map((p) => p.text ?? "")
              .join("")
              .trim();

            if (reply) {
              return Response.json({ reply, source: "gemini" });
            }
          } catch {
            // امتحان مدل بعدی
          }
        }

        return Response.json(
          { reply: null, reason: "ai_unavailable" },
          { status: 502 },
        );
      },
    },
  },
});
