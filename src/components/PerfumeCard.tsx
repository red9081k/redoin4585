import { motion } from 'motion/react';
import { Star, Flame, Eye, ShoppingBag } from 'lucide-react';
import { Perfume } from '../types';

interface PerfumeCardProps {
  key?: string;
  perfume: Perfume;
  lang: 'ar' | 'en';
  onViewDetails: (perfume: Perfume) => void;
  onAddToCart: (perfume: Perfume, size: '50ml' | '100ml') => void;
}

export default function PerfumeCard({ perfume, lang, onViewDetails, onAddToCart }: PerfumeCardProps) {
  const isAr = lang === 'ar';
  
  // Create beautiful display stars
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5 text-amber-500">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'fill-amber-500' : 'text-stone-300'}`} 
          />
        ))}
        <span className="text-[11px] font-mono font-medium text-stone-500 ml-1">
          {rating.toFixed(1)}
        </span>
      </div>
    );
  };

  return (
    <motion.div
      id={`perfume-card-${perfume.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-[#FDFDFB] rounded-2xl border border-stone-100/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Badge container */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
        <span className="px-3 py-1 text-[10px] sm:text-xs font-medium bg-[#FAF6F0]/90 backdrop-blur-md text-stone-800 rounded-full border border-stone-200/50">
          {isAr ? perfume.categoryLabelAR : perfume.categoryLabelEN}
        </span>
        
        {perfume.featured && (
          <span className="px-3 py-1 text-[10px] sm:text-xs font-semibold bg-amber-600/90 backdrop-blur-md text-white rounded-full flex items-center gap-1">
            <Flame className="w-3 h-3 fill-white" />
            {isAr ? 'الأكثر طلباً' : 'Best Seller'}
          </span>
        )}
      </div>

      {/* Image container with elegant zoom & overlay */}
      <div className="relative aspect-square overflow-hidden bg-[#faf9f6]">
        <motion.img
          src={perfume.image}
          alt={isAr ? perfume.nameAR : perfume.nameEN}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Absolute hover utility buttons overlay */}
        <div className="absolute inset-0 bg-stone-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            id={`quick-view-${perfume.id}`}
            onClick={() => onViewDetails(perfume)}
            className="p-3 bg-white hover:bg-stone-900 hover:text-white text-stone-900 rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
            title={isAr ? 'عرض التفاصيل' : 'View Details'}
          >
            <Eye className="w-5 h-5" />
          </button>
          
          <button
            id={`quick-buy-${perfume.id}`}
            onClick={() => onAddToCart(perfume, '100ml')}
            className="p-3 bg-[#A48F6C] hover:bg-amber-700 text-white rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 duration-350 delay-75"
            title={isAr ? 'أضف للسلة (١٠٠ مل)' : 'Add to Cart (100ml)'}
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Item Info */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="mb-2 flex items-center justify-between">
            {renderStars(perfume.rating)}
            <span className="text-[10px] text-stone-400 font-mono">
              ({perfume.reviewsCount} {isAr ? 'تقييم' : 'reviews'})
            </span>
          </div>

          {/* Title and Tagline */}
          <h3 className="text-lg font-serif font-semibold text-stone-900 tracking-wide mb-1 group-hover:text-amber-800 transition-colors">
            {isAr ? perfume.nameAR : perfume.nameEN}
          </h3>
          <p className="text-xs text-stone-500 font-sans leading-relaxed line-clamp-2 h-8 mb-4">
            {isAr ? perfume.taglineAR : perfume.taglineEN}
          </p>

          {/* Core Scent Notes Badges */}
          <div className="flex flex-wrap gap-1 mb-4 h-6 overflow-hidden">
            {(isAr ? perfume.notesAR.top : perfume.notes.top).slice(0, 3).map((note, index) => (
              <span 
                key={index} 
                className="text-[10px] bg-stone-50 text-stone-500 px-2 py-0.5 rounded border border-stone-200/40"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing Rows & Action */}
        <div className="pt-4 border-t border-stone-100 flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-stone-400 font-mono">
              {isAr ? 'يبدأ من' : 'Starting from'}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-stone-900 font-mono">
                {perfume.prices['50ml']}
              </span>
              <span className="text-xs font-medium text-stone-500">
                {isAr ? 'ر.س' : 'SAR'}
              </span>
            </div>
          </div>

          <button
            id={`btn-discover-${perfume.id}`}
            onClick={() => onViewDetails(perfume)}
            className="text-xs font-semibold px-4 py-2 border border-[#A48F6C]/40 text-[#A28859] hover:bg-[#FAF6F0] hover:border-[#A48F6C] rounded-lg transition-colors cursor-pointer"
          >
            {isAr ? 'اكتشف الشذا' : 'Discover Scent'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
