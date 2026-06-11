import { Sparkles, MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

interface FooterProps {
  lang: 'ar' | 'en';
}

export default function Footer({ lang }: FooterProps) {
  const isAr = lang === 'ar';

  return (
    <footer id="craft-heritage" className="bg-[#1C1917] text-[#EDEADE] pt-16 pb-12 mt-20 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-stone-800">
          
          {/* Column 1: Brand story */}
          <div id="craft-heritage" className="space-y-4">
            <div className="flex flex-col">
              <span className="text-xl font-serif font-extrabold tracking-widest text-[#E0D8C8]">
                {isAr ? 'دار عطور أريج' : 'MAISON AREEJ'}
              </span>
              <span className="text-[9px] tracking-[0.3em] text-[#A48F6C] font-bold">
                HAUTE PARFUMERIE PARIS-RIYADH
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed font-sans">
              {isAr 
                ? 'تأسست دار أريج لتقديم خلاصة التقطير الفرنسي الفاخر ممتزجاً بنفحات العود والعنبر الشرقي النادر لتنعم بتجربة حسية ملكية فريدة.'
                : 'Maison Areej blends the finest French distillations with the rare golden drops of Eastern oud and majestic ambergris.'
              }
            </p>
            <div className="pt-2 text-stone-500 text-xs flex items-center gap-1.5 font-sans">
              <ShieldCheck className="w-4 h-4 text-[#A48F6C]" />
              <span>{isAr ? 'منتجات أصلية ١٠٠٪ معتمدة' : '100% Certified Originals'}</span>
            </div>
          </div>

          {/* Column 2: Boutiques */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#A48F6C]">
              {isAr ? 'صالات عرضنا (البوتيك)' : 'Our Signature Boutiques'}
            </h4>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                <span>
                  <strong>{isAr ? 'الرياض:' : 'Riyadh:'}</strong> {isAr ? 'طريق الأمير محمد بن عبدالعزيز (التحلية)، الرياض' : 'Prince Muhammad Bin Abdulaziz Rd (Tahlia), Riyadh'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
                <span>
                  <strong>{isAr ? 'جدة:' : 'Jeddah:'}</strong> {isAr ? 'نادي اليخوت بجدة، الكورنيش' : 'Jeddah Yacht Club, Corniche'}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours & Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#A48F6C]">
              {isAr ? 'أوقات العمل والدعم' : 'Opening Hours & Support'}
            </h4>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-stone-500 shrink-0" />
                <span>{isAr ? 'يوميًا: ١٠:٠٠ ص - ١١:٠٠ م' : 'Daily: 10:00 AM - 11:00 PM'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-stone-500 shrink-0" />
                <span className="font-mono">+966 50 409 1234</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-stone-500 shrink-0" />
                <span className="font-mono">concierge@areejperfumes.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter simulation */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#A48F6C]">
              {isAr ? 'النشرة الحصرية لصفوة العملاء' : 'Maison Registry'}
            </h4>
            <p className="text-xs text-stone-400">
              {isAr 
                ? 'اشترك لتلقي دعوات إطلاق المجموعات المحدودة وخصوماتنا الحصرية للعملاء المميزين.'
                : 'Subscribe to receive private invitations to limited batch extractions and custom masterclasses.'
              }
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={isAr ? 'بريدك الإلكتروني' : 'Your Email Address'}
                className="flex-1 px-3 py-2 bg-stone-900 border border-stone-800 text-xs text-stone-200 focus:outline-none focus:border-[#A48F6C] rounded"
              />
              <button className="px-3 py-2 bg-[#A48F6C] text-stone-900 text-xs font-bold rounded hover:bg-white transition-all cursor-pointer">
                {isAr ? 'سجلّ' : 'Join'}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Areej Perfumes Ltd. Co. {isAr ? 'جميع الحقوق محفوظة لدار أريج للعطور.' : 'All Scent Formulas Reserved.'}</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-stone-300">{isAr ? 'سياسة الخصوصية' : 'Scent Privacy Policy'}</a>
            <a href="#" className="hover:text-stone-300">{isAr ? 'شروط النقل والمناولة' : 'Terms & Delivery'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
