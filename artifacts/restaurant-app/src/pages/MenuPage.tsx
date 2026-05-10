import { useState } from "react";
import { Link } from "wouter";
import { MENU_ITEMS, MenuItem, PAYMENT_METHODS } from "@/data/menu";
import { Plus, Minus, CreditCard, Smartphone, Wallet, QrCode, CheckCircle2, Quote } from "lucide-react";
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
  const tax = subtotal * 0.085; // 8.5% tax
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
        <CheckCircle2 className="w-24 h-24 text-primary mb-8 animate-bounce" />
        <h1 className="font-display text-7xl tracking-wide mb-6">ORDER RECEIVED</h1>
        <p className="text-muted-foreground font-sans max-w-md mb-10 text-lg">
          Your order has been received and will be prepared shortly. We hope you enjoy your experience at Jaco.
        </p>
        <Button 
          variant="outline" 
          onClick={() => {
            setPaymentSuccess(false);
            setSelectedPayment(null);
          }}
          className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground uppercase font-bold tracking-widest rounded-none h-14 px-8"
          data-testid="button-new-order"
        >
          START NEW ORDER
        </Button>
      </div>
    );
  }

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
      <div className="border-b border-border bg-background py-20 lg:py-32">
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
                Experience our carefully curated evening menu featuring locally sourced ingredients and open-flame cooking.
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
        {/* Menu Section */}
        <div className="lg:w-2/3">
          <div className="mb-12">
            <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase block">
              OUR MENU
            </span>
          </div>

          <div className="space-y-8">
            {MENU_ITEMS.map((item, index) => (
              <Card key={item.id} className="overflow-hidden border-border bg-card hover:border-primary/50 transition-colors rounded-none group">
                <CardContent className="p-0">
                  <div className="p-8 sm:flex sm:items-start sm:justify-between gap-8 relative">
                    {/* Index Number Background */}
                    <div className="absolute top-4 right-8 font-display text-[8rem] leading-none text-foreground/5 select-none pointer-events-none">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    
                    <div className="flex-1 relative z-10">
                      <div className="flex items-start justify-between sm:justify-start gap-6 mb-4">
                        <h3 className="font-display text-4xl tracking-wide uppercase">{item.name}</h3>
                      </div>
                      <p className="text-muted-foreground font-sans leading-relaxed mb-8 max-w-xl">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 mb-8 sm:mb-0">
                        {item.popular && (
                          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase border border-primary/20">
                            ★ POPULAR
                          </span>
                        )}
                        {item.dietaryTags?.map((tag) => (
                          <span key={tag} className="px-3 py-1 bg-muted text-muted-foreground text-xs font-bold tracking-widest uppercase border border-border">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-6 sm:mt-0 shrink-0 flex flex-col items-end gap-6 relative z-10">
                      <div className="text-3xl font-display text-primary tracking-wide">
                        ${item.price.toFixed(2)}
                      </div>
                      <Button 
                        onClick={() => addToCart(item)}
                        className="bg-primary hover:bg-primary/80 text-background font-bold tracking-widest uppercase rounded-none h-12 px-8 transition-transform hover:scale-105 active:scale-95"
                        data-testid={`button-add-${item.id}`}
                      >
                        ADD TO ORDER
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Order Summary & Payment Section */}
        <div className="lg:w-1/3 mt-16 lg:mt-0">
          <div className="sticky top-28">
            <h3 className="font-display text-5xl tracking-wide mb-8 uppercase">YOUR ORDER</h3>
            
            <div className="border border-border bg-card p-8 relative">
              {cart.length === 0 ? (
                <div className="text-center py-16 border-2 border-dashed border-border">
                  <p className="font-display text-2xl text-muted-foreground tracking-wide uppercase">YOUR TABLE IS EMPTY</p>
                </div>
              ) : (
                <div className="animate-in fade-in duration-300">
                  <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-4 scrollbar-thin">
                    {cart.map((item) => (
                      <div key={item.menuItem.id} className="flex items-center justify-between group border-b border-border pb-6 last:border-0 last:pb-0">
                        <div className="flex-1 min-w-0 pr-4">
                          <h4 className="font-display text-2xl tracking-wide uppercase truncate">{item.menuItem.name}</h4>
                          <p className="text-primary font-display tracking-widest">${item.menuItem.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center gap-4 border border-border p-1 bg-background">
                          <button 
                            onClick={() => removeFromCart(item.menuItem.id)}
                            className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                            data-testid={`button-decrease-${item.menuItem.id}`}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-display text-xl w-6 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => addToCart(item.menuItem)}
                            className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                            data-testid={`button-increase-${item.menuItem.id}`}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="mb-6 bg-border" />

                  <div className="space-y-3 mb-10 font-sans font-medium text-sm">
                    <div className="flex justify-between text-muted-foreground uppercase tracking-widest">
                      <span>SUBTOTAL</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground uppercase tracking-widest">
                      <span>TAX (8.5%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-display text-4xl mt-6 pt-6 border-t border-border tracking-wide">
                      <span>TOTAL</span>
                      <span className="text-primary">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-xs font-bold text-primary uppercase tracking-[0.2em]">PAYMENT METHOD</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {PAYMENT_METHODS.map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setSelectedPayment(method.id)}
                          className={`p-4 border flex flex-col items-center justify-center gap-3 transition-all rounded-none ${
                            selectedPayment === method.id 
                              ? "border-primary bg-primary/5 text-primary" 
                              : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground bg-background"
                          }`}
                          data-testid={`payment-method-${method.id}`}
                        >
                          {getPaymentIcon(method.icon)}
                          <span className="text-xs font-bold tracking-wider uppercase text-center">{method.label}</span>
                        </button>
                      ))}
                    </div>

                    {/* Card Details Skeleton */}
                    {selectedPayment === "card" && (
                      <div className="animate-in fade-in slide-in-from-top-4 duration-300 space-y-4 mt-6 p-6 bg-background border border-border">
                        <div className="space-y-2">
                          <Label htmlFor="card" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">CARD NUMBER</Label>
                          <Input id="card" placeholder="•••• •••• •••• ••••" className="bg-card text-foreground rounded-none border-border focus-visible:ring-primary h-12" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="exp" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">EXPIRY</Label>
                            <Input id="exp" placeholder="MM/YY" className="bg-card text-foreground rounded-none border-border focus-visible:ring-primary h-12" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">CVV</Label>
                            <Input id="cvv" placeholder="•••" type="password" className="bg-card text-foreground rounded-none border-border focus-visible:ring-primary h-12" />
                          </div>
                        </div>
                      </div>
                    )}

                    <Button 
                      className="w-full h-16 text-2xl font-display tracking-widest bg-primary text-background hover:bg-primary/80 mt-8 rounded-none transition-transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                      disabled={!selectedPayment || isPaying}
                      onClick={handlePay}
                      data-testid="button-pay"
                    >
                      {isPaying ? "PROCESSING..." : `PAY NOW ${total > 0 ? '— $' + total.toFixed(2) : ''}`}
                    </Button>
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