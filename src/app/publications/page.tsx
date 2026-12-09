import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FlowText from "@/components/FlowText";
import { BreadcrumbSchema } from "@/components/JsonLd";
import {
  FileText,
  BookOpen,
  Calendar,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Scale,
  Landmark,
  FileSpreadsheet,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Publications & Regulatory Briefs | Auditclue Advisory",
  description:
    "Authoritative UAE statutory publications, technical whitepapers, corporate tax briefings, and IFRS audit readiness manuals prepared by Auditclue Global Advisory Services LLC.",
  keywords: [
    "UAE corporate tax publications",
    "UAE VAT technical guides",
    "Statutory audit publications Dubai",
    "QFZP technical brief UAE",
    "FTA compliance whitepapers",
    "Auditclue publications",
  ],
  alternates: {
    canonical: "https://auditclue.com/publications",
  },
  openGraph: {
    title: "Publications & Regulatory Briefs | Auditclue Advisory",
    description:
      "Technical manuals, UAE Corporate Tax briefs, and statutory compliance publications from Auditclue Advisory.",
    url: "https://auditclue.com/publications",
    siteName: "Auditclue Global Advisory Services LLC",
    locale: "en_AE",
    type: "website",
  },
};

interface PublicationItem {
  id: string;
  code: string;
  category: string;
  categoryColor: string;
  title: string;
  summary: string;
  edition: string;
  format: string;
  href: string;
  ctaLabel: string;
  icon: "scale" | "shield" | "spreadsheet" | "landmark" | "calendar" | "book";
}

const PUBLICATIONS: PublicationItem[] = [
  {
    id: "ct-compliance-manual",
    code: "PUB-2026-01",
    category: "Corporate Tax (9%)",
    categoryColor: "bg-[#EAF4F0] text-[#216D56] border-[#36A783]/35",
    title: "UAE Corporate Tax Return & Penalty Prevention Compendium",
    summary:
      "Technical reference covering Federal Decree-Law No. 47 filing timelines, EmaraTax return disclosures, tax loss relief mechanics, and administrative penalty mitigation.",
    edition: "2026 / 2027 Edition",
    format: "Technical Brief",
    href: "/blog/uae-corporate-tax-deadlines-penalties-guide",
    ctaLabel: "Read Technical Brief",
    icon: "scale",
  },
  {
    id: "qfzp-qualifying-income",
    code: "PUB-2026-02",
    category: "Free Zone Structuring",
    categoryColor: "bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]",
    title: "Qualifying Free Zone Person (QFZP) 0% Tax Eligibility Monograph",
    summary:
      "Detailed analysis of Ministerial Decisions on Qualifying Activities, Excluded Activities, de minimis threshold testing, and adequate economic substance across UAE Free Zones.",
    edition: "2026 Edition",
    format: "Regulatory Monograph",
    href: "/blog/qualifying-free-zone-person-qfzp-rules",
    ctaLabel: "Read Monograph",
    icon: "landmark",
  },
  {
    id: "ifrs-audit-readiness",
    code: "PUB-2026-03",
    category: "Statutory Audit",
    categoryColor: "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]",
    title: "IFRS Financial Statements & Annual Statutory Audit Preparation Manual",
    summary:
      "Structured year-end closing checklists, related-party disclosure templates, and documentation standards required by Mainland DED, DMCC, DIFC, and ADGM authorities.",
    edition: "2026 Edition",
    format: "Audit Manual",
    href: "/blog/ifrs-statutory-audit-checklist-uae",
    ctaLabel: "View Audit Manual",
    icon: "shield",
  },
  {
    id: "sbr-relief-note",
    code: "PUB-2026-04",
    category: "Reliefs & SMEs",
    categoryColor: "bg-[#EFF6FF] text-[#1D4ED8] border-[#93C5FD]/70",
    title: "Small Business Relief (SBR) Advisory Note: AED 3M Threshold Through 2029",
    summary:
      "Eligibility evaluation, cash-basis accounting elections, anti-fragmentation safeguards, and strategic comparison against standard taxable income computation.",
    edition: "Updated Oct 2026",
    format: "Policy Briefing",
    href: "/blog/small-business-relief-sbr-extended-2029",
    ctaLabel: "Read Policy Briefing",
    icon: "book",
  },
  {
    id: "uae-einvoicing-peppol",
    code: "PUB-2026-05",
    category: "Digital Finance & VAT",
    categoryColor: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
    title: "UAE E-Invoicing (EES) & Peppol 5-Corner Model Implementation Guide",
    summary:
      "Roadmap for ERP readiness, structured XML/PINT AE invoice data fields, accredited service provider onboarding, and FTA continuous transaction control compliance.",
    edition: "2026 / 2027 Roadmap",
    format: "Implementation Guide",
    href: "/blog/uae-e-invoicing-mandate-peppol-compliance",
    ctaLabel: "Read Implementation Guide",
    icon: "spreadsheet",
  },
  {
    id: "statutory-calendar-digest",
    code: "PUB-2026-06",
    category: "Statutory Calendar",
    categoryColor: "bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]",
    title: "2026 / 2027 UAE Tax, VAT & Free Zone Statutory Compliance Calendar",
    summary:
      "Interactive schedule of Form CT6 deadlines, quarterly VAT Form 201 cutoffs, UBO registry updates, and trade license audit submission windows across all Emirates.",
    edition: "2026 / 2027 Digest",
    format: "Reference Digest",
    href: "/compliance-calendar",
    ctaLabel: "Open Compliance Calendar",
    icon: "calendar",
  },
];

function renderPublicationIcon(icon: PublicationItem["icon"]) {
  switch (icon) {
    case "scale":
      return <Scale className="w-5 h-5" />;
    case "landmark":
      return <Landmark className="w-5 h-5" />;
    case "shield":
      return <ShieldCheck className="w-5 h-5" />;
    case "spreadsheet":
      return <FileSpreadsheet className="w-5 h-5" />;
    case "calendar":
      return <Calendar className="w-5 h-5" />;
    case "book":
    default:
      return <BookOpen className="w-5 h-5" />;
  }
}

export default function PublicationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#071426] selection:bg-[#C6F850] selection:text-[#071426]">
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://auditclue.com" },
          { name: "Publications", url: "https://auditclue.com/publications" },
        ]}
      />
      <Navbar />

      <main className="flex-1 pt-[76px] lg:pt-[86px]">
        {/* Editorial Header Banner */}
        <section className="relative bg-gradient-to-b from-[#EDF5F1] via-[#F8FAFC] to-[#EEF2F7] border-b border-[#CBD5E1]/60 py-14 sm:py-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[#64748B] font-medium mb-6 font-mono"
            >
              <Link href="/" className="hover:text-[#36A783] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#071426] font-semibold">Publications</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-[#EAF4F0] text-[#216D56] border border-[#36A783]/25 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 font-mono shadow-xs">
              <FileText className="w-3.5 h-3.5 text-[#36A783]" />
              <span>UAE STATUTORY PUBLICATIONS &amp; TECHNICAL BRIEFS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#071426] tracking-tight leading-tight mb-5 max-w-3xl">
              <FlowText
                text="Technical Publications on UAE Tax, Audit & Compliance"
                as="span"
              />
            </h1>

            <p className="text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed">
              Structured technical monographs, regulatory practice notes, and compliance manuals
              published by our Chartered Accountants and UAE Tax Advisory desk.
            </p>
          </div>
        </section>

        {/* Publications Grid */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-[#071426]/10">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#36A783] block mb-1">
                  RESEARCH &amp; PRACTICE LIBRARY
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#071426]">
                  Official Advisory Publications
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#216D56] hover:text-[#071426] transition-colors"
              >
                <span>Browse All Blogs &amp; Insights</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {PUBLICATIONS.map((pub) => (
                <article
                  key={pub.id}
                  className="group bg-white rounded-3xl p-6 sm:p-7 border border-[#CBD5E1]/80 hover:border-[#36A783]/60 shadow-[0_4px_20px_rgba(7,20,38,0.04)] hover:shadow-[0_14px_36px_rgba(7,20,38,0.09)] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#EAF4F0] text-[#216D56] group-hover:bg-[#216D56] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                        {renderPublicationIcon(pub.icon)}
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#64748B] bg-[#F8FAFC] border border-slate-200 px-2.5 py-1 rounded-full">
                        {pub.code}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border font-mono ${pub.categoryColor}`}
                      >
                        {pub.category}
                      </span>
                      <span className="text-[11px] font-mono text-[#64748B]">
                        • {pub.format}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-serif font-bold text-[#071426] group-hover:text-[#216D56] transition-colors leading-snug mb-3">
                      <Link href={pub.href} className="hover:underline">
                        {pub.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6 font-sans">
                      {pub.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-mono text-[#64748B]">{pub.edition}</span>
                    <Link
                      href={pub.href}
                      className="inline-flex items-center gap-1 text-[#216D56] font-semibold group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>{pub.ctaLabel}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Technical Request CTA */}
        <section className="py-14 sm:py-18 bg-[#071426] text-white relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 z-0 opacity-40">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#36A783]/15 rounded-full blur-[140px]" />
          </div>

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center z-10">
            <div className="inline-flex items-center gap-2 bg-[#36A783]/20 border border-[#36A783]/40 text-[#83D9BE] text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-[#83D9BE]" />
              <span>BESPOKE REGULATORY RESEARCH &amp; OPINION</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white tracking-tight leading-tight mb-4">
              Need an Entity-Specific Tax or Audit Opinion?
            </h2>

            <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto mb-8 leading-relaxed font-sans">
              Request a formal written technical memo tailored to your Mainland or Free Zone entity,
              intercompany structure, or Federal Tax Authority assessment.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#36A783] hover:bg-[#2E8C6D] text-[#071426] font-semibold text-sm px-6 py-3 rounded-full transition-all shadow-lg hover:scale-[1.02]"
              >
                <span>Request Technical Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all border border-white/20"
              >
                <span>Explore Blogs &amp; Insights</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
