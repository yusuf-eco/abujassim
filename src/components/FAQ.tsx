"use client";

import { useState } from "react";

const faqs = [
  {
    q: "هل الرقية الشرعية تُغني عن الطبيب؟",
    a: "لا تُغني الرقية الشرعية عن الطبيب ولا تعارضه؛ فالطب علم نافع أحلّه الله، والرقية علاج روحي للأسباب الروحية كالسحر والعين والمس. كثير من الحالات تجمع بين البُعدين معاً، ويحرص الشيخ على إرشاد المريض إلى الطبيب كلما رأى أن الحالة تستدعي ذلك.",
  },
  {
    q: "هل يلزم الحضور الشخصي إلى المدينة المنورة؟",
    a: "لا يلزم الحضور؛ الرقية عن بُعد جائزة شرعاً وفعّالة بإذن الله. تُجرى عبر مكالمة واتساب أو هاتفية، وتُتاح لجميع دول العالم. الحضور الشخصي مُستحسَن لحالات المس الشديدة أو الحجامة، لكنه ليس شرطاً.",
  },
  {
    q: "كم عدد الجلسات المطلوبة؟",
    a: "يتفاوت عدد الجلسات بحسب نوع الحالة وشدتها وتجاوب المريض. بعض الحالات تتحسن من جلسة أو جلستين، وأخرى تحتاج برنامجاً ممتداً. الشيخ يُقيّم الحالة ويُخبر المريض بتقديره من البداية، مع التأكيد أن الشفاء من عند الله وحده.",
  },
  {
    q: "ما آداب الرقية التي ينبغي مراعاتها؟",
    a: "يُستحسن أن يأتي المريض على طهارة، وأن يُكثر من الاستغفار والأذكار قبل الجلسة، وأن يُخلص النية لله. يتجنب المريض الموسيقى والمعاصي قدر الاستطاعة، ويُواظب على الصلوات وأذكار الصباح والمساء، لأن ذلك يُعين على الشفاء ويُقوّي أثر الرقية.",
  },
  {
    q: "هل يُمكن إجراء الرقية للأطفال؟",
    a: "نعم، الرقية الشرعية مناسبة للأطفال وهي بالقرآن والأدعية النبوية الثابتة، ولا ضرر منها. يشترط حضور أحد الوالدين أو ولي الأمر طوال الجلسة، ويُكيّف الشيخ أسلوبه ليتناسب مع سن الطفل.",
  },
  {
    q: "هل هناك سرية تامة للحالات؟",
    a: "نعم، تُعامَل جميع الحالات بسرية تامة. لا تُشارَك أي معلومات مع أي جهة كانت. الشيخ يرى الأمانة واجباً شرعياً قبل أن تكون مهنية.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 md:py-28"
      style={{ background: "linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)" }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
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
            أسئلة شائعة
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
            إجابات على أبرز تساؤلاتكم
          </h2>
          <div className="ornament mt-4">
            <span className="text-yellow-600 text-lg">✦</span>
          </div>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="reveal rounded-2xl overflow-hidden"
              style={{
                border: open === i ? "1px solid #bbf7d0" : "1px solid #e5e7eb",
                boxShadow:
                  open === i
                    ? "0 4px 20px rgba(6,78,59,0.08)"
                    : "0 1px 4px rgba(0,0,0,0.04)",
                transition: "all 0.2s ease",
              }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-5 py-5 text-right"
                style={{
                  background:
                    open === i
                      ? "linear-gradient(135deg, #f0fdf4, #dcfce7)"
                      : "#ffffff",
                }}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span
                  className="font-bold text-base sm:text-lg text-right flex-1"
                  style={{ color: open === i ? "#064e3b" : "#1a1a1a" }}
                >
                  {faq.q}
                </span>
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold transition-transform duration-300"
                  style={{
                    background: open === i
                      ? "linear-gradient(135deg, #064e3b, #047857)"
                      : "#d1d5db",
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </button>

              {open === i && (
                <div
                  className="px-5 pb-5"
                  style={{ background: "linear-gradient(135deg, #f0fdf4, #dcfce7)" }}
                >
                  <p className="text-gray-700 leading-loose text-sm sm:text-base">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
