export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  sentiment: 'positive' | 'neutral' | 'negative';
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: string;
  images: string[];
  vendorId: string;
  vendorName: string;
  stock: number;
  variants?: {
    colors?: string[];
    sizes?: string[];
    specs?: string[];
  };
  isFeatured?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
  flashSaleEndsAt?: string; // ISO string or offset
  aiSummary: string;
  faqs: FAQ[];
  reviews: Review[];
  tags: string[];
}

export interface Vendor {
  id: string;
  name: string;
  logo: string;
  banner: string;
  rating: number;
  reviewCount: number;
  sales: number;
  revenue: number;
  joinedDate: string;
  description: string;
  category: string;
  accentColor: string; // Tailwind class like 'indigo' or 'emerald'
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
  spec?: string;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  total: number;
  status: string;
  date: string;
  vendorIds: string[];
  shippingAddress: ShippingAddress;
  riskScore: number;
  riskFactors: string[];
}

export interface RestockAlert {
  productId: string;
  title: string;
  currentStock: number;
  recommendedRestock: number;
  urgency: string;
}

export interface VendorAIInsight {
  predictedRevenueNextMonth: number;
  confidenceScore: number;
  trends: string[];
  restockAlerts: RestockAlert[];
}

export const MOCK_CATEGORIES = [
  { id: 'electronics', name: 'Malabar Tech & Accessories', icon: 'Cpu', count: 18, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=60' },
  { id: 'fashion', name: 'Calicut Handlooms & Attire', icon: 'Shirt', count: 24, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=60' },
  { id: 'crafts', name: 'Kerala Heritage & Spices', icon: 'Palette', count: 12, image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&auto=format&fit=crop&q=60' },
  { id: 'beauty', name: 'Ayurvedic Wellness & Oils', icon: 'Sparkles', count: 15, image: 'https://images.unsplash.com/photo-1608848461950-0fe51dfc41cb?w=500&auto=format&fit=crop&q=60' }
];

export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'apex',
    name: 'Malabar Tech Hub',
    logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewCount: 342,
    sales: 1420,
    revenue: 4260000,
    joinedDate: 'Jan 2024',
    description: 'Next-generation tech gadgets, mobile accessories, and localized smart hardware engineered in Kozhikode.',
    category: 'Electronics',
    accentColor: 'indigo'
  },
  {
    id: 'loom',
    name: 'Calicut Heritage Handlooms',
    logo: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=100&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewCount: 198,
    sales: 840,
    revenue: 1260000,
    joinedDate: 'Mar 2024',
    description: 'Sustainably sourced traditional Kerala Kasavu sarees, cotton mundus, and ethnic handloom apparel from Koyilandy.',
    category: 'Fashion',
    accentColor: 'amber'
  },
  {
    id: 'artisan',
    name: 'Beypore Coir & Woodcrafts',
    logo: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=100&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 115,
    sales: 320,
    revenue: 960000,
    joinedDate: 'Jun 2024',
    description: 'Handcrafted rosewood carvings, heritage Nettur jewelry boxes, and premium coir home items by local Beypore artisans.',
    category: 'Artisan Crafts',
    accentColor: 'emerald'
  },
  {
    id: 'glow',
    name: 'Keraleeya Ayurveda Kendra',
    logo: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=100&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewCount: 220,
    sales: 1890,
    revenue: 2835000,
    joinedDate: 'Sep 2024',
    description: 'Authentic Ayurvedic formulations, therapeutic skin serums, and organic hair care elixirs prepared in Kunnamangalam.',
    category: 'Luxe Beauty',
    accentColor: 'rose'
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Signature Kozhikodan Halwa Assortment Box',
    description: 'A premium assortment of the legendary Calicut Halwa. Handcrafted using pure coconut oil, raw jaggery, cardamom, and loaded with premium cashews. Includes classic black halwa, coconut halwa, and sweet banana halwa. A sweet slice of SM Street history.',
    price: 499,
    originalPrice: 599,
    rating: 4.9,
    reviewCount: 145,
    category: 'crafts',
    images: [
      'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'artisan',
    vendorName: 'Beypore Coir & Woodcrafts',
    stock: 40,
    variants: {
      specs: ['500g Gift Box', '1kg Family Pack']
    },
    isFeatured: true,
    isTrending: true,
    isFlashSale: true,
    flashSaleEndsAt: new Date(Date.now() + 4 * 3600 * 1000).toISOString(),
    aiSummary: 'A must-buy traditional Calicut sweet assortment. Reviewers highly praise its authentic coconut oil aroma, chewy melt-in-mouth texture, and loaded cashews. Perfect for gifting during Vishu or Onam.',
    faqs: [
      { q: 'What is the shelf life of this halwa?', a: 'Because it is prepared in pure coconut oil and jaggery, it stays fresh for up to 60 days. Store in an airtight container.' },
      { q: 'Is it completely vegetarian?', a: 'Yes, it is 100% vegetarian, free of preservatives and artificial gelatin.' }
    ],
    reviews: [
      { id: 'r1', userName: 'Ajith Kumar', rating: 5, comment: 'Hands down the best black halwa I have had outside of SM Street! Loaded with cashews and not overly sweet.', date: 'May 10, 2026', sentiment: 'positive' },
      { id: 'r2', userName: 'Fathima R.', rating: 5, comment: 'Extremely fresh and delicious. The coconut oil flavor is very rich and authentic.', date: 'May 14, 2026', sentiment: 'positive' },
      { id: 'r3', userName: 'Sandeep K.', rating: 4, comment: 'Great product, but the delivery to Koyilandy took a day longer than expected.', date: 'May 18, 2026', sentiment: 'positive' }
    ],
    tags: ['sweets', 'calicut-halwa', 'kerala-snacks', 'traditional']
  },
  {
    id: 'p2',
    title: 'Malabar Spices Premium Gift Box',
    description: 'A beautifully arranged wooden treasure box containing handpicked, high-grade spices from the foothills of Wayanad. Features Tellicherry black pepper, organic green cardamom, cloves, cinnamon bark, and star anise. Sourced directly from local farmers near Balussery.',
    price: 1299,
    originalPrice: 1599,
    rating: 4.8,
    reviewCount: 88,
    category: 'crafts',
    images: [
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'artisan',
    vendorName: 'Beypore Coir & Woodcrafts',
    stock: 15,
    variants: {
      specs: ['Standard Bamboo Box', 'Premium Teakwood Box']
    },
    isFeatured: false,
    isTrending: true,
    aiSummary: 'A collection of premium spices from Malabar. Commended highly for its strong natural aroma, airtight glass vial packaging, and gorgeous hand-crafted presentation trunk.',
    faqs: [
      { q: 'Are these spices organic?', a: 'Yes, they are sourced from organic farms in the Western Ghats and are completely pesticide-free.' }
    ],
    reviews: [
      { id: 'r4', userName: 'Rahul V. P.', rating: 5, comment: 'The aroma when opening the cardamom jar is incredible! Highly recommend this as a premium gift item.', date: 'May 12, 2026', sentiment: 'positive' }
    ],
    tags: ['spices', 'cardamom', 'black-pepper', 'organic', 'gift-set']
  },
  {
    id: 'p3',
    title: 'Handwoven Balussery Kasavu Saree (Premium Zari)',
    description: 'An exquisite traditional Kerala Kasavu Saree, handloomed by master weavers in Balussery. Made from the finest combed cotton with a rich, pure golden zari border (3 inches). Perfect for weddings, Onam, Vishu, and temple festivals.',
    price: 4999,
    originalPrice: 5999,
    rating: 4.9,
    reviewCount: 52,
    category: 'fashion',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'loom',
    vendorName: 'Calicut Heritage Handlooms',
    stock: 8,
    variants: {
      colors: ['Golden Zari', 'Silver Zari', 'Antique Copper Zari'],
      specs: ['Standard 5.5m + Blouse Piece']
    },
    isFeatured: true,
    isTrending: false,
    aiSummary: 'Authentic Balussery handloom saree. Cut from premium cotton with heavy golden zari threads. Rated 4.9 for its elegant draping, breathable weave, and vibrant heritage aesthetics.',
    faqs: [
      { q: 'Is this saree certified?', a: 'Yes, it comes with a Handloom Mark certificate verifying its authentic weaver origin.' }
    ],
    reviews: [
      { id: 'r5', userName: 'Greeshma Madhavan', rating: 5, comment: 'Incredibly soft cotton and the zari work is neat and flawless. Wore it for Vishu and received so many compliments!', date: 'May 02, 2026', sentiment: 'positive' }
    ],
    tags: ['kasavu-saree', 'handloom', 'traditional-wear', 'kerala-clothing']
  },
  {
    id: 'p4',
    title: 'Premium Handwoven Cotton Mundu Set (Double)',
    description: 'Traditional double-weave Kerala Mundu handcrafted with a sleek gold-thread border. Light, breathable, and made from 100% premium organic cotton. Features double-locking borders for long-lasting durability.',
    price: 899,
    originalPrice: 1199,
    rating: 4.6,
    reviewCount: 37,
    category: 'fashion',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'loom',
    vendorName: 'Calicut Heritage Handlooms',
    stock: 25,
    variants: {
      colors: ['Classic Gold Border', 'Sleek Silver Border'],
      sizes: ['M (4 Meters)', 'L (4.5 Meters)']
    },
    isFeatured: true,
    isTrending: true,
    isFlashSale: false,
    aiSummary: 'Traditional double cotton mundu loomed in Koyilandy. Reviewers praise the heavy cotton thread count and premium border finish which keeps it looking fresh.',
    faqs: [
      { q: 'Does the border bleed color?', a: 'No, the gold and silver border threads are high-grade polyester-wrapped zari, which will not tarnish or bleed during washing.' }
    ],
    reviews: [
      { id: 'r6', userName: 'Hari Prasad', rating: 4, comment: 'Very comfortable for hot weather. The double weave makes it opaque and durable.', date: 'April 28, 2026', sentiment: 'positive' }
    ],
    tags: ['mundu', 'handloom', 'mens-wear', 'ethnic-attire']
  },
  {
    id: 'p5',
    title: 'KeraPure Premium Virgin Coconut Oil',
    description: '100% pure, cold-pressed virgin coconut oil extracted from fresh coconuts sourced from the groves of Koyilandy. Unrefined, unbleached, and absolutely chemical-free. Perfect for cooking, skin moisturizing, and hair care.',
    price: 349,
    rating: 4.7,
    reviewCount: 64,
    category: 'beauty',
    images: [
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'glow',
    vendorName: 'Keraleeya Ayurveda Kendra',
    stock: 18,
    variants: {
      specs: ['500ml Glass Bottle', '1L Eco-Refill Pack']
    },
    isFeatured: false,
    isTrending: true,
    aiSummary: 'Extra-virgin cold-pressed coconut oil. Clear, light, and retains the sweet aroma of fresh coconuts. Highly recommended for Ayurvedic self-massage (Abhyanga).',
    faqs: [
      { q: 'Is it edible?', a: 'Yes, this is food-grade virgin coconut oil, ideal for raw consumption, baking, or traditional Kerala dishes.' }
    ],
    reviews: [
      { id: 'r7', userName: 'Anjali Nair', rating: 5, comment: 'Smells amazing! Tastes exactly like freshly grated coconuts. I use it both for cooking and as a hair serum.', date: 'May 05, 2026', sentiment: 'positive' }
    ],
    tags: ['coconut-oil', 'organic', 'beauty-care', 'cooking-oil']
  },
  {
    id: 'p6',
    title: 'Beypore Hand-Carved Rosewood Catchall Tray',
    description: 'A premium desktop organizer individually carved by skilled artisans in Beypore from a single block of authentic Indian Rosewood (Veeti). Polished with organic beeswax to reveal the rich, dark grain patterns. Perfect for keys, watches, and fountain pens.',
    price: 1899,
    originalPrice: 2499,
    rating: 4.9,
    reviewCount: 42,
    category: 'crafts',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'artisan',
    vendorName: 'Beypore Coir & Woodcrafts',
    stock: 8,
    variants: {
      colors: ['Natural Teakwood', 'Polished Rosewood']
    },
    isFeatured: true,
    isTrending: false,
    isFlashSale: true,
    flashSaleEndsAt: new Date(Date.now() + 6 * 3600 * 1000).toISOString(),
    aiSummary: 'A stunning rosewood tray hand-carved in Beypore. Highly sought after for its detailed corner joints, smooth satin polish, and premium wood grain pattern.',
    faqs: [
      { q: 'Does it wobble?', a: 'No, the bottom is padded with soft felt sliders to prevent scratches on your desk and ensure flat stability.' }
    ],
    reviews: [
      { id: 'r8', userName: 'Nithin Dev', rating: 5, comment: 'Breathtaking workmanship. The rosewood grain looks beautiful on my study table. A piece of art!', date: 'May 11, 2026', sentiment: 'positive' }
    ],
    tags: ['woodcraft', 'rosewood', 'handmade', 'catchall-tray', 'home-decor']
  },
  {
    id: 'p7',
    title: 'Nettur Petti - Traditional Kerala Jewelry Box',
    description: 'The iconic Nettur Petti (traditional jewelry box) handcrafted from polished teak wood and decorated with intricate brass hardware. A symbol of Kerala’s royal heritage, fully lined with red velvet. Individually numbered collector’s item.',
    price: 3499,
    rating: 4.8,
    reviewCount: 31,
    category: 'crafts',
    images: [
      'https://images.unsplash.com/photo-1590736969955-71cb94801758?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1532372320978-9b4d7a92b24d?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'artisan',
    vendorName: 'Beypore Coir & Woodcrafts',
    stock: 12,
    variants: {
      specs: ['Teakwood Classic', 'Rosewood Premium Edition']
    },
    isFeatured: false,
    isTrending: true,
    aiSummary: 'Traditional jewelry box crafted using ancient joinery rules. Features solid brass ornamental hinges, corners, and handles. Highly praised for historical accuracy.',
    faqs: [
      { q: 'Is it completely handmade?', a: 'Yes, every joint, brass fitting, and lock is forged and assembled by hand by heritage box builders.' }
    ],
    reviews: [
      { id: 'r9', userName: 'Vinod Kumar', rating: 5, comment: 'Absolutely gorgeous! The brass accents are heavy and authentic. Brings a vintage Kerala vibe to my dressing room.', date: 'May 20, 2026', sentiment: 'positive' }
    ],
    tags: ['nettur-petti', 'teakwood', 'handicrafts', 'antique-box']
  },
  {
    id: 'p8',
    title: 'Kumkumadi Radiance Face Serum (Ayurvedic)',
    description: 'Formulated according to ancient Ashtanga Hridaya texts, this luxury face oil is infused with pure Kashmiri saffron (Kumkuma), blue lotus, and wild-harvested herbs in a base of cold-pressed sesame oil. Restores skin glow, reduces blemishes, and hydrates deeply.',
    price: 1499,
    originalPrice: 1899,
    rating: 4.7,
    reviewCount: 112,
    category: 'beauty',
    images: [
      'https://images.unsplash.com/photo-1608248597481-496100c8c836?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'glow',
    vendorName: 'Keraleeya Ayurveda Kendra',
    stock: 50,
    variants: {
      specs: ['15ml Dropper Bottle', '30ml Luxury Pack']
    },
    isFeatured: true,
    isTrending: true,
    isFlashSale: false,
    aiSummary: 'A premium Ayurvedic skin elixir. Commended for its clean non-sticky absorbency, skin brightening effects, and authentic saffron fragrance without synthetic additions.',
    faqs: [
      { q: 'When should I apply this?', a: 'For best results, apply 3-4 drops on clean skin at night. Massage gently in upward strokes. Leave on overnight.' }
    ],
    reviews: [
      { id: 'r10', userName: 'Kavya Madhavan', rating: 5, comment: 'Outstanding serum! Visible reduction in skin pigmentation within a week. Smells purely of saffron.', date: 'May 08, 2026', sentiment: 'positive' },
      { id: 'r11', userName: 'Arun George', rating: 4, comment: 'Good quality packaging and sesame oil base absorbs fairly quickly. Good for dry skin.', date: 'May 16, 2026', sentiment: 'positive' }
    ],
    tags: ['ayurveda', 'kumkumadi', 'skincare-serum', 'organic-beauty']
  },
  {
    id: 'p9',
    title: 'Malabar Tech GaN Smart Charging Hub',
    description: 'Rapid charging tailored for your workspace. Made by local tech developers in Kozhikode, this multi-device stand features 65W Gallium Nitride (GaN) rapid power delivery for laptops, smartphones, and accessories concurrently. Finished with a natural bamboo casing.',
    price: 2499,
    rating: 4.7,
    reviewCount: 94,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&auto=format&fit=crop&q=80'
    ],
    vendorId: 'apex',
    vendorName: 'Malabar Tech Hub',
    stock: 35,
    variants: {
      specs: ['Standard GaN Hub', 'Bundle with Braided Type-C Cable']
    },
    isFeatured: false,
    isTrending: false,
    aiSummary: 'Compact 65W GaN desk charger. Combines local bamboo aesthetics with modern electronics, keeping devices running cool and clutter-free.',
    faqs: [
      { q: 'Does it support fast charging for iPhones and laptops?', a: 'Yes, it features dynamic power allocation, delivering up to 65W via USB-C PD to fast charge laptops and tablets.' }
    ],
    reviews: [
      { id: 'r12', userName: 'Deepak V. M.', rating: 4, comment: 'Very compact and looks clean on the table. The bamboo finish stands out from generic plastic blocks.', date: 'May 13, 2026', sentiment: 'positive' }
    ],
    tags: ['gan-charger', 'rapid-charging', 'bamboo-tech', 'desktop-accessories']
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord_101',
    customerName: 'Ajith Kumar',
    customerEmail: 'ajith.k@keralamail.in',
    items: [
      { productId: 'p1', title: 'Signature Kozhikodan Halwa Assortment Box', price: 499, quantity: 2, color: '500g Gift Box' }
    ],
    total: 1148, // Subtotal 998 + 150 shipping
    status: 'Delivered',
    date: '2026-05-20T14:32:00.000Z',
    vendorIds: ['artisan'],
    shippingAddress: {
      street: 'G-2, Kovilakam Residency, Nadakkavu',
      city: 'Kozhikode',
      state: 'Kerala',
      zip: '673011',
      country: 'India'
    },
    riskScore: 12, // low
    riskFactors: []
  },
  {
    id: 'ord_102',
    customerName: 'Sandeep K.',
    customerEmail: 'sandeep.k@gmail.com',
    items: [
      { productId: 'p8', title: 'Kumkumadi Radiance Face Serum (Ayurvedic)', price: 1499, quantity: 1, spec: '15ml Dropper Bottle' }
    ],
    total: 1649, // Subtotal 1499 + 150 shipping
    status: 'Shipped',
    date: '2026-05-24T09:15:00.000Z',
    vendorIds: ['glow'],
    shippingAddress: {
      street: 'Flat 4B, Malabar Heights, Thondayad',
      city: 'Kozhikode',
      state: 'Kerala',
      zip: '673016',
      country: 'India'
    },
    riskScore: 28, // low
    riskFactors: []
  },
  {
    id: 'ord_103',
    customerName: 'Unknown Buyer',
    customerEmail: 'proxy9876@tempmail.io',
    items: [
      { productId: 'p3', title: 'Handwoven Balussery Kasavu Saree (Premium Zari)', price: 4999, quantity: 4, color: 'Golden Zari' },
      { productId: 'p6', title: 'Beypore Hand-Carved Rosewood Catchall Tray', price: 1899, quantity: 3, color: 'Polished Rosewood' }
    ],
    total: 25843, // Subtotal 19996 + 5697 = 25693 + 150 shipping
    status: 'Pending Approval',
    date: '2026-05-26T20:10:00.000Z',
    vendorIds: ['loom', 'artisan'],
    shippingAddress: {
      street: '990 Fake Boulevard, Koyilandy',
      city: 'Kozhikode',
      state: 'Kerala',
      zip: '673305',
      country: 'India'
    },
    riskScore: 84, // high - flagged for fraud
    riskFactors: [
      'High-value order from suspicious temporary domain (tempmail.io)',
      'Multiple identical expensive heritage and handloom items purchased',
      'IP mismatch: routed through bulletproof proxy server in Eastern Europe'
    ]
  }
];

export const MOCK_AI_INSIGHTS = {
  vendor: {
    apex: {
      predictedRevenueNextMonth: 450000,
      confidenceScore: 94,
      trends: [
        'High consumer interest in local bamboo-encased accessories; restock components by 15% before local Onam shopping begins.',
        'Customers are inquiring about multi-device GaN charging adapter safety. Consider providing safety certifications prominently on catalog details.',
        'Ecological packaging is a strong keyword differentiator in Kerala. Highlight the organic bamboo casing in marketing campaigns.'
      ],
      restockAlerts: [
        { productId: 'p9', title: 'Malabar Tech GaN Smart Charging Hub', currentStock: 5, recommendedRestock: 25, urgency: 'High' }
      ]
    },
    loom: {
      predictedRevenueNextMonth: 200000,
      confidenceScore: 88,
      trends: [
        'Kasavu Saree searches surged 45% ahead of wedding and Vishu seasons; local consumer sentiment is 98% positive.',
        'Customer comments suggest listing blouse pieces size options in detail to decrease fitting-related catalog return rates.'
      ],
      restockAlerts: []
    }
  },
  admin: {
    securityAlerts: [
      { id: 'sec_1', severity: 'High', message: 'Velocity abuse warning: consecutive card attempts detected from proxy IPs targeting high-value Kasavu Sarees category.', date: '10 mins ago' },
      { id: 'sec_2', severity: 'Medium', message: 'Localized web scrapers attempting to pull Koyilandy handloom pricing data.', date: '1 hour ago' }
    ],
    growthInsights: [
      'Artisan sweets (Kozhikodan Halwa) sales spiked 34% after featuring in local festival catalogs. Recommend adding a dedicated "Sweet Taste of Calicut" banner.',
      'Ayurvedic cosmetics (Kumkumadi face serum) enjoys a record-low return rate (0.5%) on the platform, indicating outstanding client trust.'
    ]
  }
};
