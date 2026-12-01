# Deployment — Nurita Web

## ۱. پیش‌نیازها

- Node.js 18.18+ (پیشنهادی: LTS 20)
- یک حساب Vercel (ساده‌ترین مسیر برای Next.js) یا هر هاست Node با پشتیبانی از `next start`

## ۲. قبل از دیپلوی — چک‌لیست محتوایی

این مقادیر هنوز placeholder هستند و باید قبل از انتشار واقعی در `src/config/site.ts` ست شوند:

| فیلد | توضیح |
| --- | --- |
| `site.url` | دامنه‌ی نهایی، مثلاً `https://nurita.ir` |
| `site.bot.url` و `site.bot.username` | یوزرنیم ربات تلگرام بعد از تثبیت |
| `site.socials.*` | لینک کانال تلگرام، پیج اینستاگرام و کانال یوتیوب |
| `site.contact.email` | ایمیل عمومی پلتفرم |

همچنین متادیتای سئو (`title`/`description` در `src/app/layout.tsx`) بعد از تثبیت دامنه بازبینی شود و فایل `src/app/sitemap.ts` (تسک فاز ۱ نقشه‌راه) اضافه شود.

## ۳. مسیر پیشنهادی: Vercel

```bash
cd nurita-web
npm install
npm run build          # مطمئن شو build لوکال سبز است
```

سپس ریپو را به GitHub push کن و در Vercel «Import Project» بزن:

- **Framework Preset:** Next.js (خودکار تشخیص داده می‌شود)
- **Build Command:** `next build` (پیش‌فرض)
- **متغیر محیطی:** فعلاً نیازی نیست؛ در فاز ۲ (`NEXT_PUBLIC_API_URL` برای پنل کاربر) اضافه می‌شود

### اتصال دامنه

1. در Vercel: Settings → Domains → دامنه را اضافه کن.
2. رکوردهای DNS را مطابق راهنمای Vercel تنظیم کن (`A` یا `CNAME`).
3. SSL خودکار فعال می‌شود.

### جایگزین‌ها

- **VPS + PM2:** `npm run build && pm2 start "npm run start" --name nurita-web` و nginx به‌عنوان reverse proxy روی پورت 3000.
- **Docker:** در فاز ۲ فایل `Dockerfile` اضافه خواهد شد (تسک ROADMAP فاز ۱).

## ۴. دیپلوی ربات (ریپوی abogsz/nurita)

ربات مستقل از وب اجرا می‌شود:

```bash
pip install -r requirements.txt
cp .env.example .env    # BOT_TOKEN و CHANNEL_ID را پر کن
python main.py
```

برای اجرای پایدار روی VPS از systemd یا `pm2` با interpreter پایتون استفاده کن. در فاز ۳ نقشه‌راه، ربات و وب از یک پایگاه‌داده مشترک استفاده خواهند کرد و این بخش به‌روزرسانی می‌شود.

## ۵. بعد از انتشار

- PageSpeed موبایل و دسکتاپ را چک کن (هدف: LCP زیر 2.5s).
- Search Console را با دامنه ثبت کن و sitemap را معرفی کن.
- لینک‌های `site.socials` را یک‌بار کلیک-تست کن.
