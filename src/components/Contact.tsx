"use client";

import { useState } from "react";
import { siteConfig, getWhatsAppUrl, getPhoneUrl } from "@/site-config";

// Country codes for the booking form
const countryCodes = [
  { code: "+966", flag: "🇸🇦", name: "السعودية" },
  { code: "+971", flag: "🇦🇪", name: "الإمارات" },
  { code: "+965", flag: "🇰🇼", name: "الكويت" },
  { code: "+973", flag: "🇧🇭", name: "البحرين" },
  { code: "+968", flag: "🇴🇲", name: "عُمان" },
  { code: "+974", flag: "🇶🇦", name: "قطر" },
  { code: "+20", flag: "🇪🇬", name: "مصر" },
  { code: "+962", flag: "🇯🇴", name: "الأردن" },
  { code: "+961", flag: "🇱🇧", name: "لبنان" },
  { code: "+963", flag: "🇸🇾", name: "سوريا" },
  { code: "+964", flag: "🇮🇶", name: "العراق" },
  { code: "+218", flag: "🇱🇾", name: "ليبيا" },
  { code: "+213", flag: "🇩🇿", name: "الجزائر" },
  { code: "+212", flag: "🇲🇦", name: "المغرب" },
  { code: "+216", flag: "🇹🇳", name: "تونس" },
  { code: "+249", flag: "🇸🇩", name: "السودان" },
  { code: "+252", flag: "🇸🇴", name: "الصومال" },
  { code: "+967", flag: "🇾🇪", name: "اليمن" },
  { code: "+1", flag: "🇺🇸", name: "أمريكا" },
  { code: "+44", flag: "🇬🇧", name: "بريطانيا" },
  { code: "+49", flag: "🇩🇪", name: "ألمانيا" },
  { code: "+33", flag: "🇫🇷", name: "فرنسا" },
  { code: "+61", flag: "🇦🇺", name: "أستراليا" },
  { code: "+90", flag: "🇹🇷", name: "تركيا" },
];

const serviceOptions = [
  "الرقية من السحر والعين والحسد",
  "الرقية من مس الجن",
  "المساندة الروحية والنفسية",
  "الحجامة النبوية",
  "استشارة عامة",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    countryCode: "+966",
    phone: "",
    service: "",
    details: "",
    remote: "لا — أفضّل الحضور",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function buildWhatsAppMessage() {
    return `السلام عليكم ورحمة الله وبركاته

أرغب في حجز موعد:

👤 الاسم: ${form.name || "—"}
📱 رقم التواصل: ${form.countryCode}${form.phone || "—"}
🩺 الخدمة المطلوبة: ${form.service || "—"}
🌐 الرقية عن بُعد: ${form.remote}

📝 تفاصيل الحالة:
${form.details || "—"}

شكراً جزيلاً`;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = buildWhatsAppMessage();
    const number = siteConfig.whatsapp.replace(/\D/g, "");
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-gray-900 text-sm font-medium outline-none transition-all duration-200 focus:ring-2 focus:ring-green-600";

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ background: "linear-gradient(180deg, #f0fdf4 0%, #ffffff 100%)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "linear-gradient(135deg, #064e3b15, #064e3b25)",
              color: "#064e3b",
              border: "1px solid #064e3b30",
            }}
          >
            احجز موعدك
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            تواصل مع الشيخ أبو جاسم
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            نموذج الحجز يُرسل مباشرة عبر واتساب — يدعم جميع دول العالم
          </p>
          <div className="ornament mt-4">
            <span className="text-yellow-600 text-lg">✦</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Contact info sidebar */}
          <div className="lg:col-span-2 space-y-5 reveal-left">
            {/* Quick contact */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, #064e3b, #047857)",
                boxShadow: "0 8px 32px rgba(6,78,59,0.25)",
              }}
            >
              <h3 className="text-white font-bold text-lg mb-5">تواصل مباشر</h3>
              <div className="space-y-4">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-green-400 flex items-center justify-center text-white text-sm">
                    <WhatsAppIcon />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">واتساب</p>
                    <p className="text-white font-bold text-sm" dir="ltr">
                      {siteConfig.whatsapp}
                    </p>
                  </div>
                </a>
                <a
                  href={getPhoneUrl()}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-yellow-500 flex items-center justify-center text-white text-sm">
                    📞
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">هاتف</p>
                    <p className="text-white font-bold text-sm" dir="ltr">
                      {siteConfig.phone}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-blue-400 flex items-center justify-center text-white text-sm">
                    ✉️
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">البريد الإلكتروني</p>
                    <p className="text-white font-bold text-sm" dir="ltr">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Location & hours */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "#ffffff",
                border: "1px solid #d1fae5",
                boxShadow: "0 4px 20px rgba(6,78,59,0.07)",
              }}
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">📍</span>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">الموقع</p>
                    <p className="text-gray-500 text-sm mt-1">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">🕐</span>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">ساعات العمل</p>
                    <p className="text-gray-500 text-sm mt-1">
                      {siteConfig.workingHours.days}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {siteConfig.workingHours.hours}
                    </p>
                  </div>
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">🌐</span>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">الرقية عن بُعد</p>
                    <p className="text-gray-500 text-sm mt-1">
                      متاحة لجميع دول العالم
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 p-6 sm:p-8 rounded-2xl reveal-right"
            style={{
              background: "#ffffff",
              border: "1px solid #d1fae5",
              boxShadow: "0 8px 40px rgba(6,78,59,0.08)",
            }}
          >
            <h3 className="text-gray-900 font-black text-xl mb-6">
              نموذج حجز الموعد
            </h3>

            <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1.5">
                  الاسم الكريم
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="اكتب اسمك هنا"
                  required
                  className={inputClass}
                  style={{ border: "1.5px solid #d1d5db" }}
                />
              </div>

              {/* Phone with country code */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1.5">
                  رقم الهاتف / واتساب
                </label>
                <div className="flex gap-2">
                  <select
                    name="countryCode"
                    value={form.countryCode}
                    onChange={handleChange}
                    className={`w-36 ${inputClass}`}
                    style={{ border: "1.5px solid #d1d5db" }}
                  >
                    {countryCodes.map((c) => (
                      <option key={c.code + c.name} value={c.code}>
                        {c.flag} {c.code} {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="5XXXXXXXX"
                    type="tel"
                    dir="ltr"
                    className={`flex-1 ${inputClass}`}
                    style={{ border: "1.5px solid #d1d5db" }}
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1.5">
                  الخدمة المطلوبة
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  style={{ border: "1.5px solid #d1d5db" }}
                >
                  <option value="">اختر الخدمة...</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Remote */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1.5">
                  هل تريد الرقية عن بُعد؟
                </label>
                <select
                  name="remote"
                  value={form.remote}
                  onChange={handleChange}
                  className={inputClass}
                  style={{ border: "1.5px solid #d1d5db" }}
                >
                  <option>نعم — أرغب في الرقية عن بُعد</option>
                  <option>لا — أفضّل الحضور الشخصي</option>
                  <option>مرن — كلاهما مناسب</option>
                </select>
              </div>

              {/* Details */}
              <div>
                <label className="block text-gray-700 text-sm font-semibold mb-1.5">
                  تفاصيل الحالة (اختياري)
                </label>
                <textarea
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  rows={4}
                  placeholder="اشرح حالتك باختصار هنا..."
                  className={inputClass}
                  style={{ border: "1.5px solid #d1d5db", resize: "vertical" }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-black text-white text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                style={{
                  background: "linear-gradient(135deg, #25d366, #128c7e)",
                  boxShadow: "0 8px 24px rgba(37,211,102,0.3)",
                }}
              >
                <WhatsAppIcon />
                إرسال الطلب عبر واتساب
              </button>

              <p className="text-gray-400 text-xs text-center">
                سيُفتح تطبيق واتساب مع رسالة جاهزة — لا حاجة لكتابة أي شيء
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
