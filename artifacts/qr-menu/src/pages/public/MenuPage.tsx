import { useParams } from "wouter";
import { useGetPublicMenu } from "@workspace/api-client-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Loader2, ChevronDown } from "lucide-react";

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

function QuoteSplash({ quote, businessName }: { quote: { text: string; author?: string | null } | null | undefined; businessName: string }) {
  const isArabic = quote?.text ? /[\u0600-\u06FF]/.test(quote.text) : false;
  const words = quote?.text?.split(" ") ?? [];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  const ornamentVariants = {
    hidden: { scaleX: 0, opacity: 0 },
    visible: { scaleX: 1, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 overflow-hidden" style={{ background: "linear-gradient(135deg, #1A0A03 0%, #2D1205 40%, #1A0A03 100%)" }}>
      {/* Ambient glow circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.18, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, #0d9488 0%, transparent 70%)" }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ duration: 2.5, delay: 0.3 }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full"
          style={{ background: "radial-gradient(circle, #d97706 0%, transparent 70%)" }}
        />
      </div>

      {/* Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-teal-400/40"
          initial={{ opacity: 0, x: `${15 + i * 14}%`, y: "110%" }}
          animate={{ opacity: [0, 0.6, 0], y: "-10%" }}
          transition={{ duration: 4 + i * 0.7, delay: i * 0.5, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {/* Top ornament */}
      <motion.div
        variants={ornamentVariants}
        initial="hidden"
        animate="visible"
        className="w-24 h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent mb-10"
      />

      {/* Logo / name */}
      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.5em" }}
        animate={{ opacity: 0.5, letterSpacing: "0.3em" }}
        transition={{ duration: 1, delay: 0.4 }}
        className="text-teal-300 text-sm uppercase tracking-widest font-light mb-8"
      >
        {businessName}
      </motion.p>

      {/* Quote text */}
      {quote && (
        <div className="max-w-2xl text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={`flex flex-wrap justify-center gap-x-3 gap-y-1 ${isArabic ? "flex-row-reverse" : ""}`}
            dir={isArabic ? "rtl" : "ltr"}
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                variants={wordVariants}
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-relaxed"
                style={{
                  color: "#F5E6D3",
                  textShadow: "0 0 40px rgba(13,148,136,0.3)",
                  fontFamily: isArabic ? "'Cairo', 'Tajawal', serif" : "serif",
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          {quote.author && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: words.length * 0.12 + 0.5, duration: 0.8 }}
              className="mt-8 text-sm tracking-wider"
              style={{ color: "#C9A87A", fontStyle: "italic" }}
              dir={isArabic ? "rtl" : "ltr"}
            >
              — {quote.author}
            </motion.p>
          )}
        </div>
      )}

      {/* Bottom ornament */}
      <motion.div
        variants={ornamentVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.8 }}
        className="w-24 h-px bg-gradient-to-r from-transparent via-teal-400 to-transparent mt-10"
      />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
      >
        <p className="text-xs tracking-widest uppercase" style={{ color: "#9A7A5A" }}>اسكرول للمنيو</p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5" style={{ color: "#0d9488" }} />
        </motion.div>
      </motion.div>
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
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: "#1A0A03" }}>
        <Loader2 className="h-10 w-10 animate-spin mb-4" style={{ color: "#0d9488" }} />
        <p className="animate-pulse" style={{ color: "#9A7A5A" }}>جاري تحميل المنيو...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center" style={{ background: "#1A0A03" }}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: "#EF4444" }}>المنيو غير متاح</h1>
        <p style={{ color: "#9A7A5A" }}>هذا الـ QR قد يكون غير نشط. تواصل مع أحد الموظفين.</p>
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
    <div style={{ background: "#1A0A03" }}>
      {/* === SPLASH SCREEN === */}
      <QuoteSplash quote={randomQuote} businessName={businessName} />

      {/* === SOCIALS + MENU SECTION === */}
      <div style={{ background: "linear-gradient(180deg, #1A0A03 0%, #2C1508 100%)" }}>
        {/* Social buttons */}
        {activeSocials.length > 0 && (
          <div className="pt-16 pb-8 px-6">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center text-xs tracking-widest uppercase mb-6"
              style={{ color: "#9A7A5A" }}
            >
              تابعونا
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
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

        {/* Divider */}
        <div className="flex items-center gap-4 px-8 py-4">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #0d9488, transparent)" }} />
          <span className="text-xs tracking-widest uppercase" style={{ color: "#0d9488" }}>المنيو</span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #0d9488, transparent)" }} />
        </div>

        {/* Menu */}
        <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-20 space-y-16">
          {categories.length === 0 ? (
            <div className="text-center py-12" style={{ color: "#9A7A5A" }}>لا توجد أصناف متاحة حالياً.</div>
          ) : (
            categories.map((category, catIdx) => {
              const categoryItems = menuItems.filter((item) => item.categoryId === category.id);
              if (categoryItems.length === 0) return null;

              return (
                <motion.section
                  key={category.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: catIdx * 0.05 }}
                  className="space-y-5"
                >
                  {/* Category header */}
                  <div className="text-center mb-8">
                    <h2
                      className="text-2xl md:text-3xl font-bold inline-block relative"
                      style={{ color: "#F5E6D3", fontFamily: "'Cairo', serif" }}
                    >
                      {category.name}
                    </h2>
                    <div className="mt-2 mx-auto w-16 h-0.5" style={{ background: "#0d9488" }} />
                    {category.description && (
                      <p className="mt-3 text-sm" style={{ color: "#9A7A5A" }}>{category.description}</p>
                    )}
                  </div>

                  {/* Items */}
                  <div className="grid gap-3">
                    {categoryItems.map((item, itemIdx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: itemIdx * 0.04 }}
                        className={`flex items-center justify-between gap-4 px-5 py-4 rounded-2xl transition-all ${!item.available ? "opacity-50" : ""}`}
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.07)",
                          backdropFilter: "blur(8px)",
                        }}
                      >
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-base leading-snug" style={{ color: "#F5E6D3" }}>{item.name}</h3>
                          {item.description && (
                            <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "#9A7A5A" }}>{item.description}</p>
                          )}
                          {!item.available && (
                            <span className="text-xs mt-1 inline-block px-2 py-0.5 rounded" style={{ background: "rgba(239,68,68,0.15)", color: "#F87171" }}>نفذت</span>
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

        {/* Footer */}
        <div className="text-center py-8 border-t" style={{ borderColor: "rgba(255,255,255,0.06)", color: "#5A3D25" }}>
          <p className="text-xs tracking-widest">cup-it · تانطا · شارع محاب</p>
        </div>
      </div>
    </div>
  );
}
