export default function About() {
  const traits = [
    {
      icon: "📖",
      title: "منهج أهل السنة والجماعة",
      desc: "يعتمد الشيخ في رقيته على الكتاب والسنة الصحيحة حصراً، بعيداً عن أي شعوذة أو طلاسم أو خزعبلات.",
    },
    {
      icon: "🛡️",
      title: "ضوابط شرعية صارمة",
      desc: "تُنفَّذ جميع الجلسات وفق آداب وضوابط شرعية محكمة، مع مراعاة الفصل التام بين الجنسين.",
    },
    {
      icon: "🤲",
      title: "علم وتجربة",
      desc: "خبرة تزيد على خمس عشرة سنة في مجال الرقية الشرعية، مع متابعة مستمرة لأحوال المرضى حتى الشفاء الكامل.",
    },
    {
      icon: "💚",
      title: "رحمة وأمانة",
      desc: "يتعامل الشيخ مع كل حالة بسرية تامة وأمانة عالية، مدركاً أن الشفاء من عند الله وحده.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14 reveal">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "linear-gradient(135deg, #064e3b15, #064e3b25)",
              color: "#064e3b",
              border: "1px solid #064e3b30",
            }}
          >
            التعريف بالشيخ
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            من هو{" "}
            <span
              className="gold-text"
              style={{
                background: "linear-gradient(135deg, #b8860b, #d4a017)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              الشيخ أبو جاسم؟
            </span>
          </h2>
          <div className="ornament">
            <span className="text-yellow-600 text-lg">✦</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text side */}
          <div className="reveal-left space-y-5">
            <p className="text-gray-700 text-lg leading-loose">
              الشيخ أبو جاسم الرفحاوي راقٍ شرعي من أهل فلسطين، درس العلوم الشرعية
              على يد مشايخ متخصصين، وانصرف إلى خدمة المرضى الذين يعانون من الأمراض
              الروحية والنفسية الناجمة عن السحر والعين والحسد ومس الجن.
            </p>
            <p className="text-gray-700 text-lg leading-loose">
              يؤمن الشيخ إيماناً راسخاً بأن{" "}
              <strong className="text-green-900">
                القرآن الكريم شفاء لما في الصدور
              </strong>
              ، ويحرص على أن تكون كل جلسة وسيلة لتقوية صلة المريض بربه، لا مجرد إجراء
              علاجي.
            </p>
            <p className="text-gray-700 text-lg leading-loose">
              يُقدِّم الشيخ أيضاً خدمة{" "}
              <strong className="text-green-900">الحجامة النبوية</strong> وفق الأسس
              الطبية الصحيحة، معتمداً أدوات معقمة تُستخدم لمرة واحدة فقط، مع تحديد
              المواضع والأوقات المناسبة وفق السنة والمعطيات الصحية الحديثة.
            </p>

            {/* Working hours */}
            <div
              className="flex items-start gap-4 p-4 rounded-xl"
              style={{
                background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
                border: "1px solid #bbf7d0",
              }}
            >
              <span className="text-2xl mt-0.5">🕐</span>
              <div>
                <p className="font-bold text-green-900 text-base">ساعات العمل</p>
                <p className="text-green-800 text-sm mt-1">
                  على طول الأسبوع &nbsp;|&nbsp; ٩ صباحاً – ٩ مساءً
                </p>
                <p className="text-green-700 text-xs mt-1">
                  يُفضَّل التواصل مسبقاً لتحديد الموعد
                </p>
              </div>
            </div>
          </div>

          {/* Traits grid */}
          <div className="grid sm:grid-cols-2 gap-5 reveal-right">
            {traits.map((t) => (
              <div
                key={t.title}
                className="card-lift p-5 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #ffffff, #f0fdf4)",
                  border: "1px solid #d1fae5",
                  boxShadow: "0 4px 20px rgba(6,78,59,0.07)",
                }}
              >
                <div className="text-3xl mb-3">{t.icon}</div>
                <h3 className="font-bold text-green-900 mb-2">{t.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
