import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, Tag, CreditCard, ChevronRight, CheckCircle2, Ticket, Gift, Sparkles } from 'lucide-react';
import { CartItem, CustomBlend } from '../types';
import { useState, FormEvent } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'ar' | 'en';
  cartItems: CartItem[];
  customBlends: CustomBlend[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onRemoveCustomBlend: (index: number) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  lang,
  cartItems,
  customBlends,
  onUpdateQuantity,
  onRemoveItem,
  onRemoveCustomBlend,
  onClearCart
}: CartDrawerProps) {
  const isAr = lang === 'ar';
  
  // Checkout flow state: 'cart' | 'checkout' | 'success'
  const [panelStep, setPanelStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  // Coupon state
  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0); // percentages (e.g. 10 for 10% off)
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Checkout form fields
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: 'Riyadh',
    address: '',
    giftWrap: false
  });

  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    const code = coupon.trim().toUpperCase();
    if (code === 'AREEJ10' || code === 'WELCOME') {
      setAppliedDiscount(10);
      setCouponSuccess(isAr ? 'تم تطبيق كود الخصم بنجاح (%١٠ خصم)' : 'Coupon applied successfully! (10% off)');
    } else if (code) {
      setCouponError(isAr ? 'كوبون الخصم غير صحيح' : 'Invalid coupon code');
    }
  };

  // Calculations
  const standardSubtotal = cartItems.reduce((acc, item) => {
    return acc + item.perfume.prices[item.selectedSize] * item.quantity;
  }, 0);

  const bespokeSubtotal = customBlends.reduce((acc, item) => {
    return acc + item.price;
  }, 0);

  const subtotal = standardSubtotal + bespokeSubtotal;
  const discountAmount = Math.round(subtotal * (appliedDiscount / 100));
  const giftWrapFee = formData.giftWrap ? 25 : 0;
  const shippingFee = subtotal > 350 || subtotal === 0 ? 0 : 25; // free over 350 SAR
  const total = subtotal - discountAmount + giftWrapFee + shippingFee;

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0) + customBlends.length;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      return;
    }
    setPanelStep('success');
  };

  const handleCloseAndReset = () => {
    onClose();
    setTimeout(() => {
      setPanelStep('cart');
      setFormData({ name: '', phone: '', city: 'Riyadh', address: '', giftWrap: false });
      setCoupon('');
      setAppliedDiscount(0);
      setCouponSuccess('');
      setCouponError('');
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseAndReset}
            className="absolute inset-0 bg-stone-950/70 backdrop-blur-xs"
          />

          {/* Slider Panel */}
          <div className={`absolute inset-y-0 ${isAr ? 'left-0' : 'right-0'} max-w-full flex`}>
            <motion.div
              initial={{ x: isAr ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-5 border-b border-stone-100 flex items-center justify-between bg-stone-50">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-stone-700" />
                  <span className="text-base font-serif font-bold text-stone-900">
                    {isAr ? 'حقيبة المشتريات' : 'Your Olfactory Bag'}
                  </span>
                  <span className="text-xs bg-amber-700/10 text-amber-900 px-2 py-0.5 rounded-full font-bold font-mono">
                    {totalItemsCount}
                  </span>
                </div>

                <button
                  id="close-cart-drawer"
                  onClick={handleCloseAndReset}
                  className="p-1.5 hover:bg-stone-200 text-stone-500 hover:text-stone-900 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Step 1: Cart Listing */}
              {panelStep === 'cart' && (
                <div className="flex-1 overflow-y-auto p-5 space-y-5">
                  {cartItems.length === 0 && customBlends.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <ShoppingBag className="w-16 h-16 text-stone-300 stroke-[1.2] mb-4" />
                      <h3 className="text-lg font-serif font-semibold text-stone-800">
                        {isAr ? 'حقيبتك لا تزال فارغة' : 'Bag is Intangible'}
                      </h3>
                      <p className="text-xs text-stone-500 max-w-xs mt-1">
                        {isAr 
                          ? 'تنقَّل بين روائع تشكيلتنا واكتشف العبير الذي يلامس حواسك لتضيفه هنا.'
                          : 'Discover our luxury bottles and blend signatures to populate your bespoke carriage.'
                        }
                      </p>
                      <button
                        onClick={handleCloseAndReset}
                        className="mt-6 text-xs font-semibold px-5 py-2.5 bg-stone-900 text-white rounded-lg hover:bg-[#8C7650] transition-colors"
                      >
                        {isAr ? 'استعراض التشكيلة' : 'Start Discoveries'}
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Standard Cart Items */}
                      {cartItems.map((item, index) => (
                        <div
                          key={`standard-${index}`}
                          className="flex gap-4 p-3 bg-stone-50 rounded-xl border border-stone-200/20 hover:border-stone-200 transition-colors"
                        >
                          <img
                            src={item.perfume.image}
                            alt={isAr ? item.perfume.nameAR : item.perfume.nameEN}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 object-cover rounded-lg bg-white shrink-0 border border-stone-100"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start">
                                <h4 className="text-xs md:text-sm font-serif font-bold text-stone-800 line-clamp-1">
                                  {isAr ? item.perfume.nameAR : item.perfume.nameEN}
                                </h4>
                                <button
                                  onClick={() => onRemoveItem(index)}
                                  className="text-stone-400 hover:text-red-500 transition-colors p-0.5"
                                  title={isAr ? 'إزالة' : 'Remove'}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="text-[10px] text-[#8C7650] font-semibold bg-stone-100 px-2 py-0.5 rounded-full mt-1 inline-block">
                                {item.selectedSize} {item.selectedSize === '50ml' && isAr ? '(٥٠ مل)' : ''} {item.selectedSize === '100ml' && isAr ? '(١٠٠ مل)' : ''}
                              </span>
                            </div>

                            <div className="flex justify-between items-center mt-2.5">
                              {/* Quantity Control */}
                              <div className="flex items-center border border-stone-200/60 rounded-lg overflow-hidden bg-white">
                                <button
                                  onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                                  className="px-2 py-1 text-xs hover:bg-stone-50 font-bold font-mono text-stone-500"
                                >
                                  -
                                </button>
                                <span className="px-2 font-mono text-xs font-semibold text-stone-800">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                                  className="px-2 py-1 text-xs hover:bg-stone-50 font-bold font-mono text-stone-500"
                                >
                                  +
                                </button>
                              </div>

                              {/* Price display */}
                              <span className="text-sm font-bold font-mono text-stone-900">
                                {item.perfume.prices[item.selectedSize] * item.quantity} {isAr ? 'ر.س' : 'SAR'}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Custom Scent Blends items */}
                      {customBlends.map((blend, index) => (
                        <div
                          key={`custom-${index}`}
                          className="flex gap-4 p-3 bg-amber-50/50 border border-amber-200/40 rounded-xl"
                        >
                          <div className="w-16 h-16 bg-gradient-to-tr from-amber-500 to-amber-200 rounded-lg shrink-0 flex items-center justify-center p-1.5 shadow-inner">
                            <div className="bg-white/90 rounded p-1 text-center w-full">
                              <span className="text-[6px] block font-mono uppercase text-[#8C7650]">AREEJ</span>
                              <span className="text-[8px] block font-serif font-bold text-stone-800 leading-none truncate max-w-full">
                                {blend.labelName}
                              </span>
                            </div>
                          </div>

                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-start">
                                <div>
                                  <h4 className="text-xs md:text-sm font-serif font-bold text-amber-900 flex items-center gap-1">
                                    <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-amber-200" />
                                    {blend.labelName}
                                  </h4>
                                  <span className="text-[9px] text-stone-500 block truncate leading-relaxed">
                                    {isAr ? 'النفحات:' : 'Notes:'} {blend.topNote} → {blend.middleNote} → {blend.baseNote}
                                  </span>
                                </div>
                                <button
                                  onClick={() => onRemoveCustomBlend(index)}
                                  className="text-stone-400 hover:text-red-500 transition-colors p-0.5"
                                  title={isAr ? 'إزالة' : 'Remove'}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="flex gap-1.5 mt-1.5">
                                <span className="text-[9px] text-stone-600 bg-white border border-stone-200/50 px-2 py-0.5 rounded-full font-bold">
                                  {isAr ? 'تركيب شخصي' : 'Bespoke Blend'}
                                </span>
                                <span className="text-[9px] text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full font-mono font-medium">
                                  {blend.size}
                                </span>
                              </div>
                            </div>

                            <div className="flex justify-between items-center mt-2">
                              <span className="text-[10px] text-stone-400 italic font-medium">
                                {isAr ? 'قارورة حفر ليزر مخصصة' : 'Individually Engraved'}
                              </span>
                              <span className="text-xs md:text-sm font-bold font-mono text-stone-900">
                                {blend.price} {isAr ? 'ر.س' : 'SAR'}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Promo code area */}
                      <div className="pt-4 border-t border-stone-100">
                        <label className="block text-[10px] text-stone-400 font-bold uppercase mb-1.5">
                          {isAr ? 'كوبون الخصم أو الإهداء:' : 'Promo / Voucher Code:'}
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. WELCOME"
                            value={coupon}
                            onChange={(e) => setCoupon(e.target.value)}
                            className="flex-1 px-3 py-2 rounded-lg border border-stone-200 text-xs font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-[#8C7650] h-9"
                          />
                          <button
                            onClick={handleApplyCoupon}
                            className="px-4 py-2 bg-stone-900 text-white font-semibold text-xs rounded-lg hover:bg-stone-800 transition-colors cursor-pointer h-9"
                          >
                            {isAr ? 'تطبيق' : 'Apply'}
                          </button>
                        </div>
                        {couponError && <p className="text-[10px] text-red-500 mt-1 font-medium">{couponError}</p>}
                        {couponSuccess && <p className="text-[10px] text-emerald-600 mt-1 font-medium">{couponSuccess}</p>}
                        
                        <div className="flex items-center gap-1 text-[10px] text-violet-700 font-medium px-2 py-1 bg-violet-50 border border-violet-100 rounded-md mt-2.5">
                          <Ticket className="w-3.5 h-3.5" />
                          <span>{isAr ? 'جرّب الكود: AREEJ10 لخصم ١٠٪ فوري!' : 'Try code: AREEJ10 for a 10% instant discount!'}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Step 2: Shipping Form */}
              {panelStep === 'checkout' && (
                <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-800 mb-2 flex items-center gap-1">
                    <CreditCard className="w-4 h-4 text-amber-700" />
                    {isAr ? 'بيانات الشحن الفائق وتأكيد الطلب:' : 'Priority Priority and Direct Registry:'}
                  </h3>

                  {/* Customer name */}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      {isAr ? 'الاسم بالكامل *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={isAr ? 'مثال: محمد العمري' : 'e.g. Liam Smith'}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#8C7650] h-10"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      {isAr ? 'رقم الهاتف (الخلوي) *' : 'Cell Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={isAr ? 'مثال: 05xxxxxxxxx' : 'e.g. +966 50 123 4567'}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#8C7650] h-10"
                    />
                  </div>

                  {/* City Selection */}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      {isAr ? 'المدينة (الشحن لكافة مدن المملكة)' : 'Delivery City (Express Coverage)'}
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-[#8C7650] h-10"
                    >
                      <option value="Riyadh">{isAr ? 'الرياض' : 'Riyadh'}</option>
                      <option value="Jeddah">{isAr ? 'جدة' : 'Jeddah'}</option>
                      <option value="Dammam">{isAr ? 'الدمام' : 'Dammam'}</option>
                      <option value="Khobar">{isAr ? 'الخبر' : 'Khobar'}</option>
                      <option value="Makkah">{isAr ? 'مكة المكرمة' : 'Makkah'}</option>
                      <option value="Madinah">{isAr ? 'المدينة المنورة' : 'Madinah'}</option>
                    </select>
                  </div>

                  {/* Full address */}
                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      {isAr ? 'تفاصيل العنوان والحي *' : 'Detailed Suite / District Address *'}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder={isAr ? 'الحي، اسم الشارع، معالم قريبة للشارع' : 'District, Street Name, Landmark'}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#8C7650]"
                    />
                  </div>

                  {/* Gift Wrap checkbox with cost */}
                  <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100 flex items-center justify-between mt-4">
                    <div className="flex items-start gap-2">
                      <Gift className="w-5 h-5 text-amber-700 mt-0.5 shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-stone-800 block">
                          {isAr ? 'هل تود طلب تغليف إهداء فاخر؟' : 'Request Signature Gift Box wrapping?'}
                        </span>
                        <span className="text-[10px] text-stone-500">
                          {isAr ? 'علبة مخملية مطعمة بورق شجر دافئ وبطاقة كرت خط حبر (+٢٥ ر.س)' : 'Velvet case, raw foliage wrap, with handwritten script tag (+25 SAR)'}
                        </span>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={formData.giftWrap}
                      onChange={(e) => setFormData({ ...formData, giftWrap: e.target.checked })}
                      className="w-4 h-4 rounded text-amber-800 focus:ring-amber-800"
                    />
                  </div>

                  {/* Payment instruction mimic */}
                  <div className="mt-4 p-3 rounded-xl bg-stone-50 border border-stone-200/50 text-[11px] text-stone-500 leading-relaxed">
                    <span className="font-bold text-stone-800 block mb-1">
                      {isAr ? 'طريقة الدفع الآمنة' : 'Secure Premium Transactions'}
                    </span>
                    {isAr 
                      ? 'الدفع نقداً أو بالبطاقة عند الاستلام لضمان جودة وطمأنينة تسوقك.' 
                      : 'Cash on Delivery or Point of Sale Terminal upon delivery to ensure total convenience.'}
                  </div>

                  {/* Submit holder */}
                  <button type="submit" className="hidden" id="hidden-submit-trigger" />
                </form>
              )}

              {/* Step 3: Success Confirmation Screen */}
              {panelStep === 'success' && (
                <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                  </motion.div>

                  <h3 className="text-2xl font-serif font-bold text-neutral-900 mb-2">
                    {isAr ? 'اكتملت طقوس إعداد طلبك!' : 'Scent Ritual Initiated!'}
                  </h3>
                  
                  <div className="bg-amber-100/30 text-amber-900 px-4 py-1 rounded-full text-xs font-bold font-mono mb-4 inline-block">
                    {isAr ? 'رمز التسجيل: ARJ-4091A' : 'Registry ID: ARJ-4091A'}
                  </div>

                  <p className="text-xs text-stone-500 max-w-sm leading-relaxed mb-6">
                    {isAr
                      ? `شكراً لتسوقك من أريج يا ${formData.name}. تم تأكيد طلبك لشحن فائق السرعة إلى ${formData.city}. جارٍ الآن تجهيز زجاجتك المعطرة بعناية فائقة وسنتصل بك قريباً.`
                      : `Deep thanks for shopping at Areej, dear ${formData.name}. Your priority box will dispatch shortly to ${formData.city}. We are carefully curating and packaging your bottles with pristine care.`
                    }
                  </p>

                  <div className="w-full bg-stone-50 rounded-2xl p-4 text-xs text-stone-500 space-y-1 text-right sm:text-left">
                    <div className="flex justify-between font-mono">
                      <span>{isAr ? 'المستلم:' : 'Consignee:'}</span>
                      <strong className="text-stone-800">{formData.name}</strong>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span>{isAr ? 'المدينة:' : 'Address City:'}</span>
                      <strong className="text-stone-800">{formData.city}</strong>
                    </div>
                    <div className="flex justify-between font-mono">
                      <span>{isAr ? 'قيمة الدفع عند الحضور:' : 'Payment Due:'}</span>
                      <strong className="text-emerald-700 text-sm font-bold">{total} {isAr ? 'ر.س' : 'SAR'}</strong>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onClearCart();
                      handleCloseAndReset();
                    }}
                    className="mt-8 text-xs font-bold px-8 py-3 bg-[#8C7650] text-white rounded-xl hover:bg-stone-900 transition-colors cursor-pointer w-full"
                  >
                    {isAr ? 'العودة لمتجر العطور' : 'Return to Collections'}
                  </button>
                </div>
              )}

              {/* Bottom calculations and buttons summary */}
              {panelStep !== 'success' && (subtotal > 0) && (
                <div className="p-5 border-t border-stone-100 bg-stone-50/80">
                  <div className="space-y-2 mb-4 text-xs font-sans text-stone-600">
                    {/* Subtotal */}
                    <div className="flex justify-between">
                      <span>{isAr ? 'المجموع الفرعي:' : 'Fragrance Subtotal:'}</span>
                      <span className="font-bold font-mono text-stone-900">{subtotal} {isAr ? 'ر.س' : 'SAR'}</span>
                    </div>

                    {/* Discount */}
                    {appliedDiscount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>{isAr ? 'خصم الكوبون (%١٠):' : 'Bespoke Voucher (%10):'}</span>
                        <span className="font-bold font-mono">-{discountAmount} {isAr ? 'ر.س' : 'SAR'}</span>
                      </div>
                    )}

                    {/* Gift Wrap */}
                    {formData.giftWrap && (
                      <div className="flex justify-between text-amber-800">
                        <span>{isAr ? 'صندوق تغليف مخصص:' : 'Luxury Box Wrappings:'}</span>
                        <span className="font-bold font-mono">+{giftWrapFee} {isAr ? 'ر.س' : 'SAR'}</span>
                      </div>
                    )}

                    {/* Shipping */}
                    <div className="flex justify-between">
                      <span>{isAr ? 'الشحن والمناولة:' : 'Express Carrier Delivery:'}</span>
                      <span className="font-bold font-mono text-stone-900">
                        {shippingFee === 0 ? (isAr ? 'مجانًا' : 'FREE') : `${shippingFee} SAR`}
                      </span>
                    </div>

                    {/* Grand Total */}
                    <div className="flex justify-between text-sm pt-2 border-t border-stone-200/50 text-stone-900 font-bold">
                      <span className="font-serif">{isAr ? 'الإجمالي النهائي:' : 'Final Grand Total:'}</span>
                      <span className="font-mono text-base text-amber-800">{total} {isAr ? 'ر.س' : 'SAR'}</span>
                    </div>
                  </div>

                  {/* Primary Button */}
                  {panelStep === 'cart' ? (
                    <button
                      id="proceed-to-checkout-btn"
                      onClick={() => setPanelStep('checkout')}
                      className="w-full py-4 bg-stone-900 hover:bg-[#8C7650] text-white rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <span>{isAr ? 'استكمال الطلب السريع' : 'Proceed to Registry and Delivery'}</span>
                      <ChevronRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <button
                      id="submit-registry-btn"
                      onClick={() => {
                        const trigger = document.getElementById('hidden-submit-trigger');
                        if (trigger) trigger.click();
                      }}
                      className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <Sparkles className="w-4 h-4 fill-white animate-pulse" />
                      <span>{isAr ? 'تأكيد وإرسال طلب العطور' : 'Authorize Delivery Code'}</span>
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
