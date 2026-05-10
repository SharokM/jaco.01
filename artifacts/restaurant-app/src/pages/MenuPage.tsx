import { useState } from "react";
import { Link } from "wouter";
import { MENU_ITEMS, SIDES_ITEMS, BREAKFAST_ITEMS, DRINKS_ITEMS, MenuItem, PAYMENT_METHODS } from "@/data/menu";
import { Plus, Minus, CreditCard, Smartphone, Wallet, QrCode, CheckCircle2, Quote, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/contexts/LanguageContext";
import { LANGUAGES, LANGUAGE_LABELS } from "@/data/translations";

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

const MenuPage = () => {
  const { language, setLanguage, t } = useLanguage();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumber] = useState("");
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.menuItem.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.menuItem.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.menuItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map((ci) =>
          ci.menuItem.id === itemId ? { ...ci, quantity: ci.quantity - 1 } : ci
        );
      }
      return prev.filter((ci) => ci.menuItem.id !== itemId);
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const tax = subtotal * 0.085;
  const total = subtotal + tax;

  const handlePay = () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
      setCart([]);
    }, 1500);
  };

  const getPaymentIcon = (iconName: string) => {
    switch (iconName) {
      case "CreditCard": return <CreditCard className="w-5 h-5" />;
      case "Smartphone": return <Smartphone className="w-5 h-5" />;
      case "Wallet": return <Wallet className="w-5 h-5" />;
      case "QrCode": return <QrCode className="w-5 h-5" />;
      default: return <CreditCard className="w-5 h-5" />;
    }
  };

  const LanguageToggle = () => (
    <div className="flex items-center border border-border/40 divide-x divide-border/40 rounded-none overflow-hidden ml-4">
      {LANGUAGES.map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`px-2 py-1 text-[10px] font-bold tracking-widest uppercase transition-colors ${
            language === lang
              ? "text-primary bg-primary/5"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
          }`}
        >
          {LANGUAGE_LABELS[lang]}
        </button>
      ))}
    </div>
  );

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
        <CheckCircle2 className="w-16 h-16 md:w-24 md:h-24 text-primary mb-8" />
        <h1 className="font-display text-5xl md:text-7xl tracking-wide mb-4">{t.success.heading}</h1>
        {tableNumber && (
          <p className="font-display text-3xl text-primary tracking-widest mb-4">{t.success.table} {tableNumber}</p>
        )}
        <p className="text-muted-foreground font-sans max-w-md mb-10 text-lg">
          {t.success.message}{tableNumber ? ` ${t.success.table.toLowerCase()} ${tableNumber}` : ""}.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setPaymentSuccess(false);
            setSelectedPayment(null);
            setTableNumber("");
          }}
          className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground uppercase font-bold tracking-widest rounded-none h-14 px-8"
          data-testid="button-new-order"
        >
          {t.success.newOrder}
        </Button>
      </div>
    );
  }

  const getMenuItemDetails = (id: string, fallbackName: string, fallbackDesc: string) => {
    const translation = t.menuItems[id as keyof typeof t.menuItems];
    return {
      name: translation?.name || fallbackName,
      description: translation?.description || fallbackDesc,
    };
  };

  // Reusable menu card component (inline)
  const MenuCard = ({ item, index, showIndex = true }: { item: MenuItem; index: number; showIndex?: boolean }) => {
    const details = getMenuItemDetails(item.id, item.name, item.description);
    return (
      <Card key={item.id} className="overflow-hidden border-border bg-card hover:border-primary/50 transition-colors rounded-none group">
        <CardContent className="p-0">
          <div className="p-4 md:p-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 relative">
            {showIndex && (
              <div className="absolute top-4 right-6 font-display text-[6rem] leading-none text-foreground/5 select-none pointer-events-none">
                {String(index + 1).padStart(2, "0")}
              </div>
            )}
            <div className="flex-1 relative z-10">
              <h3 className="font-display text-2xl md:text-3xl tracking-wide uppercase mb-3">{details.name}</h3>
              <p className="text-muted-foreground font-sans leading-relaxed mb-4 max-w-xl text-xs md:text-sm">
                {details.description}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {item.popular && (
                  <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase border border-primary/20">
                    {t.menu.popular}
                  </span>
                )}
                {item.dietaryTags?.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-muted text-muted-foreground text-xs font-bold tracking-widest uppercase border border-border">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 sm:mt-0 shrink-0 flex flex-col items-center sm:items-end justify-between sm:justify-start gap-4 relative z-10 w-full sm:w-auto flex-row sm:flex-col">
              <div className="text-xl md:text-2xl font-display text-primary tracking-wide">
                ${item.price.toFixed(2)}
              </div>
              <Button
                onClick={() => addToCart(item)}
                className="w-full sm:w-auto bg-primary hover:bg-primary/80 text-background font-bold tracking-widest uppercase rounded-none h-10 px-6 text-sm transition-transform hover:scale-105 active:scale-95"
                data-testid={`button-add-${item.id}`}
              >
                {t.menu.addToOrder}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-32">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 h-14 lg:h-20 flex items-center justify-between">
          <h1 className="font-display text-2xl lg:text-4xl tracking-widest">
            JACO<span className="text-primary">.</span>
          </h1>
          <div className="flex items-center">
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              <Link href="/book" className="text-xs font-bold tracking-widest text-foreground hover:text-primary transition-colors uppercase" data-testid="link-book">
                {t.nav.bookATable}
              </Link>
              <Link href="/map" className="text-xs font-bold tracking-widest text-foreground hover:text-primary transition-colors uppercase" data-testid="link-map">
                {t.nav.location}
              </Link>
            </nav>
            <div className="md:ml-6 md:border-l md:border-border md:pl-6 h-8 flex items-center">
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="border-b border-border bg-background py-12 md:py-20 lg:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
            <div className="lg:w-1/2">
              <span className="text-primary text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-6 block">
                {t.hero.label}
              </span>
              <h2 className="font-display text-5xl md:text-7xl lg:text-9xl leading-[0.85] tracking-wide mb-8">
                {t.hero.line1}<br />
                <span className="text-primary">{t.hero.line2.charAt(0)}</span> {t.hero.line2.slice(1)}
              </h2>
              <p className="text-muted-foreground text-base lg:text-lg max-w-md leading-relaxed font-sans">
                {t.hero.tagline}
              </p>
            </div>
            <div className="hidden lg:block lg:w-1/3">
              <div className="border-2 border-dashed border-border p-12 relative">
                <Quote className="w-12 h-12 text-primary/20 absolute -top-6 -left-6 bg-background px-2" />
                <p className="font-display text-4xl tracking-wider text-muted-foreground leading-tight">
                  {t.hero.quote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-6 py-10 md:py-14 lg:py-16 flex flex-col xl:flex-row xl:gap-16">
        {/* Menu Sections */}
        <div className="w-full xl:w-2/3 space-y-16">

          {/* ── MAINS ─────────────────────────────────────────── */}
          <section>
            <div className="mb-8 flex items-end gap-4 border-b border-border pb-4">
              <span className="text-primary text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">{t.sections.ourMenu}</span>
              <h2 className="font-display text-3xl md:text-4xl tracking-wide uppercase leading-none">{t.sections.mains}</h2>
            </div>
            <div className="space-y-6">
              {MENU_ITEMS.map((item, index) => (
                <MenuCard key={item.id} item={item} index={index} showIndex={true} />
              ))}
            </div>
          </section>

          {/* ── SIDES ─────────────────────────────────────────── */}
          <section>
            <div className="mb-8 flex items-end gap-4 border-b border-border pb-4">
              <span className="text-primary text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">{t.sections.addOn}</span>
              <h2 className="font-display text-3xl md:text-4xl tracking-wide uppercase leading-none">{t.sections.sides}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SIDES_ITEMS.map((item) => {
                const details = getMenuItemDetails(item.id, item.name, item.description);
                return (
                  <Card key={item.id} className="border-border bg-card hover:border-primary/50 transition-colors rounded-none">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-display text-xl md:text-2xl tracking-wide uppercase leading-tight">{details.name}</h3>
                        <span className="font-display text-xl text-primary tracking-wide shrink-0">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-4">{details.description}</p>
                      <div className="flex items-center justify-between gap-2 mt-4 sm:mt-0">
                        <div className="flex flex-wrap gap-1">
                          {item.popular && (
                            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase border border-primary/20">{t.menu.popular}</span>
                          )}
                          {item.dietaryTags?.map((tag) => (
                            <span key={tag} className="px-2 py-0.5 bg-muted text-muted-foreground text-[10px] font-bold tracking-widest uppercase border border-border">{tag}</span>
                          ))}
                        </div>
                        <Button
                          onClick={() => addToCart(item)}
                          className="w-full sm:w-auto bg-primary hover:bg-primary/80 text-background font-bold tracking-widest uppercase rounded-none h-8 px-4 text-xs shrink-0"
                          data-testid={`button-add-${item.id}`}
                        >
                          {t.menu.add}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* ── BREAKFAST ─────────────────────────────────────── */}
          <section>
            <div className="mb-2 flex items-end gap-4 border-b border-border pb-4">
              <span className="text-primary text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">{t.sections.morning}</span>
              <h2 className="font-display text-3xl md:text-4xl tracking-wide uppercase leading-none">{t.sections.breakfast}</h2>
            </div>
            <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase mb-8">
              {t.sections.breakfastNote}
            </p>
            <div className="space-y-6">
              {BREAKFAST_ITEMS.map((item, index) => (
                <MenuCard key={item.id} item={item} index={index} showIndex={false} />
              ))}
            </div>
          </section>

          {/* ── DRINKS ────────────────────────────────────────── */}
          <section>
            <div className="mb-8 flex items-end gap-4 border-b border-border pb-4">
              <span className="text-primary text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">{t.sections.thirsty}</span>
              <h2 className="font-display text-3xl md:text-4xl tracking-wide uppercase leading-none">{t.sections.drinks}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DRINKS_ITEMS.map((item) => {
                const details = getMenuItemDetails(item.id, item.name, item.description);
                return (
                  <Card key={item.id} className="border-border bg-card hover:border-primary/50 transition-colors rounded-none">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-display text-xl md:text-2xl tracking-wide uppercase leading-tight">{details.name}</h3>
                        <span className="font-display text-xl text-primary tracking-wide shrink-0">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-4">{details.description}</p>
                      <div className="flex items-center justify-between gap-2 mt-4 sm:mt-0">
                        <div className="flex flex-wrap gap-1">
                          {item.popular && (
                            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase border border-primary/20">{t.menu.popular}</span>
                          )}
                          {item.dietaryTags?.map((tag) => (
                            <span key={tag} className="px-2 py-0.5 bg-muted text-muted-foreground text-[10px] font-bold tracking-widest uppercase border border-border">{tag}</span>
                          ))}
                        </div>
                        <Button
                          onClick={() => addToCart(item)}
                          className="w-full sm:w-auto bg-primary hover:bg-primary/80 text-background font-bold tracking-widest uppercase rounded-none h-8 px-4 text-xs shrink-0"
                          data-testid={`button-add-${item.id}`}
                        >
                          {t.menu.add}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

        </div>

        {/* ── ORDER SUMMARY & PAYMENT ───────────────────────── */}
        <div className="w-full xl:w-1/3 mt-10 xl:mt-0">
          <div className="xl:sticky xl:top-24">
            <h3 className="font-display text-4xl lg:text-5xl tracking-wide mb-6 uppercase">{t.cart.yourOrder}</h3>

            {/* Table Number */}
            <div className="border border-border bg-card p-5 mb-4 flex items-center gap-4">
              <Hash className="w-5 h-5 text-primary shrink-0" />
              <div className="flex-1">
                <Label htmlFor="table-number" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                  {t.cart.tableNumber}
                </Label>
                <Input
                  id="table-number"
                  type="number"
                  min="1"
                  placeholder={t.cart.tableNumberPlaceholder}
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="bg-background text-foreground rounded-none border-border focus-visible:ring-primary h-11 font-display text-2xl tracking-widest placeholder:text-base placeholder:font-sans placeholder:tracking-normal placeholder:text-muted-foreground/50"
                  data-testid="input-table-number"
                />
              </div>
            </div>

            <div className="border border-border bg-card p-6 relative">
              {cart.length === 0 ? (
                <div className="text-center py-16 border-2 border-dashed border-border">
                  <p className="font-display text-2xl text-muted-foreground tracking-wide uppercase">{t.cart.empty}</p>
                  <p className="text-muted-foreground text-xs mt-2">{t.cart.emptyHint}</p>
                </div>
              ) : (
                <div className="animate-in fade-in duration-300">
                  {/* Cart items */}
                  <div className="space-y-4 mb-6 max-h-[40vh] xl:max-h-[35vh] overflow-y-auto pr-2">
                    {cart.map((item) => {
                      const details = getMenuItemDetails(item.menuItem.id, item.menuItem.name, item.menuItem.description);
                      return (
                        <div key={item.menuItem.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                          <div className="flex-1 min-w-0 pr-3">
                            <h4 className="font-display text-xl tracking-wide uppercase truncate leading-tight">{details.name}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-muted-foreground uppercase tracking-widest">
                                {item.menuItem.category === "Mains" ? t.sections.mains : 
                                 item.menuItem.category === "Sides" ? t.sections.sides : 
                                 item.menuItem.category === "Breakfast" ? t.sections.breakfast : 
                                 t.sections.drinks}
                              </span>
                              <span className="text-primary font-display tracking-widest text-sm">${item.menuItem.price.toFixed(2)}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 border border-border bg-background p-1">
                            <button
                              onClick={() => removeFromCart(item.menuItem.id)}
                              className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                              data-testid={`button-decrease-${item.menuItem.id}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-display text-lg w-5 text-center">{item.quantity}</span>
                            <button
                              onClick={() => addToCart(item.menuItem)}
                              className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                              data-testid={`button-increase-${item.menuItem.id}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <Separator className="mb-4 bg-border" />

                  {/* Totals */}
                  <div className="space-y-2 mb-8 font-sans text-sm">
                    <div className="flex justify-between text-muted-foreground uppercase tracking-widest">
                      <span>{t.cart.subtotal}</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground uppercase tracking-widest">
                      <span>{t.cart.tax}</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    {tableNumber && (
                      <div className="flex justify-between text-muted-foreground uppercase tracking-widest">
                        <span>{t.cart.table}</span>
                        <span className="text-primary font-bold">#{tableNumber}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-display text-4xl pt-4 border-t border-border tracking-wide">
                      <span>{t.cart.total}</span>
                      <span className="text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-primary uppercase tracking-[0.2em]">{t.cart.paymentMethod}</h3>
                    <div className="grid grid-cols-2 gap-2 md:gap-3">
                      {PAYMENT_METHODS.map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setSelectedPayment(method.id)}
                          className={`p-3 border flex flex-col items-center justify-center gap-2 transition-all rounded-none ${
                            selectedPayment === method.id
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground bg-background"
                          }`}
                          data-testid={`payment-method-${method.id}`}
                        >
                          {getPaymentIcon(method.icon)}
                          <span className="text-[10px] font-bold tracking-wider uppercase text-center leading-tight">{method.label}</span>
                        </button>
                      ))}
                    </div>

                    {/* Card fields */}
                    {selectedPayment === "card" && (
                      <div className="animate-in fade-in slide-in-from-top-4 duration-300 space-y-3 p-5 bg-background border border-border">
                        <div className="space-y-1.5">
                          <Label htmlFor="card" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{t.cart.cardNumber}</Label>
                          <Input id="card" placeholder="•••• •••• •••• ••••" className="bg-card text-foreground rounded-none border-border focus-visible:ring-primary h-11" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <Label htmlFor="exp" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{t.cart.expiry}</Label>
                            <Input id="exp" placeholder="MM/YY" className="bg-card text-foreground rounded-none border-border focus-visible:ring-primary h-11" />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="cvv" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{t.cart.cvv}</Label>
                            <Input id="cvv" placeholder="•••" type="password" className="bg-card text-foreground rounded-none border-border focus-visible:ring-primary h-11" />
                          </div>
                        </div>
                      </div>
                    )}

                    <Button
                      className="w-full h-16 text-2xl font-display tracking-widest bg-primary text-background hover:bg-primary/80 rounded-none transition-transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                      disabled={!selectedPayment || isPaying || !tableNumber.trim()}
                      onClick={handlePay}
                      data-testid="button-pay"
                    >
                      {isPaying ? t.cart.processing : `${t.cart.payNow}${total > 0 ? " — $" + total.toFixed(2) : ""}`}
                    </Button>
                    {!tableNumber.trim() && cart.length > 0 && (
                      <p className="text-center text-xs text-muted-foreground uppercase tracking-widest">
                        {t.cart.enterTableToPay}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MenuPage;
