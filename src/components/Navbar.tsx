import { ShoppingBag, Globe, Sparkles, Menu, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
  cartCount: number;
  onOpenCart: () => void;
  onScrollToSection: (id: string) => void;
}

export default function Navbar({
  lang,
  setLang,
  cartCount,
  onOpenCart,
  onScrollToSection
}: NavbarProps) {
  const isAr = lang === 'ar';

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-stone-100">
      {/* Top micro promo bar */}
      <div className="bg-stone-900 text-[#E2D4BF] text-[10px] md:text-xs py-2 px-4 text-center font-medium tracking-wider flex items-center justify-center gap-1.5 shrink-0">
        <Sparkles className="w-3.5 h-3.5 fill-[#D4AF37] text-stone-900" />
        <span>
          {isAr 
            ? 'شحن سريع ومجاني لجميع مدن المملكة عند تجاوز المشتريات ٣٥٠ ريال • كود الخصم: AREEJ10' 
            : 'Complimentary Express Shipping above 350 SAR • Exclusive Voucher: AREEJ10'}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Left / Arabic Right Side: Language & Scent selector */}
          <div className="flex items-center gap-3">
            <button
              id="lang-toggler-btn"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-stone-200/80 text-stone-700 hover:bg-[#FAF9F5] hover:border-stone-400 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#8C7650]" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>
          </div>

          {/* Center Brand Identity (Logo) */}
          <div className="flex flex-col items-center select-none">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); onScrollToSection('hero-section'); }}
              className="text-2xl md:text-3xl font-serif font-extrabold tracking-widest text-[#1C1917] hover:opacity-90 transition-opacity flex items-center gap-1"
            >
              <span className="shimmer-text">أريج</span>
              <span className="text-stone-400 font-light text-xl">|</span>
              <span className="font-semibold tracking-[0.2em] text-[#8C7650] text-sm md:text-base">AREEJ</span>
            </a>
            <span className="text-[7px] md:text-[8px] uppercase tracking-[0.3em] text-stone-400 font-bold -mt-0.5">
              HAUTE PARFUMERIE
            </span>
          </div>

          {/* Actions: Shopper Basket */}
          <div className="flex items-center gap-4">
            {/* Nav links on desktop */}
            <nav className="hidden md:flex gap-6 text-xs uppercase font-semibold text-stone-600 tracking-wider">
              <button
                onClick={() => onScrollToSection('collection-section')}
                className="hover:text-[#8C7650] transition-colors cursor-pointer"
              >
                {isAr ? 'التشكيلة الملكية' : 'Collections'}
              </button>
              <button
                onClick={() => onScrollToSection('scent-blender-studio')}
                className="hover:text-[#8C7650] transition-colors cursor-pointer text-amber-700 flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 fill-amber-100" />
                {isAr ? 'مختبر عطورنا' : 'Bespoke Lab'}
              </button>
              <button
                onClick={() => onScrollToSection('craft-heritage')}
                className="hover:text-[#8C7650] transition-colors cursor-pointer"
              >
                {isAr ? 'عراقة التقطير' : 'Our Craft'}
              </button>
            </nav>

            <span className="h-4 w-px bg-stone-200 hidden md:inline" />

            {/* Shopping Basket Trigger */}
            <motion.button
              id="navbar-cart-trigger"
              onClick={onOpenCart}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 bg-[#FAF6F0] hover:bg-[#F3EDE2] text-stone-800 rounded-full transition-colors flex items-center gap-2 cursor-pointer relative"
            >
              <ShoppingBag className="w-5 h-5 text-[#8C7650]" />
              
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#1C1814] text-white text-[10px] rounded-full flex items-center justify-center font-bold font-mono">
                  {cartCount}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}
