import { Perfume } from '../types';

import royalAmberImg from '../assets/images/royal_amber_1781160150439.png';
import midnightRoseImg from '../assets/images/midnight_rose_1781160164052.png';
import azureCoastImg from '../assets/images/azure_coast_1781160178037.png';
import jasmineBloomImg from '../assets/images/jasmine_bloom_1781160188506.png';
import velvetOudImg from '../assets/images/velvet_oud_1781160204586.png';
import heroImg from '../assets/images/perfume_hero_banner_1781160222246.png';

export { heroImg };

export const PERFUME_COLLECTION: Perfume[] = [
  {
    id: 'royal-amber',
    nameEN: 'Royal Amber',
    nameAR: 'العنبر الملكي',
    taglineEN: 'Eternal warmth and majestic presence',
    taglineAR: 'دفء أزلي وحضور ملوكي ساحر',
    descriptionEN: 'An opulently warm, spicy amber composition layered with precious spices. Rich amber, dry wood notes, and sweet vanilla converge to create a majestic aura of mystery and confidence.',
    descriptionAR: 'تركيبة شرقية فاخرة من العنبر الدافئ والتوابل الثمينة. يلتقي العنبر الكثيف مع الأخشاب الجافة والفانيليا الناعمة ليمنحك هالة ملوكية غامضة تفيض بالثقة والجاذبية.',
    category: 'amber',
    categoryLabelEN: 'Warm Amber & Spice',
    categoryLabelAR: 'العنبر والتوابل الدافئة',
    image: royalAmberImg,
    prices: {
      '50ml': 320,
      '100ml': 480
    },
    notes: {
      top: ['Cardamom', 'Cinnamon', 'Bergamot'],
      middle: ['Saffron', 'Labdanum', 'Incense'],
      base: ['Ambergris', 'Sandalwood', 'Vanilla Bean', 'Patchouli']
    },
    notesAR: {
      top: ['الهيل', 'القرفة', 'البرغموت'],
      middle: ['الزعفران', 'اللابدانوم', 'البخور'],
      base: ['العنبر الخام', 'خشب الصندل', 'قرون الفانيليا', 'الpatchouli']
    },
    intensity: 4,
    longevity: '12+ Hours',
    longevityAR: 'أكثر من 12 ساعة',
    rating: 4.9,
    reviewsCount: 142,
    featured: true
  },
  {
    id: 'velvet-oud',
    nameEN: 'Velvet Oud',
    nameAR: 'العود المخملي',
    taglineEN: 'A mystical sensory journey of rare agarwood',
    taglineAR: 'رحلة حسية غامضة في أعماق العود النادر',
    descriptionEN: 'Rich agarwood softened by silky violet and luxurious rose damascena. Embossed with leather and sweet benzoin, Velvet Oud leaves an unforgettable, smoky statement trail.',
    descriptionAR: 'نفحات العود الفاخر والعميق تمتزج بنعومة مخملية مع أوراق البنفسج والورد الدمشقي. معزز بلمسة دافئة من الجلد والجاوي ليترك خلفك أثراً شرقياً غامضاً لا ينسى.',
    category: 'woody',
    categoryLabelEN: 'Mystic Oud & Wood',
    categoryLabelAR: 'العود والأخشاب الغامضة',
    image: velvetOudImg,
    prices: {
      '50ml': 350,
      '100ml': 520
    },
    notes: {
      top: ['Pear', 'Saffron', 'Raspberry'],
      middle: ['Damask Rose', 'Violet', 'Jasmin'],
      base: ['Laotian Oud', 'Leather', 'Amber', 'Benzoin']
    },
    notesAR: {
      top: ['الكمثرى', 'الزعفران', 'توت العليق'],
      middle: ['الورد الدمشقي', 'البنفسج', 'الياسمين'],
      base: ['العود اللاوسي النادر', 'الجلد الفاخر', 'العنبر', 'الجاوي الدافئ']
    },
    intensity: 5,
    longevity: '14+ Hours',
    longevityAR: 'أكثر من 14 ساعة',
    rating: 5.0,
    reviewsCount: 98,
    featured: true
  },
  {
    id: 'midnight-rose',
    nameEN: 'Midnight Rose',
    nameAR: 'وردة منتصف الليل',
    taglineEN: 'Seductive red rose lost in velvet darkness',
    taglineAR: 'وردة حمراء حريرية تائهة في ظلمة الليل الفاخرة',
    descriptionEN: 'A deep, passionate dark rose perfume intertwined with patchouli, blackcurrant, and cedarwood. Perfect for sensual, starry evenings where elegance is the only word spoken.',
    descriptionAR: 'عبير الورد الأحمر الداكن والشغوف يمتزج بشكل مثالي مع الباتشولي، الكشمش الأسود وخشب الأرز الدافئ. عطر ساحر مخصص لليالي الشاعرية الفاخرة التي تسحر القلوب بكل هدوء.',
    category: 'floral',
    categoryLabelEN: 'Seductive Floral',
    categoryLabelAR: 'الزهور الشاعرية والشرقية',
    image: midnightRoseImg,
    prices: {
      '50ml': 290,
      '100ml': 440
    },
    notes: {
      top: ['Blackcurrant', 'Pink Pepper', 'Raspberry'],
      middle: ['Rose Absolute', 'Jasmine', 'Peony'],
      base: ['White Musk', 'Patchouli', 'Virginia Cedarwood', 'Vanilla']
    },
    notesAR: {
      top: ['الكشمش الأسود', 'الفلفل الوردي', 'توت العليق'],
      middle: ['مستخلص الورد النقي', 'الياسمين الناعم', 'زهرة الفاوانيا'],
      base: ['المسك الأبيض', 'الباتشولي', 'خشب الأرز', 'الفانيليا الفاخرة']
    },
    intensity: 4,
    longevity: '10+ Hours',
    longevityAR: 'أكثر من 10 ساعات',
    rating: 4.8,
    reviewsCount: 115,
    featured: false
  },
  {
    id: 'azure-coast',
    nameEN: 'Azure Coast',
    nameAR: 'الساحل الفيروزي',
    taglineEN: 'Sunlit Mediterranean breeze and ocean splash',
    taglineAR: 'بريق البحر الأبيض المتوسط ونسمات البحر المنعشة',
    descriptionEN: 'An invigorating, crisp maritime fragrance bursting with sea salt, bright Italian neroli, and sun-kissed citrus. Transport your senses to a yacht overlooking the pristine Amalfi coast.',
    descriptionAR: 'عطر مائي منعش متلألئ بنفحات ملح البحر، زهور النيرولي الإيطالية المشرقة والحمضيات المشمسة. ينقل حواسك فوراً إلى رحلة بحرية فاخرة تطل على شواطئ أمالفي الرائعة.',
    category: 'fresh',
    categoryLabelEN: 'Fresh Marine & Citrus',
    categoryLabelAR: 'الحمضيات والموجات البحرية',
    image: azureCoastImg,
    prices: {
      '50ml': 280,
      '100ml': 395
    },
    notes: {
      top: ['Calabrian Bergamot', 'Seasalt Accord', 'Grapefruit'],
      middle: ['Neroli', 'Rosemary', 'Seaweed'],
      base: ['White Cedar', 'Ambroxan', 'Vetyver', 'Warm Musk']
    },
    notesAR: {
      top: ['البرغموت الإيطالي', 'اتفاق ملح البحر', 'الجريب فروت'],
      middle: ['زهور النيرولي', 'إكليل الجبل', 'أعشاب البحر واليود'],
      base: ['الأرز الأبيض', 'الأمبروكسان', 'النجيل الهندي', 'المسك الدافئ']
    },
    intensity: 3,
    longevity: '8+ Hours',
    longevityAR: 'أكثر من 8 ساعات',
    rating: 4.7,
    reviewsCount: 167,
    featured: false
  },
  {
    id: 'jasmine-bloom',
    nameEN: 'Jasmine Bloom',
    nameAR: 'زهور الياسمين والكمثرى',
    taglineEN: 'A radiant symphony of spring fields and white petals',
    taglineAR: 'سمفونية مشرقة من حقول الربيع والبتلات البيضاء',
    descriptionEN: 'A breath of fresh morning air in a garden of blooming white flowers. Creamy sambac jasmine, luscious green pear, and light cashmere wood create a comforting, feminine sanctuary.',
    descriptionAR: 'عبير يشبه نسيم الصباح العليل في حديقة غناء تملؤها البتلات البيضاء والياسمين السامباك، مع شرائح الكمثرى الخضراء اللذيذة وأخشاب الكشمير المهدئة.',
    category: 'floral',
    categoryLabelEN: 'Powdery White Floral',
    categoryLabelAR: 'زهور بيضاء مخملية وبودرية',
    image: jasmineBloomImg,
    prices: {
      '50ml': 270,
      '100ml': 380
    },
    notes: {
      top: ['Fresh Green Pear', 'Mandarin', 'Bergamot'],
      middle: ['Sambac Jasmine', 'Tuberose', 'Orange Blossom'],
      base: ['Cashmere Wood', 'White Patchouli', 'Sandalwood', 'Vanilla']
    },
    notesAR: {
      top: ['الكمثرى الخضراء', 'اليوسفي', 'البرغموت'],
      middle: ['ياسمين سامباك', 'زهرة مسك الروم', 'زهر البرتقال'],
      base: ['أخشاب الكشمير', 'الباتشولي الأبيض', 'خشب الصندل', 'الفانيليا']
    },
    intensity: 3,
    longevity: '9+ Hours',
    longevityAR: 'أكثر من 9 ساعات',
    rating: 4.9,
    reviewsCount: 84,
    featured: false
  }
];

export const SCENT_NOTES_SELECTION = {
  top: [
    { value: 'bergamot', labelEN: 'Calabrian Bergamot 🍋', labelAR: 'برغموت كالابريا 🍋' },
    { value: 'saffron', labelEN: 'Royal Saffron 🍂', labelAR: 'الزعفران الملكي 🍂' },
    { value: 'cardamom', labelEN: 'Green Cardamom 🌱', labelAR: 'الهيل الأخضر 🌱' },
    { value: 'pear', labelEN: 'Fresh Green Pear 🍐', labelAR: 'الكمثرى الخضراء 🍐' },
    { value: 'mandarin', labelEN: 'Sweet Mandarin 🍊', labelAR: 'اليوسفي الحلو 🍊' }
  ],
  middle: [
    { value: 'damask_rose', labelEN: 'Damask Rose 🌹', labelAR: 'الورد الدمشقي 🌹' },
    { value: 'jasmine', labelEN: 'Sambac Jasmine 🌸', labelAR: 'الياسمين البلدي 🌸' },
    { value: 'incense', labelEN: 'Siberian Incense 💨', labelAR: 'البخور النقي 💨' },
    { value: 'neroli', labelEN: 'Orange Blossom 🌼', labelAR: 'زهر البرتقال (النيرولي) 🌼' },
    { value: 'tuberose', labelEN: 'Mystic Tuberose 💮', labelAR: 'زهرة مسك الروم 💮' }
  ],
  base: [
    { value: 'laotian_oud', labelEN: 'Laotian Oud 🪵', labelAR: 'العود اللاوسي الفاخر 🪵' },
    { value: 'ambergris', labelEN: 'Natural Ambergris 🕯️', labelAR: 'العنبر الحيواني 🕯️' },
    { value: 'sandalwood', labelEN: 'Mysore Sandalwood 🪵', labelAR: 'صندل مايسور الهندي 🪵' },
    { value: 'white_musk', labelEN: 'Imperial White Musk 🥛', labelAR: 'المسك الأبيض الإمبراطوري 🥛' },
    { value: 'leather', labelEN: 'Tuscan Leather 💼', labelAR: 'الجلد التوسكاني الفاخر 💼' }
  ]
};

export const BOTTLE_STYLES = [
  { value: 'gold_facets', labelEN: 'Crystalline Gold Prism', labelAR: 'منشور ذهبي كريستالي', colorClass: 'bg-gradient-to-tr from-amber-500 via-yellow-200 to-amber-600' },
  { value: 'matte_onyx', labelEN: 'Matte Onyx Minimalist', labelAR: 'أسود مطفي فخم', colorClass: 'bg-zinc-900 border border-zinc-700' },
  { value: 'ruby_romance', labelEN: 'Crimson Velvet Flacon', labelAR: 'عقيق أحمر شاهق', colorClass: 'bg-gradient-to-tr from-rose-800 to-red-400' },
  { value: 'emerald_emperor', labelEN: 'Imperial Emerald Cube', labelAR: 'زمرد ملكي مصقول', colorClass: 'bg-gradient-to-tr from-emerald-950 to-emerald-600' }
];
