import { getWhatsAppUrl } from "@/site-config";

const services = [
  {
    icon: "🌙",
    title: "الرقية من السحر والعين والحسد",
    desc: "علاج متكامل للأمراض الناجمة عن السحر بأنواعه، والعين والحسد، باستخدام القرآن الكريم والأدعية الثابتة عن النبي ﷺ.",
    points: [
      "تشخيص دقيق لنوع الإصابة",
      "جلسات قرآنية مكثفة",
      "أوراد وأدعية تحصينية",
      "متابعة حتى الشفاء الكامل",
    ],
    color: "#064e3b",
    bgColor: "#f0fdf4",
    borderColor: "#bbf7d0",
  },
  {
    icon: "✨",
    title: "الرقية من مس الجن",
    desc: "تشخيص وعلاج أحوال مس الجن والتلبّس، بأسلوب علمي شرعي يُقرّب المريض من الله، بعيداً عن الأساليب المرفوضة شرعاً.",
    points: [
      "تحديد نوع المس وسببه",
      "جلسات رقية متخصصة",
      "إرشاد الأسرة والمحيطين",
      "برنامج وقائي بعد العلاج",
    ],
    color: "#1e3a5f",
    bgColor: "#eff6ff",
    borderColor: "#bfdbfe",
  },
  {
    icon: "🕊️",
    title: "المساندة الروحية والنفسية",
    desc: "دعم روحي وشرعي لمن يعانون من القلق، والضيق، والاضطرابات النفسية التي يكون مردها ضعف الصلة بالله أو تأثيرات روحية.",
    points: [
      "جلسات دعم واستماع",
      "علاج بالقرآن والذكر",
      "برنامج تقوية الإيمان",
      "توجيه نحو الطب النفسي إذا لزم",
    ],
    color: "#7c3aed",
    bgColor: "#faf5ff",
    borderColor: "#e9d5ff",
  },
  {
    icon: "🩸",
    title: "الحجامة النبوية",
    desc: "الحجامة وفق السنة النبوية الشريفة، بأدوات معقمة تُستخدم لمرة واحدة، في المواضع والأوقات الموصى بها.",
    points: [
      "أدوات معقمة للاستخدام الواحد",
      "مواضع سنّية صحيحة",
      "جرعات وأوقات مناسبة",
      "فوائد صحية موثّقة",
    ],
    color: "#b8860b",
    bgColor: "#fffbeb",
    borderColor: "#fde68a",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-28"
      style={{ background: "linear-gradient(180deg, #f9fafb 0%, #f0fdf4 100%)" }}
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
            خدماتنا
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            ماذا نقدم لك؟
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            خدمات متكاملة وفق منهج أهل السنة، تجمع بين العلاج الروحي والصحي
          </p>
          <div className="ornament mt-4">
            <span className="text-yellow-600 text-lg">✦</span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="card-lift rounded-2xl p-6 sm:p-8 reveal"
              style={{
                background: s.bgColor,
                border: `1px solid ${s.borderColor}`,
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-sm"
                style={{ background: s.color + "15", border: `1px solid ${s.color}25` }}
              >
                {s.icon}
              </div>
              <h3
                className="text-xl font-black mb-3"
                style={{ color: s.color }}
              >
                {s.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                {s.desc}
              </p>
              <ul className="space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-gray-700">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: s.color }}
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 reveal">
          <a
            href={getWhatsAppUrl("السلام عليكم، أرغب في الاستفسار عن الخدمات المتاحة")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white text-base shadow-xl hover:scale-105 active:scale-95 transition-transform duration-200"
            style={{
              background: "linear-gradient(135deg, #064e3b, #047857)",
            }}
          >
            <span>🤲</span>
            استفسر عن خدمة بعينها
          </a>
        </div>
      </div>
    </section>
  );
}
