import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, ChevronLeft, ChevronRight, Users, Clock, CheckCircle2, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

// ── Editable config ──────────────────────────────────────────
const TIME_SLOTS = [
  "12:00 pm", "12:30 pm", "1:00 pm", "1:30 pm",
  "6:00 pm", "6:30 pm", "7:00 pm", "7:30 pm",
  "8:00 pm", "8:30 pm", "9:00 pm",
];

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

// Dates that are fully booked (YYYY-MM-DD format)
const UNAVAILABLE_DATES = new Set([
  "2026-05-15", "2026-05-16", "2026-05-22",
  "2026-05-29", "2026-05-30", "2026-06-05",
]);
// ─────────────────────────────────────────────────────────────

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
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

  // Build calendar grid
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
    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      weekday: "long", month: "long", day: "numeric", year: "numeric",
    });
  };

  const handleConfirm = () => {
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-primary" />
        </div>
        <h1 className="font-serif text-4xl mb-3">You're confirmed.</h1>
        <p className="text-muted-foreground max-w-sm mb-2">
          {guests} {guests === 1 ? "guest" : "guests"} · {selectedTime}
        </p>
        <p className="font-medium text-foreground mb-8">{selectedDate ? formatDate(selectedDate) : ""}</p>
        <p className="text-sm text-muted-foreground mb-8 max-w-sm">
          A confirmation has been sent to <span className="font-medium text-foreground">{email}</span>. We look forward to welcoming you.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setConfirmed(false); setSelectedDate(null); setSelectedTime(null);
            setGuests(null); setName(""); setEmail(""); setPhone("");
            setSpecialRequests(""); setStep("date");
          }}
          className="border-border hover:border-primary/40"
          data-testid="button-new-booking"
        >
          Make Another Booking
        </Button>
      </div>
    );
  }

  const stepIndex: Record<Step, number> = { date: 0, time: 1, guests: 2, details: 3, confirm: 4 };
  const stepLabels: Step[] = ["date", "time", "guests", "details", "confirm"];

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-back-menu">
            <ArrowLeft className="w-4 h-4" />
            <span>Menu</span>
          </Link>
          <h1 className="font-serif text-xl font-bold tracking-tight">
            Jaco<span className="text-primary">.</span>
          </h1>
          <Link href="/map" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors" data-testid="link-map-from-book">
            Location
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 max-w-2xl">
        {/* Step progress */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {stepLabels.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (i < stepIndex[step]) setStep(s);
                }}
                disabled={i >= stepIndex[step]}
                className={`w-8 h-8 rounded-full text-xs font-semibold flex items-center justify-center transition-all ${
                  i < stepIndex[step]
                    ? "bg-primary/20 text-primary hover:bg-primary/30 cursor-pointer"
                    : i === stepIndex[step]
                    ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                    : "bg-muted text-muted-foreground cursor-default"
                }`}
                data-testid={`step-${s}`}
              >
                {i < stepIndex[step] ? "✓" : i + 1}
              </button>
              {i < stepLabels.length - 1 && (
                <div className={`w-8 h-px transition-colors ${i < stepIndex[step] ? "bg-primary/40" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        {/* STEP 1 — Date */}
        {step === "date" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl mb-2">Choose a date</h2>
              <p className="text-muted-foreground text-sm">Select your preferred visit date</p>
            </div>

            <Card className="border-border/50 overflow-hidden shadow-lg shadow-black/5">
              <CardContent className="p-6">
                {/* Month header */}
                <div className="flex items-center justify-between mb-6">
                  <button
                    onClick={prevMonth}
                    disabled={!canPrevMonth}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors disabled:opacity-30 disabled:pointer-events-none"
                    data-testid="btn-prev-month"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-serif text-xl font-semibold">
                    {MONTHS[viewMonth]} {viewYear}
                  </span>
                  <button
                    onClick={nextMonth}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    data-testid="btn-next-month"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Day headers */}
                <div className="grid grid-cols-7 mb-2">
                  {DAYS.map(d => (
                    <div key={d} className="text-center text-xs font-semibold text-muted-foreground py-2 uppercase tracking-wider">
                      {d}
                    </div>
                  ))}
                </div>

                {/* Date grid */}
                <div className="grid grid-cols-7 gap-1">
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
                          aspect-square w-full rounded-xl text-sm font-medium flex items-center justify-center transition-all
                          ${disabled ? "text-muted-foreground/40 cursor-not-allowed" : "hover:bg-primary/10 hover:text-primary cursor-pointer"}
                          ${isSelected ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 scale-105 hover:bg-primary hover:text-primary-foreground" : ""}
                          ${isToday && !isSelected ? "ring-1 ring-primary/40 text-primary font-bold" : ""}
                          ${unavailable && !past ? "line-through opacity-40" : ""}
                        `}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-6 mt-6 pt-4 border-t border-border/50 text-xs text-muted-foreground justify-center">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-primary inline-block" /> Selected</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full ring-1 ring-primary inline-block" /> Today</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-muted inline-block" /> Unavailable</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* STEP 2 — Time */}
        {step === "time" && selectedDate && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl mb-2">Choose a time</h2>
              <p className="text-muted-foreground text-sm">{formatDate(selectedDate)}</p>
            </div>

            <Card className="border-border/50 shadow-lg shadow-black/5">
              <CardContent className="p-6">
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => { setSelectedTime(slot); setStep("guests"); }}
                      data-testid={`time-slot-${slot.replace(/[:\s]/g, "-")}`}
                      className={`py-3 px-2 rounded-xl border text-sm font-medium transition-all hover:border-primary/50 hover:text-primary hover:bg-primary/5 ${
                        selectedTime === slot
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-foreground"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <button onClick={() => setStep("date")} className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" /> Change date
            </button>
          </div>
        )}

        {/* STEP 3 — Guests */}
        {step === "guests" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl mb-2">How many guests?</h2>
              <p className="text-muted-foreground text-sm">{selectedDate ? formatDate(selectedDate) : ""} · {selectedTime}</p>
            </div>

            <Card className="border-border/50 shadow-lg shadow-black/5">
              <CardContent className="p-6">
                <div className="grid grid-cols-4 gap-3">
                  {GUEST_OPTIONS.map((n) => (
                    <button
                      key={n}
                      onClick={() => { setGuests(n); setStep("details"); }}
                      data-testid={`guest-count-${n}`}
                      className={`aspect-square rounded-xl border flex flex-col items-center justify-center gap-1 transition-all hover:border-primary/50 hover:bg-primary/5 ${
                        guests === n
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-foreground"
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      <span className="text-lg font-semibold">{n}</span>
                      <span className="text-xs text-muted-foreground">{n === 1 ? "guest" : "guests"}</span>
                    </button>
                  ))}
                </div>
                <p className="text-center text-xs text-muted-foreground mt-4">For parties larger than 8, please call us directly.</p>
              </CardContent>
            </Card>

            <button onClick={() => setStep("time")} className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" /> Change time
            </button>
          </div>
        )}

        {/* STEP 4 — Details */}
        {step === "details" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl mb-2">Your details</h2>
              <p className="text-muted-foreground text-sm">{guests} {guests === 1 ? "guest" : "guests"} · {selectedTime} · {selectedDate ? formatDate(selectedDate) : ""}</p>
            </div>

            <Card className="border-border/50 shadow-lg shadow-black/5">
              <CardContent className="p-6 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Jane Smith"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="h-11"
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium">Phone</Label>
                    <Input
                      id="phone"
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="h-11"
                      data-testid="input-phone"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="h-11"
                    data-testid="input-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="requests" className="text-sm font-medium">Special Requests <span className="text-muted-foreground font-normal">(optional)</span></Label>
                  <textarea
                    id="requests"
                    placeholder="Allergies, dietary requirements, occasion..."
                    value={specialRequests}
                    onChange={e => setSpecialRequests(e.target.value)}
                    rows={3}
                    className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                    data-testid="input-requests"
                  />
                </div>

                <Button
                  className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 mt-2"
                  disabled={!name.trim() || !email.trim()}
                  onClick={() => setStep("confirm")}
                  data-testid="button-continue"
                >
                  Continue
                </Button>
              </CardContent>
            </Card>

            <button onClick={() => setStep("guests")} className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" /> Change guests
            </button>
          </div>
        )}

        {/* STEP 5 — Confirm */}
        {step === "confirm" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="text-center mb-8">
              <h2 className="font-serif text-3xl mb-2">Confirm booking</h2>
              <p className="text-muted-foreground text-sm">Please review your reservation details</p>
            </div>

            <Card className="border-border/50 shadow-lg shadow-black/5">
              <CardContent className="p-6 space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
                    <CalendarDays className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <p className="font-medium">{selectedDate ? formatDate(selectedDate) : ""}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" /> {selectedTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl">
                    <Users className="w-5 h-5 text-muted-foreground shrink-0" />
                    <p className="font-medium">{guests} {guests === 1 ? "guest" : "guests"}</p>
                  </div>
                </div>

                <Separator className="bg-border/50" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium">{name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email</span>
                    <span className="font-medium">{email}</span>
                  </div>
                  {phone && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone</span>
                      <span className="font-medium">{phone}</span>
                    </div>
                  )}
                  {specialRequests && (
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground shrink-0">Requests</span>
                      <span className="font-medium text-right">{specialRequests}</span>
                    </div>
                  )}
                </div>

                <Button
                  className="w-full h-12 text-base font-medium bg-foreground text-background hover:bg-foreground/90 shadow-xl shadow-black/10 transition-all active:scale-95"
                  onClick={handleConfirm}
                  data-testid="button-confirm-booking"
                >
                  Confirm Reservation
                </Button>
              </CardContent>
            </Card>

            <button onClick={() => setStep("details")} className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <ChevronLeft className="w-3 h-3" /> Edit details
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default BookingPage;
