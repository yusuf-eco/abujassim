export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-bg relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Decorative circles */}
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "#b8860b", transform: "translate(-40%, -40%)" }}
      />
      <div
        className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "#047857", transform: "translate(30%, 30%)" }}
      />

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/40 bg-yellow-500/10 mb-6">
          <span className="text-yellow-400 text-sm">✦</span>
          <span className="text-yellow-300 text-sm font-medium">
            بسم الله الرحمن الرحيم
          </span>
          <span className="text-yellow-400 text-sm">✦</span>
        </div>

        {/* Main heading */}
        <h1 className="text-white font-black leading-snug mb-4">
          <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2">
            الرقية الشرعية
          </span>
          <span
            className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl gold-text"
          >
            بالقرآن الكريم والسنة النبوية
          </span>
          <span className="block text-xl sm:text-2xl md:text-3xl text-white/90 mt-2 font-bold">
            مع الشيخ أبو جاسم الرفحاوي
          </span>
        </h1>

        {/* Ayah */}
        <p className="text-yellow-200/80 text-base sm:text-lg md:text-xl mb-4 font-medium leading-relaxed">
          ﴿ وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ ﴾
        </p>

        {/* Description */}
        <p className="text-white/75 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          علاج السحر والعين والحسد ومس الجن، والمساندة الروحية للقلق والاضطرابات،
          والحجامة النبوية — وفق منهج أهل السنة والجماعة بضوابط شرعية صارمة.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base shadow-xl hover:scale-105 active:scale-95 transition-transform duration-200 w-full sm:w-auto justify-center"
            style={{
              background: "linear-gradient(135deg, #25d366, #128c7e)",
              color: "#fff",
            }}
          >
            <WhatsAppIcon />
            تواصل عبر واتساب
          </a>
          <a
            href="#contact"
            className="flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base border-2 border-yellow-500/60 text-yellow-300 hover:bg-yellow-500/10 hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto justify-center"
          >
            <PhoneIcon />
            اتصل الآن
          </a>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { n: "١٠٠٠+", label: "حالة تم علاجها" },
            { n: "١٥+", label: "سنة خبرة" },
            { n: "٢٤/٧", label: "دعم متواصل" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="text-2xl sm:text-3xl font-black gold-text"
              >
                {s.n}
              </div>
              <div className="text-white/60 text-xs sm:text-sm mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 inset-x-0">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-20"
        >
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="#ffffff"
          />
        </svg>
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

function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}
