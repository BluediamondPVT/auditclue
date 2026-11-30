"use client";

import React from "react";
import { Phone, Mail } from "lucide-react";

export default function FloatingContactWidget() {
  return (
    <aside
      aria-label="Direct Quick Contact Channels"
      className="fixed right-0 bottom-6 sm:bottom-8 z-50 flex flex-col items-end gap-1.5 pointer-events-none select-none print:hidden"
    >
      {/* 1. Email Action */}
      <div className="relative group flex items-center pointer-events-auto">
        <span
          role="tooltip"
          className="absolute right-full mr-2.5 px-3 py-1.5 rounded-md bg-[#071426] text-white text-xs font-mono whitespace-nowrap shadow-xl opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none hidden sm:block border border-white/10"
        >
          Email info@auditclue.com
        </span>
        <a
          href="mailto:info@auditclue.com"
          aria-label="Send Email to Auditclue"
          className="w-10 h-10 sm:w-11 sm:h-11 bg-white text-[#071426] border-l border-y border-[#CBD5E1] shadow-md rounded-l-md rounded-r-none hover:bg-slate-50 hover:text-[#216D56] hover:-translate-x-1 transition-all duration-200 flex items-center justify-center cursor-pointer"
        >
          <Mail className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
        </a>
      </div>

      {/* 2. Direct Call Action */}
      <div className="relative group flex items-center pointer-events-auto">
        <span
          role="tooltip"
          className="absolute right-full mr-2.5 px-3 py-1.5 rounded-md bg-[#071426] text-white text-xs font-mono whitespace-nowrap shadow-xl opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none hidden sm:block border border-white/10"
        >
          Call +971 54 733 8583
        </span>
        <a
          href="tel:+971547338583"
          aria-label="Call Auditclue Direct Advisor Line"
          className="w-10 h-10 sm:w-11 sm:h-11 bg-[#071426] text-white border-l border-y border-[#233F5B] shadow-md rounded-l-md rounded-r-none hover:bg-[#216D56] hover:-translate-x-1 transition-all duration-200 flex items-center justify-center cursor-pointer"
        >
          <Phone className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
        </a>
      </div>

      {/* 3. Primary WhatsApp Action (Docked to right:0) */}
      <div className="relative group flex items-center pointer-events-auto">
        <span
          role="tooltip"
          className="absolute right-full mr-2.5 px-3 py-1.5 rounded-md bg-[#071426] text-white text-xs font-mono whitespace-nowrap shadow-xl opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none hidden sm:block border border-white/10"
        >
          Chat on WhatsApp (Live)
        </span>

        <a
          href="https://wa.me/971547338583"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Auditclue Advisor on WhatsApp"
          className="relative w-11 h-11 sm:w-12 sm:h-12 bg-[#25D366] text-white border-l border-y border-[#20ba5a] shadow-lg rounded-l-md rounded-r-none hover:bg-[#20ba5a] hover:-translate-x-1 transition-all duration-200 flex items-center justify-center cursor-pointer"
        >
          {/* Subtle live indicator dot on top-left corner */}
          <span className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />

          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 012.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.09-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.49-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.13.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.53.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.3z" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
