import { motion, AnimatePresence } from 'motion/react';
import { X, Star, ShieldCheck, Flame, Droplet, Sparkles, Heart } from 'lucide-react';
import { Perfume } from '../types';
import { useState } from 'react';

interface PerfumeDetailModalProps {
  perfume: Perfume | null;
  isOpen: boolean;
  onClose: () => void;
  lang: 'ar' | 'en';
  onAddToCart: (perfume: Perfume, size: '50ml' | '100ml', quantity: number) => void;
}

export default function PerfumeDetailModal({ perfume, isOpen, onClose, lang, onAddToCart }: PerfumeDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<'50ml' | '100ml'>('100ml');
  const [quantity, setQuantity] = useState<number>(1);
  const [isLoved, setIsLoved] = useState<boolean>(false);
  const isAr = lang === 'ar';

  if (!perfume) return null;

  const currentPrice = perfume.prices[selectedSize];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F0E0B]/75 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
          >
            {/* Close Button */}
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="absolute top-4 right-4 md:right-auto md:left-4 z-20 p-2 text-stone-500 hover:text-stone-900 bg-white/80 hover:bg-white rounded-full shadow-md transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Huge Beautiful Zoomable Perfume Image */}
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-full bg-stone-50 relative flex items-center justify-center overflow-hidden">
              <img
                src={perfume.image}
                alt={isAr ? perfume.nameAR : perfume.nameEN}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 via-transparent to-transparent pointer-events-none" />
              
              {/* Scent category in corners */}
              <div className="absolute bottom-5 left-5 right-5 flex justify-between items-center">
                <span className="px-3.5 py-1.5 text-xs font-semibold bg-white/95 backdrop-blur shadow-sm rounded-full text-[#8C7650]">
                  {isAr ? perfume.categoryLabelAR : perfume.categoryLabelEN}
                </span>

                <button
                  onClick={() => setIsLoved(!isLoved)}
                  className="p-2.5 bg-white/95 hover:bg-white rounded-full shadow-md transition-colors"
                >
                  <Heart className={`w-5 h-5 transition-colors ${isLoved ? 'fill-rose-500 text-rose-500' : 'text-stone-400'}`} />
                </button>
              </div>
            </div>

            {/* Right Column: Detailed Sensory Information */}
            <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between max-h-[50vh] md:max-h-[85vh]">
              <div>
                {/* Brand & Stars row */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-widest font-serif font-semibold text-amber-700/80">
                    AREEJ LUXE COLLECTION
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                    <span className="text-xs font-bold font-mono text-stone-800">
                      {perfume.rating.toFixed(1)}
                    </span>
                    <span className="text-[10px] text-stone-400">
                      ({perfume.reviewsCount})
                    </span>
                  </div>
                </div>

                {/* Fragrance Name */}
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-2 leading-tight">
                  {isAr ? perfume.nameAR : perfume.nameEN}
                </h2>

                {/* Scent Tagline */}
                <p className="text-sm font-semibold text-amber-700/90 mb-4 tracking-wide font-sans italic">
                  {isAr ? perfume.taglineAR : perfume.taglineEN}
                </p>

                {/* Full Description */}
                <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-sans mb-6">
                  {isAr ? perfume.descriptionAR : perfume.descriptionEN}
                </p>

                {/* Olfactory Pyramid (الهرم العطري) */}
                <div className="mb-6 p-4 rounded-xl bg-[#FAF9F5] border border-stone-200/30">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    {isAr ? 'الهرم العطري (مكونات العطر)' : 'Olfactory Pyramid & Notes'}
                  </h3>

                  <div className="space-y-3.5 text-xs">
                    {/* Top Note */}
                    <div className="grid grid-cols-4 items-start gap-2">
                      <span className="col-span-1 font-semibold text-stone-700 border-r border-stone-200 md:border-r-0 md:border-l-0 pr-2">
                        {isAr ? 'المقدمة:' : 'Top:'}
                      </span>
                      <span className="col-span-3 text-stone-500 flex flex-wrap gap-1">
                        {(isAr ? perfume.notesAR.top : perfume.notes.top).join(' • ')}
                      </span>
                    </div>

                    {/* Middle Note */}
                    <div className="grid grid-cols-4 items-start gap-2">
                      <span className="col-span-1 font-semibold text-stone-700 border-r border-stone-200 md:border-r-0 pr-2">
                        {isAr ? 'القلب:' : 'Middle:'}
                      </span>
                      <span className="col-span-3 text-stone-500 flex flex-wrap gap-1">
                        {(isAr ? perfume.notesAR.middle : perfume.notes.middle).join(' • ')}
                      </span>
                    </div>

                    {/* Base Note */}
                    <div className="grid grid-cols-4 items-start gap-2">
                      <span className="col-span-1 font-semibold text-stone-700 border-r border-stone-200 md:border-r-0 pr-2">
                        {isAr ? 'القاعدة:' : 'Base:'}
                      </span>
                      <span className="col-span-3 text-[#8C7650] font-medium">
                        {(isAr ? perfume.notesAR.base : perfume.notes.base).join(' • ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Performance stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {/* Intensity */}
                  <div className="p-3 bg-stone-50 rounded-xl flex flex-col justify-between">
                    <span className="text-[10px] text-stone-400 uppercase font-bold tracking-wider mb-1 block">
                      {isAr ? 'التركيز والتميز' : 'Scent Intensity'}
                    </span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Droplet 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < perfume.intensity ? 'fill-amber-600 text-amber-600' : 'text-stone-300'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  {/* Longevity */}
                  <div className="p-3 bg-stone-50 rounded-xl flex flex-col justify-between">
                    <span className="text-[10px] text-stone-400 uppercase font-bold tracking-wider mb-1 block">
                      {isAr ? 'الثبات المقدر' : 'Longevity'}
                    </span>
                    <span className="text-xs font-bold text-stone-800 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-stone-500 fill-stone-100" />
                      {isAr ? perfume.longevityAR : perfume.longevity}
                    </span>
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mb-6">
                  <span className="text-xs font-bold text-stone-800 mb-2 block">
                    {isAr ? 'اختر الحجم:' : 'Select Flask Volume:'}
                  </span>
                  <div className="flex gap-2">
                    {(['50ml', '100ml'] as const).map((size) => (
                      <button
                        key={size}
                        id={`size-toggle-${size}`}
                        onClick={() => setSelectedSize(size)}
                        className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-[#1C1917] border-[#1C1917] text-white shadow-md'
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {size} {size === '50ml' ? (isAr ? '(٥٠ مل)' : '') : (isAr ? '(١٠٠ مل)' : '')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Add to Cart Action Panel */}
              <div className="pt-4 border-t border-stone-100 uppercase">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] text-stone-400 tracking-wider font-bold">
                      {isAr ? 'القيمة الإجمالية' : 'Total Price'}
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl md:text-3xl font-bold text-stone-900 font-mono">
                        {currentPrice * quantity}
                      </span>
                      <span className="text-xs font-medium text-stone-600">
                        {isAr ? 'ريال سعودي' : 'SAR'}
                      </span>
                    </div>
                  </div>

                  {/* Quantity selector */}
                  <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden bg-white">
                    <button
                      id="qty-dec-btn"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-2 hover:bg-stone-50 font-bold font-mono text-stone-600 transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 font-semibold font-mono text-stone-800 text-sm">
                      {quantity}
                    </span>
                    <button
                      id="qty-inc-btn"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3.5 py-2 hover:bg-stone-50 font-bold font-mono text-stone-600 transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Interactive Checkout CTA */}
                <button
                  id="add-to-cart-cta-btn"
                  onClick={() => {
                    onAddToCart(perfume, selectedSize, quantity);
                    onClose();
                  }}
                  className="w-full py-4 bg-[#8C7650] hover:bg-[#705F3F] text-white rounded-xl text-xs md:text-sm font-semibold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl hover:translate-y-[-1px] active:translate-y-[1px]"
                >
                  <Sparkles className="w-4 h-4 fill-white animate-pulse" />
                  {isAr ? 'أضف العطر في حقيبة التسوق' : 'Secure Bottle in Shopping Bag'}
                </button>

                <div className="text-[10px] text-stone-400 mt-3 text-center flex items-center justify-center gap-1 normal-case">
                  <ShieldCheck className="w-3.5 h-3.5 text-stone-400" />
                  {isAr ? 'عطور أصلية ١٠٠٪ مع شحن وتوصيل مجاني فائق السرعة' : '100% Genuine Perfume • Safe Transactions • Secure Priority Express'}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
