import { useParams } from "wouter";
import { useGetPublicMenu } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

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
  {
    key: "whatsapp" as const,
    label: "WhatsApp",
    icon: WhatsAppIcon,
    color: "from-[#25D366] to-[#128C7E]",
    getUrl: (val: string) => `https://wa.me/${val.replace(/[^0-9]/g, "")}`,
  },
  {
    key: "instagram" as const,
    label: "Instagram",
    icon: InstagramIcon,
    color: "from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    getUrl: (val: string) => val,
  },
  {
    key: "tiktok" as const,
    label: "TikTok",
    icon: TikTokIcon,
    color: "from-[#010101] to-[#69C9D0]",
    getUrl: (val: string) => val,
  },
  {
    key: "facebook" as const,
    label: "Facebook",
    icon: FacebookIcon,
    color: "from-[#1877F2] to-[#0d5bbf]",
    getUrl: (val: string) => val,
  },
];

export default function MenuPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, error } = useGetPublicMenu(slug, {
    query: { enabled: !!slug, retry: false },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground animate-pulse">Loading menu...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-3xl font-bold text-destructive mb-2">Menu Unavailable</h1>
        <p className="text-muted-foreground max-w-md">
          This QR code might be inactive or invalid. Please ask a staff member for assistance.
        </p>
      </div>
    );
  }

  const { qrCode, categories, menuItems, randomQuote } = data;
  const businessName = qrCode.businessName || "Our Menu";

  const qrSocials: Record<string, string | null | undefined> = {
    whatsapp: qrCode.whatsapp,
    instagram: qrCode.instagram,
    tiktok: qrCode.tiktok,
    facebook: qrCode.facebook,
  };
  const activeSocials = socialConfig.filter((s) => !!qrSocials[s.key]);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground font-sans pb-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-transparent pt-12 pb-16 px-4 rounded-b-[2.5rem]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-4">
          {randomQuote && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block glassmorphism px-6 py-3 rounded-full text-sm font-medium italic text-primary/80 mb-2"
            >
              "{randomQuote.text}"
              {randomQuote.author && (
                <span className="opacity-60 ml-2 not-italic">— {randomQuote.author}</span>
              )}
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-foreground"
          >
            {businessName}
          </motion.h1>

          {qrCode.description && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-muted-foreground text-lg"
            >
              {qrCode.description}
            </motion.p>
          )}

          {/* Social Media Buttons */}
          {activeSocials.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-3 mt-6"
            >
              {activeSocials.map((social, idx) => {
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
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-semibold text-sm shadow-lg bg-gradient-to-r ${social.color} hover:shadow-xl transition-shadow`}
                  >
                    <Icon />
                    {social.label}
                  </motion.a>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>

      {/* Menu */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 space-y-16">
        {categories.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">No items available right now.</div>
        ) : (
          categories.map((category, catIdx) => {
            const categoryItems = menuItems.filter((item) => item.categoryId === category.id);
            if (categoryItems.length === 0) return null;

            return (
              <motion.section
                key={category.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground inline-block relative">
                    {category.name}
                    <div className="absolute -bottom-2 left-1/4 right-1/4 h-[2px] bg-primary/30 rounded-full" />
                  </h2>
                  {category.description && (
                    <p className="text-muted-foreground mt-4 text-sm max-w-md mx-auto">
                      {category.description}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:gap-5">
                  {categoryItems.map((item, itemIdx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: itemIdx * 0.05 }}
                      className={`glassmorphism rounded-2xl p-4 sm:p-5 flex gap-4 transition-all duration-300 hover:shadow-md ${
                        !item.available ? "opacity-60 grayscale-[0.4]" : ""
                      }`}
                    >
                      <div className="flex-1 min-w-0 flex flex-col justify-center">
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <h3 className="font-bold text-lg text-foreground leading-tight">{item.name}</h3>
                          <span className="font-serif font-semibold text-primary whitespace-nowrap text-lg shrink-0">
                            {Number(item.price).toFixed(2)} ج.م
                          </span>
                        </div>
                        {item.description && (
                          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        )}
                        {!item.available && (
                          <span className="inline-block mt-3 text-xs font-medium bg-secondary text-secondary-foreground px-2 py-1 rounded-md w-max">
                            Sold Out
                          </span>
                        )}
                      </div>

                      {item.imageUrl && (
                        <div className="shrink-0">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="h-20 w-20 sm:h-24 sm:w-24 object-cover rounded-xl shadow-sm"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            );
          })
        )}
      </main>

      <footer className="mt-20 py-8 text-center text-sm text-muted-foreground border-t border-border/50">
        <p>Powered by cup-it QR Menu</p>
      </footer>
    </div>
  );
}
