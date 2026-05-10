// ============================================================
// MENU CONFIGURATION — Edit this file to update the menu
// ============================================================

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in dollars
  category: string;
  imageEmoji: string;
  popular?: boolean;
  dietaryTags?: string[];
}

// ── Main dishes ───────────────────────────────────────────────
export const MENU_ITEMS: MenuItem[] = [
  {
    id: "item-1",
    name: "Jerk Chicken Tagine",
    description:
      "Slow-braised jerk-spiced chicken thighs in a rich tomato and scotch bonnet tagine, served with saffron couscous and charred flatbread.",
    price: 28,
    category: "Mains",
    imageEmoji: "🍗",
    popular: true,
    dietaryTags: ["gluten-free"],
  },
  {
    id: "item-2",
    name: "Salt Fish Tagine",
    description:
      "Caribbean-style salt fish slow-cooked with peppers, onions and thyme in a fragrant tomato tagine, served with herb rice and fried plantain.",
    price: 24,
    category: "Mains",
    imageEmoji: "🐟",
    popular: false,
    dietaryTags: ["gluten-free"],
  },
  {
    id: "item-3",
    name: "Vegan Tagine",
    description:
      "A hearty blend of spiced chickpeas, root vegetables and preserved lemon slow-cooked in a Moroccan tagine, served with saffron couscous.",
    price: 20,
    category: "Mains",
    imageEmoji: "🥘",
    popular: false,
    dietaryTags: ["vegan", "gluten-free"],
  },
];

// ── Sides — edit to add/remove options ───────────────────────
export const SIDES_ITEMS: MenuItem[] = [
  {
    id: "side-1",
    name: "Sweet Potato Fries",
    description: "Crispy oven-fired sweet potato fries with smoked paprika salt and a jerk mayo dip.",
    price: 6,
    category: "Sides",
    imageEmoji: "🍟",
    popular: true,
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "side-2",
    name: "Fried Plantain",
    description: "Golden caramelised plantain, lightly spiced and fried until tender. A classic Afro-Caribbean side.",
    price: 5,
    category: "Sides",
    imageEmoji: "🍌",
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "side-3",
    name: "Saffron Couscous",
    description: "Fluffy couscous infused with saffron, topped with toasted almonds and dried apricots.",
    price: 5,
    category: "Sides",
    imageEmoji: "🍚",
    dietaryTags: ["vegan"],
  },
  {
    id: "side-4",
    name: "Charred Flatbread",
    description: "House-made flatbread blistered over an open flame, served with herb butter and harissa.",
    price: 4,
    category: "Sides",
    imageEmoji: "🫓",
    dietaryTags: ["vegetarian"],
  },
  {
    id: "side-5",
    name: "Jerk Corn on the Cob",
    description: "Flame-grilled corn slathered in jerk butter and finished with lime zest and fresh coriander.",
    price: 5,
    category: "Sides",
    imageEmoji: "🌽",
    popular: true,
    dietaryTags: ["vegan", "gluten-free"],
  },
];

// ── Breakfast — edit to add/remove options ────────────────────
// Note: breakfast is served until 10:00 am only
export const BREAKFAST_ITEMS: MenuItem[] = [
  {
    id: "bfast-1",
    name: "Saltfish & Ackee",
    description:
      "Jamaica's national dish — flaked salt fish sautéed with ackee, scotch bonnet, onions and tomatoes. Served with fried dumpling and fresh fruit.",
    price: 16,
    category: "Breakfast",
    imageEmoji: "🍳",
    popular: true,
    dietaryTags: ["gluten-free"],
  },
  {
    id: "bfast-2",
    name: "Jerk Breakfast Wrap",
    description:
      "Scrambled eggs, jerk sausage, peppers and cheese wrapped in a toasted flour tortilla with scotch bonnet sauce.",
    price: 12,
    category: "Breakfast",
    imageEmoji: "🌯",
    dietaryTags: [],
  },
  {
    id: "bfast-3",
    name: "Plantain Pancakes",
    description:
      "Fluffy pancakes with mashed ripe plantain, topped with coconut cream, fresh mango and toasted coconut flakes.",
    price: 11,
    category: "Breakfast",
    imageEmoji: "🥞",
    dietaryTags: ["vegetarian"],
  },
  {
    id: "bfast-4",
    name: "Avocado & Dukkah Toast",
    description:
      "Sourdough toast with smashed avocado, Egyptian dukkah spice, sliced tomato and a poached egg.",
    price: 10,
    category: "Breakfast",
    imageEmoji: "🥑",
    popular: false,
    dietaryTags: ["vegetarian"],
  },
];

// ── Payment methods — edit to add/remove options ─────────────
export interface PaymentMethod {
  id: string;
  label: string;
  icon: string;
  description: string;
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "card",
    label: "Credit / Debit Card",
    icon: "CreditCard",
    description: "Visa, Mastercard, Amex",
  },
  {
    id: "apple-pay",
    label: "Apple Pay",
    icon: "Smartphone",
    description: "Touch ID or Face ID",
  },
  {
    id: "google-pay",
    label: "Google Pay",
    icon: "Wallet",
    description: "Pay with Google",
  },
  {
    id: "qr",
    label: "QR Code",
    icon: "QrCode",
    description: "Scan to pay at table",
  },
];
