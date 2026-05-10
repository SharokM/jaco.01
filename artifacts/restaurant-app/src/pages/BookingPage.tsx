import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight, Users, Clock, CheckCircle2, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/contexts/LanguageContext";
import { LANGUAGES, LANGUAGE_LABELS } from "@/data/translations";

const TIME_SLOTS = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM",
];

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

const UNAVAILABLE_DATES = new Set([
  "2026-05-15", "2026-05-16", "2026-05-22",
  "2026-05-29", "2026-05-30", "2026-06-05",
]);

const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = [
  "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
  "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
];

function toKey(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function isBefore(y: number, m: number, d: number, today: Date) {
  const date = new Date(y, m, d);
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return date < t;
}

type Step = "date" | "time" | "guests" | "details" | "confirm";

const BookingPage = () => {
  const { language, setLanguage, t } = useLanguage();
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [guests, setGuests] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [step, setStep] = useState<Step>("date");
  const [confirmed, setConfirmed] = useState(false);

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  const canPrevMonth = !(viewYear === today.getFullYear() && viewMonth === today.getMonth());

  const handleDateClick = (day: number) => {
    const key = toKey(viewYear, viewMonth, day);
    if (UNAVAILABLE_DATES.has(key) || isBefore(viewYear, viewMonth, day, today)) return;
    setSelectedDate(key);
    setSelectedTime(null);
    setStep("time");
  };

  const formatDate = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(language, {
      weekday: "long", month: "long", day: "numeric", year: "numeric",
    }).toUpperCase();
  };

  const handleConfirm = () => {
    setConfirmed(true);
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

  if (confirmed) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500 font-sans">
        <CheckCircle2 className="w-16 h-16 md:w-24 md:h-24 text-primary mb-8 animate-bounce" />
        <h1 className="font-display text-5xl md:text-7xl mb-4 tracking-wide">{t.booking.confirmed.heading}</h1>
        <p className="text-primary font-bold tracking-widest uppercase mb-4 text-base md:text-lg">
          {guests} {guests === 1 ? t.booking.guests.guest : t.booking.guests.guests} · {selectedTime}
        </p>
        <p className="font-display text-2xl md:text-4xl text-foreground mb-8 tracking-wider">{selectedDate ? formatDate(selectedDate) : ""}</p>
        <p className="text-muted-foreground font-medium mb-12 max-w-sm leading-relaxed uppercase tracking-widest text-[10px] md:text-sm">
          {t.booking.confirmed.sentTo} <span className="text-foreground">{email}</span>. {t.booking.confirmed.lookForward}
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setConfirmed(false); setSelectedDate(null); setSelectedTime(null);
            setGuests(null); setName(""); setEmail(""); setPhone("");
            setSpecialRequests(""); setStep("date");
          }}
          className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground uppercase font-bold tracking-widest rounded-none h-12 md:h-14 px-6 md:px-8"
          data-testid="button-new-booking"
        >
          {t.booking.confirmed.another}
        </Button>
      </div>
    );
  }

  const stepIndex: Record<Step, number> = { date: 0, time: 1, guests: 2, details: 3, confirm: 4 };
  const stepLabels: Step[] = ["date", "time", "guests", "details", "confirm"];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-32">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6 h-14 lg:h-20 flex items-center justify-between">
          <Link href="/" className="text-xs font-bold tracking-widest text-foreground hover:text-primary transition-colors uppercase" data-testid="link-back-menu">
            {t.nav.menu}
          </Link>
          <h1 className="font-display text-2xl lg:text-4xl tracking-widest absolute left-1/2 -translate-x-1/2">
            JACO<span className="text-primary">.</span>
          </h1>
          <div className="flex items-center">
            <Link href="/map" className="hidden md:block text-xs font-bold tracking-widest text-foreground hover:text-primary transition-colors uppercase" data-testid="link-map-from-book">
              {t.nav.location}
            </Link>
            <div className="md:ml-6 md:border-l md:border-border md:pl-6 h-8 flex items-center">
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 py-10 md:py-16 max-w-xl md:max-w-2xl lg:max-w-3xl">
        {/* Step progress */}
        <div className="flex items-center justify-center gap-4 mb-10 md:mb-16">
          {stepLabels.map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <button
                onClick={() => {
                  if (i < stepIndex[step]) setStep(s);
                }}
                disabled={i >= stepIndex[step]}
                className={`w-9 h-9 md:w-12 md:h-12 flex items-center justify-center font-display text-xl md:text-2xl transition-colors border ${
                  i < stepIndex[step]
                    ? "bg-background text-primary border-primary hover:bg-primary/10 cursor-pointer"
                    : i === stepIndex[step]
                    ? "bg-primary text-background border-primary"
                    : "bg-card text-muted-foreground border-border cursor-default"
                }`}
                data-testid={`step-${s}`}
              >
                {i < stepIndex[step] ? "✓" : String(i + 1).padStart(2, '0')}
              </button>
              {i < stepLabels.length - 1 && (
                <div className={`w-6 md:w-12 h-px transition-colors ${i < stepIndex[step] ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        {/* STEP 1 — Date */}
        {step === "date" && (
          <div className="animate-in fade-in duration-300">
            <div className="text-center mb-12">
              <span className="text-primary text-[10px] tracking-[0.3em] font-bold uppercase mb-4 block">
                {t.booking.stepLabel(stepIndex[step] + 1, stepLabels.length)}
              </span>
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wide uppercase">{t.booking.date.heading}</h2>
              <p className="text-muted-foreground text-[10px] md:text-sm uppercase tracking-widest mt-4">{t.booking.date.subtitle}</p>
            </div>

            <Card className="border-border bg-card rounded-none">
              <CardContent className="p-4 md:p-8">
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
                  <button
                    onClick={prevMonth}
                    disabled={!canPrevMonth}
                    className="w-10 h-10 md:w-12 md:h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors disabled:opacity-30 disabled:pointer-events-none bg-background"
                    data-testid="btn-prev-month"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <span className="font-display text-2xl md:text-4xl tracking-wider uppercase">
                    {MONTHS[viewMonth]} {viewYear}
                  </span>
                  <button
                    onClick={nextMonth}
                    className="w-10 h-10 md:w-12 md:h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors bg-background"
                    data-testid="btn-next-month"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-7 mb-4">
                  {DAYS.map(d => (
                    <div key={d} className="text-center font-display text-lg md:text-2xl text-muted-foreground py-1 md:py-2 tracking-wider">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1 md:gap-2">
                  {cells.map((day, idx) => {
                    if (!day) return <div key={idx} />;
                    const key = toKey(viewYear, viewMonth, day);
                    const past = isBefore(viewYear, viewMonth, day, today);
                    const unavailable = UNAVAILABLE_DATES.has(key);
                    const isSelected = selectedDate === key;
                    const isToday = key === toKey(today.getFullYear(), today.getMonth(), today.getDate());
                    const disabled = past || unavailable;

                    return (
                      <button
                        key={idx}
                        onClick={() => handleDateClick(day)}
                        disabled={disabled}
                        data-testid={`date-cell-${key}`}
                        className={`
                          aspect-square w-full font-display text-xl md:text-3xl flex items-center justify-center transition-all border
                          ${disabled ? "text-muted-foreground/30 border-transparent cursor-not-allowed bg-background/50" : "bg-background border-border text-foreground hover:border-primary hover:text-primary cursor-pointer"}
                          ${isSelected ? "bg-primary border-primary text-background hover:bg-primary hover:text-background" : ""}
                          ${isToday && !isSelected ? "border-primary text-primary" : ""}
                          ${unavailable && !past ? "relative overflow-hidden before:absolute before:inset-0 before:bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSJ0cmFuc3BhcmVudCI+PC9yZWN0Pgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIj48L3BhdGg+Cjwvc3ZnPg==')] before:opacity-100 opacity-60" : ""}
                        `}
                      >
                        {String(day).padStart(2, '0')}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden md:flex items-center gap-8 mt-10 pt-6 border-t border-border font-display text-base md:text-xl text-muted-foreground justify-center tracking-wider flex-wrap">
                  <span className="flex items-center gap-3"><span className="w-4 h-4 bg-primary inline-block" /> SELECTED</span>
                  <span className="flex items-center gap-3"><span className="w-4 h-4 border border-primary inline-block" /> TODAY</span>
                  <span className="flex items-center gap-3"><span className="w-4 h-4 bg-muted inline-block" /> UNAVAILABLE</span>
                </div>
                <div className="flex md:hidden items-center gap-3 mt-10 pt-6 border-t border-border font-display text-base text-muted-foreground justify-center tracking-wider flex-wrap">
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-primary inline-block" /> SELECTED</span>
                  <span className="flex items-center gap-2"><span className="w-3 h-3 border border-primary inline-block" /> TODAY</span>
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-muted inline-block" /> UNAVAILABLE</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* STEP 2 — Time */}
        {step === "time" && selectedDate && (
          <div className="animate-in fade-in duration-300">
            <div className="text-center mb-12">
              <span className="text-primary text-[10px] tracking-[0.3em] font-bold uppercase mb-4 block">
                {t.booking.stepLabel(stepIndex[step] + 1, stepLabels.length)}
              </span>
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wide uppercase">{t.booking.time.heading}</h2>
              <p className="text-muted-foreground text-[10px] md:text-sm uppercase tracking-widest mt-4">{formatDate(selectedDate)}</p>
            </div>

            <Card className="border-border bg-card rounded-none">
              <CardContent className="p-4 md:p-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => { setSelectedTime(slot); setStep("guests"); }}
                      data-testid={`time-slot-${slot.replace(/[:\s]/g, "-")}`}
                      className={`h-12 md:h-16 flex items-center justify-center font-display text-xl md:text-2xl tracking-wider transition-all border ${
                        selectedTime === slot
                          ? "border-primary bg-primary text-background"
                          : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <button onClick={() => setStep("date")} className="mt-8 mx-auto text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> {t.booking.nav.changeDate}
            </button>
          </div>
        )}

        {/* STEP 3 — Guests */}
        {step === "guests" && (
          <div className="animate-in fade-in duration-300">
            <div className="text-center mb-12">
              <span className="text-primary text-[10px] tracking-[0.3em] font-bold uppercase mb-4 block">
                {t.booking.stepLabel(stepIndex[step] + 1, stepLabels.length)}
              </span>
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wide uppercase">{t.booking.guests.heading}</h2>
              <p className="text-muted-foreground text-[10px] md:text-sm uppercase tracking-widest mt-4">{selectedDate ? formatDate(selectedDate) : ""} · {selectedTime}</p>
            </div>

            <Card className="border-border bg-card rounded-none">
              <CardContent className="p-4 md:p-8">
                <div className="grid grid-cols-4 gap-2 md:gap-4">
                  {GUEST_OPTIONS.map((n) => (
                    <button
                      key={n}
                      onClick={() => { setGuests(n); setStep("details"); }}
                      data-testid={`guest-count-${n}`}
                      className={`aspect-square flex flex-col items-center justify-center gap-1 md:gap-2 transition-all border ${
                        guests === n
                          ? "border-primary bg-primary text-background"
                          : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      <Users className="w-4 h-4 md:w-6 md:h-6 mb-1 md:mb-2 opacity-50" />
                      <span className="font-display text-4xl md:text-6xl leading-none">{n}</span>
                      <span className="font-display text-base md:text-xl tracking-wider">{n === 1 ? t.booking.guests.guest : t.booking.guests.guests}</span>
                    </button>
                  ))}
                </div>
                <p className="text-center font-display text-base md:text-xl text-muted-foreground mt-8 tracking-wider">
                  {t.booking.guests.note}
                </p>
              </CardContent>
            </Card>

            <button onClick={() => setStep("time")} className="mt-8 mx-auto text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> {t.booking.nav.changeTime}
            </button>
          </div>
        )}

        {/* STEP 4 — Details */}
        {step === "details" && (
          <div className="animate-in fade-in duration-300">
            <div className="text-center mb-12">
              <span className="text-primary text-[10px] tracking-[0.3em] font-bold uppercase mb-4 block">
                {t.booking.stepLabel(stepIndex[step] + 1, stepLabels.length)}
              </span>
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wide uppercase">{t.booking.details.heading}</h2>
              <p className="text-muted-foreground text-[10px] md:text-sm uppercase tracking-widest mt-4">
                {guests} {guests === 1 ? t.booking.guests.guest : t.booking.guests.guests} · {selectedTime} · {selectedDate ? formatDate(selectedDate) : ""}
              </p>
            </div>

            <Card className="border-border bg-card rounded-none">
              <CardContent className="p-4 md:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{t.booking.details.name}</Label>
                    <Input
                      id="name"
                      placeholder="JOHN DOE"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="h-12 md:h-14 bg-background border-border rounded-none focus-visible:ring-primary uppercase font-medium"
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{t.booking.details.phone}</Label>
                    <Input
                      id="phone"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="h-12 md:h-14 bg-background border-border rounded-none focus-visible:ring-primary uppercase font-medium"
                      data-testid="input-phone"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">{t.booking.details.email}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="JOHN@EXAMPLE.COM"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="h-12 md:h-14 bg-background border-border rounded-none focus-visible:ring-primary uppercase font-medium"
                    data-testid="input-email"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="requests" className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                    {t.booking.details.requests} <span className="opacity-50">{t.booking.details.requestsOptional}</span>
                  </Label>
                  <textarea
                    id="requests"
                    placeholder={t.booking.details.requestsPlaceholder}
                    value={specialRequests}
                    onChange={e => setSpecialRequests(e.target.value)}
                    rows={4}
                    className="w-full border border-border bg-background px-4 py-3 text-sm font-medium uppercase placeholder:text-muted-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
                    data-testid="input-requests"
                  />
                </div>

                <Button
                  className="w-full h-14 text-xl md:text-2xl font-display tracking-widest bg-primary text-background hover:bg-primary/80 mt-6 md:mt-8 rounded-none transition-transform active:scale-95 disabled:opacity-50"
                  disabled={!name.trim() || !email.trim()}
                  onClick={() => setStep("confirm")}
                  data-testid="button-continue"
                >
                  {t.booking.details.continue}
                </Button>
              </CardContent>
            </Card>

            <button onClick={() => setStep("guests")} className="mt-8 mx-auto text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> {t.booking.nav.changeGuests}
            </button>
          </div>
        )}

        {/* STEP 5 — Confirm */}
        {step === "confirm" && (
          <div className="animate-in fade-in duration-300">
            <div className="text-center mb-12">
              <span className="text-primary text-[10px] tracking-[0.3em] font-bold uppercase mb-4 block">
                {t.booking.stepLabel(stepIndex[step] + 1, stepLabels.length)}
              </span>
              <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wide uppercase">{t.booking.confirm.heading}</h2>
              <p className="text-muted-foreground text-[10px] md:text-sm uppercase tracking-widest mt-4">{t.booking.confirm.subtitle}</p>
            </div>

            <Card className="border-border bg-card rounded-none relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <CardContent className="p-4 md:p-8 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4 p-4 md:p-6 bg-background border border-border">
                    <CalendarDays className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <p className="font-display text-3xl tracking-wide uppercase leading-none mb-2">{selectedDate ? formatDate(selectedDate) : ""}</p>
                      <p className="text-sm text-muted-foreground font-bold tracking-widest flex items-center gap-2">
                        <Clock className="w-4 h-4" /> {selectedTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 md:p-6 bg-background border border-border">
                    <Users className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <div>
                      <p className="font-display text-3xl tracking-wide uppercase leading-none mb-2">{guests}</p>
                      <p className="text-sm text-muted-foreground font-bold tracking-widest uppercase">
                        {guests === 1 ? t.booking.guests.guest : t.booking.guests.guests}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator className="bg-border" />

                <div className="space-y-4 text-sm font-bold tracking-widest uppercase">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.booking.details.name}</span>
                    <span className="text-foreground">{name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t.booking.details.email}</span>
                    <span className="text-foreground">{email}</span>
                  </div>
                  {phone && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t.booking.details.phone}</span>
                      <span className="text-foreground">{phone}</span>
                    </div>
                  )}
                  {specialRequests && (
                    <div className="flex justify-between gap-8">
                      <span className="text-muted-foreground shrink-0">{t.booking.details.requests}</span>
                      <span className="text-foreground text-right">{specialRequests}</span>
                    </div>
                  )}
                </div>

                <Button
                  className="w-full h-14 text-xl md:text-2xl font-display tracking-widest bg-primary text-background hover:bg-primary/80 mt-4 rounded-none transition-transform active:scale-95"
                  onClick={handleConfirm}
                  data-testid="button-confirm"
                >
                  {t.booking.confirm.button}
                </Button>
              </CardContent>
            </Card>

            <button onClick={() => setStep("details")} className="mt-8 mx-auto text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> {t.booking.nav.editDetails}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default BookingPage;
