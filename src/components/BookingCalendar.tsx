"use client";

import React, { useState, useEffect } from "react";
import {
  Clock,
  Video,
  Phone,
  Building2,
  CheckCircle2,
  ArrowRight,
  Globe2,
  Loader2,
} from "lucide-react";
import { ALL_FORM_SERVICES } from "@/data/formServices";

interface TimeSlotItem {
  label: string;
  minutesFromMidnight: number;
}

const TIME_SLOTS: TimeSlotItem[] = [
  { label: "09:30 AM GST", minutesFromMidnight: 9 * 60 + 30 },
  { label: "11:00 AM GST", minutesFromMidnight: 11 * 60 },
  { label: "01:30 PM GST", minutesFromMidnight: 13 * 60 + 30 },
  { label: "03:00 PM GST", minutesFromMidnight: 15 * 60 },
  { label: "04:30 PM GST", minutesFromMidnight: 16 * 60 + 30 },
  { label: "05:30 PM GST", minutesFromMidnight: 17 * 60 + 30 },
];

interface BusinessDay {
  dayName: string;
  dateStr: string;
  fullDate: string;
  isToday: boolean;
}

const DEFAULT_DAYS: BusinessDay[] = [
  { dayName: "Today", dateStr: "Today", fullDate: "Today", isToday: true },
  { dayName: "Day 2", dateStr: "Next Day", fullDate: "Next Business Day", isToday: false },
  { dayName: "Day 3", dateStr: "Day 3", fullDate: "Day 3", isToday: false },
  { dayName: "Day 4", dateStr: "Day 4", fullDate: "Day 4", isToday: false },
  { dayName: "Day 5", dateStr: "Day 5", fullDate: "Day 5", isToday: false },
];

function getDubaiNow(): Date {
  return new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Dubai" })
  );
}

// Generate 5 Gulf business days starting from Today (if slots remain in GST)
function getUpcomingBusinessDays(): {
  days: BusinessDay[];
  currentDubaiMinutes: number;
} {
  if (typeof window === "undefined") {
    return { days: DEFAULT_DAYS, currentDubaiMinutes: 0 };
  }
  const dubaiNow = getDubaiNow();
  const currentDubaiMinutes = dubaiNow.getHours() * 60 + dubaiNow.getMinutes();
  const lastSlotMinutes = TIME_SLOTS[TIME_SLOTS.length - 1].minutesFromMidnight;

  const canBookToday =
    dubaiNow.getDay() !== 0 && currentDubaiMinutes + 15 < lastSlotMinutes;

  const days: BusinessDay[] = [];
  let offset = canBookToday ? 0 : 1;

  while (days.length < 5) {
    const d = new Date(dubaiNow);
    d.setDate(dubaiNow.getDate() + offset);
    const dayOfWeek = d.getDay();
    // UAE business week: Mon-Sat (Sunday off)
    if (dayOfWeek !== 0) {
      days.push({
        dayName:
          offset === 0
            ? "Today"
            : d.toLocaleDateString("en-US", { weekday: "short" }),
        dateStr: d.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        fullDate: d.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
        isToday: offset === 0,
      });
    }
    offset++;
  }
  return { days, currentDubaiMinutes };
}

export default function BookingCalendar() {
  const [businessDays, setBusinessDays] = useState<BusinessDay[]>(DEFAULT_DAYS);
  const [currentDubaiMinutes, setCurrentDubaiMinutes] = useState<number>(0);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1].label);
  const [meetingType, setMeetingType] = useState<"vc" | "call" | "in_person">("vc");
  const [clientName, setClientName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState("Advisory Services");
  const [formLoadTime, setFormLoadTime] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  useEffect(() => {
    setFormLoadTime(Date.now());
    const { days, currentDubaiMinutes: dubaiMins } = getUpcomingBusinessDays();
    setBusinessDays(days);
    setCurrentDubaiMinutes(dubaiMins);

    if (days[0]?.isToday) {
      const firstOpenSlot = TIME_SLOTS.find(
        (s) => s.minutesFromMidnight > dubaiMins + 15
      );
      if (firstOpenSlot) {
        setSelectedSlot(firstOpenSlot.label);
      }
    }
  }, []);

  const selectedDate = businessDays[selectedDayIndex] || DEFAULT_DAYS[0];

  const isSlotDisabled = (slot: TimeSlotItem): boolean => {
    if (!selectedDate?.isToday) return false;
    return slot.minutesFromMidnight <= currentDubaiMinutes + 15;
  };

  const handleSelectDay = (idx: number) => {
    setSelectedDayIndex(idx);
    const targetDay = businessDays[idx];
    if (targetDay?.isToday) {
      const currentSelectedObj = TIME_SLOTS.find((s) => s.label === selectedSlot);
      if (
        currentSelectedObj &&
        currentSelectedObj.minutesFromMidnight <= currentDubaiMinutes + 15
      ) {
        const nextAvailable = TIME_SLOTS.find(
          (s) => s.minutesFromMidnight > currentDubaiMinutes + 15
        );
        if (nextAvailable) setSelectedSlot(nextAvailable.label);
      }
    }
  };

  const getMeetingLabel = () => {
    if (meetingType === "vc") return "Video Call (Zoom / Teams)";
    if (meetingType === "in_person") return "In-Person Meeting (Dubai Advisory Desk)";
    return "Direct Phone Call";
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!clientName.trim() || (!clientEmail.trim() && !clientPhone.trim())) {
      setErrorMsg("Please provide your full name and at least a phone number or email.");
      return;
    }

    setLoading(true);
    try {
      const channelLabel = getMeetingLabel();

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: clientName.trim(),
          companyName: companyName.trim() || `${clientName.trim()} (Direct Booking)`,
          email: clientEmail.trim(),
          mobile: clientPhone.trim(),
          service: serviceNeeded,
          notes: `Scheduled Consultation Booking — Date: ${selectedDate.fullDate}, Slot: ${selectedSlot} (GST • UTC+4), Format: ${channelLabel}`,
          consent: true,
          formLoadTime: formLoadTime || Date.now() - 3000,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to schedule appointment.");
      }

      setReferenceId(data.referenceId || "");
      setIsBooked(true);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please verify your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsAppBookingUrl = encodeURIComponent(
    `Hello Auditclue Advisory, I scheduled an appointment via your website:
- Name: ${clientName}
- Phone: ${clientPhone || "Provided on call"}
- Email: ${clientEmail || "Not provided"}
- Practice: ${serviceNeeded}
- Date: ${selectedDate.fullDate}
- Time: ${selectedSlot} (GST • Dubai Time)
- Format: ${getMeetingLabel()}
Please confirm my appointment slot.`
  );

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#CBD5E1]/80 shadow-lg overflow-hidden text-[#071426]">
      {/* Header Bar (Compact) */}
      <div className="bg-[#071426] text-white p-4 sm:p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#36A783]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#83D9BE] uppercase tracking-wider mb-0.5">
              <Globe2 className="w-3.5 h-3.5 text-[#36A783]" />
              <span>GULF STANDARD TIME (GST • UTC+4)</span>
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-white tracking-tight">
              Schedule Dedicated Video or Phone Call
            </h3>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-mono text-[#C6F850] self-start sm:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
            <span>Advisors Active in Dubai</span>
          </div>
        </div>
      </div>

      {!isBooked ? (
        <form onSubmit={handleBookingSubmit} className="p-3.5 sm:p-6 space-y-3.5 sm:space-y-4">
          {/* 1. Date Selection Pills (Compact 5 business days) */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#64748B] font-bold mb-1.5">
              1. Select Date (Gulf Business Days)
            </label>
            <div className="grid grid-cols-5 gap-1 sm:gap-2">
              {businessDays.map((d, idx) => {
                const isSelected = selectedDayIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectDay(idx)}
                    className={`py-1.5 sm:py-2 px-1 rounded-xl text-center border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#216D56] text-white border-[#216D56] shadow-sm font-bold"
                        : "bg-[#F8FAFC] text-[#071426] border-[#CBD5E1] hover:border-[#36A783] hover:bg-white"
                    }`}
                  >
                    <div className="text-[9px] sm:text-[10px] uppercase font-mono opacity-80 truncate">
                      {d.dayName}
                    </div>
                    <div className="text-[11px] sm:text-sm font-serif font-bold mt-0.5 truncate">
                      {d.dateStr}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Simplified Dropdowns: Time & Meeting Channel (2 cols) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Time Slot Dropdown */}
            <div>
              <label htmlFor="bookingTime" className="block text-xs font-semibold text-[#071426] mb-1 font-sans">
                2. Select Time (Dubai GST) *
              </label>
              <div className="relative">
                <select
                  id="bookingTime"
                  value={selectedSlot}
                  onChange={(e) => setSelectedSlot(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-[#F8FAFC] focus:bg-white text-[#071426] focus:outline-hidden focus:border-[#36A783] cursor-pointer"
                >
                  {TIME_SLOTS.map((slot) => {
                    const disabled = isSlotDisabled(slot);
                    return (
                      <option key={slot.label} value={slot.label} disabled={disabled}>
                        {slot.label} {disabled ? "(Past / Closed)" : ""}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            {/* Preferred Meeting Dropdown (Call / In Person / VC) */}
            <div>
              <label htmlFor="bookingChannel" className="block text-xs font-semibold text-[#071426] mb-1 font-sans">
                3. Preferred Meeting Format *
              </label>
              <div className="relative">
                <select
                  id="bookingChannel"
                  value={meetingType}
                  onChange={(e) => setMeetingType(e.target.value as "vc" | "call" | "in_person")}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-[#F8FAFC] focus:bg-white text-[#071426] focus:outline-hidden focus:border-[#36A783] cursor-pointer"
                >
                  <option value="vc">VC / Video Call (Zoom / Teams)</option>
                  <option value="call">Phone Call (UAE / International)</option>
                  <option value="in_person">In Person (Dubai Advisory Desk)</option>
                </select>
              </div>
            </div>
          </div>

          {/* 3. Contact Details Inputs (Simplified 2-column grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label htmlFor="bookingName" className="block text-xs font-semibold text-[#071426] mb-1 font-sans">
                Full Name *
              </label>
              <input
                id="bookingName"
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-[#F8FAFC] focus:bg-white focus:outline-hidden focus:border-[#36A783]"
              />
            </div>

            <div>
              <label htmlFor="bookingPhone" className="block text-xs font-semibold text-[#071426] mb-1 font-sans">
                WhatsApp / Phone Number *
              </label>
              <input
                id="bookingPhone"
                type="tel"
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="+971 50 000 0000"
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-[#F8FAFC] focus:bg-white focus:outline-hidden focus:border-[#36A783]"
              />
            </div>

            <div>
              <label htmlFor="bookingEmail" className="block text-xs font-semibold text-[#071426] mb-1 font-sans">
                Work Email Address
              </label>
              <input
                id="bookingEmail"
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-[#F8FAFC] focus:bg-white focus:outline-hidden focus:border-[#36A783]"
              />
            </div>

            <div>
              <label htmlFor="bookingCompany" className="block text-xs font-semibold text-[#071426] mb-1 font-sans">
                Company Name <span className="text-xs font-normal text-slate-500">(Optional)</span>
              </label>
              <input
                id="bookingCompany"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Company name (Optional)"
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-[#F8FAFC] focus:bg-white focus:outline-hidden focus:border-[#36A783]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="bookingPractice" className="block text-xs font-semibold text-[#071426] mb-1 font-sans">
                Required Advisory Practice
              </label>
              <select
                id="bookingPractice"
                value={serviceNeeded}
                onChange={(e) => setServiceNeeded(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs sm:text-sm bg-[#F8FAFC] focus:bg-white text-[#071426] focus:outline-hidden focus:border-[#36A783] cursor-pointer"
              >
                {ALL_FORM_SERVICES.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    {srv.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {errorMsg}
            </div>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#216D56] hover:bg-[#1a5744] disabled:opacity-60 text-white py-2.5 sm:py-3 px-6 rounded-xl font-semibold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Scheduling Appointment...</span>
              </>
            ) : (
              <>
                <span>Confirm {selectedSlot} on {selectedDate.dateStr}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        /* Confirmation Screen */
        <div className="p-6 sm:p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#EAF4F0] text-[#36A783] flex items-center justify-center mx-auto border-2 border-[#36A783]">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold text-[#071426] mb-1">
              Appointment Scheduled in GST!
            </h4>
            <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{clientName}</strong>. Your session is confirmed for{" "}
              <strong className="text-[#071426]">{selectedDate.fullDate} at {selectedSlot}</strong>.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] max-w-sm mx-auto text-left text-xs space-y-1 font-mono">
            {referenceId && (
              <div><span className="text-[#64748B]">Reference ID:</span> <span className="font-bold text-[#216D56]">{referenceId}</span></div>
            )}
            <div><span className="text-[#64748B]">Practice:</span> {serviceNeeded}</div>
            <div><span className="text-[#64748B]">Format:</span> {getMeetingLabel()}</div>
            <div><span className="text-[#64748B]">Time Zone:</span> Gulf Standard Time (UTC+4)</div>
            {clientEmail && <div><span className="text-[#64748B]">Send Invites To:</span> {clientEmail}</div>}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <a
              href={`https://wa.me/971547338583?text=${whatsAppBookingUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm"
            >
              <span>Instant Confirmation on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setIsBooked(false)}
              className="text-xs text-[#64748B] hover:text-[#071426] underline font-medium"
            >
              Book Another Time
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
