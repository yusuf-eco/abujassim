"use client";

import { useState, useEffect } from "react";
import { siteConfig, getWhatsAppUrl, getPhoneUrl } from "@/site-config";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer
      className="pt-16 pb-8"
      style={{
        background: "linear-gradient(180deg, #011a13 0%, #022c22 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-white font-black text-xl mb-2">
              {siteConfig.nameShort}
            </h3>
            <p
              className="text-sm font-medium mb-4"
              style={{ color: "#d4a017" }}
            >
              {siteConfig.title}
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              علاج بالقرآن الكريم والسنة النبوية الصحيحة، وفق منهج أهل السنة
              والجماعة، بأمانة وسرية تامتين.
            </p>

            {/* Social links */}
            <div className="flex gap-3 mt-5">
              {siteConfig.social.instagram !== "https://instagram.com/" && (
                <SocialLink href={siteConfig.social.instagram} label="Instagram">
                  <InstagramIcon />
                </SocialLink>
              )}
              {siteConfig.social.twitter !== "https://x.com/" && (
                <SocialLink href={siteConfig.social.twitter} label="X / Twitter">
                  <XIcon />
                </SocialLink>
              )}
              {siteConfig.social.youtube !== "https://youtube.com/" && (
                <SocialLink href={siteConfig.social.youtube} label="YouTube">
                  <YoutubeIcon />
                </SocialLink>
              )}
              {siteConfig.social.telegram !== "https://t.me/" && (
                <SocialLink href={siteConfig.social.telegram} label="Telegram">
                  <TelegramIcon />
                </SocialLink>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold text-base mb-5">روابط سريعة</h4>
            <ul className="space-y-3">
              {[
                { label: "من هو الشيخ", href: "#about" },
                { label: "الخدمات", href: "#services" },
                { label: "كيف تتم الجلسة", href: "#how" },
                { label: "الحجامة النبوية", href: "#hijama" },
                { label: "الأسئلة الشائعة", href: "#faq" },
                { label: "الشهادات", href: "#testimonials" },
                { label: "احجز موعداً", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/50 hover:text-white text-sm transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-base mb-5">معلومات التواصل</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors"
                >
                  <span className="text-green-400">📱</span>
                  <span dir="ltr">{siteConfig.whatsapp}</span>
                </a>
              </li>
              <li>
                <a
                  href={getPhoneUrl()}
                  className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors"
                >
                  <span className="text-yellow-400">📞</span>
                  <span dir="ltr">{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors"
                >
                  <span className="text-blue-400">✉️</span>
                  <span dir="ltr">{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <span>📍</span>
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <span>🕐</span>
                <div>
                  <div>{siteConfig.workingHours.days}</div>
                  <div>{siteConfig.workingHours.hours}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs text-center sm:text-right">
            © {year ?? "2025"} {siteConfig.name} — جميع الحقوق محفوظة
          </p>
          <p className="text-white/20 text-xs text-center">
            الشفاء من عند الله وحده
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors duration-200"
      style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
    >
      {children}
    </a>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}
