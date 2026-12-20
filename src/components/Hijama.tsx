const benefits = [
  { icon: "🩸", title: "تنقية الدم", desc: "تُساعد الحجامة على إزالة الشوائب والمواد الضارة من الدم وتحسين الدورة الدموية." },
  { icon: "💪", title: "تخفيف الآلام", desc: "فعّالة في علاج آلام الظهر والرقبة والمفاصل والصداع المزمن." },
  { icon: "⚡", title: "تعزيز الطاقة", desc: "يشعر كثير من المرضى بتحسن ملحوظ في مستوى الطاقة والنشاط بعد الجلسة." },
  { icon: "🧠", title: "تحسين المزاج", desc: "تُساهم في تخفيف القلق والتوتر وتحسين جودة النوم." },
  { icon: "🛡️", title: "تقوية المناعة", desc: "تُحفّز الجهاز المناعي وتُعزز قدرة الجسم على مقاومة الأمراض." },
  { icon: "🌙", title: "سنة نبوية", desc: "\"إن كان في شيء مما تداوون به خير فالحجامة\" — صحيح رواه أبو داود." },
];

const safety = [
  { icon: "✅", text: "أدوات معقمة بالكامل تُستخدم لمرة واحدة فقط ثم تُتلف" },
  { icon: "✅", text: "تحديد المواضع الصحيحة وفق السنة والمعطيات الطبية" },
  { icon: "✅", text: "اختيار الأوقات المثلى (الأيام الفردية من منتصف الشهر)" },
  { icon: "✅", text: "مراعاة الحالة الصحية للمريض قبل إجراء الحجامة" },
  { icon: "✅", text: "إرشادات ما قبل الجلسة وما بعدها لضمان أفضل النتائج" },
  { icon: "⚠️", text: "لا تُجرى للحوامل أو من يتناولون مضادات التخثر إلا بعد استشارة الطبيب" },
];

export default function Hijama() {
  return (
    <section
      id="hijama"
      className="py-20 md:py-28"
      style={{
        background: "linear-gradient(180deg, #022c22 0%, #064e3b 50%, #022c22 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "rgba(184,134,11,0.15)",
              color: "#f0c040",
              border: "1px solid rgba(184,134,11,0.3)",
            }}
          >
            سنة نبوية
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            الحجامة النبوية
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            «إن كان في شيء من أدويتكم خير فالحجامة» — رواه البخاري
          </p>
          <div className="ornament mt-4">
            <span className="text-yellow-500 text-lg">✦</span>
          </div>
        </div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="card-lift p-5 rounded-2xl reveal"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div className="text-3xl mb-3">{b.icon}</div>
              <h3 className="font-bold text-white mb-2">{b.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Safety section */}
        <div
          className="rounded-3xl p-6 sm:p-8 reveal"
          style={{
            background: "rgba(184,134,11,0.08)",
            border: "1px solid rgba(184,134,11,0.25)",
          }}
        >
          <h3
            className="text-xl font-black mb-6 text-center"
            style={{ color: "#f0c040" }}
          >
            🛡️ نقاط السلامة والجودة
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {safety.map((s) => (
              <div key={s.text} className="flex items-start gap-3">
                <span className="text-lg flex-shrink-0 mt-0.5">{s.icon}</span>
                <p className="text-white/80 text-sm leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
