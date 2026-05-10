import { Link } from "wouter";
import { MapPin, Phone, Mail, Globe, Clock, Instagram, Facebook } from "lucide-react";
import { RESTAURANT_CONFIG } from "@/data/restaurant";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/contexts/LanguageContext";
import { LANGUAGES, LANGUAGE_LABELS } from "@/data/translations";

const MapPage = () => {
  const { language, setLanguage, t } = useLanguage();
  const { lat, lng } = RESTAURANT_CONFIG.coordinates;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01},${lat - 0.01},${lng + 0.01},${lat + 0.01}&layer=mapnik&marker=${lat},${lng}`;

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

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 h-14 lg:h-20 flex items-center justify-between">
          <Link href="/" className="text-xs font-bold tracking-widest text-foreground hover:text-primary transition-colors uppercase" data-testid="link-back">
            {t.map.backToMenu || t.nav.menu}
          </Link>
          <h1 className="font-display text-2xl lg:text-4xl tracking-widest absolute left-1/2 -translate-x-1/2">
            JACO<span className="text-primary">.</span>
          </h1>
          <div className="flex items-center">
            <Link href="/book" className="hidden md:block text-xs font-bold tracking-widest text-foreground hover:text-primary transition-colors uppercase" data-testid="link-book-from-map">
              {t.nav.book}
            </Link>
            <div className="md:ml-6 md:border-l md:border-border md:pl-6 h-8 flex items-center">
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="border-b border-border bg-background py-14 md:py-20 lg:py-32 text-center">
        <div className="container mx-auto px-4 md:px-6">
          <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-6 block">
            {t.map.findUs}
          </span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-9xl leading-[0.85] tracking-wide mb-8 uppercase">
            {RESTAURANT_CONFIG.address.street}
          </h1>
          <p className="max-w-xl mx-auto text-muted-foreground text-base md:text-lg leading-relaxed">
            {RESTAURANT_CONFIG.description}
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-6 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          
          {/* Info Cards */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-border bg-card rounded-none overflow-hidden relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <CardContent className="p-5 md:p-8 space-y-6 md:space-y-10">
                <div>
                  <h3 className="font-display text-3xl md:text-4xl mb-4 tracking-wide uppercase text-foreground">
                    {t.map.location}
                  </h3>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
                    <p className="text-muted-foreground font-sans leading-relaxed text-xs md:text-sm font-medium uppercase tracking-widest">
                      {RESTAURANT_CONFIG.address.street}<br />
                      {RESTAURANT_CONFIG.address.city}, {RESTAURANT_CONFIG.address.state} {RESTAURANT_CONFIG.address.zip}
                    </p>
                  </div>
                </div>
                
                <Separator className="bg-border" />
                
                <div>
                  <h3 className="font-display text-3xl md:text-4xl mb-4 tracking-wide uppercase text-foreground">
                    {t.map.hours}
                  </h3>
                  <ul className="space-y-4">
                    {RESTAURANT_CONFIG.hours.map((h, i) => (
                      <li key={i} className="flex items-start gap-4 text-xs md:text-sm font-medium uppercase tracking-widest">
                        <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <div>
                          <span className="text-foreground block mb-1">{h.day}</span>
                          <span className="text-muted-foreground">{h.time}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator className="bg-border" />

                <div>
                  <h3 className="font-display text-3xl md:text-4xl mb-4 tracking-wide uppercase text-foreground">
                    {t.map.contact}
                  </h3>
                  <ul className="space-y-4 text-xs md:text-sm font-medium uppercase tracking-widest">
                    <li className="flex items-center gap-4">
                      <Phone className="w-5 h-5 text-primary shrink-0" />
                      <a href={`tel:${RESTAURANT_CONFIG.phone}`} className="text-muted-foreground hover:text-primary transition-colors">{RESTAURANT_CONFIG.phone}</a>
                    </li>
                    <li className="flex items-center gap-4">
                      <Mail className="w-5 h-5 text-primary shrink-0" />
                      <a href={`mailto:${RESTAURANT_CONFIG.email}`} className="text-muted-foreground hover:text-primary transition-colors">{RESTAURANT_CONFIG.email}</a>
                    </li>
                    <li className="flex items-center gap-4">
                      <Globe className="w-5 h-5 text-primary shrink-0" />
                      <a href={`https://${RESTAURANT_CONFIG.website}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">{RESTAURANT_CONFIG.website}</a>
                    </li>
                  </ul>
                </div>

              </CardContent>
            </Card>

            <div className="flex items-center justify-start gap-6 pt-4">
              <a href={RESTAURANT_CONFIG.social.instagram} target="_blank" rel="noreferrer" className="w-14 h-14 border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-primary hover:border-primary hover:text-background transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href={RESTAURANT_CONFIG.social.facebook} target="_blank" rel="noreferrer" className="w-14 h-14 border border-border bg-card flex items-center justify-center text-muted-foreground hover:bg-primary hover:border-primary hover:text-background transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Map Frame */}
          <div className="lg:col-span-3 h-[320px] md:h-[460px] lg:h-full min-h-[460px] lg:min-h-[600px] border border-border relative group">
            <iframe
              title="Restaurant Location"
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight={0}
              marginWidth={0}
              src={mapUrl}
              className="absolute inset-0 w-full h-full grayscale-[80%] contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            />
            <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-border"></div>
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary m-4 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary m-4 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary m-4 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary m-4 pointer-events-none"></div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default MapPage;
