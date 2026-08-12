import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import JsonLd from '@/components/JsonLd';
import { COMPANY_INFO, MANUFACTURING_PROCESS } from '@/lib/company-data';
import {
  Factory,
  CheckCircle2,
  FileText,
  MessageSquare
} from 'lucide-react';

export const metadata = {
  title: 'Manufacturing Process | Fast Nds Bags - Dharavi Mumbai Workshop',
  description: 'Discover how Fast Nds Bags manufactures quality custom and bulk bags in Dharavi, Mumbai through a 6-step quality manufacturing process.',
};

export default function ManufacturingPage() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
    'Hello Fast Nds Bags, I would like to understand your manufacturing lead times and order process.'
  )}`;

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#171717] flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      <JsonLd />
      <Header />

      {/* Hero Header */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center space-x-2 rounded-full bg-[#222222] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#F97316] mb-4">
            <Factory className="h-3 w-3 text-[#F97316]" />
            <span>PRODUCTION WORKFLOW</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
            OUR MANUFACTURING PROCESS
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#6B6B6B] max-w-3xl leading-relaxed">
            From initial fabric selection to precision stitching and final quality checks, learn how Fast Nds Bags manufactures reliable bags from Dharavi, Mumbai.
          </p>
        </div>
      </section>

      {/* 6-Step Detailed Process Section */}
      <section className="py-20 sm:py-28 bg-[#FFF9F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F97316]">
              WORKFLOW STAGES
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#111111] uppercase tracking-tight mt-1">
              6-STEP BAG MANUFACTURING LIFECYCLE
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B]">
              Every bulk bag order passes through systematic checkpoints to ensure structural strength and specification accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {MANUFACTURING_PROCESS.map((step) => (
              <div
                key={step.step}
                className="rounded-3xl border border-[#E8E1D5] bg-[#F5F1EB] p-8 hover:border-[#F97316] transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-heading text-3xl font-black text-[#F97316]">{step.step}</span>
                    <span className="rounded-full bg-[#111111] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-white">
                      PHASE {step.step}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold uppercase text-[#111111]">{step.title}</h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">{step.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E1D5] text-xs font-bold uppercase tracking-wider text-[#10B981] flex items-center">
                  <CheckCircle2 className="mr-2 h-4 w-4 text-[#10B981] shrink-0" />
                  <span>CHECKPOINT: {step.checkpoint}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Raw Materials Section */}
      <section className="py-20 bg-[#111111] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F97316]">
                RAW MATERIAL QUALITY
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                DURABLE FABRICS & HEAVY-DUTY HARDWARE
              </h2>
              <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                The strength of a bag lies in its foundation. In Dharavi, Mumbai, we organize high-density fabrics, heavy-denier polyesters, water-repellent nylon, laminated hessian jute, and nylon webbings designed for weight capacity.
              </p>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                <div className="rounded-xl bg-[#171717] p-4 border border-neutral-800">
                  <strong className="text-white font-bold block mb-1 uppercase tracking-wider">High-Denier Fabrics</strong>
                  <span className="text-[#6B6B6B]">600D, 1000D Polyester & Ripstop Nylon</span>
                </div>
                <div className="rounded-xl bg-[#171717] p-4 border border-neutral-800">
                  <strong className="text-white font-bold block mb-1 uppercase tracking-wider">Reinforced Threading</strong>
                  <span className="text-[#6B6B6B]">High tensile bonded nylon stitching</span>
                </div>
                <div className="rounded-xl bg-[#171717] p-4 border border-neutral-800">
                  <strong className="text-white font-bold block mb-1 uppercase tracking-wider">Heavy Zippers</strong>
                  <span className="text-[#6B6B6B]">Smooth, snag-resistant zip assemblies</span>
                </div>
                <div className="rounded-xl bg-[#171717] p-4 border border-neutral-800">
                  <strong className="text-white font-bold block mb-1 uppercase tracking-wider">Cushion Foam</strong>
                  <span className="text-[#6B6B6B]">EPE & EVA shock-absorbing padding</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
                  alt="Precision Bag Stitching Dharavi"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Action Bar */}
      <section className="py-20 bg-[#F5F1EB] border-t border-[#E8E1D5]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-heading text-3xl font-black text-[#111111] uppercase">
            HAVE QUESTIONS ABOUT PRODUCTION CAPACITY OR TIMELINES?
          </h2>
          <p className="text-xs sm:text-sm text-[#6B6B6B] max-w-xl mx-auto">
            Discuss your target delivery timeline and bag specifications directly with our Dharavi manufacturing desk.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/request-a-quote"
              className="rounded-xl bg-[#F97316] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg hover:bg-[#ea580c] transition"
            >
              REQUEST A QUOTATION →
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#111111] bg-[#111111] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#222222] transition"
            >
              DISCUSS ON WHATSAPP
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
