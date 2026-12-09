"use client";

import React, { useEffect, useState } from "react";
import { Lock, Mail, X } from "lucide-react";

const CLIENT_PORTAL_EVENT = "auditclue:open-client-portal";

export function openClientPortalModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CLIENT_PORTAL_EVENT));
  }
}

interface ClientPortalTriggerProps {
  children: React.ReactNode;
  className?: string;
  tabIndex?: number;
  onBeforeOpen?: () => void;
  ariaLabel?: string;
}

export function ClientPortalTrigger({
  children,
  className = "",
  tabIndex,
  onBeforeOpen,
  ariaLabel = "Client Portal Login Information",
}: ClientPortalTriggerProps) {
  return (
    <button
      type="button"
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      onClick={() => {
        if (onBeforeOpen) onBeforeOpen();
        openClientPortalModal();
      }}
      className={`${className} cursor-pointer`}
    >
      {children}
    </button>
  );
}

export default function ClientPortalModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener(CLIENT_PORTAL_EVENT, handleOpen);
    return () => window.removeEventListener(CLIENT_PORTAL_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-portal-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#071426]/65 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#CBD5E1]/80 text-[#071426] animate-in fade-in zoom-in-95 duration-200">
        {/* Close Icon */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close popup"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-[#475569] hover:text-[#071426] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4 pr-8">
          <div className="w-10 h-10 rounded-xl bg-[#EAF4F0] text-[#216D56] border border-[#36A783]/25 flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <h2
            id="client-portal-modal-title"
            className="text-xl sm:text-2xl font-serif font-bold text-[#071426] tracking-tight"
          >
            Client Login
          </h2>
        </div>

        {/* Message Body */}
        <div className="space-y-3.5 text-sm sm:text-[15px] text-[#475569] leading-relaxed font-sans">
          <p>
            Your client portal login link and username have already been sent to
            your email. Please check your email and log in through that link.
          </p>
          <p>
            Can&apos;t find it? Please check your spam or junk folder, or
            contact our support team at{" "}
            <a
              href="mailto:info@auditclue.com?subject=Client%20Portal%20Login%20Assistance"
              className="inline-flex items-center gap-1 font-semibold text-[#216D56] hover:text-[#071426] underline underline-offset-2 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>info@auditclue.com</span>
            </a>
            .
          </p>
        </div>

        {/* Action Row */}
        <div className="mt-6 pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center justify-center rounded-full bg-[#071426] hover:bg-[#216D56] text-white text-sm font-semibold px-7 py-2.5 shadow-md transition-colors cursor-pointer"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
