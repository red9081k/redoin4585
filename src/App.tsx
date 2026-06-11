import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  Heart, 
  RefreshCw, 
  ShieldCheck, 
  Truck, 
  MessageSquare, 
  ChevronDown, 
  Award,
  ArrowDown
} from 'lucide-react';

import { PERFUME_COLLECTION, heroImg } from './data/perfumes';
import { Perfume, CartItem, CustomBlend } from './types';

// Components
import Navbar from './components/Navbar';
import PerfumeCard from './components/PerfumeCard';
import PerfumeDetailModal from './components/PerfumeDetailModal';
import InteractiveBlender from './components/InteractiveBlender';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

export default function App() {
  // Navigation & Locale state
  const [lang, setLang] = useState<'ar' | 'en'>('ar'); // Default to Arabic as requested by user's prompt language
  const isAr = lang === 'ar';

  // Shopping cart systems
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customBlends, setCustomBlends] = useState<CustomBlend[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Active detail modal
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Filter systems
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Scent category configuration
  const CATEGORIES = [
    { value: 'all', labelEN: 'All Curations', labelAR: 'كل المجموعات' },
    { value: 'amber', labelEN: 'Amber & Spices', labelAR: 'العنبر والتوابل' },
    { value: 'woody', labelEN: 'Ouds & Woods', labelAR: 'العود والأخشاب' },
    { value: 'floral', labelEN: 'Sensual Florals', labelAR: 'الزهور والورد' },
    { value: 'fresh', labelEN: 'Crisp Freshness', labelAR: 'الحمضيات والانتعاش' }
  ];

  // Helper: Scroll to specific component ID safely
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cart operations
  const handleAddToCart = (perfume: Perfume, size: '50ml' | '100ml', quantity = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.perfume.id === perfume.id && item.selectedSize === size
      );

      if (existingIndex > -1) {
        const copy = [...prevItems];
        copy[existingIndex].quantity += quantity;
        return copy;
      }

      return [...prevItems, { perfume, selectedSize: size, quantity }];
    });
    
    // Auto open cart drawer for feedback
    setIsCartOpen(true);
  };

  const handleAddCustomBlend = (blend: CustomBlend) => {
    setCustomBlends((prevBlends) => [...prevBlends, blend]);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    if (quantity < 1) return;
    setCartItems((prevItems) => {
      const copy = [...prevItems];
      copy[index].quantity = quantity;
      return copy;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prevItems) => prevItems.filter((_, i) => i !== index));
  };

  const handleRemoveCustomBlend = (index: number) => {
    setCustomBlends((prevBlends) => prevBlends.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setCustomBlends([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0) + customBlends.length;

  const handleViewDetails = (perfume: Perfume) => {
    setSelectedPerfume(perfume);
    setIsDetailOpen(true);
  };

  // Filtered array
  const filteredPerfumes = PERFUME_COLLECTION.filter((perfume) => {
    const matchesCategory = activeCategory === 'all' || perfume.category === activeCategory;
    const lowerQuery = searchQuery.toLowerCase();
    const nameMatch = 
      perfume.nameEN.toLowerCase().includes(lowerQuery) || 
      perfume.nameAR.includes(lowerQuery) ||
      perfume.descriptionEN.toLowerCase().includes(lowerQuery) ||
      perfume.descriptionAR.includes(lowerQuery) ||
      perfume.categoryLabelEN.toLowerCase().includes(lowerQuery) ||
      perfume.categoryLabelAR.includes(lowerQuery);
    return matchesCategory && nameMatch;
  });

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-stone-900 font-sans antialiased overflow-x-hidden selection:bg-amber-100 selection:text-amber-900" dir={isAr ? 'rtl' : 'ltr'}>
      
      {/* 1. Header & Navigation */}
      <Navbar
        lang={lang}
        setLang={setLang}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* 2. Hero Section with Generated Widescreen Graphic */}
      <section id="hero-section" className="relative min-h-[80vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with optimized layout */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Areej Luxury Perfume Widescreen Stage"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-102 filter brightness-[0.7] transition-all duration-1000"
          />
          {/* Subtle luxurious dark brass and sand overlays to secure typography readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F5] via-stone-950/40 to-stone-950/70 pointer-events-none" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-6 pt-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[#E0D8C8] text-xs font-semibold tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span>{isAr ? 'عطور نادرة تتحدث عن حضورك' : 'LEGENDARY EXTRACTIONS. COUTURE SENSES.'}</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight leading-none text-white drop-shadow-sm"
          >
            {isAr ? (
              <>
                سِحر الكريستال <br />
                <span className="shimmer-text">وعبق الأصالة الفاخرة</span>
              </>
            ) : (
              <>
                The Scent of Luxury, <br />
                <span className="shimmer-text">Sculpted in Crystal</span>
              </>
            )}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base sm:text-lg text-[#EDEADE] max-w-2xl mx-auto leading-relaxed font-sans font-light h-18 sm:h-12"
          >
            {isAr 
              ? 'مجموعة من العطور المصممة بحرفية عالية لتمنحك أثراً يدوم طويلاً، تم تعبئتها في قوارير فاخرة تليق بذوقك الرفيع.'
              : 'Immerse in persistent essences designed to leave an unforgettable statement trailing. Every flask is curated to be a majestic masterpiece.'
            }
          </motion.p>

          {/* Action Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              id="cta-scrolled-shop"
              onClick={() => handleScrollToSection('collection-section')}
              className="px-8 py-4 bg-[#8C7650] hover:bg-[#A48F6C] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg hover:shadow-xl w-full sm:w-auto"
            >
              {isAr ? 'استعراض روائع التشكيلة' : 'Shop Royal Collection'}
            </button>

            <button
              id="cta-scrolled-blend"
              onClick={() => handleScrollToSection('scent-blender-studio')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-xl border border-white/30 backdrop-blur-xs transition-all cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-amber-100" />
              <span>{isAr ? 'صمّم عِطرك المخصص' : 'Bespoke Blend Studio'}</span>
            </button>
          </motion.div>

          {/* Animated bouncy arrow */}
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="pt-10 flex justify-center cursor-pointer"
            onClick={() => handleScrollToSection('features-row-tag')}
          >
            <ArrowDown className="w-6 h-6 text-[#E0D8C8] opacity-80" />
          </motion.div>
        </div>
      </section>

      {/* 3. Luxury Guarantees Banner Section */}
      <section id="features-row-tag" className="py-8 bg-stone-900 text-stone-200 border-y border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-right">
            
            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              <Truck className="w-6 h-6 text-[#A48F6C] shrink-0" />
              <div className="text-right">
                <h4 className="text-xs font-bold uppercase tracking-wide text-white">{isAr ? 'شحن فائق السرعة' : 'Priority Free Carrier'}</h4>
                <p className="text-[10px] text-stone-400 mt-0.5">{isAr ? 'توصيل مجاني خلال ٢٤ ساعة لكافة السعودية' : 'Same-day dispatch nationwide'}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              <Award className="w-6 h-6 text-[#A48F6C] shrink-0" />
              <div className="text-right">
                <h4 className="text-xs font-bold uppercase tracking-wide text-white">{isAr ? 'ضمان الرضا الذهبي' : 'Golden Satisfaction Return'}</h4>
                <p className="text-[10px] text-stone-400 mt-0.5">{isAr ? 'يمكنك تجربة العينة المرفقة والاسترجاع مجاناً' : 'Try sample miniature first, returns welcome'}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              <ShieldCheck className="w-6 h-6 text-[#A48F6C] shrink-0" />
              <div className="text-right">
                <h4 className="text-xs font-bold uppercase tracking-wide text-white">{isAr ? 'أصالة معتمدة ١٠٠٪' : '100% Certified Formula'}</h4>
                <p className="text-[10px] text-stone-400 mt-0.5">{isAr ? 'زيوت فرنسية نقية معبأة بمقاييس عالمية' : 'Pristine oils filtered in Paris & Riyadh'}</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 justify-center md:justify-start">
              <MessageSquare className="w-6 h-6 text-[#A48F6C] shrink-0" />
              <div className="text-right">
                <h4 className="text-xs font-bold uppercase tracking-wide text-white">{isAr ? 'مستشار العطور الخاص' : 'Personal Scent Concierge'}</h4>
                <p className="text-[10px] text-stone-400 mt-0.5">{isAr ? 'تواصل معنا لمساعدتك في اختيار عطرك المفضل' : 'Direct consulting for sensory advice'}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Perfumes Catalog (Filtering & Grid) */}
      <section id="collection-section" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Row Title */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#8C7650] font-bold">
            {isAr ? 'التشكيلة الحصرية' : 'THE LUXE DISCOVERIES'}
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#1C1917] font-bold mt-2 tracking-tight">
            {isAr ? 'اكتشف الأنواع ومستخلصات الطيف' : 'Olfactory Scent Families'}
          </h2>
          <div className="h-0.5 w-16 bg-[#A48F6C] mx-auto mt-4" />
        </div>

        {/* Searching & Category toggles */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12 bg-white p-5 rounded-2xl border border-stone-100 shadow-sm">
          
          {/* Category Toggle Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none shrink-0" style={{ scrollbarWidth: 'none' }}>
            {CATEGORIES.map((tab) => (
              <button
                key={tab.value}
                id={`cat-filter-${tab.value}`}
                onClick={() => setActiveCategory(tab.value)}
                className={`px-4 py-2 text-xs font-semibold whitespace-nowrap rounded-xl border transition-all cursor-pointer ${
                  activeCategory === tab.value
                    ? 'bg-[#1C1917] border-[#1C1917] text-white shadow-xs'
                    : 'bg-white border-stone-200/60 text-stone-600 hover:border-stone-400'
                }`}
              >
                {isAr ? tab.labelAR : tab.labelEN}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 ${isAr ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="text"
              id="scent-search-field"
              placeholder={isAr ? 'ابحث عن عطر، نفحة (هيل، عود، ياسمين)...' : 'Search by perfume name, notes (oud, rose)...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#8C7650] h-10 ${
                isAr ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'
              }`}
            />
          </div>

        </div>

        {/* Perfume List Grid displaying images with prices */}
        {filteredPerfumes.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-stone-100 shadow-sm max-w-xl mx-auto">
            <p className="text-stone-500 text-sm">
              {isAr 
                ? 'لم نجد أي عطور مطابقة لبحثك. جرب البحث عن مكونات متميزة أخرى كالعنبر والقهوة والهيل.' 
                : 'No olfactory formulas match your strict filter parameters. Try broadening your sensory inquiry.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPerfumes.map((perfume) => (
              <PerfumeCard
                key={perfume.id}
                perfume={perfume}
                lang={lang}
                onViewDetails={handleViewDetails}
                onAddToCart={(perf, sz) => handleAddToCart(perf, sz, 1)}
              />
            ))}
          </div>
        )}

      </section>

      {/* 5. Scent Customizer Interactive Lab */}
      <section className="py-20 bg-[#FAF9F5] border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveBlender 
            lang={lang}
            onAddCustomBlend={handleAddCustomBlend}
          />
        </div>
      </section>

      {/* 6. Brand Heritage Narrative Segment  */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-white rounded-3xl border border-stone-100 shadow-sm z-10 relative overflow-hidden">
        
        {/* Soft background glow circles */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-44 h-44 bg-rose-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#8C7650]">
            {isAr ? 'عِراقة التقطير اليدوي' : 'AN HISTORIC CRUCIBLE'}
          </span>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900">
            {isAr ? 'سر التعبئة والحفر الإمبراطوري' : 'Perfecting Scent Persistent Chemistry'}
          </h2>
          <p className="text-xs md:text-sm text-stone-600 leading-relaxed max-w-xl mx-auto font-sans">
            {isAr 
              ? 'تُصنع عطور أريج بكل فخر في دار زجاج فريدة من نوعها. نستخدم عينات الزيوت الطبيعية والمستحضرات الطبيعية ١٠٠٪ دون تعديلات كيميائية قاسية لتظل النوتة مستقرّة وثابتة في زجاجتك لأكثر من ١٤ ساعة.'
              : 'Our fragrances are matured in micro-batches in custom ceramic cylinders. Using pure extraction from certified natural sources, the olfactory molecules hold their pristine state on your garments for hours.'
            }
          </p>
        </div>
      </section>

      {/* 7. Footer */}
      <Footer lang={lang} />

      {/* Detail Overlay Modal */}
      <PerfumeDetailModal
        perfume={selectedPerfume}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        lang={lang}
        onAddToCart={handleAddToCart}
      />

      {/* Shopping Cart Drawer panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        lang={lang}
        cartItems={cartItems}
        customBlends={customBlends}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onRemoveCustomBlend={handleRemoveCustomBlend}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
