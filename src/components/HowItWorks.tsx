const steps = [
  {
    num: "١",
    icon: "💬",
    title: "التواصل الأولي",
    desc: "تواصل معنا عبر واتساب أو الهاتف لشرح حالتك باختصار. يستمع الشيخ بعناية ويحدد مدى إمكانية المساعدة والخطوات التالية.",
  },
  {
    num: "٢",
    icon: "📅",
    title: "تحديد الموعد",
    desc: "نحدد معك موعداً مناسباً سواء للحضور الشخصي في المدينة المنورة، أو عبر الرقية عن بُعد باستخدام مكالمة واتساب أو هاتفية.",
  },
  {
    num: "٣",
    icon: "🤲",
    title: "جلسة الرقية",
    desc: "تبدأ الجلسة بالتذكير بالله وتجديد التوبة والاستغفار، ثم القراءة القرآنية الكاملة، وقد تستلزم الحالة أكثر من جلسة.",
  },
  {
    num: "٤",
    icon: "🌱",
    title: "المتابعة والوقاية",
    desc: "بعد الجلسة يوصي الشيخ بأوراد تحصينية يومية، ويتابع الحالة عبر التواصل الدوري حتى يطمئن على الشفاء الكامل.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 md:py-28 bg-white">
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
            آلية العمل
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            كيف تتم الجلسة؟
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            أربع خطوات بسيطة من التواصل حتى الشفاء بإذن الله
          </p>
          <div className="ornament mt-4">
            <span className="text-yellow-600 text-lg">✦</span>
          </div>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-10 right-[12.5%] left-[12.5%] h-0.5 opacity-20"
            style={{ background: "linear-gradient(to left, #064e3b, #b8860b, #064e3b)" }}
          />

          {steps.map((step, i) => (
            <div
              key={step.num}
              className="reveal flex flex-col items-center text-center"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Number circle */}
              <div
                className="relative w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-5 shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #064e3b, #047857)",
                  boxShadow: "0 8px 24px rgba(6,78,59,0.25)",
                }}
              >
                <span>{step.icon}</span>
                <span
                  className="absolute -top-1 -left-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-[#022c22]"
                  style={{
                    background: "linear-gradient(135deg, #d4a017, #f0c040)",
                  }}
                >
                  {step.num}
                </span>
              </div>

              <h3 className="text-lg font-black text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Note */}
        <div
          className="mt-12 p-5 rounded-2xl text-center reveal"
          style={{
            background: "linear-gradient(135deg, #fffbeb, #fef9c3)",
            border: "1px solid #fde68a",
          }}
        >
          <p className="text-yellow-800 font-medium">
            💡 الرقية عن بُعد متاحة لجميع دول العالم عبر مكالمة واتساب — التواصل أسهل مما تتوقع
          </p>
        </div>
      </div>
    </section>
  );
}
