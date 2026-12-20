# موقع الشيخ أبو جاسم الرفحاوي

صفحة هبوط عربية كاملة بـ **Next.js 15 + Tailwind CSS v4**، متجاوبة مع الجوال، تدعم RTL وSEO العربي بالكامل.

---

## 🚀 البدء السريع

```bash
# تثبيت الحزم (مرة واحدة فقط)
npm install

# تشغيل بيئة التطوير
npm run dev
# الموقع يعمل على http://localhost:3000

# بناء الإنتاج
npm run build
npm start
```

---

## ⚙️ تعبئة `src/site-config.ts`

**هذا الملف هو المصدر الوحيد لجميع بيانات التواصل والمحتوى.** لا تحتاج لتعديل أي ملف آخر لتغيير بيانات الاتصال أو الروابط.

### الحقول المطلوبة

| الحقل | الوصف | مثال |
|-------|-------|------|
| `phone` | رقم الهاتف مع رمز الدولة | `"+966500000000"` |
| `whatsapp` | رقم واتساب مع رمز الدولة | `"+966500000000"` |
| `city` | المدينة | `"المدينة المنورة"` |
| `address` | العنوان الكامل | `"المدينة المنورة، المملكة العربية السعودية"` |
| `siteUrl` | رابط الموقع الكامل (بدون / في النهاية) | `"https://your-domain.com"` |

### الروابط الاجتماعية

```ts
social: {
  instagram: "https://instagram.com/YOUR_USERNAME",
  twitter:   "https://x.com/YOUR_USERNAME",
  youtube:   "https://youtube.com/@YOUR_CHANNEL",
  tiktok:    "https://tiktok.com/@YOUR_USERNAME",
  telegram:  "https://t.me/YOUR_USERNAME",
},
```

> **ملاحظة:** إذا تركت الرابط كما هو (بدون مستخدم حقيقي) فلن يظهر الأيقونة في الفوتر تلقائياً.

---

## 🖼️ الصور المطلوبة

ضعها في مجلد `public/`:

| الملف | المقاس | الوصف |
|-------|--------|-------|
| `og-image.jpg` | 1200×630 px | صورة Open Graph (تظهر عند المشاركة) |
| `logo.png` | 200×200 px | شعار الموقع (يستخدمه Schema.org) |
| `favicon.ico` | 32×32 px | أيقونة المتصفح (موجودة بشكل افتراضي) |

---

## 📹 إضافة شهادات فيديو

في ملف `src/components/Testimonials.tsx`، ابحث عن الكائنات داخل مصفوفة `testimonials` وغيّر `videoId` من `null` إلى معرّف الفيديو من يوتيوب:

```ts
{
  name: "اسم صاحب الشهادة",
  city: "المدينة",
  stars: 5,
  text: "نص مختصر للشهادة",
  videoId: "YOUTUBE_VIDEO_ID", // مثال: "dQw4w9WgXcQ"
},
```

---

## 🌐 النشر على Vercel (الأسهل والأسرع)

1. أنشئ حساباً مجانياً على [vercel.com](https://vercel.com)
2. اربط مستودع GitHub/GitLab/Bitbucket
3. Vercel يكتشف Next.js تلقائياً ويبني المشروع
4. أضف نطاقك المخصص من لوحة تحكم Vercel

### أو النشر اليدوي

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 🌐 النشر على Netlify

1. شغّل `npm run build` ثم `npm run export` (يتطلب إضافة `output: 'export'` في `next.config.ts`)
2. ارفع مجلد `out/` على Netlify

---

## 📁 هيكل المشروع

```
src/
├── site-config.ts          ← ملف الإعدادات المركزي (عدّله فقط)
├── app/
│   ├── layout.tsx          ← Layout + SEO metadata
│   ├── page.tsx            ← الصفحة الرئيسية
│   └── globals.css         ← الأنماط العامة + خط Tajawal
└── components/
    ├── Navbar.tsx           ← الشريط العلوي الثابت
    ├── Hero.tsx             ← قسم Hero
    ├── About.tsx            ← من هو الشيخ
    ├── Services.tsx         ← بطاقات الخدمات
    ├── HowItWorks.tsx       ← خطوات الجلسة
    ├── Hijama.tsx           ← قسم الحجامة
    ├── FAQ.tsx              ← الأسئلة الشائعة
    ├── Testimonials.tsx     ← الشهادات + فيديو
    ├── Contact.tsx          ← نموذج الحجز + معلومات التواصل
    ├── Footer.tsx           ← الفوتر
    ├── WhatsAppFloat.tsx    ← زر واتساب العائم
    ├── ScrollReveal.tsx     ← تحريك عند التمرير
    └── SchemaOrg.tsx        ← بيانات Schema.org المنظمة
```

---

## 🔧 التخصيص

### تغيير الألوان
الألوان الأساسية في `src/app/globals.css`:
```css
:root {
  --emerald: #064e3b;      /* الأخضر الداكن */
  --gold: #b8860b;         /* الذهبي */
  --gold-bright: #f0c040;  /* الذهبي الفاتح */
}
```

### تغيير الخط
في `globals.css` غيّر `Tajawal` إلى `Cairo` أو أي خط Google Fonts عربي.

---

## ✅ الميزات المضمّنة

- [x] تصميم RTL كامل (عربي)
- [x] متجاوب مع الجوال (Mobile-First)
- [x] خط Tajawal من Google Fonts
- [x] ألوان أخضر زمردي + ذهبي + أبيض
- [x] تحريك عند التمرير (Scroll Reveal)
- [x] SEO عربي (title, meta, Open Graph, Twitter Card)
- [x] Schema.org LocalBusiness
- [x] زر واتساب عائم مع نبضة
- [x] نموذج حجز يدعم جميع الدول (24+ كود دولة)
- [x] رقية عن بُعد مدعومة
- [x] دعم فيديوات شهادة يوتيوب
- [x] ملف إعدادات مركزي `site-config.ts`
- [x] بيانات التواصل في مكان واحد فقط

---

## 📞 الدعم

لأي استفسار تقني، راجع [توثيق Next.js](https://nextjs.org/docs) أو [توثيق Tailwind CSS](https://tailwindcss.com/docs).
