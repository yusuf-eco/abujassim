"use client";

import { useState, useRef } from "react";

const textTestimonials = [
  {
    name: "أم عبدالله",
    city: "الرياض",
    stars: 5,
    text: "الحمد لله، بعد سنوات من المعاناة من السحر وأعراض لا تُوصف، وبعد جلستين مع الشيخ أبو جاسم بدأت أشعر بتحسن واضح. منهجه شرعي واضح ومطمئن، وتابعني حتى اطمأن على حالي.",
  },
  {
    name: "أبو ماجد",
    city: "الكويت",
    stars: 5,
    text: "كنت أعاني من أعراض مس وكنت أخاف من اللجوء إلى أي أحد. الشيخ أبو جاسم أعطاني طمأنينة من اللحظة الأولى. الجلسة عن بُعد كانت بالغة الأثر. جزاه الله خيراً.",
  },
  {
    name: "فاطمة",
    city: "مصر — الإسكندرية",
    stars: 5,
    text: "زوجي كان يعاني من سحر تفريق. اتصلنا بالشيخ من مصر وأجرى الرقية عن بُعد. الحمد لله الأمور تحسنت بشكل ملحوظ. الشيخ أمين وعلمه واسع.",
  },
  {
    name: "خالد العتيبي",
    city: "أبوظبي",
    stars: 5,
    text: "أجريت حجامة عند الشيخ وكان الأمر احترافياً جداً. الأدوات معبّأة ومختومة، والمواضع صحيحة، والنتيجة رائعة. أوصي بها لكل من يفكر فيها.",
  },
  {
    name: "أم سلطان",
    city: "المدينة المنورة",
    stars: 5,
    text: "ابنتي كانت تعاني من عين شديدة أثّرت على دراستها وحالتها النفسية. بعد رقية الشيخ تغيّر حالها كلياً. الله يبارك فيه ويحفظه.",
  },
];

const videoTestimonials = [
  { src: "/1000329168.mp4", label: "شهادة ١" },
  { src: "/1000329186.mp4", label: "شهادة ٢" },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4"
          viewBox="0 0 20 20"
          fill="#f0c040"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function VideoCard({ src, label }: { src: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <div
      className="card-lift rounded-2xl overflow-hidden reveal"
      style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.15)",
      }}
    >
      <div className="relative aspect-video bg-black/40 group cursor-pointer" onClick={toggle}>
        <video
          ref={videoRef}
          src={src}
          className="w-full h-full object-cover"
          playsInline
          preload="metadata"
          onEnded={() => setPlaying(false)}
        />

        {/* Play / Pause overlay */}
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Blurred backdrop circle */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl"
              style={{ background: "rgba(6,78,59,0.85)", backdropFilter: "blur(6px)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        {/* Pause button (shows on hover when playing) */}
        {playing && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.5)" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Card footer */}
      <div className="px-4 py-3 flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #b8860b, #d4a017)" }}
        >
          🎥
        </div>
        <div>
          <p className="text-white font-bold text-sm">{label}</p>
          <StarRating count={5} />
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-28"
      style={{ background: "linear-gradient(180deg, #022c22 0%, #064e3b 100%)" }}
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
            شهادات المرضى
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            قالوا عن الشيخ أبو جاسم
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            شهادات حقيقية من مرضى تعافوا بفضل الله
          </p>
          <div className="ornament mt-4">
            <span className="text-yellow-500 text-lg">✦</span>
          </div>
        </div>

        {/* ── Video testimonials ── */}
        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          {videoTestimonials.map((v) => (
            <VideoCard key={v.src} src={v.src} label={v.label} />
          ))}
        </div>

        {/* ── Text testimonials ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {textTestimonials.map((t) => (
            <div
              key={t.name}
              className="card-lift p-6 rounded-2xl reveal"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
              }}
            >
              <StarRating count={t.stars} />
              <p className="text-white/80 text-sm leading-relaxed mt-4 mb-5">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-base"
                  style={{ background: "linear-gradient(135deg, #b8860b, #d4a017)" }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-white/50 text-xs">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
