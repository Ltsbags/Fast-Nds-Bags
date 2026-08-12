import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import JsonLd from '@/components/JsonLd';
import { COMPANY_INFO } from '@/lib/company-data';
import {
  Factory,
  MessageSquare,
  FileText,
  CheckCircle2,
  Phone,
  ArrowRight
} from 'lucide-react';

export const metadata = {
  title: 'About Us | Fast Nds Bags - Bag Manufacturer Dharavi Mumbai',
  description: 'Fast Nds Bags is a bag manufacturing business based in Dharavi, Mumbai, serving customers looking for quality bags and custom manufacturing requirements.',
};

export default function AboutPage() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(COMPANY_INFO.defaultWhatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#171717] flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      <JsonLd />
      <Header />

      {/* Hero Header */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center space-x-2 rounded-full bg-[#222222] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#F97316] mb-4">
            <Factory className="h-3 w-3 text-[#F97316]" />
            <span>FACTORY PROFILE • DHARAVI, MUMBAI</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
            ABOUT FAST NDS BAGS
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B] max-w-3xl leading-relaxed">
            A bag manufacturing business based in Dharavi, Mumbai, serving commercial customers looking for quality bulk bags and bespoke manufacturing.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 sm:py-28 bg-[#FFF9F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F97316]">
                OUR HERITAGE & LOCATION
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#111111] uppercase tracking-tight">
                MANUFACTURING QUALITY BAGS FOR BRANDS & INSTITUTIONS
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                <p>
                  Fast Nds Bags operates from Dharavi, Mumbai — globally recognized for its deep leather craftsmanship, textile manufacturing, and skilled artisan workforce. We specialize in producing structured backpacks, school bags, corporate laptop bags, tote bags, jute bags, and travel duffles.
                </p>
                <p>
                  Whether you require an ongoing production partner for institutional school uniform kits, custom promotional tote bags for a corporate trade show, or specialized custom bags manufactured to your exact technical specifications, our team works directly with you to fulfill bulk orders efficiently.
                </p>
                <p>
                  We prioritize functional design, durable fabrics, clean stitching, and direct communication without unnecessary intermediaries.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold uppercase tracking-wider text-[#111111]">
                <div className="flex items-center space-x-3 rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] p-4">
                  <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0" />
                  <span>Direct Factory Rates</span>
                </div>
                <div className="flex items-center space-x-3 rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] p-4">
                  <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0" />
                  <span>Bespoke Customization</span>
                </div>
                <div className="flex items-center space-x-3 rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] p-4">
                  <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0" />
                  <span>Bulk Order Capacity</span>
                </div>
                <div className="flex items-center space-x-3 rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] p-4">
                  <CheckCircle2 className="h-4 w-4 text-[#F97316] shrink-0" />
                  <span>Dharavi, Mumbai Facility</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/request-a-quote"
                  className="flex items-center justify-center rounded-xl bg-[#F97316] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg hover:bg-[#ea580c] transition"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  DISCUSS YOUR REQUIREMENT →
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-xl border border-[#111111] bg-transparent px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#111111] hover:bg-[#111111] hover:text-white transition"
                >
                  <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" />
                  WHATSAPP DIRECT
                </a>
              </div>
            </div>

            {/* Photo Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-neutral-800 bg-[#111111] text-white p-4 shadow-2xl space-y-4">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900">
                  <img
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
                    alt="Fast Nds Bags Dharavi Manufacturing Unit"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-2">
                  <div className="text-[10px] font-extrabold text-[#F97316] uppercase tracking-widest">
                    WORKSHOP LOCATION
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white uppercase mt-1">
                    DHARAVI, MUMBAI
                  </h3>
                  <p className="mt-1 text-xs text-[#6B6B6B] leading-relaxed">
                    1st Floor, unma/3-28 Sansar Hotel, 90 Feet Rd, Gopinath Colony, Dharavi, Mumbai, Maharashtra 400017.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 sm:py-28 bg-[#F5F1EB] border-t border-[#E8E1D5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F97316]">CAPABILITIES</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#111111] uppercase tracking-tight mt-1">
              OUR MANUFACTURING CORE
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'CUSTOM BAG PROTOTYPING',
                desc: 'Develop physical samples according to client tech packs, sketches, or fabric preferences before bulk manufacturing.'
              },
              {
                title: 'BULK SCHOOL & COLLEGE KITS',
                desc: 'High-volume production of durable backpacks with school emblem printing, padded straps, and water bottle pockets.'
              },
              {
                title: 'CORPORATE EXECUTIVE GEAR',
                desc: 'Structured laptop backpacks and briefcases designed with shock-proof sleeves and corporate embroidery.'
              },
              {
                title: 'ECO JUTE & TOTE CARRY BAGS',
                desc: 'Sustainable jute tote bags and cotton canvas bags manufactured for corporate events, return gifts, and retail packaging.'
              }
            ].map((cap) => (
              <div key={cap.title} className="rounded-2xl border border-[#E8E1D5] bg-[#FFF9F3] p-6">
                <h3 className="font-heading text-sm font-bold uppercase text-[#111111]">{cap.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6B6B6B]">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-[#111111] text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white uppercase">
            HAVE A CUSTOM BAG REQUIREMENT?
          </h2>
          <p className="text-xs sm:text-sm text-[#6B6B6B] max-w-2xl mx-auto">
            Speak directly with our Dharavi manufacturing desk via phone or WhatsApp. We are happy to evaluate fabric options and pattern specifications.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/request-a-quote"
              className="rounded-xl bg-[#F97316] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg hover:bg-[#ea580c] transition"
            >
              REQUEST A QUOTE →
            </Link>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="rounded-xl border border-neutral-800 bg-[#171717] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#222222] transition"
            >
              CALL +91 91362 91400
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
