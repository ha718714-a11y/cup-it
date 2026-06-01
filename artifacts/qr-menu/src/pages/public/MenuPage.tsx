import { useParams } from "wouter";
import { useGetPublicMenu } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Instagram, Facebook, MessageCircle } from "lucide-react";
import { FaTiktok } from "react-icons/fa"; // fallback for tiktok since lucide doesn't have it natively

export default function MenuPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, error } = useGetPublicMenu(slug, {
    query: {
      enabled: !!slug,
      retry: false
    }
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
          This QR code might be inactive, invalid, or the menu is currently unavailable. Please ask a staff member for assistance.
        </p>
      </div>
    );
  }

  const { qrCode, categories, menuItems, randomQuote } = data;
  const businessName = qrCode.businessName || "Our Menu";

  const renderSocials = () => {
    const socials = [
      { url: qrCode.whatsapp, icon: MessageCircle, label: "WhatsApp" },
      { url: qrCode.instagram, icon: Instagram, label: "Instagram" },
      { url: qrCode.facebook, icon: Facebook, label: "Facebook" },
      { url: qrCode.tiktok, icon: FaTiktok, label: "TikTok" },
    ].filter(s => !!s.url);

    if (socials.length === 0) return null;

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center gap-4 mt-6"
      >
        {socials.map((social, idx) => {
          const Icon = social.icon;
          return (
            <a 
              key={idx} 
              href={social.url!} 
              target="_blank" 
              rel="noreferrer"
              className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              aria-label={social.label}
            >
              <Icon className="h-5 w-5" />
            </a>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-primary/30 font-sans pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-primary/5 pt-12 pb-16 px-4 rounded-b-[2.5rem]">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
          {randomQuote && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block glassmorphism px-6 py-3 rounded-full text-sm font-medium italic text-primary/80 mb-4"
            >
              "{randomQuote.text}"
              {randomQuote.author && <span className="opacity-70 ml-2">- {randomQuote.author}</span>}
            </motion.div>
          )}
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground"
          >
            {businessName}
          </motion.h1>
          
          {qrCode.description && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg"
            >
              {qrCode.description}
            </motion.p>
          )}

          {renderSocials()}
        </div>
      </div>

      {/* Menu Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 space-y-16">
        {categories.length === 0 ? (
          <div className="text-center text-muted-foreground py-12">
            No items available right now.
          </div>
        ) : (
          categories.map((category, catIdx) => {
            const categoryItems = menuItems.filter(item => item.categoryId === category.id);
            if (categoryItems.length === 0) return null;

            return (
              <motion.section 
                key={category.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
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

                <div className="grid gap-4 sm:gap-6">
                  {categoryItems.map((item, itemIdx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: itemIdx * 0.05 }}
                      className={`glassmorphism rounded-2xl p-4 sm:p-5 flex gap-4 transition-all duration-300 hover:shadow-md ${!item.available ? 'opacity-60 grayscale-[0.5]' : ''}`}
                    >
                      <div className="flex-1 min-w-0 flex flex-col justify-center">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="font-bold text-lg text-foreground truncate pr-2">
                            {item.name}
                          </h3>
                          <span className="font-serif font-medium text-primary whitespace-nowrap text-lg">
                            ${Number(item.price).toFixed(2)}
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
        <p>Powered by Hassan QR Menu</p>
      </footer>
    </div>
  );
}
