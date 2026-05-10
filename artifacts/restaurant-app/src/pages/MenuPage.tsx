import { useState } from "react";
import { Link } from "wouter";
import { MENU_ITEMS, SIDES_ITEMS, BREAKFAST_ITEMS, MenuItem, PAYMENT_METHODS } from "@/data/menu";
import { Plus, Minus, CreditCard, Smartphone, Wallet, QrCode, CheckCircle2, Quote, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

const MenuPage = () => {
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

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
        <CheckCircle2 className="w-24 h-24 text-primary mb-8" />
        <h1 className="font-display text-7xl tracking-wide mb-4">ORDER RECEIVED</h1>
        {tableNumber && (
          <p className="font-display text-3xl text-primary tracking-widest mb-4">TABLE {tableNumber}</p>
        )}
        <p className="text-muted-foreground font-sans max-w-md mb-10 text-lg">
          Your order is on its way. Your waiter has been notified{tableNumber ? ` for table ${tableNumber}` : ""}. Enjoy your meal at Jaco.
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
          START NEW ORDER
        </Button>
      </div>
    );
  }

  // Reusable menu card component (inline)
  const MenuCard = ({ item, index, showIndex = true }: { item: MenuItem; index: number; showIndex?: boolean }) => (
    <Card key={item.id} className="overflow-hidden border-border bg-card hover:border-primary/50 transition-colors rounded-none group">
      <CardContent className="p-0">
        <div className="p-6 sm:flex sm:items-start sm:justify-between gap-6 relative">
          {showIndex && (
            <div className="absolute top-4 right-6 font-display text-[6rem] leading-none text-foreground/5 select-none pointer-events-none">
              {String(index + 1).padStart(2, "0")}
            </div>
          )}
          <div className="flex-1 relative z-10">
            <h3 className="font-display text-3xl tracking-wide uppercase mb-3">{item.name}</h3>
            <p className="text-muted-foreground font-sans leading-relaxed mb-4 max-w-xl text-sm">
              {item.description}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {item.popular && (
                <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase border border-primary/20">
                  ★ POPULAR
                </span>
              )}
              {item.dietaryTags?.map((tag) => (
                <span key={tag} className="px-2 py-0.5 bg-muted text-muted-foreground text-xs font-bold tracking-widest uppercase border border-border">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 sm:mt-0 shrink-0 flex flex-col items-end gap-4 relative z-10">
            <div className="text-2xl font-display text-primary tracking-wide">
              ${item.price.toFixed(2)}
            </div>
            <Button
              onClick={() => addToCart(item)}
              className="bg-primary hover:bg-primary/80 text-background font-bold tracking-widest uppercase rounded-none h-10 px-6 text-sm transition-transform hover:scale-105 active:scale-95"
              data-testid={`button-add-${item.id}`}
            >
              ADD TO ORDER
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-32">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <h1 className="font-display text-4xl tracking-widest">
            JACO<span className="text-primary">.</span>
          </h1>
          <nav className="flex items-center gap-8">
            <Link href="/book" className="text-xs font-bold tracking-widest text-foreground hover:text-primary transition-colors uppercase" data-testid="link-book">
              BOOK A TABLE
            </Link>
            <Link href="/map" className="text-xs font-bold tracking-widest text-foreground hover:text-primary transition-colors uppercase" data-testid="link-map">
              LOCATION
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <div className="border-b border-border bg-background py-20 lg:py-28">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
            <div className="lg:w-1/2">
              <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-6 block">
                ALWAYS FRESH · ALWAYS FIRED
              </span>
              <h2 className="font-display text-6xl lg:text-9xl leading-[0.85] tracking-wide mb-8">
                CHOOSE<br />
                <span className="text-primary">&</span> ENJOY!
              </h2>
              <p className="text-muted-foreground text-lg max-w-md leading-relaxed font-sans">
                Experience our carefully curated menu featuring locally sourced ingredients and open-flame cooking.
              </p>
            </div>
            <div className="hidden lg:block lg:w-1/3">
              <div className="border-2 border-dashed border-border p-12 relative">
                <Quote className="w-12 h-12 text-primary/20 absolute -top-6 -left-6 bg-background px-2" />
                <p className="font-display text-4xl tracking-wider text-muted-foreground leading-tight">
                  "THE BEST FIRE-COOKED MEALS IN THE CITY."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 py-16 lg:flex lg:gap-16">
        {/* Menu Sections */}
        <div className="lg:w-2/3 space-y-16">

          {/* ── MAINS ─────────────────────────────────────────── */}
          <section>
            <div className="mb-8 flex items-end gap-4 border-b border-border pb-4">
              <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">OUR MENU</span>
              <h2 className="font-display text-4xl tracking-wide uppercase leading-none">MAINS</h2>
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
              <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">ADD ON</span>
              <h2 className="font-display text-4xl tracking-wide uppercase leading-none">SIDES</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {SIDES_ITEMS.map((item, index) => (
                <Card key={item.id} className="border-border bg-card hover:border-primary/50 transition-colors rounded-none">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-display text-2xl tracking-wide uppercase leading-tight">{item.name}</h3>
                      <span className="font-display text-xl text-primary tracking-wide shrink-0">${item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed mb-4">{item.description}</p>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {item.popular && (
                          <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase border border-primary/20">★ POPULAR</span>
                        )}
                        {item.dietaryTags?.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-muted text-muted-foreground text-[10px] font-bold tracking-widest uppercase border border-border">{tag}</span>
                        ))}
                      </div>
                      <Button
                        onClick={() => addToCart(item)}
                        className="bg-primary hover:bg-primary/80 text-background font-bold tracking-widest uppercase rounded-none h-8 px-4 text-xs shrink-0"
                        data-testid={`button-add-${item.id}`}
                      >
                        + ADD
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* ── BREAKFAST ─────────────────────────────────────── */}
          <section>
            <div className="mb-2 flex items-end gap-4 border-b border-border pb-4">
              <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase">MORNING</span>
              <h2 className="font-display text-4xl tracking-wide uppercase leading-none">BREAKFAST</h2>
            </div>
            <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase mb-8">
              ⚠ Breakfast is served until 10:00 am only
            </p>
            <div className="space-y-6">
              {BREAKFAST_ITEMS.map((item, index) => (
                <MenuCard key={item.id} item={item} index={index} showIndex={false} />
              ))}
            </div>
          </section>

        </div>

        {/* ── ORDER SUMMARY & PAYMENT ───────────────────────── */}
        <div className="lg:w-1/3 mt-16 lg:mt-0">
          <div className="sticky top-28">
            <h3 className="font-display text-5xl tracking-wide mb-6 uppercase">YOUR ORDER</h3>

            {/* Table Number */}
            <div className="border border-border bg-card p-5 mb-4 flex items-center gap-4">
              <Hash className="w-5 h-5 text-primary shrink-0" />
              <div className="flex-1">
                <Label htmlFor="table-number" className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                  TABLE NUMBER
                </Label>
                <Input
                  id="table-number"
                  type="number"
                  min="1"
                  placeholder="Enter your table number"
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
                  <p className="font-display text-2xl text-muted-foreground tracking-wide uppercase">YOUR TABLE IS EMPTY</p>
                  <p className="text-muted-foreground text-xs mt-2">Add items from the menu to start</p>
                </div>
              ) : (
                <div className="animate-in fade-in duration-300">
                  {/* Cart items */}
                  <div className="space-y-4 mb-6 max-h-[35vh] overflow-y-auto pr-2">
                    {cart.map((item) => (
                      <div key={item.menuItem.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="flex-1 min-w-0 pr-3">
                          <h4 className="font-display text-xl tracking-wide uppercase truncate leading-tight">{item.menuItem.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-muted-foreground uppercase tracking-widest">{item.menuItem.category}</span>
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
                    ))}
                  </div>

                  <Separator className="mb-4 bg-border" />

                  {/* Totals */}
                  <div className="space-y-2 mb-8 font-sans text-sm">
                    <div className="flex justify-between text-muted-foreground uppercase tracking-widest">
                      <span>SUBTOTAL</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground uppercase tracking-widest">
                      <span>TAX (8.5%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    {tableNumber && (
                      <div className="flex justify-between text-muted-foreground uppercase tracking-widest">
                        <span>TABLE</span>
                        <span className="text-primary font-bold">#{tableNumber}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-display text-4xl pt-4 border-t border-border tracking-wide">
                      <span>TOTAL</span>
                      <span className="text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-primary uppercase tracking-[0.2em]">PAYMENT METHOD</h3>
                    <div className="grid grid-cols-2 gap-3">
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
                          <Label htmlFor="card" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">CARD NUMBER</Label>
                          <Input id="card" placeholder="•••• •••• •••• ••••" className="bg-card text-foreground rounded-none border-border focus-visible:ring-primary h-11" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <Label htmlFor="exp" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">EXPIRY</Label>
                            <Input id="exp" placeholder="MM/YY" className="bg-card text-foreground rounded-none border-border focus-visible:ring-primary h-11" />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="cvv" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">CVV</Label>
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
                      {isPaying ? "PROCESSING..." : `PAY NOW${total > 0 ? " — $" + total.toFixed(2) : ""}`}
                    </Button>
                    {!tableNumber.trim() && cart.length > 0 && (
                      <p className="text-center text-xs text-muted-foreground uppercase tracking-widest">
                        Enter your table number above to pay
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
