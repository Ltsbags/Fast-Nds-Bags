'use client';

import React, { use } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import QuoteForm from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';
import { COMPANY_INFO } from '@/lib/company-data';
import { FileText, Phone, MessageSquare } from 'lucide-react';

export default function RequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; product?: string }>;
}) {
  const resolvedSearchParams = use(searchParams);
  const initialCategory = resolvedSearchParams.category || '';
  const initialProduct = resolvedSearchParams.product || '';

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
    'Hello Fast Nds Bags, I want to submit a bag manufacturing enquiry for my business.'
  )}`;

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#171717] flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      <JsonLd />
      <Header />

      {/* Hero Header */}
      <section className="bg-[#111111] text-white py-16 sm:py-20 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center space-x-2 rounded-full bg-[#222222] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#F97316] mb-3">
            <FileText className="h-3 w-3 text-[#F97316]" />
            <span>DIRECT FACTORY QUOTE</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
            REQUEST A BAG MANUFACTURING QUOTE
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B] max-w-2xl">
            Fill out your bag manufacturing specifications below. Our Dharavi, Mumbai workshop will review your requirements and provide a direct factory quote.
          </p>
        </div>
      </section>

      {/* Quote Form Container */}
      <section className="py-16 sm:py-24 bg-[#F5F1EB]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <QuoteForm initialCategory={initialCategory} initialProduct={initialProduct} />
        </div>
      </section>

      {/* Direct Contact Bar */}
      <section className="py-16 bg-[#111111] text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-neutral-800 bg-[#171717] p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl font-black uppercase text-white">PREFER IMMEDIATE PHONE OR WHATSAPP DISCUSSION?</h3>
              <p className="mt-1 text-xs text-[#6B6B6B]">
                Reach out directly to our manufacturing desk in Dharavi, Mumbai.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center rounded-xl bg-[#F97316] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#ea580c] transition"
              >
                <Phone className="mr-2 h-4 w-4" /> CALL +91 91362 91400
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-xl border border-neutral-800 bg-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#222222] transition"
              >
                <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" /> WHATSAPP DIRECT
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
