# Nurita Web 🌿

وب‌سایت پلتفرم **نوریتا** — مشاوره تغذیه و رژیم‌درمانی. خواهانِ همین ریپو، نسخه‌ی وب در کنار [ربات تلگرام نوریتا](https://github.com/abogsz/nurita).

## معماری در یک نگاه

```
src/
├── app/                    # Next.js App Router — هر مسیر یک پوشه
│   ├── page.tsx            # لندینگ برند
│   ├── calculator/         # ماشین‌حساب درشت‌مغذی (نسخه‌ی وب منطق ربات)
│   ├── services/           # خدمات پلتفرم
│   └── about/              # داستان و اصول برند
├── components/
│   ├── layout/             # Header (با سوییچ زبان) و Footer
│   ├── home/               # Hero، گام‌ها، ویژگی‌ها، شبکه‌ها
│   └── calculator/         # فرم چندمرحله‌ای + کارت گزارش با سوییچ هدف
├── config/
│   ├── site.ts             # هویت برند و همه‌ی لینک‌ها (شبکه‌ها، ربات، ایمیل)
│   ├── activity.ts         # سطوح فعالیت — mirror ربات (utils/activity.py)
│   └── goals.ts            # اهداف انرژی (کاهش/تثبیت/افزایش)
├── lib/
│   ├── nutrition.ts        # موتور محاسبات — mirror ربات (utils/calculations.py)
│   └── i18n.tsx            # LocaleProvider فارسی/انگلیسی + RTL/LTR
└── messages/
    ├── fa.ts               # دیکشنری فارسی (پیش‌فرض) — مرجع شکل دیکشنری
    └── en.ts               # دیکشنری انگلیسی — باید همان شکل fa را داشته باشد
```

### نکات کلیدی برای توسعه‌دهنده‌ی بعدی (خودت!)

- **منطق محاسبات فقط در `src/lib/nutrition.ts` است.** فرمول‌ها ۱:۱ با `utils/calculations.py` ربات هم‌خوان‌اند؛ اگر فرمولی را عوض می‌کنی، در هر دو جا عوضش کن تا عدد سایت و ربات یکی بماند.
- **هیچ متن UI داخل کامپوننت‌ها نوشته نشده.** همه‌چیز در `messages/` است؛ برای هر متن تازه اول به `fa.ts` اضافه کن و بعد `en.ts` را با همان شکل پر کن — تایپ‌سیف است و اگر جا بماند، build خطا می‌دهد.
- **همه‌ی لینک‌ها در `src/config/site.ts`** هستند (فعلاً با TODO). با خرید دامنه و ساخت ربات/کانال فقط همین فایل را به‌روز کن.
- رنگ‌ها به‌صورت توکن در `globals.css` (`@theme`) تعریف شده‌اند: `forest-*` (سبز طبیعی)، `cream-*` (کرم)، `amber-accent`. از رنگ خام استفاده نکن.

## شروع کار

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build production
npm run typecheck  # بررسی تایپ‌ها
```

## مستندات بیشتر

- [docs/ROADMAP.md](docs/ROADMAP.md) — نقشه‌راه تبدیل نوریتا به پلتفرم جامع
- [docs/BOT_PLAN.md](docs/BOT_PLAN.md) — پلن توسعه‌ی ربات تلگرام
- [docs/CONTENT_PLAN.md](docs/CONTENT_PLAN.md) — پلن محتوای تلگرام/اینستاگرام/یوتیوب
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — دیپلوی و تنظیم دامنه

## Disclaimer

خروجی ماشین‌حساب، برآورد علمی است و جایگزین مشاوره‌ی متخصص تغذیه یا پزشک نیست.
