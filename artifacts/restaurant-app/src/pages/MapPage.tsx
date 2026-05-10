import React from "react";
import { Link } from "wouter";
import { ArrowLeft, MapPin, Phone, Mail, Globe, Clock, Instagram, Facebook, CalendarDays } from "lucide-react";
import { RESTAURANT_CONFIG } from "@/data/restaurant";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const MapPage = () => {
  const { lat, lng } = RESTAURANT_CONFIG.coordinates;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01},${lat - 0.01},${lng + 0.01},${lat + 0.01}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-back">
            <ArrowLeft className="w-4 h-4" />
            <span>Menu</span>
          </Link>
          <h1 className="font-serif text-xl font-bold tracking-tight text-foreground">
            Jaco<span className="text-primary">.</span>
          </h1>
          <Link href="/book" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-book-from-map">
            <CalendarDays className="w-4 h-4" />
            <span>Book</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 lg:py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          
          <div className="text-center space-y-4 mb-12">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground">{RESTAURANT_CONFIG.name}</h1>
            <p className="text-xl text-primary font-medium italic">{RESTAURANT_CONFIG.tagline}</p>
            <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
              {RESTAURANT_CONFIG.description}
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-start">
            
            {/* Info Cards */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="font-serif text-xl mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      Location
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {RESTAURANT_CONFIG.address.street}<br />
                      {RESTAURANT_CONFIG.address.city}, {RESTAURANT_CONFIG.address.state} {RESTAURANT_CONFIG.address.zip}
                    </p>
                  </div>
                  
                  <Separator className="bg-border/50" />
                  
                  <div>
                    <h3 className="font-serif text-xl mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      Hours
                    </h3>
                    <ul className="space-y-3">
                      {RESTAURANT_CONFIG.hours.map((h, i) => (
                        <li key={i} className="flex justify-between text-sm">
                          <span className="text-foreground font-medium">{h.day}</span>
                          <span className="text-muted-foreground">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Separator className="bg-border/50" />

                  <div>
                    <h3 className="font-serif text-xl mb-4 flex items-center gap-2">
                      <Phone className="w-5 h-5 text-primary" />
                      Contact
                    </h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-center gap-3">
                        <Phone className="w-4 h-4" />
                        <a href={`tel:${RESTAURANT_CONFIG.phone}`} className="hover:text-primary transition-colors">{RESTAURANT_CONFIG.phone}</a>
                      </li>
                      <li className="flex items-center gap-3">
                        <Mail className="w-4 h-4" />
                        <a href={`mailto:${RESTAURANT_CONFIG.email}`} className="hover:text-primary transition-colors">{RESTAURANT_CONFIG.email}</a>
                      </li>
                      <li className="flex items-center gap-3">
                        <Globe className="w-4 h-4" />
                        <a href={`https://${RESTAURANT_CONFIG.website}`} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">{RESTAURANT_CONFIG.website}</a>
                      </li>
                    </ul>
                  </div>

                </CardContent>
              </Card>

              <div className="flex items-center justify-center gap-6 pt-4">
                <a href={RESTAURANT_CONFIG.social.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href={RESTAURANT_CONFIG.social.facebook} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Map Frame */}
            <div className="lg:col-span-3 h-[500px] lg:h-full min-h-[500px] rounded-2xl overflow-hidden border border-border/50 shadow-xl shadow-black/5 relative group">
              <iframe
                title="Restaurant Location"
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src={mapUrl}
                className="absolute inset-0 w-full h-full grayscale-[20%] contrast-125 opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 rounded-2xl"></div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default MapPage;