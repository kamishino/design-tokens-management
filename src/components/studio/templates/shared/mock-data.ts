export interface PricingTier {
  name: string;
  price: string;
  interval: string;
  description: string;
  features: string[];
  isPopular: boolean;
}

export interface Testimonial {
  user: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface Review {
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface RelatedProduct {
  name: string;
  price: string;
  image: string;
}

export interface StudioMockData {
  product: {
    name: string;
    description: string;
    price: string;
    oldPrice: string;
    category: string;
    image: string;
    rating: number;
    reviewsCount: number;
    tags: string[];
    variants: {
      colors: string[];
      sizes: string[];
    };
    specs: Array<{ label: string; value: string }>;
    reviews: Review[];
    relatedProducts: RelatedProduct[];
  };
  dashboard: {
    totalRevenue: string;
    activeUsers: number;
    conversionRate: string;
    salesCount: number;
    recentTransactions: Array<{
      id: string;
      user: string;
      amount: string;
      status: "success" | "pending" | "failed";
      date: string;
    }>;
    statsHistory: number[];
    topProducts: Array<{ name: string; sales: number; growth: string }>;
  };
  brand: {
    name: string;
    tagline: string;
    heroTitle: string;
    heroDesc: string;
    logo: string;
  };
  pricing: PricingTier[];
  testimonials: Testimonial[];
}

const STATIC_STUDIO_MOCK_DATA: StudioMockData = {
  product: {
    name: "Aster Monitor Stand",
    description:
      "A modular aluminum stand designed for focused desks, cable discipline, and a cleaner product workspace.",
    price: "$329",
    oldPrice: "$449",
    category: "Workspace",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 128,
    tags: ["Modular", "Aluminum"],
    variants: {
      colors: ["#0F172A", "#D97706", "#E2E8F0"],
      sizes: ["XS", "S", "M", "L", "XL"],
    },
    specs: [
      { label: "Material", value: "Brushed aluminum" },
      { label: "Weight", value: "2.4 kg" },
      { label: "Dimensions", value: "48 x 22 cm" },
      { label: "Origin", value: "Japan" },
    ],
    reviews: [
      {
        user: "Minh Tran",
        rating: 5,
        comment: "Solid build, great proportions, and the finish looks premium in person.",
        date: "4/2/2026",
      },
      {
        user: "Dana Lewis",
        rating: 4,
        comment: "Cleans up the desk immediately. I wish the accessory tray was a little deeper.",
        date: "3/26/2026",
      },
      {
        user: "Priya Nair",
        rating: 5,
        comment: "The stand feels intentional and stable. It made the whole setup look more expensive.",
        date: "3/18/2026",
      },
    ],
    relatedProducts: [
      {
        name: "Mora Laptop Dock",
        price: "$189",
        image:
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Frame Desk Shelf",
        price: "$149",
        image:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Orbit Cable Tray",
        price: "$79",
        image:
          "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Canvas Desk Mat",
        price: "$59",
        image:
          "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  dashboard: {
    totalRevenue: "$84,260",
    activeUsers: 2480,
    conversionRate: "3.84%",
    salesCount: 642,
    recentTransactions: [
      { id: "A91K2LM8", user: "Nina Patel", amount: "$420", status: "success", date: "4/11/2026" },
      { id: "B72XZP10", user: "Leo Martin", amount: "$215", status: "pending", date: "4/11/2026" },
      { id: "C10QWERT", user: "Sofia Kim", amount: "$890", status: "success", date: "4/10/2026" },
      { id: "D55MNPL3", user: "Omar Ali", amount: "$164", status: "failed", date: "4/10/2026" },
      { id: "E8JK20PQ", user: "Anna Ross", amount: "$305", status: "success", date: "4/9/2026" },
      { id: "F2RT61UV", user: "Ethan Cole", amount: "$512", status: "pending", date: "4/9/2026" },
      { id: "G41LMN27", user: "Maya Chen", amount: "$128", status: "success", date: "4/8/2026" },
      { id: "H83ZXCV9", user: "Ravi Shah", amount: "$675", status: "success", date: "4/8/2026" },
    ],
    statsHistory: [28, 35, 31, 44, 52, 61, 58, 67, 72, 69, 81, 88],
    topProducts: [
      { name: "Aster Monitor Stand", sales: 312, growth: "+18%" },
      { name: "Mora Laptop Dock", sales: 244, growth: "+12%" },
      { name: "Frame Desk Shelf", sales: 191, growth: "+9%" },
      { name: "Orbit Cable Tray", sales: 156, growth: "+7%" },
    ],
  },
  brand: {
    name: "Northstar",
    tagline: "Design systems without drift",
    heroTitle: "Ship faster with a token workflow your team can trust",
    heroDesc:
      "Northstar keeps design tokens predictable across apps, brands, and exports so product teams can move without hand-editing JSON.",
    logo:
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=80&q=80",
  },
  pricing: [
    {
      name: "Starter",
      price: "$0",
      interval: "month",
      description: "For solo builders testing a small token library.",
      features: ["3 projects", "Basic exports", "Community support"],
      isPopular: false,
    },
    {
      name: "Professional",
      price: "$49",
      interval: "month",
      description: "For product teams managing multiple brands and previews.",
      features: [
        "Unlimited projects",
        "Live lineage",
        "Advanced exports",
        "Priority support",
      ],
      isPopular: true,
    },
    {
      name: "Enterprise",
      price: "$199",
      interval: "month",
      description: "For organizations standardizing tokens across teams.",
      features: ["SSO", "Workspace controls", "Dedicated support", "Custom rollout"],
      isPopular: false,
    },
  ],
  testimonials: [
    {
      user: "Carmen Vega",
      role: "Design Systems Lead",
      company: "Lattice",
      content: "We finally stopped reconciling token drift by hand. The preview workflow made adoption much easier.",
      avatar: "https://i.pravatar.cc/80?img=32",
    },
    {
      user: "Jon Park",
      role: "Frontend Architect",
      company: "Spruce",
      content: "The export path is boring in the best way. It removed a category of release mistakes for us.",
      avatar: "https://i.pravatar.cc/80?img=12",
    },
    {
      user: "Aisha Bello",
      role: "Product Designer",
      company: "Atlas Health",
      content: "The visual lab made token reviews concrete. Stakeholders could see the system shift in real time.",
      avatar: "https://i.pravatar.cc/80?img=45",
    },
  ],
};

export const generateStudioMockData = (): StudioMockData => STATIC_STUDIO_MOCK_DATA;
