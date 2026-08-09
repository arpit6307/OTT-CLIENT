export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  rating?: number;
  reviews?: number;
  inStock: boolean;
  badge?: string;
}

export const initialProducts: Product[] = [
  {
    id: "1",
    name: "Amazon Prime All Benefits 1 Year Redeem Code",
    description: "Get access to Prime Video 4K, Prime Music, Free Shopping Shipping and exclusive deals for 1 Full Year.",
    category: "OTT Store",
    price: 999,
    originalPrice: 1499,
    discount: 33,
    image: "https://images.unsplash.com/photo-1611339555312-e607c25352ba?w=400&h=300&fit=crop",
    rating: 4.9,
    reviews: 342,
    inStock: true,
    badge: "BESTSELLER",
  },
  {
    id: "2",
    name: "Netflix Premium 4K UHD 1 Year Private Profile",
    description: "Personal 4K Ultra HD screen with your own PIN lock. Works on TV, Mobile, Laptop & Tablet.",
    category: "OTT Store",
    price: 1499,
    originalPrice: 2388,
    discount: 37,
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 512,
    inStock: true,
    badge: "HOT",
  },
  {
    id: "3",
    name: "Spotify Premium 1 Year Individual Upgrade",
    description: "Ad-free music, unlimited offline downloads, high quality audio on your own personal email.",
    category: "OTT Store",
    price: 599,
    originalPrice: 1199,
    discount: 50,
    image: "https://images.unsplash.com/photo-1614680376593-902f749f7edc?w=400&h=300&fit=crop",
    rating: 4.9,
    reviews: 289,
    inStock: true,
    badge: "50% OFF",
  },
  {
    id: "4",
    name: "YouTube Premium 1 Year Family Plan Upgrade",
    description: "Ad-free videos, background play, YouTube Music Premium included directly on your personal Google account.",
    category: "OTT Store",
    price: 699,
    originalPrice: 1490,
    discount: 53,
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=300&fit=crop",
    rating: 4.9,
    reviews: 420,
    inStock: true,
    badge: "POPULAR",
  },
  {
    id: "5",
    name: "ChatGPT Plus (GPT-4o) 1 Month Account",
    description: "Access GPT-4o, DALL-E 3 image generation, Advanced Data Analysis & Custom GPTs.",
    category: "AI TOOLS",
    price: 799,
    originalPrice: 1999,
    discount: 60,
    image: "https://images.unsplash.com/photo-1677442d019cecf025f387f3e4d3b952b360cbb50?w=400&h=300&fit=crop",
    rating: 4.9,
    reviews: 184,
    inStock: true,
    badge: "TRENDING",
  },
  {
    id: "6",
    name: "Canva Pro 1 Year Upgrade on Personal Email",
    description: "Unlock 100M+ premium assets, brand kits, background remover, and magic AI studio features.",
    category: "PREMIUM",
    price: 399,
    originalPrice: 3999,
    discount: 90,
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=300&fit=crop",
    rating: 5.0,
    reviews: 610,
    inStock: true,
    badge: "STEAL DEAL",
  },
  {
    id: "7",
    name: "Windows 11 Pro Genuine Retail Activation Key",
    description: "100% Genuine online digital key, lifetime validity with official Microsoft updates and support.",
    category: "WINDOWS",
    price: 349,
    originalPrice: 12999,
    discount: 97,
    image: "https://images.unsplash.com/photo-1633356122544-f134ef2944f6?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 740,
    inStock: true,
    badge: "LIFETIME",
  },
  {
    id: "8",
    name: "Microsoft Office 2024 Professional Plus Key",
    description: "Perpetual lifetime license for 1 PC. Includes Word, Excel, PowerPoint, Outlook, Access & Publisher.",
    category: "MS OFFICE",
    price: 499,
    originalPrice: 14999,
    discount: 96,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    rating: 4.9,
    reviews: 512,
    inStock: true,
    badge: "LIFETIME",
  },
  {
    id: "9",
    name: "Adobe Creative Cloud All Apps 1 Year Plan",
    description: "Access Photoshop, Illustrator, Premiere Pro, After Effects + 100GB Cloud Storage.",
    category: "PREMIUM",
    price: 2499,
    originalPrice: 19999,
    discount: 87,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 135,
    inStock: true,
    badge: "SAVER",
  },
  {
    id: "10",
    name: "Apple TV+ 1 Year Subscription Voucher",
    description: "Enjoy award-winning Apple Originals, movie premieres and series in 4K HDR.",
    category: "OTT Store",
    price: 999,
    originalPrice: 5999,
    discount: 83,
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 95,
    inStock: true,
  },
  {
    id: "11",
    name: "NordVPN Premium 1 Year Account",
    description: "Ultra-fast VPN protection, threat protection, malware shield, and 5000+ servers worldwide.",
    category: "PREMIUM",
    price: 699,
    originalPrice: 4999,
    discount: 86,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=300&fit=crop",
    rating: 4.8,
    reviews: 210,
    inStock: true,
  },
  {
    id: "12",
    name: "Perpetually AI Pro 1 Year Plan",
    description: "Unlimited AI search, Claude 3.5 Sonnet, GPT-4o & Pro research capabilities.",
    category: "AI TOOLS",
    price: 1999,
    originalPrice: 4999,
    discount: 60,
    image: "https://images.unsplash.com/photo-1677442d019cecf025f387f3e4d3b952b360cbb50?w=400&h=300&fit=crop",
    rating: 4.9,
    reviews: 77,
    inStock: true,
  },
  {
    id: "13",
    name: "Sony LIV Premium HD 1 Year Account",
    description: "Live Sports (Champions League, Cricket, Tennis) + Originals & Movies in Full HD.",
    category: "OTT Store",
    price: 499,
    originalPrice: 999,
    discount: 50,
    image: "https://images.unsplash.com/photo-1522869635100-ce06755c4fa6?w=400&h=300&fit=crop",
    rating: 4.7,
    reviews: 180,
    inStock: true,
  },
  {
    id: "14",
    name: "ZEE5 Premium 4K 1 Year Plan",
    description: "Watch regional blockbusters, latest movies, TV shows & news live without ads.",
    category: "OTT Store",
    price: 399,
    originalPrice: 899,
    discount: 55,
    image: "https://images.unsplash.com/photo-1522869635100-ce06755c4fa6?w=400&h=300&fit=crop",
    rating: 4.6,
    reviews: 144,
    inStock: true,
  },
  {
    id: "15",
    name: "100GB Google One Storage 1 Year Plan",
    description: "Expand your Gmail, Google Photos & Drive storage with family sharing options.",
    category: "OFFICE",
    price: 499,
    originalPrice: 1300,
    discount: 61,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=300&fit=crop",
    rating: 4.9,
    reviews: 320,
    inStock: true,
  },
  {
    id: "16",
    name: "CapCut Pro 1 Year Account",
    description: "Pro video editing with AI auto-captions, background removal, 4K export & premium effects.",
    category: "PREMIUM",
    price: 699,
    originalPrice: 2499,
    discount: 72,
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=300&fit=crop",
    rating: 4.9,
    reviews: 198,
    inStock: true,
    badge: "CREATORS CHOICE",
  }
];

// LocalStorage Persistence Helper
export function getStoredProducts(): Product[] {
  if (typeof window === "undefined") return initialProducts;
  try {
    const saved = localStorage.getItem("ott_products");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Failed to load products from localStorage", err);
  }
  return initialProducts;
}

export function saveStoredProducts(productsList: Product[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("ott_products", JSON.stringify(productsList));
  } catch (err) {
    console.error("Failed to save products to localStorage", err);
  }
}

export const products: Product[] = getStoredProducts();

export const categories = [
  { id: "all", name: "ALL PRODUCTS", iconKey: "ShoppingBag" },
  { id: "ott", name: "OTT STORE", iconKey: "Tv" },
  { id: "premium", name: "PREMIUM", iconKey: "Crown" },
  { id: "office", name: "OFFICE", iconKey: "Briefcase" },
  { id: "windows", name: "WINDOWS", iconKey: "Monitor" },
  { id: "aitools", name: "AI TOOLS", iconKey: "Sparkles" },
];

export const brands = [
  "Amazon Prime",
  "Netflix",
  "Spotify",
  "YouTube Premium",
  "Canva Pro",
  "ChatGPT Plus",
  "Adobe CC",
  "Apple TV+",
  "Windows 11 Pro",
  "MS Office 2024",
  "Sony LIV",
  "ZEE5",
  "NordVPN",
  "CapCut Pro",
];

