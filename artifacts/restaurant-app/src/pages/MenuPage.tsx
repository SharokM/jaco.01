import React, { useState } from "react";
import { Link } from "wouter";
import { MENU_ITEMS, MenuItem, PAYMENT_METHODS } from "@/data/menu";
import { MapPin, Plus, Minus, CreditCard, Smartphone, Wallet, QrCode, CheckCircle2, ShoppingBag, CalendarDays } from "lucide-react";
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
        <CheckCircle2 className="w-20 h-20 text-primary mb-6 animate-bounce" />
        <h1 className="font-serif text-4xl mb-4">Thank You</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          Your order has been received and will be prepared shortly. We hope you enjoy your experience at Jaco.
        </p>
        <Button 
          variant="outline" 
          onClick={() => {
            setPaymentSuccess(false);
            setSelectedPayment(null);
          }}
          className="border-primary/20 hover:bg-primary/5"
          data-testid="button-new-order"
        >
          Start New Order
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            Jaco<span className="text-primary">.</span>
          </h1>
          <nav className="flex items-center gap-6">
            <Link href="/book" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-book">
              <CalendarDays className="w-4 h-4" />
              <span>Book a Table</span>
            </Link>
            <Link href="/map" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-map">
              <MapPin className="w-4 h-4" />
              <span>Location</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 lg:flex lg:gap-12">
        {/* Menu Section */}
        <div className="lg:w-2/3">
          <div className="mb-8">
            <h2 className="font-serif text-3xl mb-2 text-foreground">Evening Menu</h2>
            <p className="text-muted-foreground">Locally sourced, fire-cooked.</p>
          </div>

          <div className="space-y-6">
            {MENU_ITEMS.map((item) => (
              <Card key={item.id} className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors group">
                <CardContent className="p-0">
                  <div className="p-6 sm:flex sm:items-start sm:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-start justify-between sm:justify-start gap-4 mb-2">
                        <h3 className="font-serif text-xl font-bold">{item.name}</h3>
                        <span className="font-medium text-lg text-primary">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-0">
                        {item.popular && (
                          <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
                            Popular
                          </span>
                        )}
                        {item.dietaryTags?.map((tag) => (
                          <span key={tag} className="px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium uppercase tracking-wide">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-4 sm:mt-0 shrink-0">
                      <Button 
                        onClick={() => addToCart(item)}
                        className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                        data-testid={`button-add-${item.id}`}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add to Order
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Order Summary & Payment Section */}
        <div className="lg:w-1/3 mt-12 lg:mt-0">
          <div className="sticky top-24">
            <Card className="border-border/50 bg-card/80 backdrop-blur-md shadow-2xl shadow-black/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  <h2 className="font-serif text-2xl">Your Order</h2>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground border-2 border-dashed border-border/50 rounded-lg">
                    <p className="font-medium mb-1">Your table is empty</p>
                    <p className="text-sm">Add items from the menu to start</p>
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                      {cart.map((item) => (
                        <div key={item.menuItem.id} className="flex items-center justify-between group">
                          <div className="flex-1 min-w-0 pr-4">
                            <h4 className="font-medium text-sm truncate">{item.menuItem.name}</h4>
                            <p className="text-xs text-muted-foreground">${item.menuItem.price.toFixed(2)}</p>
                          </div>
                          <div className="flex items-center gap-3 bg-muted rounded-full p-1">
                            <button 
                              onClick={() => removeFromCart(item.menuItem.id)}
                              className="w-6 h-6 rounded-full bg-background flex items-center justify-center text-foreground shadow-sm hover:text-destructive transition-colors"
                              data-testid={`button-decrease-${item.menuItem.id}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => addToCart(item.menuItem)}
                              className="w-6 h-6 rounded-full bg-background flex items-center justify-center text-foreground shadow-sm hover:text-primary transition-colors"
                              data-testid={`button-increase-${item.menuItem.id}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator className="mb-4 bg-border/50" />

                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Tax (8.5%)</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-serif text-xl font-bold mt-4 pt-4 border-t border-border/50 text-foreground">
                        <span>Total</span>
                        <span className="text-primary">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Payment Method</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {PAYMENT_METHODS.map((method) => (
                          <button
                            key={method.id}
                            onClick={() => setSelectedPayment(method.id)}
                            className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                              selectedPayment === method.id 
                                ? "border-primary bg-primary/5 text-primary ring-1 ring-primary/20" 
                                : "border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
                            }`}
                            data-testid={`payment-method-${method.id}`}
                          >
                            {getPaymentIcon(method.icon)}
                            <span className="text-xs font-medium text-center">{method.label}</span>
                          </button>
                        ))}
                      </div>

                      {/* Card Details Skeleton */}
                      {selectedPayment === "card" && (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-300 space-y-3 mt-4 p-4 bg-muted/50 rounded-xl border border-border/50">
                          <div className="space-y-1.5">
                            <Label htmlFor="card" className="text-xs text-muted-foreground">Card Number</Label>
                            <Input id="card" placeholder="•••• •••• •••• ••••" className="bg-background/50 text-sm h-9" />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                              <Label htmlFor="exp" className="text-xs text-muted-foreground">Expiry</Label>
                              <Input id="exp" placeholder="MM/YY" className="bg-background/50 text-sm h-9" />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor="cvv" className="text-xs text-muted-foreground">CVV</Label>
                              <Input id="cvv" placeholder="•••" type="password" className="bg-background/50 text-sm h-9" />
                            </div>
                          </div>
                        </div>
                      )}

                      <Button 
                        className="w-full h-12 text-base font-medium bg-foreground text-background hover:bg-foreground/90 mt-6 shadow-xl shadow-black/10 transition-transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                        disabled={!selectedPayment || isPaying}
                        onClick={handlePay}
                        data-testid="button-pay"
                      >
                        {isPaying ? "Processing..." : `Pay ${total > 0 ? '$' + total.toFixed(2) : ''}`}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MenuPage;