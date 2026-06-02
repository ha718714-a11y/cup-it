import { useParams } from "wouter";
import { useGetPublicMenu } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const socialConfig = [
  { key: "whatsapp" as const, label: "WhatsApp", icon: WhatsAppIcon, color: "from-[#25D366] to-[#128C7E]", getUrl: (v: string) => `https://wa.me/${v.replace(/[^0-9]/g, "")}` },
  { key: "instagram" as const, label: "Instagram", icon: InstagramIcon, color: "from-[#F58529] via-[#DD2A7B] to-[#8134AF]", getUrl: (v: string) => v },
  { key: "tiktok" as const, label: "TikTok", icon: TikTokIcon, color: "from-[#010101] to-[#69C9D0]", getUrl: (v: string) => v },
  { key: "facebook" as const, label: "Facebook", icon: FacebookIcon, color: "from-[#1877F2] to-[#0d5bbf]", getUrl: (v: string) => v },
];

function CoffeeCupSVG() {
  return (
    <svg viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-32 h-32">

      {/* === TOP-DOWN CUP: large oval opening so heart shows clearly === */}

      {/* Steam */}
      {[{ x: 70, dx: -6, delay: 0 }, { x: 90, dx: 5, delay: 0.55 }, { x: 110, dx: -4, delay: 1.1 }].map((s, i) => (
        <motion.path key={i}
          d={`M${s.x} 28 Q${s.x + s.dx} 16 ${s.x} 6`}
          stroke="#0d9488" strokeWidth="2.5" strokeLinecap="round" fill="none"
          animate={{ opacity: [0, 1, 0], y: [0, -8, -16] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
        />
      ))}

      {/* Saucer */}
      <ellipse cx="90" cy="188" rx="72" ry="10" fill="#4a2810" opacity="0.5" />
      <ellipse cx="90" cy="185" rx="62" ry="7" fill="#6b3a1f" opacity="0.65" />

      {/* Cup body */}
      <path d="M36 55 Q34 56 34 58 L42 158 Q43 168 56 168 L124 168 Q137 168 138 158 L146 58 Q146 56 144 55 Z"
        fill="#fdf6ee" stroke="#e0c9a0" strokeWidth="2.2" />

      {/* Cup rim — oval opening viewed from slight above */}
      <ellipse cx="90" cy="56" rx="56" ry="22" fill="#eedcbc" stroke="#d4b98a" strokeWidth="2" />

      {/* Coffee dark base */}
      <ellipse cx="90" cy="56" rx="50" ry="19" fill="#3d1a06" />

      {/* Milk foam — creamy white oval */}
      <ellipse cx="90" cy="55" rx="46" ry="17" fill="#c8a06a" />
      <ellipse cx="90" cy="54" rx="40" ry="14" fill="#e8d0a8" />
      <ellipse cx="90" cy="53" rx="34" ry="11" fill="#f2e0c0" />

      {/* === LATTE ART HEART drawn on foam === */}
      {/* Heart fits inside foam oval: cx=90 cy=53, roughly x:58-122, y:44-62 */}
      <motion.g
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ transformOrigin: "90px 53px" }}
      >
        {/* Heart shape */}
        <path
          d="M90 63 C90 63 70 55 70 46 C70 41 74.5 38 79 38 C83 38 87 41.5 90 45 C93 41.5 97 38 101 38 C105.5 38 110 41 110 46 C110 55 90 63 90 63 Z"
          fill="#6b2d0e"
          opacity="0.82"
        />
        {/* Left lobe highlight */}
        <ellipse cx="80" cy="43" rx="4.5" ry="2.5" fill="rgba(220,160,90,0.5)" transform="rotate(-15,80,43)" />
        {/* Right lobe highlight */}
        <ellipse cx="100" cy="43" rx="4.5" ry="2.5" fill="rgba(220,160,90,0.3)" transform="rotate(15,100,43)" />
        {/* Swirl tail */}
        <path d="M90 46 C88 50 86 55 90 57" stroke="rgba(180,100,30,0.45)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        {/* Small shine */}
        <ellipse cx="81" cy="41" rx="3" ry="1.5" fill="rgba(255,245,220,0.6)" />
      </motion.g>

      {/* Handle */}
      <path d="M144 80 Q168 80 168 110 Q168 140 144 140"
        stroke="#e0c9a0" strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M144 80 Q162 80 162 110 Q162 140 144 140"
        stroke="#fdf6ee" strokeWidth="7" strokeLinecap="round" fill="none" />

      {/* Subtle body stripe */}
      <text x="90" y="148" textAnchor="middle" fontSize="12" fill="#d4a96a"
        fontFamily="sans-serif" fontWeight="bold" letterSpacing="2" opacity="0.7">cup-it</text>
    </svg>
  );
}

function TypewriterText({ text, dir }: { text: string; dir: "rtl" | "ltr" }) {
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "hold" | "done">("typing");

  useEffect(() => {
    setDisplayed("");
    setPhase("typing");
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setPhase("hold");
        setTimeout(() => setPhase("done"), 1200);
      }
    }, 45);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <motion.p
      dir={dir}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="text-2xl sm:text-3xl md:text-4xl font-bold leading-relaxed text-center"
      style={{
        color: "#F5E6D3",
        fontFamily: "'Cairo', 'Segoe UI', sans-serif",
        textShadow: "0 0 30px rgba(13,148,136,0.25)",
        minHeight: "4rem",
      }}
    >
      {displayed}
      {phase === "typing" && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          style={{ color: "#0d9488" }}
        >|</motion.span>
      )}
    </motion.p>
  );
}

function QuoteSplash({ quote, businessName }: {
  quote: { text: string; author?: string | null } | null | undefined;
  businessName: string;
}) {
  const isArabic = quote?.text ? /[\u0600-\u06FF]/.test(quote.text) : true;
  const dir = isArabic ? "rtl" : "ltr";

  return (
    <section
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #120602 0%, #2C1006 45%, #150803 100%)",
      }}
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, #0d9488 0%, transparent 65%)" }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.07 }}
          transition={{ duration: 3, delay: 0.5 }}
          className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full"
          style={{ background: "radial-gradient(circle, #c8945a 0%, transparent 70%)" }}
        />
      </div>

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: i % 2 === 0 ? 3 : 2,
            height: i % 2 === 0 ? 3 : 2,
            background: i % 3 === 0 ? "#0d9488" : "#c8945a",
            left: `${10 + i * 11}%`,
            opacity: 0.4,
          }}
          animate={{ y: [80, -20], opacity: [0, 0.5, 0] }}
          transition={{
            duration: 5 + i * 0.6,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-lg w-full">

        {/* Logo with teal stripe backdrop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: -40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative flex items-center justify-center px-10 py-6 rounded-2xl overflow-hidden"
          style={{
            background: "rgba(13,148,136,0.07)",
          }}
        >
          {/* Diagonal teal stripes */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 10px,
                rgba(13,148,136,0.18) 10px,
                rgba(13,148,136,0.18) 13px
              )`,
            }}
          />
          {/* Subtle teal glow at edges */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              boxShadow: "inset 0 0 30px rgba(13,148,136,0.12)",
            }}
          />
          {/* Logo */}
          <img
            src="/cupit-logo.png"
            alt="cup-it"
            className="relative w-64 sm:w-80"
            style={{ filter: "brightness(0) invert(1) drop-shadow(0 0 20px rgba(255,255,255,0.3))" }}
          />
        </motion.div>

        {/* Cup — bounces up */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.7 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1], delay: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <CoffeeCupSVG />
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-32 h-px"
          style={{ background: "linear-gradient(to right, transparent, #0d9488, transparent)" }}
        />

        {/* Quote — framed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative w-full px-6 py-6 rounded-2xl"
          style={{
            border: "1.5px solid rgba(13,148,136,0.4)",
            boxShadow: "0 0 24px rgba(13,148,136,0.12), inset 0 0 16px rgba(13,148,136,0.04)",
            background: "rgba(13,148,136,0.03)",
          }}
        >
          {/* Top-left ornament */}
          <div className="absolute -top-px left-6 right-6 h-px" style={{ background: "linear-gradient(to right, transparent, #0d9488, transparent)" }} />
          <div className="absolute -bottom-px left-6 right-6 h-px" style={{ background: "linear-gradient(to right, transparent, #0d9488, transparent)" }} />
          {quote ? (
            <TypewriterText text={quote.text} dir={dir} />
          ) : (
            <p className="text-2xl text-center" style={{ color: "#F5E6D3" }}>أهلاً بيك في cup-it</p>
          )}
        </motion.div>

        {/* Author */}
        {quote?.author && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: (quote.text.length * 0.045) + 0.8, duration: 0.8 }}
            className="text-sm tracking-widest"
            style={{ color: "#c8945a", fontStyle: "italic" }}
          >
            — {quote.author}
          </motion.p>
        )}

        {/* Scroll arrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="flex flex-col items-center gap-1 mt-4"
        >
          <p className="text-xs tracking-widest" style={{ color: "#6b4226" }}>اسكرول للمنيو</p>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5" style={{ color: "#0d9488" }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function MenuPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, error } = useGetPublicMenu(slug, {
    query: { enabled: !!slug, retry: false },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: "#120602" }}>
        <Loader2 className="h-10 w-10 animate-spin mb-4" style={{ color: "#0d9488" }} />
        <p className="animate-pulse" style={{ color: "#9A7A5A" }}>جاري تحميل المنيو...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center" style={{ background: "#120602" }}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#EF4444" }}>المنيو مش متاح</h1>
        <p style={{ color: "#9A7A5A" }}>الـ QR ده ممكن يكون غير نشط. تواصل مع أحد الموظفين.</p>
      </div>
    );
  }

  const { qrCode, categories, menuItems, randomQuote } = data;
  const businessName = qrCode.businessName || "cup-it";
  const qrSocials: Record<string, string | null | undefined> = {
    whatsapp: qrCode.whatsapp, instagram: qrCode.instagram,
    tiktok: qrCode.tiktok, facebook: qrCode.facebook,
  };
  const activeSocials = socialConfig.filter((s) => !!qrSocials[s.key]);

  return (
    <div style={{ background: "#120602" }}>
      {/* SPLASH */}
      <QuoteSplash quote={randomQuote} businessName={businessName} />

      {/* MENU SECTION */}
      <div style={{ background: "linear-gradient(180deg, #120602 0%, #1e0d04 100%)" }}>

        {/* Socials */}
        {activeSocials.length > 0 && (
          <div className="pt-14 pb-6 px-6">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center text-xs tracking-widest uppercase mb-5"
              style={{ color: "#6b4226" }}
            >
              تابعونا
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap justify-center gap-3"
            >
              {activeSocials.map((social) => {
                const Icon = social.icon;
                const url = social.getUrl(qrSocials[social.key]!);
                return (
                  <motion.a
                    key={social.key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-semibold text-sm shadow-lg bg-gradient-to-r ${social.color}`}
                  >
                    <Icon />
                    {social.label}
                  </motion.a>
                );
              })}
            </motion.div>
          </div>
        )}

        {/* Menu divider */}
        <div className="flex items-center gap-4 px-8 py-4">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #0d9488, transparent)" }} />
          <span className="text-xs tracking-widest uppercase" style={{ color: "#0d9488" }}>المنيو</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #0d9488, transparent)" }} />
        </div>

        {/* Items */}
        <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-2 pb-20 space-y-14">
          {categories.length === 0 ? (
            <div className="text-center py-12" style={{ color: "#9A7A5A" }}>لا توجد أصناف متاحة حالياً.</div>
          ) : (
            categories.map((category, catIdx) => {
              const categoryItems = menuItems.filter((item) => item.categoryId === category.id);
              if (categoryItems.length === 0) return null;
              return (
                <motion.section
                  key={category.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: catIdx * 0.04 }}
                  className="space-y-4"
                >
                  <div className="text-center mb-7">
                    <h2 className="text-2xl font-bold" style={{ color: "#F5E6D3", fontFamily: "'Cairo', sans-serif" }}>
                      {category.name}
                    </h2>
                    <div className="mt-2 mx-auto w-14 h-0.5 rounded-full" style={{ background: "#0d9488" }} />
                    {category.description && (
                      <p className="mt-2 text-xs" style={{ color: "#6b4226" }}>{category.description}</p>
                    )}
                  </div>

                  <div className="grid gap-2.5">
                    {categoryItems.map((item, itemIdx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: itemIdx * 0.03 }}
                        className={`flex items-center justify-between gap-4 px-5 py-4 rounded-2xl ${!item.available ? "opacity-40" : ""}`}
                        style={{
                          background: "rgba(255,255,255,0.035)",
                          border: "1px solid rgba(255,255,255,0.06)",
                        }}
                      >
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-base" style={{ color: "#F5E6D3" }}>{item.name}</h3>
                          {item.description && (
                            <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "#6b4226" }}>{item.description}</p>
                          )}
                          {!item.available && (
                            <span className="text-xs mt-1 inline-block px-2 py-0.5 rounded" style={{ background: "rgba(239,68,68,0.12)", color: "#F87171" }}>نفذت</span>
                          )}
                        </div>
                        <span className="font-bold text-lg shrink-0" style={{ color: "#0d9488" }}>
                          {Number(item.price).toFixed(0)} ج.م
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              );
            })
          )}
        </main>

        <div className="text-center py-8 border-t" style={{ borderColor: "rgba(255,255,255,0.05)", color: "#3d1f0a" }}>
          <p className="text-xs tracking-widest">cup-it · تانطا · شارع محاب</p>
        </div>
      </div>
    </div>
  );
}
