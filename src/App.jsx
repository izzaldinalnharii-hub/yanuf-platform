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
    <div className={"inline-flex items-center gap-3 select-none " + className} dir="ltr">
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
      text:
        'أهلاً بك ' +
        (currentUser ? currentUser.name : 'يا بطل') +
        ' في منصة **ينوف | YANUF**! أنا **نَوَاف**، مساعدك الذكي للتجارة الإلكترونية. كيف أقدر أساعدك اليوم في زيادة مبيعاتك وأرباحك؟'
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
      const list = topProducts
        .map(p => '- ' + p.name + ' (ربحك: ' + p.profitMargin.toLocaleString() + ' ر.ي | طلب: ' + p.demandLevel + ')')
        .join('\n');
      return (
        'بناءً على بيانات السوق الحالية في صنعاء، أنصحك بالتركيز على منتجات **علامة YANUF الخاصة** لأنها الأعلى ربحاً وطلباً:\n' +
        list +
        '\n\nابدأ بتسويقها عبر حالات الواتساب وتيك توك مع إبراز ضمان ينوف (5 أيام استرجاع).'
      );
    }
    if (q.includes('اعلان') || q.includes('إعلان') || q.includes('تسويق') || q.includes('بوست')) {
      const sample = topProducts[0] || products[0];
      return (
        'إليك نص إعلاني جاهز لمنتج **' +
        (sample?.name || 'ساعة ينوف الذكية') +
        '**:\n\n"وصلت أخيراً! ' +
        (sample?.name || '') +
        '\nجودة أصلية ومضمونة من ينوف\nدفع عند الاستلام داخل صنعاء وكافة المحافظات\nضمان إرجاع خلال 5 أيام\n\nالسعر: ' +
        (sample?.suggestedPrice || 18500).toLocaleString() +
        ' ريال فقط!\nللطلب اكتب (تم) أو تواصل معنا واتساب الآن قبل نفاد الكمية!"'
      );
    }
    if (q.includes('فيديو') || q.includes('محتوى') || q.includes('تيك توك') || q.includes('ريلز')) {
      return (
        'أفكار فيديوهات قصيرة (Reels / TikTok) عالية التحويل:\n' +
        '1. **فتح الصندوق (Unboxing):** أظهر فخامة التغليف وأهم ميزة في أول 3 ثوانٍ.\n' +
        '2. **قبل وبعد / حل مشكلة:** اشرح المشكلة التي يحلها المنتج (مثل انقطاع الكهرباء للباور بانك).\n' +
        '3. **إثبات الضمان:** اذكر بوضوح أن العميل يعاين المنتج عند الاستلام وله 5 أيام ضمان إرجاع.'
      );
    }
    if (q.includes('معلق') || q.includes('محفظ') || q.includes('ارباح') || q.includes('أرباح') || q.includes('سحب')) {
      const balanceLine = marketerBalance
        ? '\nرصيدك الحالي المتاح: **' +
          marketerBalance.available.toLocaleString() +
          ' ر.ي** والمعلق: **' +
          marketerBalance.pending.toLocaleString() +
          ' ر.ي**.'
        : '';
      return (
        'نظام الأرباح في ينوف شفاف 100%:\n' +
        '- **الأرباح المعلقة:** هي أرباح الطلبات التي تم تسليمها للعميل، وتبقى معلقة لمدة **5 أيام** (فترة ضمان الإرجاع).\n' +
        '- **الأرباح المتاحة للسحب:** تتحول تلقائياً بعد انتهاء الـ 5 أيام، ويمكنك سحبها عبر الكريمي أو جيب أو ون كاش.' +
        balanceLine
      );
    }
    if (q.includes('اداء') || q.includes('أداء') || q.includes('نصيحة') || q.includes('تحسين')) {
      const myOrders = currentUser ? orders.filter(o => o.marketerId === currentUser.id) : orders;
      const delivered = myOrders.filter(o => o.status === 'تم التسليم').length;
      const returned = myOrders.filter(o => o.status === 'مرتجع').length;
      return (
        'تحليل سريع لأدائك:\n' +
        '- إجمالي الطلبات المسجلة: **' +
        myOrders.length +
        '**\n' +
        '- الطلبات المكتملة: **' +
        delivered +
        '**\n' +
        '- المرتجعات: **' +
        returned +
        '**\n\nنصيحة نَوَاف: تأكد من أخذ رقم هاتف بديل وعنوان واضح من العميل قبل تسجيل الطلب لتقليل نسبة المرتجعات ورفع أرباحك!'
      );
    }
    return (
      'سؤال رائع! يمكنني مساعدتك في:\n' +
      '- اقتراح **أفضل المنتجات** الأعلى طلباً وربحاً\n' +
      '- كتابة **إعلان تسويقي** جاهز للنشر\n' +
      '- اقتراح **أفكار فيديوهات** لـ TikTok و Reels\n' +
      '- شرح نظام **الأرباح المعلقة والمتاحة**\n' +
      '- **تحليل أدائك** الحالي'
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
