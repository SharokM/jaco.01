// ============================================================
// TRANSLATIONS — Add/edit strings here for each language
// ============================================================

export type Language = "en" | "fr" | "ar" | "es";

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "EN",
  fr: "FR",
  ar: "AR",
  es: "ES",
};

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  fr: "Français",
  ar: "العربية",
  es: "Español",
};

export const LANGUAGES: Language[] = ["en", "fr", "ar", "es"];

export interface Translations {
  dir: "ltr" | "rtl";
  nav: {
    bookATable: string;
    location: string;
    menu: string;
    book: string;
  };
  hero: {
    label: string;
    line1: string;
    line2: string;
    tagline: string;
    quote: string;
  };
  sections: {
    ourMenu: string;
    mains: string;
    addOn: string;
    sides: string;
    morning: string;
    breakfast: string;
    breakfastNote: string;
    thirsty: string;
    drinks: string;
  };
  menu: {
    popular: string;
    addToOrder: string;
    add: string;
  };
  cart: {
    yourOrder: string;
    tableNumber: string;
    tableNumberPlaceholder: string;
    empty: string;
    emptyHint: string;
    subtotal: string;
    tax: string;
    table: string;
    total: string;
    paymentMethod: string;
    cardNumber: string;
    expiry: string;
    cvv: string;
    payNow: string;
    processing: string;
    enterTableToPay: string;
  };
  success: {
    heading: string;
    table: string;
    message: string;
    newOrder: string;
  };
  booking: {
    stepLabel: (current: number, total: number) => string;
    date: { heading: string; subtitle: string };
    time: { heading: string };
    guests: { heading: string; note: string; guest: string; guests: string };
    details: {
      heading: string;
      name: string;
      phone: string;
      email: string;
      requests: string;
      requestsOptional: string;
      requestsPlaceholder: string;
      continue: string;
    };
    confirm: {
      heading: string;
      subtitle: string;
      button: string;
    };
    confirmed: {
      heading: string;
      sentTo: string;
      lookForward: string;
      another: string;
    };
    nav: { changeDate: string; changeTime: string; changeGuests: string; editDetails: string };
  };
  map: {
    findUs: string;
    location: string;
    hours: string;
    contact: string;
    backToMenu: string;
  };
  menuItems: {
    "item-1": { name: string; description: string };
    "item-2": { name: string; description: string };
    "item-3": { name: string; description: string };
    "item-4": { name: string; description: string };
    "side-1": { name: string; description: string };
    "side-2": { name: string; description: string };
    "side-3": { name: string; description: string };
    "side-4": { name: string; description: string };
    "bfast-1": { name: string; description: string };
    "bfast-2": { name: string; description: string };
    "bfast-3": { name: string; description: string };
    "drink-1": { name: string; description: string };
    "drink-2": { name: string; description: string };
    "drink-3": { name: string; description: string };
    "drink-4": { name: string; description: string };
    "drink-5": { name: string; description: string };
  };
}

export const translations: Record<Language, Translations> = {
  // ── ENGLISH ────────────────────────────────────────────────
  en: {
    dir: "ltr",
    nav: { bookATable: "BOOK A TABLE", location: "LOCATION", menu: "MENU", book: "BOOK" },
    hero: {
      label: "ALWAYS FRESH · ALWAYS FIRED",
      line1: "CHOOSE",
      line2: "& ENJOY!",
      tagline: "Experience our carefully curated menu featuring locally sourced ingredients and open-flame cooking.",
      quote: '"THE BEST FIRE-COOKED MEALS IN THE CITY."',
    },
    sections: {
      ourMenu: "OUR MENU", mains: "MAINS", addOn: "ADD ON", sides: "SIDES",
      morning: "MORNING", breakfast: "BREAKFAST",
      breakfastNote: "⚠ Breakfast is served until 10:00 am only",
      thirsty: "THIRSTY?", drinks: "DRINKS",
    },
    menu: { popular: "★ POPULAR", addToOrder: "ADD TO ORDER", add: "+ ADD" },
    cart: {
      yourOrder: "YOUR ORDER", tableNumber: "TABLE NUMBER",
      tableNumberPlaceholder: "Enter your table number",
      empty: "YOUR TABLE IS EMPTY", emptyHint: "Add items from the menu to start",
      subtotal: "SUBTOTAL", tax: "TAX (8.5%)", table: "TABLE", total: "TOTAL",
      paymentMethod: "PAYMENT METHOD", cardNumber: "CARD NUMBER", expiry: "EXPIRY", cvv: "CVV",
      payNow: "PAY NOW", processing: "PROCESSING...",
      enterTableToPay: "Enter your table number above to pay",
    },
    success: {
      heading: "ORDER RECEIVED",
      table: "TABLE",
      message: "Your order is on its way. Your waiter has been notified",
      newOrder: "START NEW ORDER",
    },
    booking: {
      stepLabel: (c, t) => `STEP ${c} OF ${t}`,
      date: { heading: "CHOOSE A DATE", subtitle: "Select your preferred visit date" },
      time: { heading: "CHOOSE A TIME" },
      guests: { heading: "HOW MANY GUESTS?", note: "For parties larger than 8, please call us directly.", guest: "guest", guests: "guests" },
      details: {
        heading: "YOUR DETAILS",
        name: "Full Name", phone: "Phone", email: "Email",
        requests: "Special Requests", requestsOptional: "(optional)",
        requestsPlaceholder: "Allergies, dietary requirements, occasion...",
        continue: "CONTINUE",
      },
      confirm: { heading: "CONFIRM BOOKING", subtitle: "Please review your reservation details", button: "CONFIRM RESERVATION" },
      confirmed: {
        heading: "YOU'RE CONFIRMED.",
        sentTo: "A confirmation has been sent to",
        lookForward: "We look forward to welcoming you.",
        another: "Make Another Booking",
      },
      nav: { changeDate: "← Change date", changeTime: "← Change time", changeGuests: "← Change guests", editDetails: "← Edit details" },
    },
    map: { findUs: "FIND US", location: "LOCATION", hours: "HOURS", contact: "CONTACT", backToMenu: "MENU" },
    menuItems: {
      "item-1": { name: "Jerk Chicken Tagine", description: "Slow-braised jerk-spiced chicken thighs in a rich tomato and scotch bonnet tagine, served with saffron couscous and charred flatbread." },
      "item-2": { name: "Salt Fish Tagine", description: "Caribbean-style salt fish slow-cooked with peppers, onions and thyme in a fragrant tomato tagine, served with herb rice and fried plantain." },
      "item-3": { name: "Vegan Tagine", description: "A hearty blend of spiced chickpeas, root vegetables and preserved lemon slow-cooked in a Moroccan tagine, served with saffron couscous." },
      "item-4": { name: "Ackee & Saltfish", description: "Jamaica's national dish elevated — silky ackee sautéed with flaked salt fish, scotch bonnet, caramelised onions and roasted peppers, served with herb rice and fried plantain." },
      "side-1": { name: "Sweet Potato Fries", description: "Crispy oven-fired sweet potato fries with smoked paprika salt and a jerk mayo dip." },
      "side-2": { name: "Fried Plantain", description: "Golden caramelised plantain, lightly spiced and fried until tender. A classic Afro-Caribbean side." },
      "side-3": { name: "Charred Flatbread", description: "House-made flatbread blistered over an open flame, served with herb butter and harissa." },
      "side-4": { name: "Jerk Corn on the Cob", description: "Flame-grilled corn slathered in jerk butter and finished with lime zest and fresh coriander." },
      "bfast-1": { name: "Saltfish & Ackee", description: "Jamaica's national dish — flaked salt fish sautéed with ackee, scotch bonnet, onions and tomatoes. Served with fried dumpling and fresh fruit." },
      "bfast-2": { name: "Jerk Breakfast Wrap", description: "Scrambled eggs, jerk sausage, peppers and cheese wrapped in a toasted flour tortilla with scotch bonnet sauce." },
      "bfast-3": { name: "Plantain Pancakes", description: "Fluffy pancakes with mashed ripe plantain, topped with coconut cream, fresh mango and toasted coconut flakes." },
      "drink-1": { name: "Mango & Ginger Smoothie", description: "Fresh Moroccan mango blended with zingy ginger, honey and a squeeze of lime. Refreshing and vibrant." },
      "drink-2": { name: "Green Power Smoothie", description: "Spinach, green apple, cucumber and fresh ginger blended smooth — earthy, light and energising." },
      "drink-3": { name: "Tropical Bliss Smoothie", description: "Pineapple, mango, coconut milk and a hint of turmeric. Sun in a glass." },
      "drink-4": { name: "Strawberry & Banana Smoothie", description: "Classic creamy blend of fresh strawberries and banana with a splash of coconut water." },
      "drink-5": { name: "Fresh Sugar Cane Juice", description: "Freshly pressed sugar cane served over ice with a wedge of lime — a classic Marrakech street favourite." },
    },
  },

  // ── FRENCH ────────────────────────────────────────────────
  fr: {
    dir: "ltr",
    nav: { bookATable: "RÉSERVER", location: "LOCALISATION", menu: "MENU", book: "RÉSERVER" },
    hero: {
      label: "TOUJOURS FRAIS · TOUJOURS AU FEU",
      line1: "CHOISIR",
      line2: "& SAVOURER!",
      tagline: "Découvrez notre menu soigneusement élaboré avec des ingrédients locaux et une cuisson à la flamme.",
      quote: '"LA MEILLEURE TABLE DE LA VILLE."',
    },
    sections: {
      ourMenu: "NOTRE MENU", mains: "PLATS PRINCIPAUX", addOn: "EN SUPPLÉMENT", sides: "ACCOMPAGNEMENTS",
      morning: "MATIN", breakfast: "PETIT-DÉJEUNER",
      breakfastNote: "⚠ Le petit-déjeuner est servi jusqu'à 10h00 uniquement",
      thirsty: "VOUS AVEZ SOIF?", drinks: "BOISSONS",
    },
    menu: { popular: "★ POPULAIRE", addToOrder: "AJOUTER", add: "+ AJOUTER" },
    cart: {
      yourOrder: "VOTRE COMMANDE", tableNumber: "NUMÉRO DE TABLE",
      tableNumberPlaceholder: "Entrez votre numéro de table",
      empty: "VOTRE TABLE EST VIDE", emptyHint: "Ajoutez des plats pour commencer",
      subtotal: "SOUS-TOTAL", tax: "TAXE (8.5%)", table: "TABLE", total: "TOTAL",
      paymentMethod: "MODE DE PAIEMENT", cardNumber: "NUMÉRO DE CARTE", expiry: "EXPIRATION", cvv: "CVV",
      payNow: "PAYER", processing: "EN COURS...",
      enterTableToPay: "Entrez votre numéro de table ci-dessus pour payer",
    },
    success: {
      heading: "COMMANDE REÇUE",
      table: "TABLE",
      message: "Votre commande est en route. Votre serveur a été notifié",
      newOrder: "NOUVELLE COMMANDE",
    },
    booking: {
      stepLabel: (c, t) => `ÉTAPE ${c} SUR ${t}`,
      date: { heading: "CHOISIR UNE DATE", subtitle: "Sélectionnez votre date de visite préférée" },
      time: { heading: "CHOISIR UNE HEURE" },
      guests: { heading: "COMBIEN DE PERSONNES?", note: "Pour les groupes de plus de 8, veuillez nous appeler.", guest: "personne", guests: "personnes" },
      details: {
        heading: "VOS COORDONNÉES",
        name: "Nom complet", phone: "Téléphone", email: "Email",
        requests: "Demandes spéciales", requestsOptional: "(optionnel)",
        requestsPlaceholder: "Allergies, régimes alimentaires, occasion...",
        continue: "CONTINUER",
      },
      confirm: { heading: "CONFIRMER LA RÉSERVATION", subtitle: "Veuillez vérifier vos détails de réservation", button: "CONFIRMER" },
      confirmed: {
        heading: "VOUS ÊTES CONFIRMÉ.",
        sentTo: "Une confirmation a été envoyée à",
        lookForward: "Nous avons hâte de vous accueillir.",
        another: "Nouvelle Réservation",
      },
      nav: { changeDate: "← Changer la date", changeTime: "← Changer l'heure", changeGuests: "← Changer le nombre", editDetails: "← Modifier les détails" },
    },
    map: { findUs: "NOUS TROUVER", location: "ADRESSE", hours: "HORAIRES", contact: "CONTACT", backToMenu: "MENU" },
    menuItems: {
      "item-1": { name: "Tagine de Poulet Jerk", description: "Cuisses de poulet épicées jerk braisées dans un riche tagine tomate et scotch bonnet, avec couscous safrané et pain plat grillé." },
      "item-2": { name: "Tagine de Morue Salée", description: "Morue salée mijotée à la caribéenne avec poivrons, oignons et thym dans un tagine tomate parfumé, avec riz aux herbes et banane plantain frite." },
      "item-3": { name: "Tagine Végane", description: "Mélange généreux de pois chiches épicés, légumes racines et citron confit mijoté dans un tagine marocain, avec couscous safrané." },
      "item-4": { name: "Ackee & Morue Salée", description: "Le plat national jamaïcain revisité — ackee soyeux sauté avec morue effilochée, scotch bonnet, oignons caramélisés et poivrons rôtis, avec riz aux herbes et plantain frit." },
      "side-1": { name: "Frites de Patate Douce", description: "Frites de patate douce croustillantes avec sel au paprika fumé et sauce mayo jerk." },
      "side-2": { name: "Banane Plantain Frite", description: "Plantain caramélisé et légèrement épicé, frit jusqu'à la tendreté. Un classique afro-caribéen." },
      "side-3": { name: "Pain Plat Grillé", description: "Pain plat maison grillé sur flamme vive, servi avec beurre aux herbes et harissa." },
      "side-4": { name: "Épi de Maïs Jerk", description: "Maïs grillé à la flamme, nappé de beurre jerk et parsemé de zeste de citron et coriandre fraîche." },
      "bfast-1": { name: "Morue & Ackee", description: "Le plat national jamaïcain — morue effilochée sautée avec ackee, scotch bonnet, oignons et tomates. Avec beignet frit et fruits frais." },
      "bfast-2": { name: "Wrap Petit-Déj Jerk", description: "Œufs brouillés, saucisse jerk, poivrons et fromage enveloppés dans une tortilla grillée avec sauce scotch bonnet." },
      "bfast-3": { name: "Pancakes au Plantain", description: "Pancakes moelleux au plantain mûr écrasé, garnis de crème de coco, mangue fraîche et flocons de coco grillés." },
      "drink-1": { name: "Smoothie Mangue & Gingembre", description: "Mangue marocaine fraîche mixée avec gingembre vif, miel et citron vert. Rafraîchissant et vibrant." },
      "drink-2": { name: "Smoothie Vert Énergisant", description: "Épinards, pomme verte, concombre et gingembre frais mixés — terreux, léger et revigorant." },
      "drink-3": { name: "Smoothie Bliss Tropical", description: "Ananas, mangue, lait de coco et une touche de curcuma. Du soleil dans un verre." },
      "drink-4": { name: "Smoothie Fraise & Banane", description: "Mélange classique et crémeux de fraises fraîches et banane avec une touche d'eau de coco." },
      "drink-5": { name: "Jus de Canne à Sucre Frais", description: "Canne à sucre fraîchement pressée servie sur glace avec un quartier de citron vert — un classique de la rue marrakchie." },
    },
  },

  // ── ARABIC ────────────────────────────────────────────────
  ar: {
    dir: "rtl",
    nav: { bookATable: "احجز طاولة", location: "الموقع", menu: "القائمة", book: "احجز" },
    hero: {
      label: "دائماً طازج · دائماً على النار",
      line1: "اختر",
      line2: "واستمتع!",
      tagline: "اكتشف قائمتنا المختارة بعناية من المكونات المحلية والطهي على اللهب المكشوف.",
      quote: '"أفضل وجبات المدينة المطهوة على النار."',
    },
    sections: {
      ourMenu: "قائمتنا", mains: "الأطباق الرئيسية", addOn: "إضافات", sides: "الأطباق الجانبية",
      morning: "الصباح", breakfast: "الإفطار",
      breakfastNote: "⚠ يُقدَّم الإفطار حتى الساعة 10:00 صباحاً فقط",
      thirsty: "عطشان؟", drinks: "المشروبات",
    },
    menu: { popular: "★ الأكثر طلباً", addToOrder: "أضف للطلب", add: "+ أضف" },
    cart: {
      yourOrder: "طلبك", tableNumber: "رقم الطاولة",
      tableNumberPlaceholder: "أدخل رقم طاولتك",
      empty: "طاولتك فارغة", emptyHint: "أضف عناصر من القائمة للبدء",
      subtotal: "المجموع الفرعي", tax: "الضريبة (8.5%)", table: "طاولة", total: "المجموع",
      paymentMethod: "طريقة الدفع", cardNumber: "رقم البطاقة", expiry: "تاريخ الانتهاء", cvv: "CVV",
      payNow: "ادفع الآن", processing: "جاري المعالجة...",
      enterTableToPay: "أدخل رقم طاولتك أعلاه للدفع",
    },
    success: {
      heading: "تم استلام الطلب",
      table: "طاولة",
      message: "طلبك في الطريق. تم إخطار النادل الخاص بك",
      newOrder: "طلب جديد",
    },
    booking: {
      stepLabel: (c, t) => `الخطوة ${c} من ${t}`,
      date: { heading: "اختر تاريخاً", subtitle: "حدد تاريخ زيارتك المفضل" },
      time: { heading: "اختر وقتاً" },
      guests: { heading: "كم عدد الضيوف؟", note: "للمجموعات الأكبر من 8، يرجى الاتصال بنا مباشرة.", guest: "ضيف", guests: "ضيوف" },
      details: {
        heading: "بياناتك",
        name: "الاسم الكامل", phone: "الهاتف", email: "البريد الإلكتروني",
        requests: "طلبات خاصة", requestsOptional: "(اختياري)",
        requestsPlaceholder: "الحساسية، المتطلبات الغذائية، المناسبة...",
        continue: "متابعة",
      },
      confirm: { heading: "تأكيد الحجز", subtitle: "يرجى مراجعة تفاصيل حجزك", button: "تأكيد الحجز" },
      confirmed: {
        heading: "تم تأكيدك.",
        sentTo: "تم إرسال تأكيد إلى",
        lookForward: "نتطلع إلى الترحيب بك.",
        another: "حجز آخر",
      },
      nav: { changeDate: "تغيير التاريخ ←", changeTime: "تغيير الوقت ←", changeGuests: "تغيير العدد ←", editDetails: "تعديل البيانات ←" },
    },
    map: { findUs: "اعثر علينا", location: "الموقع", hours: "ساعات العمل", contact: "اتصل بنا", backToMenu: "القائمة" },
    menuItems: {
      "item-1": { name: "تاجين دجاج جيرك", description: "أفخاذ دجاج مطهوة ببطء بتوابل الجيرك في تاجين طماطم غني مع الفلفل الحار، مع الكسكس بالزعفران والخبز المشوي." },
      "item-2": { name: "تاجين السمك المملح", description: "سمك مملح على الطريقة الكاريبية مطهو ببطء مع الفلفل والبصل والزعتر في تاجين طماطم عطري، مع أرز الأعشاب والموز المقلي." },
      "item-3": { name: "تاجين نباتي", description: "مزيج غني من الحمص المتبل والخضروات الجذرية والليمون المحفوظ مطهو ببطء في تاجين مغربي، مع الكسكس بالزعفران." },
      "item-4": { name: "أكي والسمك المملح", description: "الطبق الوطني الجامايكي المرتقي — أكي حريري مقلي مع سمك مملح مفتت، فلفل حار، بصل مكرمل وفلفل محمر، مع أرز الأعشاب والموز المقلي." },
      "side-1": { name: "بطاطا حلوة مقلية", description: "بطاطا حلوة مقرمشة محمصة بالفرن مع ملح البابريكا المدخنة وصلصة مايونيز الجيرك." },
      "side-2": { name: "موز مقلي", description: "موز ذهبي مكرمل متبل قليلاً ومقلي حتى الطراوة. كلاسيكي أفريقي-كاريبي." },
      "side-3": { name: "خبز مشوي محترق", description: "خبز مسطح محلي الصنع مشوي على اللهب المكشوف، يُقدَّم مع زبدة الأعشاب والهريسة." },
      "side-4": { name: "ذرة جيرك", description: "ذرة مشوية على اللهب مغطاة بزبدة الجيرك ومزينة بقشر الليمون والكزبرة الطازجة." },
      "bfast-1": { name: "سمك مملح وأكي", description: "الطبق الوطني الجامايكي — سمك مملح مفتت مقلي مع أكي، فلفل حار، بصل وطماطم. مع كعكة مقلية وفاكهة طازجة." },
      "bfast-2": { name: "لفة إفطار جيرك", description: "بيض مخفوق، نقانق جيرك، فلفل وجبن ملفوف في تورتيلا محمصة مع صلصة الفلفل الحار." },
      "bfast-3": { name: "فطائر الموز", description: "فطائر طرية مع موز ناضج مهروس، مزينة بكريمة جوز الهند والمانجو الطازجة ورقائق جوز الهند المحمصة." },
      "drink-1": { name: "عصير المانجو والزنجبيل", description: "مانجو مغربية طازجة ممزوجة مع الزنجبيل اللاذع والعسل وعصير الليمون. منعش وحيوي." },
      "drink-2": { name: "سموذي الطاقة الخضراء", description: "سبانخ وتفاح أخضر وخيار وزنجبيل طازج ممزوجة بسلاسة — ترابي وخفيف ومنشط." },
      "drink-3": { name: "سموذي النعيم الاستوائي", description: "أناناس ومانجو وحليب جوز الهند ولمسة من الكركم. شمس في كوب." },
      "drink-4": { name: "سموذي الفراولة والموز", description: "مزيج كريمي كلاسيكي من الفراولة الطازجة والموز مع رشة من ماء جوز الهند." },
      "drink-5": { name: "عصير قصب السكر الطازج", description: "قصب سكر طازج مضغوط يُقدَّم على الثلج مع شريحة ليمون — من أشهر مشروبات مراكش الشعبية." },
    },
  },

  // ── SPANISH ───────────────────────────────────────────────
  es: {
    dir: "ltr",
    nav: { bookATable: "RESERVAR", location: "UBICACIÓN", menu: "MENÚ", book: "RESERVAR" },
    hero: {
      label: "SIEMPRE FRESCO · SIEMPRE AL FUEGO",
      line1: "ELIGE",
      line2: "¡Y DISFRUTA!",
      tagline: "Descubre nuestro menú cuidadosamente elaborado con ingredientes locales y cocina a llama viva.",
      quote: '"LAS MEJORES COMIDAS AL FUEGO DE LA CIUDAD."',
    },
    sections: {
      ourMenu: "NUESTRO MENÚ", mains: "PLATOS PRINCIPALES", addOn: "AÑADIR", sides: "ACOMPAÑAMIENTOS",
      morning: "MAÑANA", breakfast: "DESAYUNO",
      breakfastNote: "⚠ El desayuno se sirve solo hasta las 10:00 am",
      thirsty: "¿TIENES SED?", drinks: "BEBIDAS",
    },
    menu: { popular: "★ POPULAR", addToOrder: "AÑADIR AL PEDIDO", add: "+ AÑADIR" },
    cart: {
      yourOrder: "TU PEDIDO", tableNumber: "NÚMERO DE MESA",
      tableNumberPlaceholder: "Introduce el número de tu mesa",
      empty: "TU MESA ESTÁ VACÍA", emptyHint: "Añade platos del menú para empezar",
      subtotal: "SUBTOTAL", tax: "IVA (8.5%)", table: "MESA", total: "TOTAL",
      paymentMethod: "MÉTODO DE PAGO", cardNumber: "NÚMERO DE TARJETA", expiry: "CADUCIDAD", cvv: "CVV",
      payNow: "PAGAR AHORA", processing: "PROCESANDO...",
      enterTableToPay: "Introduce el número de mesa para pagar",
    },
    success: {
      heading: "PEDIDO RECIBIDO",
      table: "MESA",
      message: "Tu pedido está en camino. Tu camarero ha sido notificado",
      newOrder: "NUEVO PEDIDO",
    },
    booking: {
      stepLabel: (c, t) => `PASO ${c} DE ${t}`,
      date: { heading: "ELIGE UNA FECHA", subtitle: "Selecciona tu fecha de visita preferida" },
      time: { heading: "ELIGE UNA HORA" },
      guests: { heading: "¿CUÁNTOS COMENSALES?", note: "Para grupos de más de 8, llámanos directamente.", guest: "comensal", guests: "comensales" },
      details: {
        heading: "TUS DATOS",
        name: "Nombre completo", phone: "Teléfono", email: "Email",
        requests: "Solicitudes especiales", requestsOptional: "(opcional)",
        requestsPlaceholder: "Alergias, requisitos dietéticos, ocasión...",
        continue: "CONTINUAR",
      },
      confirm: { heading: "CONFIRMAR RESERVA", subtitle: "Por favor revisa los detalles de tu reserva", button: "CONFIRMAR RESERVA" },
      confirmed: {
        heading: "¡RESERVA CONFIRMADA!",
        sentTo: "Se ha enviado una confirmación a",
        lookForward: "Estamos deseando recibirte.",
        another: "Hacer otra Reserva",
      },
      nav: { changeDate: "← Cambiar fecha", changeTime: "← Cambiar hora", changeGuests: "← Cambiar comensales", editDetails: "← Editar datos" },
    },
    map: { findUs: "ENCUÉNTRANOS", location: "DIRECCIÓN", hours: "HORARIO", contact: "CONTACTO", backToMenu: "MENÚ" },
    menuItems: {
      "item-1": { name: "Tagine de Pollo Jerk", description: "Muslos de pollo especiados al estilo jerk braseados en un rico tagine de tomate y scotch bonnet, con cuscús de azafrán y pan plano chamuscado." },
      "item-2": { name: "Tagine de Bacalao", description: "Bacalao al estilo caribeño cocinado a fuego lento con pimientos, cebolla y tomillo en un tagine de tomate fragante, con arroz de hierbas y plátano frito." },
      "item-3": { name: "Tagine Vegano", description: "Una mezcla abundante de garbanzos especiados, verduras de raíz y limón en conserva cocinados a fuego lento en un tagine marroquí, con cuscús de azafrán." },
      "item-4": { name: "Ackee & Bacalao", description: "El plato nacional jamaicano elevado — ackee sedoso salteado con bacalao desmigado, scotch bonnet, cebolla caramelizada y pimientos asados, con arroz de hierbas y plátano frito." },
      "side-1": { name: "Patatas de Boniato", description: "Patatas de boniato crujientes horneadas con sal de pimentón ahumado y mayonesa jerk." },
      "side-2": { name: "Plátano Frito", description: "Plátano dorado caramelizado, ligeramente especiado y frito hasta tierno. Un clásico afrocaribeño." },
      "side-3": { name: "Pan Plano Chamuscado", description: "Pan plano artesano chamuscado sobre llama viva, servido con mantequilla de hierbas y harissa." },
      "side-4": { name: "Mazorca Jerk", description: "Mazorca a la llama con mantequilla jerk, ralladura de lima y cilantro fresco." },
      "bfast-1": { name: "Bacalao & Ackee", description: "El plato nacional jamaicano — bacalao desmigado salteado con ackee, scotch bonnet, cebolla y tomates. Con buñuelo frito y fruta fresca." },
      "bfast-2": { name: "Wrap Desayuno Jerk", description: "Huevos revueltos, chorizo jerk, pimientos y queso envueltos en una tortilla tostada con salsa scotch bonnet." },
      "bfast-3": { name: "Tortitas de Plátano", description: "Tortitas esponjosas de plátano maduro aplastado, con crema de coco, mango fresco y copos de coco tostado." },
      "drink-1": { name: "Batido de Mango y Jengibre", description: "Mango marroquí fresco mezclado con jengibre picante, miel y un toque de lima. Refrescante y vibrante." },
      "drink-2": { name: "Batido Verde Energético", description: "Espinacas, manzana verde, pepino y jengibre fresco mezclados suavemente — natural, ligero y energizante." },
      "drink-3": { name: "Batido Tropical Bliss", description: "Piña, mango, leche de coco y una pizca de cúrcuma. Sol en un vaso." },
      "drink-4": { name: "Batido de Fresa y Plátano", description: "La combinación clásica cremosa de fresas frescas y plátano con un toque de agua de coco." },
      "drink-5": { name: "Zumo de Caña de Azúcar", description: "Caña de azúcar recién exprimida servida sobre hielo con una rodaja de lima — un clásico favorito de las calles de Marrakech." },
    },
  },
};
