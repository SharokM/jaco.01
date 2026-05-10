// ============================================================
// MENU CONFIGURATION — Edit this file to update the menu
// Names and descriptions are in src/data/translations.ts
// ============================================================

export interface MenuItem {
  id: string;
  name: string;       // fallback English name
  description: string; // fallback English description
  price: number;      // in dollars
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
    description: "Slow-braised jerk-spiced chicken thighs in a rich tomato and scotch bonnet tagine, served with saffron couscous and charred flatbread.",
    price: 15,
    category: "Mains",
    imageEmoji: "🍗",
    popular: true,
    dietaryTags: ["gluten-free"],
  },
  {
    id: "item-2",
    name: "Salt Fish Tagine",
    description: "Caribbean-style salt fish slow-cooked with peppers, onions and thyme in a fragrant tomato tagine, served with herb rice and fried plantain.",
    price: 13,
    category: "Mains",
    imageEmoji: "🐟",
    popular: false,
    dietaryTags: ["gluten-free"],
  },
  {
    id: "item-3",
    name: "Vegan Tagine",
    description: "A hearty blend of spiced chickpeas, root vegetables and preserved lemon slow-cooked in a Moroccan tagine, served with saffron couscous.",
    price: 11,
    category: "Mains",
    imageEmoji: "🥘",
    popular: false,
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "item-4",
    name: "Ackee & Saltfish",
    description: "Jamaica's national dish elevated — silky ackee sautéed with flaked salt fish, scotch bonnet, caramelised onions and roasted peppers, served with herb rice and fried plantain.",
    price: 14,
    category: "Mains",
    imageEmoji: "🍳",
    popular: true,
    dietaryTags: ["gluten-free"],
  },
];

// ── Sides ─────────────────────────────────────────────────────
export const SIDES_ITEMS: MenuItem[] = [
  {
    id: "side-1",
    name: "Sweet Potato Fries",
    description: "Crispy oven-fired sweet potato fries with smoked paprika salt and a jerk mayo dip.",
    price: 4,
    category: "Sides",
    imageEmoji: "🍟",
    popular: true,
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "side-2",
    name: "Fried Plantain",
    description: "Golden caramelised plantain, lightly spiced and fried until tender.",
    price: 3,
    category: "Sides",
    imageEmoji: "🍌",
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "side-3",
    name: "Charred Flatbread",
    description: "House-made flatbread blistered over an open flame, served with herb butter and harissa.",
    price: 2,
    category: "Sides",
    imageEmoji: "🫓",
    dietaryTags: ["vegetarian"],
  },
  {
    id: "side-4",
    name: "Jerk Corn on the Cob",
    description: "Flame-grilled corn slathered in jerk butter and finished with lime zest and fresh coriander.",
    price: 3,
    category: "Sides",
    imageEmoji: "🌽",
    popular: true,
    dietaryTags: ["vegan", "gluten-free"],
  },
];

// ── Breakfast ─────────────────────────────────────────────────
// Note: served until 10:00 am only
export const BREAKFAST_ITEMS: MenuItem[] = [
  {
    id: "bfast-1",
    name: "Saltfish & Ackee",
    description: "Jamaica's national dish — flaked salt fish sautéed with ackee, scotch bonnet, onions and tomatoes. Served with fried dumpling and fresh fruit.",
    price: 9,
    category: "Breakfast",
    imageEmoji: "🍳",
    popular: true,
    dietaryTags: ["gluten-free"],
  },
  {
    id: "bfast-2",
    name: "Jerk Breakfast Wrap",
    description: "Scrambled eggs, jerk sausage, peppers and cheese in a toasted tortilla with scotch bonnet sauce.",
    price: 7,
    category: "Breakfast",
    imageEmoji: "🌯",
    dietaryTags: [],
  },
  {
    id: "bfast-3",
    name: "Plantain Pancakes",
    description: "Fluffy pancakes with mashed ripe plantain, coconut cream, fresh mango and toasted coconut flakes.",
    price: 6,
    category: "Breakfast",
    imageEmoji: "🥞",
    dietaryTags: ["vegetarian"],
  },
];

// ── Drinks ────────────────────────────────────────────────────
export const DRINKS_ITEMS: MenuItem[] = [
  {
    id: "drink-1",
    name: "Mango & Ginger Smoothie",
    description: "Fresh Moroccan mango blended with zingy ginger, honey and a squeeze of lime.",
    price: 5,
    category: "Drinks",
    imageEmoji: "🥭",
    popular: true,
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "drink-2",
    name: "Green Power Smoothie",
    description: "Spinach, green apple, cucumber and fresh ginger blended smooth — earthy, light and energising.",
    price: 4,
    category: "Drinks",
    imageEmoji: "🥬",
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "drink-3",
    name: "Tropical Bliss Smoothie",
    description: "Pineapple, mango, coconut milk and a hint of turmeric. Sun in a glass.",
    price: 5,
    category: "Drinks",
    imageEmoji: "🍍",
    popular: true,
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "drink-4",
    name: "Strawberry & Banana Smoothie",
    description: "Classic creamy blend of fresh strawberries and banana with a splash of coconut water.",
    price: 4,
    category: "Drinks",
    imageEmoji: "🍓",
    dietaryTags: ["vegan", "gluten-free"],
  },
  {
    id: "drink-5",
    name: "Fresh Sugar Cane Juice",
    description: "Freshly pressed sugar cane served over ice with a wedge of lime — a Marrakech street classic.",
    price: 4,
    category: "Drinks",
    imageEmoji: "🌿",
    popular: false,
    dietaryTags: ["vegan", "gluten-free"],
  },
];

// ── Payment methods ───────────────────────────────────────────
export interface PaymentMethod {
  id: string;
  label: string;
  icon: string;
  description: string;
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: "card",       label: "Credit / Debit Card", icon: "CreditCard", description: "Visa, Mastercard, Amex" },
  { id: "apple-pay",  label: "Apple Pay",            icon: "Smartphone", description: "Touch ID or Face ID" },
  { id: "google-pay", label: "Google Pay",           icon: "Wallet",     description: "Pay with Google" },
  { id: "qr",         label: "QR Code",              icon: "QrCode",     description: "Scan to pay at table" },
];
