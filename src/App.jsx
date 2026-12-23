```react
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  PlusCircle,
  Package,
  Wallet,
  User,
  Users,
  LogOut,
  Search,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  Sparkles,
  Send,
  ChevronLeft,
  Menu,
  X,
  Edit,
  Trash2,
  Layers,
  Info,
  CreditCard,
  BarChart3,
  BadgeCheck
} from 'lucide-react';

// ============================================================================
// 1. الهوية البصرية والشعار الرسمي (YANUF Official Logo & Musnad Motif)
// ============================================================================
const YanufLogo = ({ className = "h-10", light = false }) => {
  const color = light ? "#FFFFFF" : "#213D4B";
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`} dir="ltr">
      <svg viewBox="0 0 120 120" className="h-full w-auto shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M60 12L74 26L60 40L46 26L60 12Z" stroke={color} strokeWidth="6" />
        <path d="M22 48C22 36 36 36 36 48C36 60 22 60 22 48Z" stroke={color} strokeWidth="6" />
        <path d="M84 48C84 36 98 36 98 48C98 60 84 60 84 48Z" stroke={color} strokeWidth="6" />
        <path d="M28 62L60 36L92 62" stroke={color} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M36 46L84 94" stroke={color} strokeWidth="6" strokeLinecap="round" />
        <path d="M84 46L36 94" stroke={color} strokeWidth="6" strokeLinecap="round" />
        <path d="M60 58V102" stroke={color} strokeWidth="6" strokeLinecap="round" />
        <path d="M20 76C28 96 44 106 60 106C76 106 92 96 100 76" stroke={color} strokeWidth="6" strokeLinecap="round" />
        <circle cx="44" cy="88" r="3" fill={color} />
        <circle cx="76" cy="88" r="3" fill={color} />
      </svg>

      <div className="h-4/5 w-[2px]" style={{ backgroundColor: color, opacity: 0.85 }} />

      <div className="flex flex-col items-center justify-center leading-none">
        <span
          className="font-bold tracking-tight"
          style={{
            color,
            fontSize: '1.65em',
            fontFamily: 'Cairo, Tajawal, sans-serif',
            lineHeight: '0.95'
          }}
        >
          ينوف
        </span>
        <div
          className="flex items-center gap-1.5 mt-1 px-2 py-0.5 rounded-full border"
          style={{ borderColor: color, color }}
        >
          <span className="text-[0.55em] font-mono tracking-widest">◊ ⦶ ㄣ ⚲</span>
        </div>
        <span
          className="font-bold tracking-[0.28em] mt-0.5"
          style={{ color, fontSize: '0.58em' }}
        >
          YANUF
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// 2. البيانات الأولية والتجريبية (Seed Data)
// ============================================================================
const STORAGE_KEY = 'yanuf_platform_db_v1';

const INITIAL_USERS = [
  {
    id: 'u-admin',
    name: 'إدارة ينوف',
    email: 'admin@yanuf.com',
    password: '',
    role: 'admin',
    phone: '777000111',
    status: 'active',
    externalWallet: 'كريمي جوال - 777000111',
    joinedAt: '2026-01-01',
    performanceScore: 100
  },
  {
    id: 'u-m1',
    name: 'أحمد العولقي',
    email: 'marketer@yanuf.com',
    password: '',
    role: 'marketer',
    phone: '771234567',
    status: 'active',
    externalWallet: 'جيب / ون كاش - 771234567',
    joinedAt: '2026-09-15',
    performanceScore: 94
  },
  {
    id: 'u-m2',
    name: 'سارة الحميري',
    email: 'sara@yanuf.com',
    password: '',
    role: 'marketer',
    phone: '775556677',
    status: 'active',
    externalWallet: 'كريمي - 30445566',
    joinedAt: '2026-10-02',
    performanceScore: 88
  },
  {
    id: 'u-m3',
    name: 'خالد اليافعي',
    email: 'khaled@yanuf.com',
    password: '',
    role: 'marketer',
    phone: '733445566',
    status: 'suspended',
    externalWallet: 'فلوسك - 733445566',
    joinedAt: '2026-11-10',
    performanceScore: 42
  }
];

const INITIAL_PRODUCTS = [
  {
    id: 'p-1',
    name: 'ساعة ينوف الذكية برو (YANUF Watch Pro)',
    category: 'إلكترونيات ذكية',
    isYanufBrand: true,
    wholesalePrice: 12000,
    suggestedPrice: 18500,
    profitMargin: 6500,
    deliveryCost: 1500,
    stock: 48,
    demandLevel: 'مرتفع',
    status: 'متوفر',
    description: 'ساعة ذكية حصرية من علامة ينوف بشاشة AMOLED عالية الدقة، مقاومة للماء، بطارية تدوم 7 أيام، ودعم كامل للغة العربية والمكالمات عبر البلوتوث.',
    specs: 'شاشة 1.96 بوصة، بلوتوث 5.3، مستشعر نبض وأكسجين، شحن مغناطيسي، ضمان ينوف 6 أشهر.',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://example.com/videos/yanuf-watch-pro'
  },
  {
    id: 'p-2',
    name: 'سماعات ينوف اللاسلكية ANC (صوت نقي)',
    category: 'إلكترونيات ذكية',
    isYanufBrand: true,
    wholesalePrice: 8500,
    suggestedPrice: 13500,
    profitMargin: 5000,
    deliveryCost: 1200,
    stock: 72,
    demandLevel: 'مرتفع',
    status: 'متوفر',
    description: 'سماعات أذن لاسلكية بخاصية عزل الضوضاء النشط ANC وجودة صوت ستيريو نقية، مثالية للشباب والطلاب والعمل عن بُعد.',
    specs: 'بطارية 30 ساعة مع العلبة، شحن سريع Type-C، مايكروفون مزدوج للمكالمات.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://example.com/videos/yanuf-buds'
  },
  {
    id: 'p-3',
    name: 'مطحنة قهوة يمنية كهربائية فاخرة',
    category: 'منزل ومطبخ',
    isYanufBrand: true,
    wholesalePrice: 14000,
    suggestedPrice: 20000,
    profitMargin: 6000,
    deliveryCost: 1500,
    stock: 30,
    demandLevel: 'مرتفع',
    status: 'متوفر',
    description: 'مطحنة احترافية لطحن البن اليمني والبهارات بدقة متعددة الدرجات، هيكل ستانلس ستيل متين وتصميم عصري.',
    specs: 'قدرة 200 واط، شفرات ستانلس ستيل، سعة 150 جرام، نظام أمان ضد التشغيل الخاطئ.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://example.com/videos/yanuf-grinder'
  },
  {
    id: 'p-4',
    name: 'باور بانك طوارئ 20000mAh بشحن سريع',
    category: 'إكسسوارات الجوال',
    isYanufBrand: false,
    wholesalePrice: 9500,
    suggestedPrice: 13000,
    profitMargin: 3500,
    deliveryCost: 1200,
    stock: 55,
    demandLevel: 'متوسط',
    status: 'متوفر',
    description: 'شاحن متنقل عملي للغاية مناسب للانقطاعات الكهربائية في اليمن، يدعم الشحن السريع PD 22.5W لثلاثة أجهزة في نفس الوقت.',
    specs: 'سعة 20000 مللي أمبير، منفذين USB ومنفذ Type-C، شاشة رقمية لنسبة الشحن.',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://example.com/videos/powerbank'
  },
  {
    id: 'p-5',
    name: 'حقيبة ظهر عملية مقاومة للماء (للابتوب)',
    category: 'أزياء وإكسسوارات',
    isYanufBrand: false,
    wholesalePrice: 7000,
    suggestedPrice: 10500,
    profitMargin: 3500,
    deliveryCost: 1500,
    stock: 22,
    demandLevel: 'متوسط',
    status: 'متوفر',
    description: 'حقيبة أنيقة للطلاب والموظفين، تحتوي على منفذ USB خارجي وجيوب مخفية مضادة للسرقة ومقاومة للأمطار.',
    specs: 'تتسع للابتوب 15.6 بوصة، قماش أكسفورد مقاوم للماء، بطانة ظهر مريحة.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://example.com/videos/backpack'
  },
  {
    id: 'p-6',
    name: 'مصباح مكتب ذكي قابل للشحن باللمس',
    category: 'منزل ومطبخ',
    isYanufBrand: false,
    wholesalePrice: 4500,
    suggestedPrice: 7000,
    profitMargin: 2500,
    deliveryCost: 1000,
    stock: 10,
    demandLevel: 'منخفض',
    status: 'كمية محدودة',
    description: 'إضاءة LED مريحة للعين مع 3 درجات سطوع، مثالية للمذاكرة والعمل الليلي مع بطارية داخلية تدوم حتى 10 ساعات.',
    specs: 'إضاءة بيضاء/دافئة، شحن USB، مرن وقابل للطي 180 درجة.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://example.com/videos/lamp'
  }
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-1001',
    marketerId: 'u-m1',
    marketerName: 'أحمد العولقي',
    productId: 'p-1',
    productName: 'ساعة ينوف الذكية برو (YANUF Watch Pro)',
    quantity: 1,
    customerName: 'محمد عبدالله الشرعبي',
    phone: '777889900',
    altPhone: '733112233',
    governorate: 'صنعاء',
    area: 'حدة',
    address: 'شارع حدة - جولة المصباحي - بجانب بنك الكريمي',
    notes: 'العميل يفضل التوصيل بعد العصر',
    adminNotes: 'تم التأكيد مع العميل هاتفياً وتسليمه بنجاح. تنبيه العميل بسياسة الإرجاع (5 أيام).',
    salePrice: 18500,
    wholesalePrice: 12000,
    deliveryCost: 1500,
    profit: 6500,
    status: 'تم التسليم',
    isFake: false,
    createdAt: '2026-12-10T10:30:00',
    updatedAt: '2026-12-12T16:00:00'
  },
  {
    id: 'ORD-1002',
    marketerId: 'u-m1',
    marketerName: 'أحمد العولقي',
    productId: 'p-2',
    productName: 'سماعات ينوف اللاسلكية ANC (صوت نقي)',
    quantity: 2,
    customerName: 'عمر سالم باوزير',
    phone: '774433221',
    altPhone: '',
    governorate: 'صنعاء',
    area: 'الأصبحي',
    address: 'شارع المقالح - خلف مول الأصبحي',
    notes: '',
    adminNotes: 'في فترة الضمان (5 أيام) قبل تحرير الربح.',
    salePrice: 13500,
    wholesalePrice: 8500,
    deliveryCost: 1200,
    profit: 10000,
    status: 'تم التسليم',
    isFake: false,
    createdAt: '2026-12-20T14:15:00',
    updatedAt: '2026-12-21T18:20:00'
  },
  {
    id: 'ORD-1003',
    marketerId: 'u-m1',
    marketerName: 'أحمد العولقي',
    productId: 'p-3',
    productName: 'مطحنة قهوة يمنية كهربائية فاخرة',
    quantity: 1,
    customerName: 'فاطمة علي الذماري',
    phone: '770112299',
    altPhone: '711223344',
    governorate: 'صنعاء',
    area: 'الستين الغربي',
    address: 'جوار مستشفى العلوم والتكنولوجيا',
    notes: 'التواصل عبر الواتساب قبل الخروج',
    adminNotes: 'تم تجهيز الطلب وتغليفه.',
    salePrice: 20000,
    wholesalePrice: 14000,
    deliveryCost: 1500,
    profit: 6000,
    status: 'قيد التجهيز',
    isFake: false,
    createdAt: '2026-12-22T09:00:00',
    updatedAt: '2026-12-22T12:45:00'
  },
  {
    id: 'ORD-1004',
    marketerId: 'u-m1',
    marketerName: 'أحمد العولقي',
    productId: 'p-4',
    productName: 'باور بانك طوارئ 20000mAh بشحن سريع',
    quantity: 1,
    customerName: 'طارق حسين (رقم وهمي)',
    phone: '770000001',
    altPhone: '',
    governorate: 'عدن',
    area: 'كريتر',
    address: 'الشارع العام',
    notes: '',
    adminNotes: 'تم التواصل 4 مرات والعميل يغلق الهاتف. تم تصنيفه كطلب وهمي/مرتجع.',
    salePrice: 13000,
    wholesalePrice: 9500,
    deliveryCost: 2000,
    profit: 3500,
    status: 'مرتجع',
    isFake: true,
    createdAt: '2026-12-18T11:00:00',
    updatedAt: '2026-12-19T15:30:00'
  },
  {
    id: 'ORD-1005',
    marketerId: 'u-m2',
    marketerName: 'سارة الحميري',
    productId: 'p-1',
    productName: 'ساعة ينوف الذكية برو (YANUF Watch Pro)',
    quantity: 1,
    customerName: 'ياسمين خالد',
    phone: '776655443',
    altPhone: '',
    governorate: 'صنعاء',
    area: 'الزبيري',
    address: 'شارع الزبيري - مقابل وزارة التربية',
    notes: '',
    adminNotes: '',
    salePrice: 18500,
    wholesalePrice: 12000,
    deliveryCost: 1500,
    profit: 6500,
    status: 'جديد',
    isFake: false,
    createdAt: '2026-12-23T20:10:00',
    updatedAt: '2026-12-23T20:10:00'
  }
];

const INITIAL_TRANSACTIONS = [
  {
    id: 'TX-501',
    marketerId: 'u-m1',
    marketerName: 'أحمد العولقي',
    type: 'release',
    amount: 6500,
    status: 'مكتمل',
    description: 'تحرير أرباح الطلب ORD-1001 بعد انتهاء فترة الضمان (5 أيام)',
    refCode: 'REL-1001',
    date: '2026-12-17'
  },
  {
    id: 'TX-502',
    marketerId: 'u-m1',
    marketerName: 'أحمد العولقي',
    type: 'pending',
    amount: 10000,
    status: 'معلق',
    description: 'أرباح الطلب ORD-1002 (قيد التعليق لضمان الـ 5 أيام)',
    refCode: 'PND-1002',
    date: '2026-12-21'
  },
  {
    id: 'TX-503',
    marketerId: 'u-m1',
    marketerName: 'أحمد العولقي',
    type: 'withdrawal',
    amount: 2000,
    status: 'مكتمل',
    description: 'سحب جزئي عبر محفظة جيب (رقم العملية الخارجية: #JB884920)',
    refCode: 'JB884920',
    date: '2026-12-19'
  }
];

const ORDER_STATUSES = [
  'جديد',
  'قيد التأكيد',
  'مؤكد',
  'قيد التجهيز',
  'خرج للتوصيل',
  'تم التسليم',
  'مرتجع',
  'ملغي'
];

const STATUS_BADGE_CLASSES = {
  'جديد': 'bg-sky-50 text-sky-700 border-sky-200',
  'قيد التأكيد': 'bg-amber-50 text-amber-700 border-amber-200',
  'مؤكد': 'bg-cyan-50 text-cyan-800 border-cyan-200',
  'قيد التجهيز': 'bg-teal-50 text-teal-800 border-teal-200',
  'خرج للتوصيل': 'bg-blue-50 text-blue-800 border-blue-200',
  'تم التسليم': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'مرتجع': 'bg-rose-50 text-rose-800 border-rose-200',
  'ملغي': 'bg-slate-100 text-slate-600 border-slate-200'
};

const GOVERNORATES = [
  { name: 'صنعاء', delivery: 1500 },
  { name: 'عدن', delivery: 2500 },
  { name: 'تعز', delivery: 2200 },
  { name: 'إب', delivery: 2000 },
  { name: 'حضرموت (المكلا)', delivery: 3000 },
  { name: 'الحديدة', delivery: 2200 },
  { name: 'ذمار', delivery: 1800 }
];

// ============================================================================
// 3. مساعد الذكاء الاصطناعي (نَوَاف | NAWAF AI Assistant)
// ============================================================================
const NawafAssistant = ({ products, orders, currentUser, marketerBalance }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'nawaf',
      text: `أهلاً بك ${currentUser ? currentUser.name : 'يا بطل'} في منصة **ينوف | YANUF**! أنا **نَوَاف**، مساعدك الذكي للتجارة الإلكترونية. كيف أقدر أساعدك اليوم في زيادة مبيعاتك وأرباحك؟`
    }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const generateReply = (query) => {
    const q = query.toLowerCase();
    const topProducts = products.filter(p => p.demandLevel === 'مرتفع' && p.isYanufBrand);

    if (q.includes('أفضل') || q.includes('اعلى') || q.includes('أعلى') || q.includes('منتج')) {
      const list = topProducts.map(p => `• **${p.name}** (ربحك: ${p.profitMargin.toLocaleString()} ر.ي | طلب: ${p.demandLevel})`).join('\n');
      return `بناءً على بيانات السوق الحالية في صنعاء، أنصحك بالتركيز على منتجات **علامة YANUF الخاصة** لأنها الأعلى ربحاً وطلباً:\n${list}\n\nابدأ بتسويقها عبر حالات الواتساب وتيك توك مع إبراز ضمان ينوف (5 أيام استرجاع).`;
    }
    if (q.includes('اعلان') || q.includes('إعلان') || q.includes('تسويق') || q.includes('بوست')) {
      const sample = topProducts[0] || products[0];
      return `إليك نص إعلاني جاهز لمنتج **${sample?.name || 'ساعة ينوف الذكية'}**:\n\n"🔥 وصلت أخيراً! ${sample?.name}\n✅ جودة أصلية ومضمونة من ينوف\n✅ دفع عند الاستلام داخل صنعاء وكافة المحافظات\n✅ ضمان إرجاع خلال 5 أيام\n\n💰 السعر: ${(sample?.suggestedPrice || 18500).toLocaleString()} ريال فقط!\n📩 للطلب اكتب (تم) أو تواصل معنا واتساب الآن قبل نفاد الكمية!"`;
    }
    if (q.includes('فيديو') || q.includes('محتوى') || q.includes('تيك توك') || q.includes('ريلز')) {
      return `أفكار فيديوهات قصيرة (Reels / TikTok) عالية التحويل:\n1. **فتح الصندوق (Unboxing):** أظهر فخامة التغليف وأهم ميزة في أول 3 ثوانٍ.\n2. **قبل وبعد / حل مشكلة:** اشرح المشكلة التي يحلها المنتج (مثل انقطاع الكهرباء للباور بانك).\n3. **إثبات الضمان:** اذكر بوضوح أن العميل يعاين المنتج عند الاستلام وله 5 أيام ضمان إرجاع.`;
    }
    if (q.includes('معلق') || q.includes('محفظ') || q.includes('ارباح') || q.includes('أرباح') || q.includes('سحب')) {
      return `نظام الأرباح في ينوف شفاف 100%:\n• **الأرباح المعلقة:** هي أرباح الطلبات التي تم تسليمها للعميل، وتبقى معلقة لمدة **5 أيام** (فترة ضمان الإرجاع).\n• **الأرباح المتاحة للسحب:** تتحول تلقائياً بعد انتهاء الـ 5 أيام، ويمكنك سحبها عبر الكريمي أو جيب أو ون كاش.\n${marketerBalance ? `\nرصيدك الحالي المتاح: **${marketerBalance.available.toLocaleString()} ر.ي** والمعلق: **${marketerBalance.pending.toLocaleString()} ر.ي**.` : ''}`;
    }
    if (q.includes('اداء') || q.includes('أداء') || q.includes('نصيحة') || q.includes('تحسين')) {
      const myOrders = currentUser ? orders.filter(o => o.marketerId === currentUser.id) : orders;
      const delivered = myOrders.filter(o => o.status === 'تم التسليم').length;
      const returned = myOrders.filter(o => o.status === 'مرتجع').length;
      return `تحليل سريع لأدائك:\n• إجمالي الطلبات المسجلة: **${myOrders.length}**\n• الطلبات المكتملة: **${delivered}**\n• المرتجعات: **${returned}**\n\nنصيحة نَوَاف: تأكد من أخذ رقم هاتف بديل وعنوان واضح من العميل قبل تسجيل الطلب لتقليل نسبة المرتجعات ورفع أرباحك!`;
    }
    return `سؤال رائع! يمكنني مساعدتك في:\n• اقتراح **أفضل المنتجات** الأعلى طلباً وربحاً\n• كتابة **إعلان تسويقي** جاهز للنشر\n• اقتراح **أفكار فيديوهات** لـ TikTok و Reels\n• شرح نظام **الأرباح المعلقة والمتاحة**\n• **تحليل أدائك** الحالي`;
  };

  const handleSend = (textToSend) => {
    const msg = (textToSend ?? input).trim();
    if (!msg) return;
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: msg }]);
    if (!textToSend) setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'nawaf', text: generateReply(msg) }]);
    }, 450);
  };

  const quickPrompts = [
    'أفضل المنتجات للتسويق',
    'اكتب لي إعلان تسويقي',
    'أفكار فيديوهات قصيرة',
    'تفسير الأرباح المعلقة'
  ];

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-start" dir="rtl">
      {isOpen && (
        <div className="mb-3 w-[340px] sm:w-[390px] max-w-[92vw] h-[490px] bg-white rounded-2xl shadow-2xl border border-[#213D4B]/15 flex flex-col overflow-hidden">
          <div className="bg-[#213D4B] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">نَوَاف | NAWAF</h4>
                <p className="text-[11px] text-white/75 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  مساعدك الذكي في ينوف
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10 transition">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70">
            {messages.map(m => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-[#213D4B] text-white rounded-tr-sm'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-sm'
                  }`}
                >
                  {m.text.split('**').map((part, i) =>
                    i % 2 === 1 ? <strong key={i} className={m.sender === 'user' ? 'text-white' : 'text-[#213D4B]'}>{part}</strong> : part
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                className="shrink-0 text-[11px] px-2.5 py-1.5 rounded-full bg-[#213D4B]/5 hover:bg-[#213D4B]/10 text-[#213D4B] font-medium border border-[#213D4B]/10 transition"
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اسأل نَوَاف أي سؤال..."
              className="flex-1 text-sm bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#213D4B]/30 focus:bg-white transition"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-[#213D4B] text-white hover:bg-[#1a313c] transition shadow-sm"
            >
              <Send className="w-4 h-4 rotate-180" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 bg-[#213D4B] hover:bg-[#192f3a] text-white px-4 py-3 rounded-2xl shadow-xl border border-white/15 transition-all hover:scale-105 active:scale-95"
      >
        <div className="relative">
          <Sparkles className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
        </div>
        <span className="font-bold text-sm hidden sm:inline">نَوَاف | المساعد الذكي</span>
      </button>
    </div>
  );
};

// ============================================================================
// 4. التطبيق الرئيسي (App Component)
// ============================================================================
export default function App() {
  const loadState = (key, fallback) => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed[key] ?? fallback;
      }
    } catch (e) {
      console.error('Error reading localStorage:', e);
    }
    return fallback;
  };

  const [users, setUsers] = useState(() => loadState('users', INITIAL_USERS));
  const [products, setProducts] = useState(() => loadState('products', INITIAL_PRODUCTS));
  const [orders, setOrders] = useState(() => loadState('orders', INITIAL_ORDERS));
  const [transactions, setTransactions] = useState(() => loadState('transactions', INITIAL_TRANSACTIONS));
  const [currentUser, setCurrentUser] = useState(() => loadState('currentUser', null));

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ users, products, orders, transactions, currentUser })
      );
    } catch (e) {
      console.error('Error saving localStorage:', e);
    }
  }, [users, products, orders, transactions, currentUser]);

  const [view, setView] = useState(() => {
    const u = loadState('currentUser', null);
    if (u?.role === 'admin') return 'admin';
    if (u?.role === 'marketer') return 'marketer';
    return 'landing';
  });
  const [marketerTab, setMarketerTab] = useState('dashboard');
  const [adminTab, setAdminTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [orderForm, setOrderForm] = useState({
    productId: products[0]?.id || '',
    quantity: 1,
    customerName: '',
    phone: '',
    altPhone: '',
    governorate: 'صنعاء',
    area: '',
    address: '',
    notes: '',
    customSalePrice: products[0]?.suggestedPrice || 0
  });

  const [productSearch, setProductSearch] = useState('');
  const [productFilter, setProductFilter] = useState('الكل');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('الكل');
  const [selectedOrderDetail, setSelectedOrderDetail] = useState(null);

  const [withdrawModal, setWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState('كريمي جوال');

  const [adminProductModal, setAdminProductModal] = useState({ open: false, editing: null });
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'إلكترونيات ذكية',
    isYanufBrand: true,
    wholesalePrice: '',
    suggestedPrice: '',
    deliveryCost: 1500,
    stock: 20,
    demandLevel: 'مرتفع',
    status: 'متوفر',
    description: '',
    specs: '',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    videoUrl: ''
  });

  const [txRefCode, setTxRefCode] = useState('');

  const getMarketerFinancials = (marketerId) => {
    const mTx = transactions.filter(t => t.marketerId === marketerId);
    const released = mTx
      .filter(t => t.type === 'release' && t.status === 'مكتمل')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const pending = mTx
      .filter(t => t.type === 'pending' && t.status === 'معلق')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const withdrawn = mTx
      .filter(t => t.type === 'withdrawal' && t.status === 'مكتمل')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const available = Math.max(0, released - withdrawn);
    return {
      released,
      pending,
      withdrawn,
      available,
      totalEarnings: released + pending,
      transactions: mTx.sort((a, b) => b.id.localeCompare(a.id))
    };
  };

  const currentMarketerFin = useMemo(() => {
    if (!currentUser || currentUser.role !== 'marketer') return null;
    return getMarketerFinancials(currentUser.id);
  }, [currentUser, transactions]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (authModal.mode === 'login') {
      const found = users.find(u => u.email.toLowerCase() === authForm.email.toLowerCase());
      if (!found) {
        showToast('البريد الإلكتروني غير مسجل في الحسابات التجريبية', 'error');
        return;
      }
      if (found.status === 'suspended') {
        showToast('هذا الحساب معطل حالياً، يرجى التواصل مع الإدارة', 'error');
        return;
      }
      setCurrentUser(found);
      setAuthModal({ open: false, mode: 'login' });
      setView(found.role === 'admin' ? 'admin' : 'marketer');
      showToast(`مرحباً بعودتك، ${found.name}`);
    } else {
      if (!authForm.name || !authForm.email || !authForm.phone) {
        showToast('يرجى تعبئة جميع الحقول المطلوبة', 'error');
        return;
      }
      if (users.some(u => u.email.toLowerCase() === authForm.email.toLowerCase())) {
        showToast('البريد الإلكتروني مسجل مسبقاً', 'error');
        return;
      }
      const newUser = {
        id: 'u-' + Date.now(),
        name: authForm.name,
        email: authForm.email,
        password: '',
        phone: authForm.phone,
        role: 'marketer',
        status: 'active',
        externalWallet: 'لم يتم التحديد بعد',
        joinedAt: new Date().toISOString().split('T')[0],
        performanceScore: 100
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      setAuthModal({ open: false, mode: 'login' });
      setView('marketer');
      showToast('تم إنشاء حسابك كمسوق بنجاح! ابدأ رحلتك الآن.');
    }
  };

  const quickLogin = (role) => {
    const target = users.find(u => u.role === role && u.status === 'active');
    if (target) {
      setCurrentUser(target);
      setView(role === 'admin' ? 'admin' : 'marketer');
      setAuthModal({ open: false, mode: 'login' });
      showToast(`تم تسجيل الدخول السريع كـ: ${target.name}`);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('landing');
    showToast('تم تسجيل الخروج بنجاح');
  };

  const handleSelectProductForOrder = (product) => {
    setOrderForm({
      ...orderForm,
      productId: product.id,
      customSalePrice: product.suggestedPrice,
      quantity: 1
    });
    setSelectedProduct(null);
    setMarketerTab('add-order');
  };

  const handleCreateOrder = (e) => {
    e.preventDefault();
    const product = products.find(p => p.id === orderForm.productId);
    if (!product) return showToast('يرجى اختيار منتج صحيح', 'error');
    if (!orderForm.customerName || !orderForm.phone || !orderForm.address) {
      return showToast('يرجى إكمال بيانات العميل الأساسية', 'error');
    }
    const salePrice = Number(orderForm.customSalePrice) || product.suggestedPrice;
    if (salePrice < product.wholesalePrice) {
      return showToast('سعر البيع لا يمكن أن يقل عن سعر الجملة!', 'error');
    }
    const gov = GOVERNORATES.find(g => g.name === orderForm.governorate) || { delivery: product.deliveryCost };
    const qty = Math.max(1, Number(orderForm.quantity) || 1);
    const totalProfit = (salePrice - product.wholesalePrice) * qty;

    const newOrder = {
      id: 'ORD-' + (1000 + orders.length + 1),
      marketerId: currentUser.id,
      marketerName: currentUser.name,
      productId: product.id,
      productName: product.name,
      quantity: qty,
      customerName: orderForm.customerName,
      phone: orderForm.phone,
      altPhone: orderForm.altPhone,
      governorate: orderForm.governorate,
      area: orderForm.area,
      address: orderForm.address,
      notes: orderForm.notes,
      adminNotes: '',
      salePrice,
      wholesalePrice: product.wholesalePrice,
      deliveryCost: gov.delivery,
      profit: totalProfit,
      status: 'جديد',
      isFake: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    setOrderForm({
      ...orderForm,
      customerName: '',
      phone: '',
      altPhone: '',
      area: '',
      address: '',
      notes: '',
      quantity: 1
    });
    showToast(`تم تسجيل الطلب ${newOrder.id} بنجاح! ربحك المتوقع: ${totalProfit.toLocaleString()} ر.ي`);
    setMarketerTab('orders');
  };

  const handleWithdrawRequest = (e) => {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (!amount || amount <= 0) return showToast('أدخل مبلغاً صحيحاً', 'error');
    if (amount > currentMarketerFin.available) {
      return showToast('المبلغ المطلوب أكبر من الرصيد المتاح للسحب!', 'error');
    }
    const newTx = {
      id: 'TX-' + Date.now().toString().slice(-4),
      marketerId: currentUser.id,
      marketerName: currentUser.name,
      type: 'withdrawal',
      amount,
      status: 'قيد المراجعة',
      description: `طلب سحب عبر ${withdrawMethod} (${currentUser.externalWallet})`,
      refCode: 'REQ-' + Date.now().toString().slice(-4),
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions(prev => [newTx, ...prev]);
    setWithdrawAmount('');
    setWithdrawModal(false);
    showToast('تم إرسال طلب السحب للإدارة للمراجعة والتحويل الخارجي');
  };

  const handleUpdateOrderStatus = (orderId, newStatus, adminNote, markFake = null) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    setOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? {
              ...o,
              status: newStatus,
              adminNotes: adminNote !== undefined ? adminNote : o.adminNotes,
              isFake: markFake !== null ? markFake : o.isFake,
              updatedAt: new Date().toISOString()
            }
          : o
      )
    );

    if (newStatus === 'تم التسليم') {
      const exists = transactions.some(t => t.refCode === `PND-${orderId}` || t.refCode === `REL-${orderId}`);
      if (!exists) {
        setTransactions(prev => [
          {
            id: 'TX-' + Date.now().toString().slice(-4),
            marketerId: order.marketerId,
            marketerName: order.marketerName,
            type: 'pending',
            amount: order.profit,
            status: 'معلق',
            description: `أرباح الطلب ${orderId} (قيد التعليق لضمان الـ 5 أيام)`,
            refCode: `PND-${orderId}`,
            date: new Date().toISOString().split('T')[0]
          },
          ...prev
        ]);
        showToast(`تم تحديث الطلب إلى "تم التسليم" وإضافة ${order.profit.toLocaleString()} ر.ي للأرباح المعلقة للمسوق`);
        return;
      }
    }
    showToast(`تم تحديث حالة الطلب ${orderId} إلى: ${newStatus}`);
  };

  const handleReleaseProfit = (tx) => {
    setTransactions(prev =>
      prev.map(t =>
        t.id === tx.id
          ? {
              ...t,
              type: 'release',
              status: 'مكتمل',
              description: t.description.replace('قيد التعليق لضمان الـ 5 أيام', 'تم التحرير بعد انتهاء فترة الضمان'),
              refCode: t.refCode.replace('PND-', 'REL-')
            }
          : t
      )
    );
    showToast(`تم تحرير مبلغ ${tx.amount.toLocaleString()} ر.ي وإضافته للرصيد المتاح للمسوق ${tx.marketerName}`);
  };

  const handleApproveWithdrawal = (tx, refCode) => {
    if (!refCode.trim()) return showToast('يرجى إدخال رمز تأكيد التحويل الخارجي', 'error');
    setTransactions(prev =>
      prev.map(t =>
        t.id === tx.id
          ? {
              ...t,
              status: 'مكتمل',
              refCode: refCode.trim(),
              description: `${t.description} | رمز التأكيد: ${refCode.trim()}`
            }
          : t
      )
    );
    setTxRefCode('');
    showToast(`تم توثيق السحب للمسوق ${tx.marketerName} برمز التأكيد ${refCode}`);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const wp = Number(productForm.wholesalePrice);
    const sp = Number(productForm.suggestedPrice);
    if (!productForm.name || !wp || !sp) return showToast('يرجى إدخال اسم المنتج والأسعار', 'error');
    const margin = Math.max(0, sp - wp);

    if (adminProductModal.editing) {
      setProducts(prev =>
        prev.map(p =>
          p.id === adminProductModal.editing.id
            ? { ...p, ...productForm, wholesalePrice: wp, suggestedPrice: sp, profitMargin: margin }
            : p
        )
      );
      showToast('تم تحديث بيانات المنتج بنجاح وانعكست مباشرة في متجر المسوق');
    } else {
      const newP = {
        ...productForm,
        id: 'p-' + Date.now(),
        wholesalePrice: wp,
        suggestedPrice: sp,
        profitMargin: margin
      };
      setProducts(prev => [newP, ...prev]);
      showToast('تمت إضافة المنتج الجديد وظهر مباشرة في متجر المسوق!');
    }
    setAdminProductModal({ open: false, editing: null });
  };

  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('تم حذف المنتج من المنصة');
  };

  const renderLanding = () => (
    <div className="min-h-screen bg-white text-slate-900 font-sans" dir="rtl">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="cursor-pointer" onClick={() => setView('landing')}>
            <YanufLogo className="h-12" />
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <a href="#how" className="hover:text-[#213D4B] transition">كيف نعمل؟</a>
            <a href="#why" className="hover:text-[#213D4B] transition">لماذا ينوف؟</a>
            <a href="#products" className="hover:text-[#213D4B] transition">المنتجات المميزة</a>
            <a href="#faq" className="hover:text-[#213D4B] transition">الأسئلة الشائعة</a>
          </nav>

          <div className="flex items-center gap-2.5">
            {currentUser ? (
              <button
                onClick={() => setView(currentUser.role === 'admin' ? 'admin' : 'marketer')}
                className="px-5 py-2.5 rounded-xl bg-[#213D4B] text-white text-sm font-bold hover:bg-[#192f3a] transition shadow-sm"
              >
                لوحة التحكم
              </button>
            ) : (
              <>
                <button
                  onClick={() => setAuthModal({ open: true, mode: 'login' })}
                  className="px-4 py-2.5 rounded-xl border border-[#213D4B]/20 text-[#213D4B] text-sm font-bold hover:bg-[#213D4B]/5 transition"
                >
                  تسجيل الدخول
                </button>
                <button
                  onClick={() => setAuthModal({ open: true, mode: 'register' })}
                  className="px-5 py-2.5 rounded-xl bg-[#213D4B] text-white text-sm font-bold hover:bg-[#192f3a] transition shadow-sm"
                >
                  ابدأ كمسوق مجاناً
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#213D4B] text-white py-20 lg:py-28">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold mb-6">
              <Sparkles className="w-4 h-4 text-emerald-300" />
              أول منظومة دروب شيبينغ وتسويق بالعمولة في اليمن
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-6">
              ابدأ تجارتك الإلكترونية في اليمن <span className="text-emerald-300">بدون رأس مال</span> وبدون مخزون
            </h1>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              ينوف | YANUF توفر لك المنتجات الحصرية والصور والفيديوهات، وتتولى عنك التخزين، التأكيد، التغليف، التوصيل، وتحصيل الأرباح.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => setAuthModal({ open: true, mode: 'register' })}
                className="px-7 py-3.5 rounded-xl bg-white text-[#213D4B] font-extrabold text-sm hover:bg-slate-100 transition shadow-lg flex items-center gap-2"
              >
                انضم كمسوق الآن
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => quickLogin('marketer')}
                className="px-6 py-3.5 rounded-xl bg-white/10 border border-white/25 text-white font-bold text-sm hover:bg-white/20 transition"
              >
                تجربة لوحة المسوق
              </button>
              <button
                onClick={() => quickLogin('admin')}
                className="px-6 py-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 font-bold text-sm hover:bg-emerald-500/30 transition"
              >
                تجربة لوحة الإدارة
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/15">
              <div>
                <p className="text-xs text-white/70">نموذج أرباح مسوق نشط في صنعاء</p>
                <h3 className="text-xl font-bold mt-1">ساعة ينوف الذكية برو</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 text-xs font-bold">
                طلب مرتفع
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-white/10 rounded-2xl p-3.5 text-center">
                <p className="text-[11px] text-white/70">سعر الجملة</p>
                <p className="text-base font-bold mt-1">12,000 ر.ي</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-3.5 text-center">
                <p className="text-[11px] text-white/70">سعر البيع</p>
                <p className="text-base font-bold mt-1">18,500 ر.ي</p>
              </div>
              <div className="bg-emerald-500/25 border border-emerald-400/30 rounded-2xl p-3.5 text-center">
                <p className="text-[11px] text-emerald-100">ربحك الصافي</p>
                <p className="text-base font-extrabold text-emerald-200 mt-1">6,500 ر.ي</p>
              </div>
            </div>
            <div className="space-y-2.5 text-sm text-white/85">
              <div className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> تسليم وتأكيد من مركز عمليات ينوف بصنعاء</div>
              <div className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> ضمان استرجاع 5 أيام لحماية عملائك</div>
              <div className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-emerald-300" /> سحب أرباحك عبر الكريمي، جيب، ون كاش</div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-wider text-[#213D4B] bg-[#213D4B]/10 px-3 py-1 rounded-full">طريقة العمل</span>
            <h2 className="text-3xl font-extrabold text-[#213D4B] mt-3">4 خطوات بسيطة لتبدأ جني الأرباح</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'اختر المنتج', desc: 'تصفح متجر ينوف واختر المنتجات ذات الطلب المرتفع وهوامش الربح العالية.' },
              { step: '02', title: 'روّج وبيع', desc: 'استخدم الصور والفيديوهات الجاهزة ومساعد نَوَاف الذكي لإغلاق المبيعات.' },
              { step: '03', title: 'سجّل الطلب', desc: 'أدخل بيانات العميل في لوحة التحكم، وسنتولى التأكيد والتغليف والتوصيل.' },
              { step: '04', title: 'استلم أرباحك', desc: 'بعد التسليم وانتهاء فترة الضمان (5 أيام)، تتحول أرباحك لرصيد قابل للسحب.' }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200">
                <span className="text-3xl font-black text-[#213D4B]/15">{item.step}</span>
                <h3 className="text-lg font-bold text-[#213D4B] mt-2 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold text-[#213D4B] bg-[#213D4B]/10 px-3 py-1 rounded-full">كتالوج ينوف</span>
              <h2 className="text-3xl font-extrabold text-[#213D4B] mt-3">المنتجات المميزة والأعلى طلباً</h2>
            </div>
            <button
              onClick={() => quickLogin('marketer')}
              className="text-sm font-bold text-[#213D4B] hover:underline flex items-center gap-1"
            >
              تصفح جميع المنتجات في لوحة المسوق <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 3).map(p => (
              <div key={p.id} className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm flex flex-col">
                <div className="relative h-52 bg-slate-100 overflow-hidden">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  {p.isYanufBrand && (
                    <span className="absolute top-3 right-3 bg-[#213D4B] text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <BadgeCheck className="w-3.5 h-3.5" /> علامة YANUF الخاصة
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-slate-900 text-base mb-3">{p.name}</h3>
                  <div className="grid grid-cols-2 gap-2 text-xs mb-4 mt-auto">
                    <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                      <span className="text-slate-500 block">سعر الجملة</span>
                      <span className="font-bold text-slate-800">{p.wholesalePrice.toLocaleString()} ر.ي</span>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-2.5 border border-emerald-100">
                      <span className="text-emerald-700 block">هامش ربحك</span>
                      <span className="font-extrabold text-emerald-800">{p.profitMargin.toLocaleString()} ر.ي</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setAuthModal({ open: true, mode: 'register' })}
                    className="w-full py-2.5 rounded-xl bg-[#213D4B] text-white text-sm font-bold hover:bg-[#192f3a] transition"
                  >
                    ابدأ تسويق هذا المنتج
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="py-20 bg-[#213D4B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {[
            { icon: Layers, title: 'بدون رأس مال أو مخزون', desc: 'لا حاجة لشراء بضاعة أو استئجار مخزن. ركز فقط على التسويق.' },
            { icon: ShieldCheck, title: 'نظام مالي شفاف 100%', desc: 'فصل واضح بين الأرباح المعلقة (فترة ضمان 5 أيام) والأرباح المتاحة للسحب.' },
            { icon: Sparkles, title: 'مساعد نَوَاف الذكي', desc: 'يكتب لك إعلاناتك، يحلل أداءك، ويقترح عليك أفضل المنتجات مبيعاً.' }
          ].map((f, i) => (
            <div key={i} className="bg-white/10 border border-white/15 rounded-2xl p-6">
              <f.icon className="w-8 h-8 text-emerald-300 mb-4" />
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-white/80 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-[#213D4B] text-center mb-10">الأسئلة الشائعة</h2>
          <div className="space-y-4">
            {[
              { q: 'هل أحتاج إلى دفع أي رسوم للتسجيل في ينوف؟', a: 'التسجيل مجاني بالكامل لأي شاب أو طالب أو مسوق في اليمن.' },
              { q: 'كيف أستلم أرباحي؟', a: 'تتحول الأرباح بعد انتهاء فترة ضمان الإرجاع (5 أيام من التسليم) إلى الرصيد المتاح، ويمكنك سحبها عبر الكريمي، جيب، ون كاش، أو فلوسك.' },
              { q: 'ما هي سياسة الإرجاع؟', a: 'يُمنح العميل 5 أيام فقط من تاريخ الاستلام لطلب الإرجاع في حال وجود خلل مصنعي أو مخالفة للمواصفات.' }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200">
                <h4 className="font-bold text-[#213D4B] mb-2">{item.q}</h4>
                <p className="text-sm text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#182d38] text-white/75 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <YanufLogo className="h-10" light />
          <p className="text-xs">© 2026 منصة ينوف | YANUF للتجارة الإلكترونية — صنعاء، اليمن.</p>
        </div>
      </footer>
    </div>
  );

  const renderMarketerDashboard = () => {
    const myOrders = orders.filter(o => o.marketerId === currentUser.id);
    const completed = myOrders.filter(o => o.status === 'تم التسليم').length;
    const inProgress = myOrders.filter(o => !['تم التسليم', 'مرتجع', 'ملغي'].includes(o.status)).length;
    const returned = myOrders.filter(o => o.status === 'مرتجع').length;

    const filteredProducts = products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.category.includes(productSearch);
      const matchFilter =
        productFilter === 'الكل' ||
        (productFilter === 'YANUF' && p.isYanufBrand) ||
        p.demandLevel === productFilter;
      return matchSearch && matchFilter;
    });

    const filteredMyOrders = myOrders.filter(o => {
      const matchSearch = o.id.toLowerCase().includes(orderSearch.toLowerCase()) || o.customerName.includes(orderSearch) || o.phone.includes(orderSearch);
      const matchStatus = orderStatusFilter === 'الكل' || o.status === orderStatusFilter;
      return matchSearch && matchStatus;
    });

    const navItems = [
      { id: 'dashboard', label: 'الرئيسية', icon: LayoutDashboard },
      { id: 'products', label: 'متجر المنتجات', icon: ShoppingBag },
      { id: 'add-order', label: 'إضافة طلب جديد', icon: PlusCircle },
      { id: 'orders', label: 'متابعة الطلبات', icon: Package },
      { id: 'wallet', label: 'المحفظة المالية', icon: Wallet },
      { id: 'profile', label: 'الملف الشخصي', icon: User }
    ];

    const selectedOrderProd = products.find(p => p.id === orderForm.productId);
    const selectedGov = GOVERNORATES.find(g => g.name === orderForm.governorate) || { delivery: 1500 };
    const calcProfit = selectedOrderProd
      ? (Number(orderForm.customSalePrice || selectedOrderProd.suggestedPrice) - selectedOrderProd.wholesalePrice) *
        Math.max(1, Number(orderForm.quantity || 1))
      : 0;

    return (
      <div className="min-h-screen bg-slate-50 flex" dir="rtl">
        <aside className="hidden lg:flex flex-col w-64 bg-[#213D4B] text-white shrink-0">
          <div className="p-5 border-b border-white/10">
            <YanufLogo className="h-10" light />
            <span className="mt-3 inline-block text-[11px] bg-white/10 px-2.5 py-0.5 rounded-full text-emerald-200 font-semibold">
              بوابة المسوقين
            </span>
          </div>
          <nav className="flex-1 p-3 space-y-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setMarketerTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  marketerTab === item.id ? 'bg-white text-[#213D4B]' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-white/10 space-y-2">
            <button onClick={() => setView('landing')} className="w-full text-xs text-white/70 hover:text-white py-2 text-right px-3">
              ← العودة للرئيسية
            </button>
            <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/20 text-rose-200 text-sm font-bold">
              <LogOut className="w-4 h-4" /> تسجيل الخروج
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 rounded-lg bg-slate-100 text-[#213D4B]">
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="font-bold text-[#213D4B] text-base sm:text-lg">
                {navItems.find(n => n.id === marketerTab)?.label}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800">
                <Wallet className="w-4 h-4" />
                متاح: {currentMarketerFin.available.toLocaleString()} ر.ي
              </div>
              <div className="w-9 h-9 rounded-full bg-[#213D4B] text-white flex items-center justify-center font-bold text-sm">
                {currentUser.name[0]}
              </div>
            </div>
          </header>

          {mobileMenuOpen && (
            <div className="lg:hidden bg-[#213D4B] text-white p-3 space-y-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => { setMarketerTab(item.id); setMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold ${
                    marketerTab === item.id ? 'bg-white text-[#213D4B]' : 'text-white/80'
                  }`}
                >
                  <item.icon className="w-4 h-4" /> {item.label}
                </button>
              ))}
              <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 text-rose-200 text-sm font-bold">
                <LogOut className="w-4 h-4" /> تسجيل الخروج
              </button>
            </div>
          )}

          <main className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
            {marketerTab === 'dashboard' && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">إجمالي الطلبات</p>
                    <p className="text-2xl font-black text-[#213D4B] mt-2">{myOrders.length}</p>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">الطلبات المكتملة</p>
                    <p className="text-2xl font-black text-emerald-700 mt-2">{completed}</p>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">قيد التنفيذ</p>
                    <p className="text-2xl font-black text-sky-700 mt-2">{inProgress}</p>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-slate-200">
                    <p className="text-xs text-slate-500 font-semibold">المرتجعات</p>
                    <p className="text-2xl font-black text-rose-600 mt-2">{returned}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-[#213D4B] text-white rounded-2xl p-6">
                    <p className="text-xs text-white/75 font-semibold">إجمالي الأرباح المسجلة</p>
                    <p className="text-3xl font-black mt-2">{currentMarketerFin.totalEarnings.toLocaleString()} <span className="text-sm font-normal">ر.ي</span></p>
                    <p className="text-xs text-emerald-300 mt-3 flex items-center gap-1"><TrendingUp className="w-4 h-4" /> أداءك: {currentUser.performanceScore}% ممتاز</p>
                  </div>
                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-6">
                    <p className="text-xs text-emerald-800 font-bold">الأرباح المتاحة للسحب</p>
                    <p className="text-3xl font-black text-emerald-900 mt-2">{currentMarketerFin.available.toLocaleString()} <span className="text-sm font-normal">ر.ي</span></p>
                    <button onClick={() => setMarketerTab('wallet')} className="mt-3 text-xs font-bold text-emerald-800 underline">طلب سحب الآن ←</button>
                  </div>
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6">
                    <p className="text-xs text-amber-800 font-bold">الأرباح المعلقة (ضمان 5 أيام)</p>
                    <p className="text-3xl font-black text-amber-900 mt-2">{currentMarketerFin.pending.toLocaleString()} <span className="text-sm font-normal">ر.ي</span></p>
                    <p className="text-xs text-amber-700 mt-3">تتحول للمتاح تلقائياً بعد انتهاء فترة الإرجاع</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-[#213D4B]">أحدث طلباتك</h3>
                    <button onClick={() => setMarketerTab('orders')} className="text-xs font-bold text-[#213D4B] hover:underline">عرض الكل</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-right">
                      <thead className="bg-slate-50 text-slate-500 text-xs">
                        <tr>
                          <th className="p-3.5">رقم الطلب</th>
                          <th className="p-3.5">المنتج</th>
                          <th className="p-3.5">العميل</th>
                          <th className="p-3.5">الربح</th>
                          <th className="p-3.5">الحالة</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {myOrders.slice(0, 4).map(o => (
                          <tr key={o.id}>
                            <td className="p-3.5 font-bold text-[#213D4B]">{o.id}</td>
                            <td className="p-3.5">{o.productName}</td>
                            <td className="p-3.5">{o.customerName}</td>
                            <td className="p-3.5 font-bold text-emerald-700">{o.profit.toLocaleString()} ر.ي</td>
                            <td className="p-3.5">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${STATUS_BADGE_CLASSES[o.status]}`}>{o.status}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {marketerTab === 'products' && (
              <div className="space-y-5">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="ابحث باسم المنتج أو التصنيف..."
                      value={productSearch}
                      onChange={e => setProductSearch(e.target.value)}
                      className="w-full pr-10 pl-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto">
                    {['الكل', 'YANUF', 'مرتفع', 'متوسط', 'منخفض'].map(f => (
                      <button
                        key={f}
                        onClick={() => setProductFilter(f)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 border transition ${
                          productFilter === f ? 'bg-[#213D4B] text-white border-[#213D4B]' : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {f === 'YANUF' ? 'منتجات YANUF' : f === 'مرتفع' ? 'طلب مرتفع' : f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredProducts.map(p => (
                    <div key={p.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
                      <div className="relative h-48 bg-slate-100">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
                          {p.isYanufBrand && (
                            <span className="bg-[#213D4B] text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                              <BadgeCheck className="w-3 h-3" /> علامة YANUF الخاصة
                            </span>
                          )}
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full w-fit ${
                            p.demandLevel === 'مرتفع' ? 'bg-emerald-600 text-white' : p.demandLevel === 'متوسط' ? 'bg-amber-500 text-white' : 'bg-slate-600 text-white'
                          }`}>
                            طلب {p.demandLevel}
                          </span>
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col">
                        <h3 className="font-bold text-slate-900 text-sm mb-3">{p.name}</h3>
                        <div className="grid grid-cols-3 gap-1.5 text-[11px] mb-4 mt-auto">
                          <div className="bg-slate-50 p-2 rounded-lg text-center">
                            <span className="text-slate-400 block">الجملة</span>
                            <span className="font-bold">{p.wholesalePrice.toLocaleString()}</span>
                          </div>
                          <div className="bg-slate-50 p-2 rounded-lg text-center">
                            <span className="text-slate-400 block">البيع المقترح</span>
                            <span className="font-bold">{p.suggestedPrice.toLocaleString()}</span>
                          </div>
                          <div className="bg-emerald-50 border border-emerald-100 p-2 rounded-lg text-center">
                            <span className="text-emerald-700 block">ربحك</span>
                            <span className="font-extrabold text-emerald-800">{p.profitMargin.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button onClick={() => setSelectedProduct(p)} className="py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700">
                            عرض التفاصيل
                          </button>
                          <button onClick={() => handleSelectProductForOrder(p)} className="py-2 rounded-xl bg-[#213D4B] text-white text-xs font-bold">
                            إضافة طلب
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {marketerTab === 'add-order' && (
              <div className="grid lg:grid-cols-3 gap-6">
                <form onSubmit={handleCreateOrder} className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <h3 className="font-bold text-[#213D4B] text-lg border-b border-slate-100 pb-3">تسجيل طلب جديد</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">اختر المنتج *</label>
                      <select
                        value={orderForm.productId}
                        onChange={e => {
                          const p = products.find(pr => pr.id === e.target.value);
                          setOrderForm({ ...orderForm, productId: e.target.value, customSalePrice: p?.suggestedPrice || 0 });
                        }}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                      >
                        {products.map(p => (
                          <option key={p.id} value={p.id}>
                            {p.name} — (جملة: {p.wholesalePrice.toLocaleString()} ر.ي | ربح: {p.profitMargin.toLocaleString()} ر.ي)
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">الكمية *</label>
                      <input type="number" min="1" value={orderForm.quantity} onChange={e => setOrderForm({ ...orderForm, quantity: e.target.value })} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">سعر البيع للعميل (ر.ي) *</label>
                      <input type="number" value={orderForm.customSalePrice} onChange={e => setOrderForm({ ...orderForm, customSalePrice: e.target.value })} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">اسم العميل *</label>
                      <input type="text" required value={orderForm.customerName} onChange={e => setOrderForm({ ...orderForm, customerName: e.target.value })} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">رقم الهاتف *</label>
                      <input type="tel" required value={orderForm.phone} onChange={e => setOrderForm({ ...orderForm, phone: e.target.value })} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">المحافظة *</label>
                      <select value={orderForm.governorate} onChange={e => setOrderForm({ ...orderForm, governorate: e.target.value })} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm">
                        {GOVERNORATES.map(g => <option key={g.name} value={g.name}>{g.name} (توصيل: {g.delivery.toLocaleString()} ر.ي)</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1.5">العنوان التفصيلي *</label>
                      <input type="text" required value={orderForm.address} onChange={e => setOrderForm({ ...orderForm, address: e.target.value })} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3.5 rounded-xl bg-[#213D4B] text-white font-extrabold">
                    تأكيد وإرسال الطلب إلى ينوف
                  </button>
                </form>

                <div className="bg-[#213D4B] text-white rounded-2xl p-6 h-fit space-y-4">
                  <h4 className="font-bold text-base border-b border-white/15 pb-3">ملخص الطلب</h4>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between"><span className="text-white/70">التوصيل:</span><span>{selectedGov.delivery.toLocaleString()} ر.ي</span></div>
                    <div className="pt-3 border-t border-white/15 flex justify-between text-base font-extrabold text-emerald-300">
                      <span>هامش ربحك الصافي:</span>
                      <span>{calcProfit.toLocaleString()} ر.ي</span>
                    </div>
                  </div>
                  <div className="bg-white/10 p-3 rounded-xl text-xs text-white/80">
                    <Info className="w-4 h-4 inline ml-1 text-emerald-300" />
                    سيتم تنبيه العميل بسياسة الإرجاع (5 أيام).
                  </div>
                </div>
              </div>
            )}

            {marketerTab === 'orders' && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="ابحث برقم الطلب أو اسم/رقم العميل..."
                    value={orderSearch}
                    onChange={e => setOrderSearch(e.target.value)}
                    className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  />
                  <select value={orderStatusFilter} onChange={e => setOrderStatusFilter(e.target.value)} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm">
                    <option value="الكل">جميع الحالات</option>
                    {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                  <table className="w-full text-sm text-right">
                    <thead className="bg-slate-50 text-slate-500 text-xs">
                      <tr>
                        <th className="p-3.5">الطلب</th>
                        <th className="p-3.5">المنتج</th>
                        <th className="p-3.5">العميل</th>
                        <th className="p-3.5">الربح</th>
                        <th className="p-3.5">الحالة</th>
                        <th className="p-3.5">التفاصيل</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredMyOrders.map(o => (
                        <tr key={o.id}>
                          <td className="p-3.5 font-bold text-[#213D4B]">{o.id}</td>
                          <td className="p-3.5">{o.productName}</td>
                          <td className="p-3.5">{o.customerName}</td>
                          <td className="p-3.5 font-bold text-emerald-700">{o.profit.toLocaleString()} ر.ي</td>
                          <td className="p-3.5">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${STATUS_BADGE_CLASSES[o.status]}`}>{o.status}</span>
                          </td>
                          <td className="p-3.5">
                            <button onClick={() => setSelectedOrderDetail(o)} className="text-xs font-bold text-[#213D4B] underline">عرض</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {marketerTab === 'wallet' && (
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-5">
                    <p className="text-xs font-bold text-emerald-800">الأرباح المتاحة للسحب</p>
                    <p className="text-2xl font-black text-emerald-900 mt-1">{currentMarketerFin.available.toLocaleString()} ر.ي</p>
                    <button onClick={() => setWithdrawModal(true)} className="mt-3 w-full py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold">
                      طلب سحب جديد
                    </button>
                  </div>
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
                    <p className="text-xs font-bold text-amber-800">الأرباح المعلقة</p>
                    <p className="text-2xl font-black text-amber-900 mt-1">{currentMarketerFin.pending.toLocaleString()} ر.ي</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <p className="text-xs font-semibold text-slate-500">إجمالي الأرباح</p>
                    <p className="text-2xl font-black text-[#213D4B] mt-1">{currentMarketerFin.totalEarnings.toLocaleString()} ر.ي</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl p-5">
                    <p className="text-xs font-semibold text-slate-500">إجمالي المسحوبات</p>
                    <p className="text-2xl font-black text-slate-700 mt-1">{currentMarketerFin.withdrawn.toLocaleString()} ر.ي</p>
                  </div>
                </div>
              </div>
            )}

            {marketerTab === 'profile' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-2xl space-y-4">
                <h3 className="font-bold text-[#213D4B] text-lg border-b border-slate-100 pb-3">بيانات حساب المسوق</h3>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="bg-slate-50 p-3.5 rounded-xl"><span className="text-slate-400 text-xs block">الاسم</span><strong>{currentUser.name}</strong></div>
                  <div className="bg-slate-50 p-3.5 rounded-xl"><span className="text-slate-400 text-xs block">الهاتف</span><strong>{currentUser.phone}</strong></div>
                  <div className="bg-slate-50 p-3.5 rounded-xl"><span className="text-slate-400 text-xs block">البريد</span><strong>{currentUser.email}</strong></div>
                  <div className="bg-slate-50 p-3.5 rounded-xl"><span className="text-slate-400 text-xs block">المحفظة</span><strong>{currentUser.externalWallet}</strong></div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    );
  };

  const renderAdminDashboard = () => {
    const marketers = users.filter(u => u.role === 'marketer');
    const totalSales = orders.filter(o => o.status === 'تم التسليم').reduce((s, o) => s + o.salePrice * o.quantity, 0);
    const totalMarketerProfits = orders.filter(o => o.status === 'تم التسليم').reduce((s, o) => s + o.profit, 0);
    const platformRevenue = orders.filter(o => o.status === 'تم التسليم').reduce((s, o) => s + o.wholesalePrice * o.quantity, 0);

    const adminNav = [
      { id: 'dashboard', label: 'الإحصائيات العامة', icon: BarChart3 },
      { id: 'products', label: 'إدارة المنتجات', icon: ShoppingBag },
      { id: 'orders', label: 'إدارة الطلبات', icon: Package },
      { id: 'returns', label: 'المرتجعات والوهمية', icon: AlertTriangle },
      { id: 'marketers', label: 'إدارة المسوقين', icon: Users },
      { id: 'finance', label: 'الإدارة المالية', icon: CreditCard }
    ];

    return (
      <div className="min-h-screen bg-slate-50 flex" dir="rtl">
        <aside className="hidden lg:flex flex-col w-64 bg-[#182d38] text-white shrink-0">
          <div className="p-5 border-b border-white/10">
            <YanufLogo className="h-10" light />
            <span className="mt-3 inline-block text-[11px] bg-emerald-500/20 text-emerald-200 px-2.5 py-0.5 rounded-full font-semibold">
              لوحة الإدارة المركزية
            </span>
          </div>
          <nav className="flex-1 p-3 space-y-1">
            {adminNav.map(item => (
              <button
                key={item.id}
                onClick={() => setAdminTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  adminTab === item.id ? 'bg-white text-[#213D4B]' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <item.icon className="w-4 h-4" /> {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-white/10 space-y-2">
            <button onClick={() => setView('landing')} className="w-full text-xs text-white/70 hover:text-white py-2 text-right px-3">
              ← العودة للرئيسية
            </button>
            <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/20 text-rose-200 text-sm font-bold">
              <LogOut className="w-4 h-4" /> تسجيل الخروج
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 rounded-lg bg-slate-100 text-[#213D4B]">
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="font-bold text-[#213D4B] text-base sm:text-lg">
                {adminNav.find(n => n.id === adminTab)?.label}
              </h2>
            </div>
            <span className="text-xs font-bold bg-[#213D4B]/10 text-[#213D4B] px-3 py-1.5 rounded-full">
              وضع المدير العام
            </span>
          </header>

          <main className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
            {adminTab === 'dashboard' && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'إجمالي المسوقين', val: marketers.length },
                  { label: 'إجمالي المنتجات', val: products.length },
                  { label: 'إجمالي الطلبات', val: orders.length },
                  { label: 'الطلبات المكتملة', val: orders.filter(o => o.status === 'تم التسليم').length },
                  { label: 'إجمالي المبيعات', val: `${totalSales.toLocaleString()} ر.ي` },
                  { label: 'أرباح المسوقين', val: `${totalMarketerProfits.toLocaleString()} ر.ي` },
                  { label: 'إيرادات المنصة', val: `${platformRevenue.toLocaleString()} ر.ي` },
                  { label: 'المرتجعات/الوهمية', val: orders.filter(o => o.status === 'مرتجع' || o.isFake).length }
                ].map((s, i) => (
                  <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200">
                    <p className="text-xs font-semibold text-slate-500">{s.label}</p>
                    <p className="text-xl font-black mt-2 text-[#213D4B]">{s.val}</p>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'products' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-600">أي منتج تضيفه يظهر فوراً في متجر المسوق.</p>
                  <button
                    onClick={() => {
                      setProductForm({
                        name: '', category: 'إلكترونيات ذكية', isYanufBrand: true, wholesalePrice: '', suggestedPrice: '',
                        deliveryCost: 1500, stock: 25, demandLevel: 'مرتفع', status: 'متوفر', description: '', specs: '',
                        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', videoUrl: ''
                      });
                      setAdminProductModal({ open: true, editing: null });
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#213D4B] text-white text-sm font-bold flex items-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4" /> إضافة منتج جديد
                  </button>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                  <table className="w-full text-sm text-right">
                    <thead className="bg-slate-50 text-slate-500 text-xs">
                      <tr>
                        <th className="p-3.5">المنتج</th>
                        <th className="p-3.5">الجملة</th>
                        <th className="p-3.5">البيع</th>
                        <th className="p-3.5">الربح</th>
                        <th className="p-3.5">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {products.map(p => (
                        <tr key={p.id}>
                          <td className="p-3.5 font-bold text-[#213D4B]">{p.name}</td>
                          <td className="p-3.5">{p.wholesalePrice.toLocaleString()}</td>
                          <td className="p-3.5">{p.suggestedPrice.toLocaleString()}</td>
                          <td className="p-3.5 font-bold text-emerald-700">{p.profitMargin.toLocaleString()}</td>
                          <td className="p-3.5 flex gap-2">
                            <button onClick={() => { setProductForm(p); setAdminProductModal({ open: true, editing: p }); }} className="p-1.5 rounded-lg bg-slate-100"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => handleDeleteProduct(p.id)} className="p-1.5 rounded-lg bg-rose-50 text-rose-600"><Trash2 className="w-4 h-4" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {adminTab === 'orders' && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead className="bg-slate-50 text-slate-500 text-xs">
                    <tr>
                      <th className="p-3.5">الطلب</th>
                      <th className="p-3.5">المسوق</th>
                      <th className="p-3.5">العميل</th>
                      <th className="p-3.5">الربح</th>
                      <th className="p-3.5">تغيير الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map(o => (
                      <tr key={o.id}>
                        <td className="p-3.5 font-bold text-[#213D4B]">{o.id}</td>
                        <td className="p-3.5">{o.marketerName}</td>
                        <td className="p-3.5">{o.customerName}</td>
                        <td className="p-3.5 font-bold text-emerald-700">{o.profit.toLocaleString()} ر.ي</td>
                        <td className="p-3.5">
                          <select
                            value={o.status}
                            onChange={e => handleUpdateOrderStatus(o.id, e.target.value)}
                            className={`text-xs font-bold px-2.5 py-1.5 rounded-xl border ${STATUS_BADGE_CLASSES[o.status]}`}
                          >
                            {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {adminTab === 'finance' && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-sm text-right">
                  <thead className="bg-slate-50 text-slate-500 text-xs">
                    <tr>
                      <th className="p-3.5">المسوق</th>
                      <th className="p-3.5">العملية</th>
                      <th className="p-3.5">المبلغ</th>
                      <th className="p-3.5">الحالة</th>
                      <th className="p-3.5">إجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {transactions.map(t => (
                      <tr key={t.id}>
                        <td className="p-3.5 font-semibold">{t.marketerName}</td>
                        <td className="p-3.5 text-xs">{t.description}</td>
                        <td className="p-3.5 font-bold">{Number(t.amount).toLocaleString()} ر.ي</td>
                        <td className="p-3.5">{t.status}</td>
                        <td className="p-3.5">
                          {t.type === 'pending' && t.status === 'معلق' && (
                            <button onClick={() => handleReleaseProfit(t)} className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold">
                              تحرير للمتاح
                            </button>
                          )}
                          {t.type === 'withdrawal' && t.status === 'قيد المراجعة' && (
                            <div className="flex gap-1.5">
                              <input type="text" placeholder="رمز التأكيد" value={txRefCode} onChange={e => setTxRefCode(e.target.value)} className="w-24 px-2 py-1 text-xs border rounded-lg" />
                              <button onClick={() => handleApproveWithdrawal(t, txRefCode)} className="px-2.5 py-1 rounded-lg bg-[#213D4B] text-white text-xs font-bold">اعتماد</button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </main>
        </div>
      </div>
    );
  };

  return (
    <div className="font-sans" dir="rtl">
      {view === 'landing' && renderLanding()}
      {view === 'marketer' && currentUser && renderMarketerDashboard()}
      {view === 'admin' && currentUser && renderAdminDashboard()}

      <NawafAssistant products={products} orders={orders} currentUser={currentUser} marketerBalance={currentMarketerFin} />

      {toast && (
        <div className={`fixed top-5 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-2xl shadow-2xl text-sm font-bold flex items-center gap-2 border ${
          toast.type === 'error' ? 'bg-rose-600 text-white border-rose-500' : 'bg-[#213D4B] text-white border-white/15'
        }`}>
          {toast.type === 'error' ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
          {toast.message}
        </div>
      )}

      {authModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button onClick={() => setAuthModal({ ...authModal, open: false })} className="absolute top-4 left-4 p-2 rounded-xl hover:bg-slate-100">
              <X className="w-5 h-5" />
            </button>
            <div className="flex justify-center mb-4"><YanufLogo className="h-12" /></div>
            <h3 className="text-xl font-extrabold text-center text-[#213D4B] mb-5">
              {authModal.mode === 'login' ? 'تسجيل الدخول إلى ينوف' : 'إنشاء حساب مسوق جديد'}
            </h3>
            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authModal.mode === 'register' && (
                <>
                  <input type="text" required placeholder="الاسم الكامل" value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                  <input type="tel" required placeholder="رقم الهاتف" value={authForm.phone} onChange={e => setAuthForm({ ...authForm, phone: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
                </>
              )}
              <input type="email" required placeholder="البريد الإلكتروني" value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
              <input type="password" required placeholder="كلمة المرور (تجريبية)" value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm" />
              <button type="submit" className="w-full py-3 rounded-xl bg-[#213D4B] text-white font-bold">دخول</button>
            </form>
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
              <button onClick={() => quickLogin('marketer')} className="py-2 rounded-xl bg-slate-100 text-xs font-bold text-[#213D4B]">حساب المسوق</button>
              <button onClick={() => quickLogin('admin')} className="py-2 rounded-xl bg-emerald-50 text-xs font-bold text-emerald-800">حساب الإدارة</button>
            </div>
          </div>
        </div>
      )}

      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="relative h-60 bg-slate-100">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              <button onClick={() => setSelectedProduct(null)} className="absolute top-4 left-4 p-2 rounded-full bg-white/90"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-extrabold text-[#213D4B]">{selectedProduct.name}</h3>
              <p className="text-sm text-slate-600">{selectedProduct.description}</p>
              <button onClick={() => handleSelectProductForOrder(selectedProduct)} className="w-full py-3 rounded-xl bg-[#213D4B] text-white font-bold">إنشاء طلب لهذا المنتج</button>
            </div>
          </div>
        </div>
      )}

      {selectedOrderDetail && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-3">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-[#213D4B]">تفاصيل الطلب {selectedOrderDetail.id}</h3>
              <button onClick={() => setSelectedOrderDetail(null)}><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm"><strong>العميل:</strong> {selectedOrderDetail.customerName} — {selectedOrderDetail.phone}</p>
            <p className="text-sm"><strong>العنوان:</strong> {selectedOrderDetail.governorate} — {selectedOrderDetail.address}</p>
            <p className="text-sm"><strong>الربح:</strong> {selectedOrderDetail.profit.toLocaleString()} ر.ي</p>
          </div>
        </div>
      )}

      {withdrawModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleWithdrawRequest} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-[#213D4B]">طلب سحب أرباح</h3>
              <button type="button" onClick={() => setWithdrawModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <input type="number" required placeholder="المبلغ المطلوب (ر.ي)" value={withdrawAmount} onChange={e => setWithdrawAmount(e.target.value)} className="w-full p-3 bg-slate-50 border rounded-xl text-sm" />
            <select value={withdrawMethod} onChange={e => setWithdrawMethod(e.target.value)} className="w-full p-3 bg-slate-50 border rounded-xl text-sm">
              <option>كريمي جوال</option>
              <option>محفظة جيب</option>
              <option>ون كاش</option>
            </select>
            <button type="submit" className="w-full py-3 rounded-xl bg-emerald-700 text-white font-bold">إرسال الطلب</button>
          </form>
        </div>
      )}

      {adminProductModal.open && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSaveProduct} className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-3.5">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-bold text-[#213D4B]">{adminProductModal.editing ? 'تعديل المنتج' : 'إضافة منتج جديد'}</h3>
              <button type="button" onClick={() => setAdminProductModal({ open: false, editing: null })}><X className="w-5 h-5" /></button>
            </div>
            <input type="text" required placeholder="اسم المنتج" value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input type="number" required placeholder="سعر الجملة" value={productForm.wholesalePrice} onChange={e => setProductForm({ ...productForm, wholesalePrice: e.target.value })} className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
              <input type="number" required placeholder="سعر البيع المقترح" value={productForm.suggestedPrice} onChange={e => setProductForm({ ...productForm, suggestedPrice: e.target.value })} className="w-full p-2.5 bg-slate-50 border rounded-xl text-sm" />
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-[#213D4B] text-white font-bold">حفظ المنتج</button>
          </form>
        </div>
      )}
    </div>
  );
}

```
