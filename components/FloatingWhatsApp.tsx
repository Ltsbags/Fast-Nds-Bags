'use client';

import React, { useState } from 'react';
import { COMPANY_INFO } from '@/lib/company-data';
import { MessageSquare, Phone, X, Send } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(COMPANY_INFO.defaultWhatsappMessage)}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print">
      {/* Expanded Quick Contact Popover */}
      {isOpen && (
        <div className="mb-3 w-80 rounded-2xl border border-slate-700 bg-slate-900 p-4 shadow-2xl text-white animate-in fade-in slide-in-from-bottom-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-slate-950 font-extrabold">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Fast Nds Bags</div>
                <div className="text-[11px] text-emerald-400 font-medium">Online • Manufacturing Desk</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="my-3 rounded-xl bg-slate-950 p-3 text-xs text-slate-300 border border-slate-800">
            <p className="font-semibold text-white">Hello! How can we assist you with bag manufacturing?</p>
            <p className="mt-1 text-slate-400">Discuss custom bag requirements, fabric samples, bulk pricing, or lead times directly with our Dharavi, Mumbai unit.</p>
          </div>

          <div className="space-y-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 shadow transition hover:bg-emerald-400"
            >
              <Send className="mr-2 h-4 w-4" />
              Start WhatsApp Chat
            </a>

            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex w-full items-center justify-center rounded-xl border border-slate-700 bg-slate-800 py-2.5 text-xs font-bold text-amber-400 transition hover:bg-slate-700"
            >
              <Phone className="mr-2 h-4 w-4 text-amber-500" />
              Call +91 91362 91400
            </a>
          </div>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center space-x-2 rounded-full bg-emerald-500 p-3.5 text-slate-950 shadow-2xl transition-all duration-300 hover:bg-emerald-400 hover:scale-105 active:scale-95 focus:outline-none ring-4 ring-emerald-500/20"
        title="Chat on WhatsApp with Fast Nds Bags"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="h-6 w-6 text-slate-950 fill-slate-950" />
        <span className="hidden pr-2 text-xs font-black tracking-wide sm:inline-block uppercase">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
