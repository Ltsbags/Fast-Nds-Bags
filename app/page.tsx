'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CategoryCard from '@/components/CategoryCard';
import QuoteForm from '@/components/QuoteForm';
import CustomBagBuilder from '@/components/CustomBagBuilder';
import JsonLd from '@/components/JsonLd';
import { COMPANY_INFO, BAG_CATEGORIES, MANUFACTURING_PROCESS } from '@/lib/company-data';
import {
  FileText,
  MessageSquare,
  Phone,
  MapPin,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Factory
} from 'lucide-react';

export default function HomePage() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(COMPANY_INFO.defaultWhatsappMessage)}`;

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#171717] flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      <JsonLd />
      <Header />

      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative overflow-hidden bg-[#FFF9F3] pt-12 pb-20 sm:pt-16 sm:pb-28 border-b border-[#E8E1D5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Bold Typography & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 rounded-full bg-[#111111] px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#F97316]">
                <MapPin className="h-3 w-3 text-[#F97316]" />
                <span>DHARAVI, MUMBAI • INDIA</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black text-[#111111] uppercase tracking-tight leading-[1.05]">
                BAG <span className="text-white bg-[#F97316] px-2.5 py-0.5 inline-block rounded-md">MANUFACTURER</span> IN DHARAVI, MUMBAI.
              </h1>

              <p className="text-base sm:text-lg text-[#6B6B6B] max-w-2xl leading-relaxed font-medium">
                Bulk & Custom Bag Manufacturing for Brands, Corporate, Schools & Wholesale from Mumbai’s premier leather & textile craft center.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  href="/request-a-quote"
                  className="flex items-center justify-center rounded-xl bg-[#F97316] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-xl transition hover:bg-[#ea580c] active:scale-95"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  REQUEST A QUOTE →
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-xl border border-[#111111] bg-transparent px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#111111] transition hover:bg-[#111111] hover:text-white"
                >
                  <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" />
                  CHAT ON WHATSAPP
                </a>
              </div>

              {/* Stats / Badges Bar */}
              <div className="pt-8 border-t border-[#E8E1D5] grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left">
                <div>
                  <div className="font-heading text-lg font-black text-[#111111] uppercase">DIRECT FACTORY</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B6B]">Dharavi Unit</div>
                </div>
                <div>
                  <div className="font-heading text-lg font-black text-[#111111] uppercase">DHARAVI, MUMBAI</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B6B]">Primary Location</div>
                </div>
                <div>
                  <div className="font-heading text-lg font-black text-[#111111] uppercase">BULK ORDERS</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B6B]">Institutional & Wholesale</div>
                </div>
                <div>
                  <div className="font-heading text-lg font-black text-[#111111] uppercase">CUSTOM BRANDING</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B6B]">Print & Embroidery</div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="overflow-hidden rounded-3xl border border-[#E8E1D5] bg-[#111111] p-3 shadow-2xl">
                  {/*
                    IMAGE PLACEHOLDER SYSTEM:
                    Replace src below with actual hero image photo
                  */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900">
                    <img
                      src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80"
                      alt="Fast Nds Bags Manufacturer Dharavi Mumbai"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#111111]/90 backdrop-blur-md border border-neutral-800 text-white">
                      <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#F97316]">
                        FACTORY SHOWCASE
                      </div>
                      <div className="font-heading text-base font-bold uppercase text-white mt-0.5">
                        Dharavi, Mumbai Bag Manufacturing Unit
                      </div>
                      <div className="text-[11px] text-[#6B6B6B] mt-1">
                        High capacity production of backpacks, laptop bags & custom orders.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY GALLERY SECTION */}
      <section className="py-20 sm:py-28 bg-[#FFF9F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#E8E1D5] pb-8">
            <div>
              <span className="text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2 block">
                OUR CATEGORIES
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight">
                EXPLORE OUR BAG COLLECTION
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B] max-w-2xl">
                12 complete manufacturing categories designed for educational institutions, corporate welcome kits, retail brands, and travel.
              </p>
            </div>

            <Link
              href="/categories"
              className="mt-6 md:mt-0 inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#111111] hover:text-[#F97316] transition"
            >
              <span>View All 12 Categories</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {/* 12 Category Grid with Indexes 01 through 12 */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {BAG_CATEGORIES.map((category, idx) => (
              <CategoryCard key={category.id} category={category} index={idx + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL "WHY CHOOSE US" SECTION */}
      <section className="py-20 sm:py-28 bg-[#F5F1EB] border-y border-[#E8E1D5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2 block">
              MANUFACTURING ADVANTAGE
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight">
              WHY CHOOSE FAST NDS BAGS
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#6B6B6B]">
              Direct factory manufacturing built on structural strength, material authenticity, and reliable bulk delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                num: '01',
                title: 'MANUFACTURING EXCELLENCE',
                desc: 'Specialized heavy-duty stitching, reinforced load points, and quality control on every production run.'
              },
              {
                num: '02',
                title: 'DIRECT DHARAVI WORKSHOP',
                desc: 'Located in Dharavi, Mumbai — working directly with experienced craftsmen without middleman markup.'
              },
              {
                num: '03',
                title: 'UNCOMPROMISING CUSTOMIZATION',
                desc: 'Complete control over fabrics, GSM weights, pocket configurations, and precision logo printing.'
              },
              {
                num: '04',
                title: 'MULTI-INDUSTRY VERSATILITY',
                desc: 'Serving schools, corporate firms, retail brands, events, sports clubs, and travel agencies nationwide.'
              },
              {
                num: '05',
                title: 'TRANSPARENT BULK ENQUIRY',
                desc: 'Fast quotation responses, direct phone and WhatsApp communication, and clear sample timelines.'
              }
            ].map((block) => (
              <div
                key={block.num}
                className="flex flex-col justify-between rounded-2xl border border-[#E8E1D5] bg-[#FFF9F3] p-6 transition hover:border-[#F97316] hover:shadow-xl"
              >
                <div>
                  <div className="font-heading text-2xl font-black text-[#F97316] mb-4">
                    {block.num}
                  </div>
                  <h3 className="font-heading text-sm font-bold uppercase text-[#111111]">
                    {block.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B6B6B]">
                    {block.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REDESIGNED MANUFACTURING PROCESS (SPLIT SCREEN) */}
      <section className="py-20 sm:py-28 bg-[#111111] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Process Steps */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2 block">
                  PRECISION WORKFLOW
                </span>
                <h2 className="font-heading text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
                  BAG MANUFACTURING PROCESS
                </h2>
                <p className="mt-3 text-xs sm:text-sm text-[#6B6B6B]">
                  From initial requirement analysis to final bulk delivery dispatch in Dharavi, Mumbai.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MANUFACTURING_PROCESS.map((proc) => (
                  <div
                    key={proc.step}
                    className="rounded-2xl border border-neutral-800 bg-[#171717] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-heading text-xl font-black text-[#F97316]">{proc.step}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B6B6B]">
                          STEP
                        </span>
                      </div>
                      <h3 className="font-heading text-sm font-bold text-white uppercase">{proc.title}</h3>
                      <p className="mt-2 text-xs text-[#6B6B6B] leading-relaxed">{proc.desc}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-neutral-800 text-[10px] font-bold uppercase tracking-wider text-[#10B981]">
                      ✓ {proc.checkpoint}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/manufacturing"
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#F97316] hover:underline"
                >
                  <span>Read Full Manufacturing Specs</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Craftsmanship Photo Showcase */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-neutral-800 bg-[#171717] p-4 shadow-2xl">
                {/*
                  IMAGE PLACEHOLDER SYSTEM:
                  Replace src below with actual workshop photo:
                  /images/factory-workshop.webp
                */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900">
                  <img
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80"
                    alt="Precision Bag Manufacturing Dharavi Workshop"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#111111]/90 backdrop-blur-md border border-neutral-800 text-white">
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#F97316]">
                      WORKSHOP CRAFTSMANSHIP
                    </div>
                    <div className="font-heading text-sm font-bold uppercase text-white mt-0.5">
                      Dharavi Bag Production Floor
                    </div>
                    <div className="text-[11px] text-[#6B6B6B] mt-1">
                      Pattern drafting, cutting, logo printing, and heavy-duty stitching under strict inspection.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CUSTOM BAG MANUFACTURING SECTION */}
      <section className="py-20 sm:py-28 bg-[#FFF9F3] border-b border-[#E8E1D5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2 block">
                TAILOR-MADE PRODUCTION
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-black text-[#111111] uppercase tracking-tight">
                TAILOR-MADE CUSTOM BAGS
              </h2>
              <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                Choose materials, sizes, compartments, zippers, and logo printing. Our Dharavi facility manufactures custom bags tailored strictly to your technical tech packs or physical sample references.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  'Bespoke pattern drafting & sample development',
                  'Multiple fabrics: Polyester, Nylon, Canvas, Jute, PU Leather',
                  'Screen printing, embroidery, rubber patches & metal plates',
                  'Custom zipper pullers, handles, and internal foam cushioning'
                ].map((item) => (
                  <div key={item} className="flex items-center text-xs text-[#171717] font-medium">
                    <CheckCircle2 className="mr-2.5 h-4 w-4 text-[#F97316] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/custom-bags"
                  className="flex items-center justify-center rounded-xl bg-[#F97316] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-xl hover:bg-[#ea580c] transition"
                >
                  BUILD YOUR CUSTOM BAG →
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-xl border border-[#111111] px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#111111] hover:bg-[#111111] hover:text-white transition"
                >
                  <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" />
                  DISCUSS SPECS
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CustomBagBuilder />
            </div>
          </div>
        </div>
      </section>

      {/* 6. QUOTE FORM SECTION */}
      <section className="py-20 sm:py-28 bg-[#F5F1EB]" id="quote-section">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <QuoteForm />
        </div>
      </section>

      {/* 7. LOCATION & MAP SECTION */}
      <section className="py-20 sm:py-28 bg-[#111111] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2 block">
                FACTORY LOCATION
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
                VISIT OUR WORKSHOP IN DHARAVI, MUMBAI
              </h2>
              <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
                Clients are welcome to schedule a visit to examine fabric swatches, inspect physical bag samples, or discuss bulk production timelines.
              </p>

              <div className="rounded-2xl bg-[#171717] p-6 border border-neutral-800 space-y-4 text-xs text-neutral-300">
                <div>
                  <div className="font-heading text-sm font-bold uppercase text-white mb-1">
                    FAST NDS BAGS
                  </div>
                  <div className="text-[#6B6B6B]">
                    1st Floor, unma/3-28 Sansar Hotel, 90 Feet Rd, Gopinath Colony, Dharavi, Mumbai, Maharashtra 400017, India
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-neutral-800">
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="flex items-center font-bold text-white hover:text-[#F97316]"
                  >
                    <Phone className="mr-2 h-4 w-4 text-[#F97316]" />
                    +91 91362 91400
                  </a>

                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center font-bold text-[#F97316] hover:underline uppercase tracking-wider text-[11px]"
                  >
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                    Open Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map Frame */}
            <div className="lg:col-span-7 h-96 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900">
              <iframe
                title="Fast Nds Bags Dharavi Location"
                src={COMPANY_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
