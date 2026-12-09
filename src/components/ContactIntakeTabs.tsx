"use client";

import React, { useState, useEffect } from "react";
import {
  FileText,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Clock,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import BookingCalendar from "@/components/BookingCalendar";

export default function ContactIntakeTabs() {
  const [activeTab, setActiveTab] = useState<"consult" | "calendar">("consult");

  // Sync with URL hash on load & hashchange
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkHash = () => {
      const hash = window.location.hash;
      if (hash === "#book-session" || hash === "#calendar") {
        setActiveTab("calendar");
        setTimeout(() => {
          const el = document.getElementById("contact-intake");
          if (el) {
            const navOffset = window.innerWidth >= 1024 ? 90 : 80;
            const top =
              el.getBoundingClientRect().top + window.scrollY - navOffset;
            window.scrollTo({ top, behavior: "smooth" });
          }
        }, 100);
      } else if (
        hash === "#consult-form" ||
        hash === "#inquiry" ||
        hash === "#contact-intake"
      ) {
        setActiveTab("consult");
        setTimeout(() => {
          const el = document.getElementById("contact-intake");
          if (el) {
            const navOffset = window.innerWidth >= 1024 ? 90 : 80;
            const top =
              el.getBoundingClientRect().top + window.scrollY - navOffset;
            window.scrollTo({ top, behavior: "smooth" });
          }
        }, 100);
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const handleTabSwitch = (tab: "consult" | "calendar") => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const newHash = tab === "consult" ? "#consult-form" : "#book-session";
      window.history.replaceState(null, "", newHash);

      // Smoothly adjust scroll position if needed
      const el = document.getElementById("contact-intake");
      if (el) {
        const navOffset = window.innerWidth >= 1024 ? 90 : 80;
        const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <div id="contact-intake" className="scroll-mt-24 lg:scroll-mt-28">
      {/* Invisible anchor for backward-compatible #consult-form / #book-session */}
      <span id="consult-form" className="sr-only" />
      <span id="book-session" className="sr-only" />

      {/* ================================================================= */}
      {/* 2 TAB BUTTONS: LUXURY SEGMENTED CONTROL WITH PADDING & RADIUS      */}
      {/* ================================================================= */}
      <div className="bg-[#EEF2F6] sm:bg-[#F1F5F9] p-1.5 sm:p-2 rounded-2xl sm:rounded-full border border-[#CBD5E1]/80 shadow-xs grid grid-cols-2 gap-1.5 sm:gap-2 mb-6 sm:mb-8 max-w-2xl mx-auto">
        {/* Tab 1: Request Free Consultation */}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "consult"}
          onClick={() => handleTabSwitch("consult")}
          className={`group relative flex items-center justify-center sm:justify-start gap-2 sm:gap-3 px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-full text-left transition-all duration-200 cursor-pointer ${
            activeTab === "consult"
              ? "bg-[#071426] text-white shadow-md shadow-[#071426]/20 ring-1 ring-white/10"
              : "bg-white/70 sm:bg-transparent text-[#475569] hover:bg-white hover:text-[#071426] hover:shadow-2xs"
          }`}
        >
          <div
            className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-full flex items-center justify-center shrink-0 transition-all ${
              activeTab === "consult"
                ? "bg-white/10 text-[#C6F850] scale-105"
                : "bg-white sm:bg-[#EAF4F0] text-[#216D56] group-hover:bg-[#36A783] group-hover:text-white"
            }`}
          >
            <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div
              className={`text-xs sm:text-sm font-semibold leading-snug truncate ${
                activeTab === "consult" ? "text-white" : "text-[#071426]"
              }`}
            >
              <span className="sm:hidden">Consultation</span>
              <span className="hidden sm:inline">
                Request Free Consultation
              </span>
            </div>
            <div
              className={`text-[10px] sm:text-[11px] font-sans truncate mt-0.5 ${
                activeTab === "consult" ? "text-[#CBD5E1]" : "text-[#64748B]"
              }`}
            >
              <span className="sm:hidden">24h Response</span>
              <span className="hidden sm:inline">
                Inquiry form (24h response)
              </span>
            </div>
          </div>
          {activeTab === "consult" && (
            <span className="w-2 h-2 rounded-full bg-[#C6F850] shrink-0 hidden sm:block" />
          )}
        </button>

        {/* Tab 2: Book Video / Phone Call */}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "calendar"}
          onClick={() => handleTabSwitch("calendar")}
          className={`group relative flex items-center justify-center sm:justify-start gap-2 sm:gap-3 px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-full text-left transition-all duration-200 cursor-pointer ${
            activeTab === "calendar"
              ? "bg-[#216D56] text-white shadow-md shadow-[#216D56]/25 ring-1 ring-white/10"
              : "bg-white/70 sm:bg-transparent text-[#475569] hover:bg-white hover:text-[#071426] hover:shadow-2xs"
          }`}
        >
          <div
            className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-full flex items-center justify-center shrink-0 transition-all ${
              activeTab === "calendar"
                ? "bg-white/15 text-white scale-105"
                : "bg-white sm:bg-[#EAF4F0] text-[#216D56] group-hover:bg-[#36A783] group-hover:text-white"
            }`}
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div
              className={`text-xs sm:text-sm font-semibold leading-snug truncate ${
                activeTab === "calendar" ? "text-white" : "text-[#071426]"
              }`}
            >
              <span className="sm:hidden">Book Call</span>
              <span className="hidden sm:inline">Book Video / Phone Call</span>
            </div>
            <div
              className={`text-[10px] sm:text-[11px] font-sans truncate mt-0.5 ${
                activeTab === "calendar" ? "text-[#D1FAE5]" : "text-[#64748B]"
              }`}
            >
              <span className="sm:hidden">Live Calendar</span>
              <span className="hidden sm:inline">
                Schedule 1-on-1 advisor slot
              </span>
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded-full shrink-0 ${
              activeTab === "calendar"
                ? "bg-white/20 text-white"
                : "bg-[#EAF4F0] text-[#216D56]"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
            <span className="hidden sm:inline">Live</span>
          </span>
        </button>
      </div>

      {/* ================================================================= */}
      {/* TAB CONTENT VIEWPORT                                              */}
      {/* ================================================================= */}
      <div className="max-w-2xl mx-auto">
        {activeTab === "consult" ? (
          <div className="space-y-4 animate-in fade-in duration-300">
            <ContactForm />

            {/* Key Commitments Badges (Padded & Rounded Card) */}
            {/* <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#CBD5E1]/80 shadow-xs space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#475569]">
                <CheckCircle2 className="w-4 h-4 text-[#36A783] shrink-0" />
                <span className="font-medium">Guaranteed 24-hour response on all consultation forms</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#475569]">
                <ShieldCheck className="w-4 h-4 text-[#36A783] shrink-0" />
                <span className="font-medium">Strict NDA & bank-grade data confidentiality (AES-256)</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#475569]">
                <Clock className="w-4 h-4 text-[#36A783] shrink-0" />
                <span className="font-medium">Itemized milestone proposals with zero hidden fees</span>
              </div>
            </div> */}
          </div>
        ) : (
          <div className="animate-in fade-in duration-300">
            <BookingCalendar />
          </div>
        )}
      </div>
    </div>
  );
}
