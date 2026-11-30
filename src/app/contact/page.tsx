import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FlowText from "@/components/FlowText";
import ContactIntakeTabs from "@/components/ContactIntakeTabs";
import {
  Layers,
  Compass,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Request a Free Consultation | Auditclue Global Advisory Services LLC",
  description:
    "Speak directly with a qualified advisor and receive practical solutions for your audit, accounting, tax, finance, and compliance requirements in the UAE.",
};

const JURISDICTION_BENCHMARKS = [
  {
    num: "01",
    title: "UAE Mainland DED",
    desc: "Dubai, Abu Dhabi, Sharjah & all Emirates",
  },
  {
    num: "02",
    title: "Major UAE Free Zones",
    desc: "DMCC, DIFC, ADGM, DAFZA, JAFZA, RAKEZ",
  },
  {
    num: "03",
    title: "Chartered Advisory Team",
    desc: "Certified Chartered CPAs & Tax Advisors",
  },
  {
    num: "04",
    title: "100% Remote Delivery",
    desc: "Secure AES-256 cloud documentation vault",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#071426] selection:bg-[#C6F850] selection:text-[#071426]">
      {/* Navigation Header */}
      <Navbar />

      <main className="flex-1 pt-[76px] lg:pt-[86px]">
        {/* ================================================================= */}
        {/* 1. HERO SECTION: Compact Header for Immediate Form Visibility     */}
        {/* ================================================================= */}
        <section className="relative bg-gradient-to-b from-[#EDF5F1] via-[#F8FAFC] to-[#EEF2F7] border-b border-[#CBD5E1]/60 pt-6 pb-6 sm:pt-8 sm:pb-8 overflow-hidden">
          {/* Multi-Layer Ambient Gradient Mesh Container */}
          <div
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
            aria-hidden="true"
          >
            {/* Layer 1: Glowing Radial Ambient Aura Orbs */}
            <div className="absolute -top-32 right-1/4 w-[650px] h-[500px] bg-gradient-to-br from-[#36A783]/20 via-[#83D9BE]/16 to-transparent rounded-full blur-[120px] pointer-events-none animate-glow-pulse" />
            <div className="absolute -bottom-24 -left-20 w-[600px] h-[450px] bg-gradient-to-tr from-[#233F5B]/14 via-[#36A783]/12 to-transparent rounded-full blur-[130px] pointer-events-none" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[280px] bg-[#C6F850]/10 rounded-full blur-[110px] pointer-events-none" />

            {/* Layer 2: Architectural Precision Dot & Grid Texture Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(35,63,91,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(35,63,91,0.025)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_65%,transparent_100%)]" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            {/* Minimalist Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[#64748B] font-medium mb-3"
            >
              <Link href="/" className="hover:text-[#36A783] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#071426] font-semibold">
                Contact & Advisory Booking
              </span>
            </nav>

            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 bg-[#EAF4F0] text-[#216D56] border border-[#36A783]/25 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-2 font-mono shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#36A783] animate-pulse" />
                <span>DIRECT SENIOR ADVISOR ACCESS</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#071426] tracking-tight leading-tight mb-2">
                <FlowText
                  text="Speak Directly With a Qualified Advisor."
                  as="span"
                />
              </h1>

              <p className="text-xs sm:text-sm text-[#475569] font-sans font-normal leading-relaxed max-w-2xl">
                Receive practical, technology-enabled solutions for your audit,
                accounting, corporate tax, VAT, finance, and compliance
                requirements across Dubai and UAE Free Zones.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 2. UNIFIED INTAKE & SCHEDULING HUB (2-Button Tab System)          */}
        {/* ================================================================= */}
        <section className="py-6 sm:py-10 lg:py-12 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <ContactIntakeTabs />
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4. PHYSICAL OFFICE LOCATIONS & INTERACTIVE MAP (Hidden until finalized) */}
        {/* =================================================================
        <section id="offices" className="py-16 sm:py-24 bg-white border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36A783] font-bold block mb-2">
                STRATEGIC PRESENCE ACROSS THE UAE
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#071426] mb-4">
                Verified Office Locations & In-Person Advisory
              </h2>
              <p className="text-base text-[#475569]">
                While our digital client portal enables 100% remote advisory and document submission, our senior partners are available for scheduled boardroom meetings at our UAE offices.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              Office Details Cards (5 cols)
              <div className="lg:col-span-5 space-y-6">
                
                Dubai Headquarters Card
                <div className="p-6 sm:p-7 rounded-3xl bg-[#071426] text-white border border-white/10 relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[#36A783]/15 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#83D9BE] bg-white/10 px-2.5 py-1 rounded-full mb-4">
                      <Building2 className="w-3.5 h-3.5 text-[#36A783]" />
                      <span>DUBAI HEADQUARTERS</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">
                      Boulevard Plaza Tower 1
                    </h3>
                    <div className="text-sm font-sans text-[#CBD5E1] mb-5">
                      Level 14, Downtown Dubai / Business Bay<br />
                      Opposite Burj Khalifa, Dubai, United Arab Emirates
                    </div>

                    <div className="space-y-2 text-xs font-sans text-[#94A3B8] border-t border-white/10 pt-4 mb-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[#CBD5E1]">Office Hours:</span>
                        <span>Mon – Sat: 9:00 AM – 6:00 PM GST</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[#CBD5E1]">Metro Access:</span>
                        <span>Burj Khalifa / Dubai Mall Station (Red Line)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[#CBD5E1]">Visitor Parking:</span>
                        <span>Dedicated basement guest parking available</span>
                      </div>
                    </div>

                    <a
                      href="https://maps.google.com/?q=Boulevard+Plaza+Tower+1+Downtown+Dubai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-[#36A783] hover:bg-[#216D56] text-white text-xs font-semibold uppercase tracking-wider font-mono transition-colors shadow-md"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
                    </a>
                  </div>
                </div>

              </div>

              Interactive Google Map Embed (7 cols)
              <div className="lg:col-span-7 h-full">
                <div className="rounded-3xl overflow-hidden border border-[#CBD5E1]/80 shadow-xl bg-white p-2 h-full flex flex-col">
                  <div className="relative w-full h-[480px] lg:h-[590px] rounded-2xl overflow-hidden bg-[#EDF2F7]">
                    <iframe
                      title="Auditclue Dubai Head Office Location"
                      src="https://maps.google.com/maps?q=Boulevard%20Plaza%20Tower%201%2C%20Downtown%20Dubai%20UAE&t=&z=15&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full grayscale-[25%] contrast-[1.05]"
                    />
                    
                    Floating Info Pill on the Map
                    <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-[#071426]/95 backdrop-blur-md text-white p-3.5 rounded-xl border border-white/10 shadow-lg text-xs font-sans">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#83D9BE] uppercase mb-1">
                        <MapPin className="w-3.5 h-3.5 text-[#36A783]" />
                        <span>Boulevard Plaza Tower 1</span>
                      </div>
                      <p className="text-[#CBD5E1] leading-relaxed">
                        Level 14, Downtown Dubai / Business Bay. Free visitor parking on basement levels B1 & B2.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 text-center text-xs text-[#64748B] font-mono">
                    Official UAE Commercial Registry: Auditclue Global Advisory Services LLC
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
        */}

        {/* ================================================================= */}
        {/* 5. JURISDICTION COVERAGE (Editorial Specifications Bar)           */}
        {/* ================================================================= */}
        <section className="py-14 sm:py-20 bg-white border-t border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#36A783] font-bold block mb-1">
                JURISDICTIONAL CAPABILITIES
              </span>
              <h3 className="text-xl sm:text-2xl font-serif text-[#071426]">
                Seamless Delivery Across UAE Frameworks
              </h3>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pt-6 border-t border-[#E2E8F0]">
              {JURISDICTION_BENCHMARKS.map((item, idx) => (
                <div key={idx} className="group">
                  <div className="font-mono text-xs font-bold text-[#36A783] mb-1">
                    [{item.num}] — DOMAIN
                  </div>
                  <div className="text-base sm:text-lg font-serif font-medium text-[#071426] tracking-tight mb-1">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#64748B] font-sans">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Comprehensive Corporate Footer */}
      <Footer />
    </div>
  );
}
