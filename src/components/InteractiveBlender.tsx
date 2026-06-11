import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, Check, RotateCcw, Droplets, Info } from 'lucide-react';
import { SCENT_NOTES_SELECTION, BOTTLE_STYLES } from '../data/perfumes';
import { CustomBlend, Perfume } from '../types';

interface InteractiveBlenderProps {
  lang: 'ar' | 'en';
  onAddCustomBlend: (blend: CustomBlend) => void;
}

export default function InteractiveBlender({ lang, onAddCustomBlend }: InteractiveBlenderProps) {
  const isAr = lang === 'ar';

  const [topNote, setTopNote] = useState(SCENT_NOTES_SELECTION.top[0].value);
  const [middleNote, setMiddleNote] = useState(SCENT_NOTES_SELECTION.middle[0].value);
  const [baseNote, setBaseNote] = useState(SCENT_NOTES_SELECTION.base[0].value);
  const [bottleStyle, setBottleStyle] = useState(BOTTLE_STYLES[0].value);
  const [labelName, setLabelName] = useState('');
  const [size, setSize] = useState<'50ml' | '100ml'>('100ml');
  const [isOrdered, setIsOrdered] = useState(false);

  // Derive active selections
  const activeTopNote = SCENT_NOTES_SELECTION.top.find(n => n.value === topNote)!;
  const activeMiddleNote = SCENT_NOTES_SELECTION.middle.find(n => n.value === middleNote)!;
  const activeBaseNote = SCENT_NOTES_SELECTION.base.find(n => n.value === baseNote)!;
  const activeBottle = BOTTLE_STYLES.find(b => b.value === bottleStyle)!;

  // Base pricing
  const basePrice = size === '50ml' ? 340 : 495;

  const handleReset = () => {
    setTopNote(SCENT_NOTES_SELECTION.top[0].value);
    setMiddleNote(SCENT_NOTES_SELECTION.middle[0].value);
    setBaseNote(SCENT_NOTES_SELECTION.base[0].value);
    setBottleStyle(BOTTLE_STYLES[0].value);
    setLabelName('');
    setSize('100ml');
  };

  const handleOrder = () => {
    const blend: CustomBlend = {
      baseNote: isAr ? activeBaseNote.labelAR : activeBaseNote.labelEN,
      middleNote: isAr ? activeMiddleNote.labelAR : activeMiddleNote.labelEN,
      topNote: isAr ? activeTopNote.labelAR : activeTopNote.labelEN,
      bottleStyle: isAr ? activeBottle.labelAR : activeBottle.labelEN,
      labelName: labelName.trim() || (isAr ? 'عطري الخاص' : 'My Signature'),
      size,
      price: basePrice
    };

    onAddCustomBlend(blend);
    setIsOrdered(true);
    setTimeout(() => setIsOrdered(false), 3000);
  };

  return (
    <div id="scent-blender-studio" className="bg-[#FAF9F5] border border-stone-200/50 rounded-3xl p-6 lg:p-10 shadow-sm">
      <div className="max-w-3xl mx-auto text-center mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 border border-amber-200/40 text-xs font-semibold rounded-full uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 fill-amber-300 text-amber-600" />
          {isAr ? 'تصميم حصري خاص بك' : 'Haute Couture Perfumerie'}
        </span>
        <h2 className="text-3xl lg:text-4xl font-serif text-stone-900 font-bold mb-3 tracking-tight">
          {isAr ? 'صمّم عِطرك الخاص ذو التوقيع الشخصي' : 'Bespoke Scent Blend Studio'}
        </h2>
        <p className="text-sm text-stone-600 max-w-xl mx-auto leading-relaxed h-12 lg:h-10">
          {isAr 
            ? 'امتزج بعبقك وائتلف بنفحاتك المفضلة، وسنقوم بتركيب عطرك الفاخر يدوياً وإرساله لك في زجاجة محفورة مخصصة.'
            : 'Unleash your olfactory soul. Select your delicate notes, design your bottle, and we will hand-craft your unique scent.'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-10">
        {/* Left Column: Animated Bottle Virtualizer */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-white rounded-2xl border border-stone-200/30 p-6 shadow-xs relative min-h-[400px]">
          
          <div className="absolute top-4 left-4 flex gap-1 items-center text-[10px] text-stone-400 font-medium">
            <Droplets className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
            <span>{isAr ? 'تركيز العطر: عالي جداً' : 'Extrait de Parfum'}</span>
          </div>

          {/* Interactive Bottle Representation */}
          <div className="relative w-56 h-80 flex flex-col justify-end pb-8">
            {/* Bottle Atomizer Head */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-8 h-12 flex flex-col items-center z-10">
              <div className="w-4 h-6 bg-stone-300 rounded-xs border-b border-stone-400" />
              <div className="w-10 h-3 bg-[#D4AF37] rounded-full shadow-lg" />
              <div className="w-6 h-5 bg-[#C59B27]" />
            </div>

            {/* Glowing Liquid Sphere/Gradients */}
            <motion.div
              layout
              className={`w-full h-48 rounded-3xl relative overflow-hidden flex flex-col items-center justify-center p-3 transition-all duration-500 shadow-xl ${activeBottle.colorClass}`}
            >
              {/* Refraction lines */}
              <div className="absolute inset-0 bg-linear-to-tr from-white/10 via-transparent to-white/10 opacity-70 pointer-events-none" />
              
              {/* Dynamic Scent layers reflected visually */}
              <div className="absolute bottom-0 left-0 right-0 h-4/5 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
              
              {/* Bubbles animation */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-40 animate-[pulse_2s_infinite]" />

              {/* Fragrance custom text box */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-11/12 py-5 px-3 bg-white/90 border border-stone-200/60 rounded-xl text-center shadow-lg backdrop-blur-xs flex flex-col justify-center items-center z-20"
              >
                <div className="text-[9px] uppercase tracking-widest text-[#8C7650] font-bold font-serif">
                  {isAr ? 'عبق مخصص حُبّاً' : 'Maison de Areej'}
                </div>
                
                {/* Custom User-entered Label */}
                <div className="text-sm font-serif font-bold text-stone-800 line-clamp-1 h-6 py-0.5 max-w-full">
                  {labelName.trim() || (isAr ? 'مستخلص خاص' : 'Signature')}
                </div>

                <div className="h-px w-10 bg-[#E0D8C8] my-1.5" />

                {/* Derived notes overview listed on label for prestige feel */}
                <div className="text-[8px] font-mono font-medium text-stone-400 uppercase tracking-tighter">
                  {topNote.toUpperCase()} • {middleNote.toUpperCase()} • {baseNote.toUpperCase()}
                </div>
              </motion.div>
            </motion.div>

            {/* Scent mist overlay effect */}
            <div className="absolute -top-10 left-0 right-0 flex justify-center pointer-events-none">
              <span className="w-16 h-16 bg-amber-400/10 rounded-full blur-xl animate-ping" />
            </div>
          </div>

          {/* Reset button inside preview */}
          <button
            onClick={handleReset}
            className="absolute bottom-4 right-4 text-xs font-semibold text-stone-400 hover:text-[#8C7650] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isAr ? 'مسح التعديلات' : 'Reset Design'}
          </button>
        </div>

        {/* Right Column: Custom Selections (Wizard) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Note 1: Top Note */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-stone-800 mb-2">
                {isAr ? '١. النفحة الأولى (مقدمة الطيف العطري):' : '1. Top Layer (First Impression):'}
              </label>
              <div className="flex flex-wrap gap-2">
                {SCENT_NOTES_SELECTION.top.map((note) => (
                  <button
                    key={note.value}
                    onClick={() => setTopNote(note.value)}
                    className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                      topNote === note.value
                        ? 'bg-amber-800 border-amber-800 text-white shadow-xs'
                        : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {isAr ? note.labelAR : note.labelEN}
                  </button>
                ))}
              </div>
            </div>

            {/* Note 2: Middle Note */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-stone-800 mb-2">
                {isAr ? '٢. النبض القلبي (قلب العطر الأساسي):' : '2. Heart Layer (Core Signature):'}
              </label>
              <div className="flex flex-wrap gap-2">
                {SCENT_NOTES_SELECTION.middle.map((note) => (
                  <button
                    key={note.value}
                    onClick={() => setMiddleNote(note.value)}
                    className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                      middleNote === note.value
                        ? 'bg-stone-900 border-stone-900 text-white shadow-xs'
                        : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {isAr ? note.labelAR : note.labelEN}
                  </button>
                ))}
              </div>
            </div>

            {/* Note 3: Base Note */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-stone-800 mb-2">
                {isAr ? '٣. ترسيخ الأثر (قاعدة العطر الثابتة وعمق العبق):' : '3. Base Layer (Sensual Legacy & Fixative):'}
              </label>
              <div className="flex flex-wrap gap-2">
                {SCENT_NOTES_SELECTION.base.map((note) => (
                  <button
                    key={note.value}
                    onClick={() => setBaseNote(note.value)}
                    className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                      baseNote === note.value
                        ? 'bg-[#89734D] border-[#89734D] text-white shadow-xs'
                        : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'
                    }`}
                  >
                    {isAr ? note.labelAR : note.labelEN}
                  </button>
                ))}
              </div>
            </div>

            {/* Note 4: Flask design selection */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-stone-800 mb-2">
                {isAr ? '٤. زجاجة قارورة العطر الفاخرة:' : '4. Luxury Flask Geometry:'}
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {BOTTLE_STYLES.map((style) => (
                  <button
                    key={style.value}
                    onClick={() => setBottleStyle(style.value)}
                    className={`p-2.5 rounded-xl border text-xs text-stone-700 font-medium flex items-center gap-2 transition-all cursor-pointer ${
                      bottleStyle === style.value
                        ? 'border-neutral-900 bg-neutral-50 font-semibold ring-1 ring-neutral-900'
                        : 'bg-white border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full ${style.colorClass} shadow-inner shrink-0`} />
                    <span className="truncate">{isAr ? style.labelAR : style.labelEN}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Note 5: Label Name Typings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-stone-800 mb-1.5">
                  {isAr ? '٥. النص المكتوب على القارورة البلاتينية:' : '5. Engraving Label Text (Up to 16 chars):'}
                </label>
                <input
                  type="text"
                  maxLength={16}
                  placeholder={isAr ? 'مثال: وجد / عطر أثري' : 'e.g. Amber Gold / Oud Royal'}
                  value={labelName}
                  onChange={(e) => setLabelName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 bg-white text-stone-800 font-sans focus:outline-none focus:ring-1 focus:ring-[#8C7650] text-xs h-10"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-stone-800 mb-1.5">
                  {isAr ? '٦. حجم عبوة العطر المعبأ:' : '6. Flask Fill Volume:'}
                </label>
                <div className="flex gap-2 h-10">
                  {(['50ml', '100ml'] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => setSize(v)}
                      className={`flex-1 rounded-xl text-xs font-semibold font-mono tracking-wider transition-all cursor-pointer border ${
                        size === v
                          ? 'bg-[#1C1917] border-[#1C1917] text-white'
                          : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      {v === '50ml' ? (isAr ? '٥٠ مل' : '50ml') : (isAr ? '١٠٠ مل' : '100ml')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Checkout */}
          <div className="mt-8 pt-6 border-t border-stone-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-stone-400 uppercase font-bold block">
                {isAr ? 'قيمة التركيب الحصري شامل الحفر والزجاجة والشحن' : 'Price for Bespoke Handbuilt Flask'}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-stone-900 font-mono">
                  {basePrice}
                </span>
                <span className="text-xs font-semibold text-stone-500">
                  {isAr ? 'ريال سعودي' : 'SAR'}
                </span>
              </div>
            </div>

            <button
              id="order-bespoke-scent-btn"
              onClick={handleOrder}
              disabled={isOrdered}
              className={`px-8 py-3.5 rounded-xl text-xs md:text-sm font-semibold tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-md ${
                isOrdered
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#89734D] hover:bg-amber-900 text-white hover:shadow-lg'
              }`}
            >
              {isOrdered ? (
                <>
                  <Check className="w-4 h-4" />
                  {isAr ? 'تم حفظ التعديل! تفقد الحقيبة' : 'Signature Saved! Added to Bag'}
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 fill-white" />
                  {isAr ? 'أضف عطري الحصري للحقيبة' : 'Secure Bespoke Blend in Bag'}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Info Warning Tip */}
      <div className="mt-6 flex items-start gap-2 text-[11px] text-stone-400 bg-stone-100/50 p-3 rounded-xl">
        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p>
          {isAr 
            ? 'ملاحظة: هذا عطر مصمم خصيصاً على ذوقك الفريد، سيصلك في عبوة فاخرة محايدة ومغلفة بشريط من الحرير المنسوج مضافاً إليه بطاقة إهداء فاخرة.'
            : 'Please note: Bespoke fragrances are tailored individually. They will arrive in a specialized double-layered casing wrapped in hand-woven raw silk ribbon with a personalized calligraphic registry card.'
          }
        </p>
      </div>
    </div>
  );
}
