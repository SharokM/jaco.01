// ============================================================
// MENU CONFIGURATION — Edit this file to update the menu
// ============================================================

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in dollars
  category: string;
  imageEmoji: string; // simple fallback icon
  popular?: boolean;
  dietaryTags?: string[]; // e.g. ["vegetarian", "gluten-free"]
}

// ── Edit the items below to change the menu ──────────────────
export const MENU_ITEMS: MenuItem[] = [
  {
    id: "item-1",
    name: "Grilled Salmon",
    description:
      "Atlantic salmon fillet grilled to perfection, served with lemon-herb butter, seasonal vegetables, and wild rice.",
    price: 28,
    category: "Mains",
    imageEmoji: "🐟",
    popular: true,
    dietaryTags: ["gluten-free"],
  },
  {
    id: "item-2",
    name: "Truffle Risotto",
    description:
      "Creamy Arborio rice slow-cooked with black truffle, aged Parmigiano-Reggiano, and a drizzle of truffle oil.",
    price: 22,
    category: "Mains",
    imageEmoji: "🍚",
    popular: false,
    dietaryTags: ["vegetarian", "gluten-free"],
  },
  {
    id: "item-3",
    name: "Chocolate Fondant",
    description:
      "Warm dark chocolate lava cake with a molten center, served with vanilla bean ice cream and raspberry coulis.",
    price: 12,
    category: "Desserts",
    imageEmoji: "🍫",
    popular: true,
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
