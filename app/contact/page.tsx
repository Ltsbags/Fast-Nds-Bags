import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import QuoteForm from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';
import { COMPANY_INFO } from '@/lib/company-data';
import {
  MapPin,
  Phone,
  MessageSquare,
  FileText,
  ExternalLink,
  Factory
} from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Fast Nds Bags - Dharavi Mumbai Location & Phone',
  description: 'Get in touch with Fast Nds Bags, bag manufacturer in Dharavi, Mumbai. Call +91 91362 91400 or visit our unit on 90 Feet Road.',
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
    'Hello Fast Nds Bags, I would like to visit your manufacturing unit or discuss an order.'
  )}`;

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#171717] flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      <JsonLd />
      <Header />

      {/* Hero */}
      <section className="bg-[#111111] text-white py-16 sm:py-20 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center space-x-2 rounded-full bg-[#222222] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#F97316] mb-3">
            <MapPin className="h-3 w-3 text-[#F97316]" />
            <span>FACTORY ADDRESS • DHARAVI, MUMBAI</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
            CONTACT FAST NDS BAGS
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B] max-w-2xl">
            Reach out directly to our bag manufacturing desk in Dharavi, Mumbai for custom inquiries, fabric swatches, or bulk orders.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 sm:py-24 bg-[#FFF9F3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Details Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-neutral-800 bg-[#111111] text-white p-8 shadow-2xl space-y-6">
                <div>
                  <div className="flex items-center space-x-2 text-[10px] font-extrabold text-[#F97316] uppercase tracking-widest">
                    <Factory className="h-4 w-4" />
                    <span>DIRECT BAG MANUFACTURER</span>
                  </div>
                  <h2 className="font-heading text-2xl font-black text-white uppercase mt-1">
                    FAST NDS BAGS
                  </h2>
                  <p className="text-xs text-[#6B6B6B]">Dharavi, Mumbai • Maharashtra, India</p>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-neutral-300 border-t border-neutral-800 pt-5">
                  <div className="flex items-start">
                    <MapPin className="mr-3 h-5 w-5 text-[#F97316] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block mb-0.5 uppercase tracking-wider text-xs">Manufacturing Address:</strong>
                      1st Floor, unma/3-28 Sansar Hotel,<br />
                      90 Feet Rd, Gopinath Colony,<br />
                      Dharavi, Mumbai, Maharashtra 400017, India
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Phone className="mr-3 h-5 w-5 text-[#F97316] shrink-0" />
                    <div>
                      <strong className="text-white block mb-0.5 uppercase tracking-wider text-xs">Phone Number:</strong>
                      <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-bold text-white hover:text-[#F97316]">
                        +91 91362 91400
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <MessageSquare className="mr-3 h-5 w-5 text-[#10B981] shrink-0" />
                    <div>
                      <strong className="text-white block mb-0.5 uppercase tracking-wider text-xs">WhatsApp Direct:</strong>
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#10B981] hover:underline">
                        +91 91362 91400
                      </a>
                    </div>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="flex items-center justify-center rounded-xl bg-[#F97316] py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#ea580c] transition"
                  >
                    <Phone className="mr-2 h-4 w-4" /> CALL NOW
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center rounded-xl border border-neutral-800 bg-[#171717] py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#222222] transition"
                  >
                    <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" /> WHATSAPP
                  </a>
                </div>

                <div>
                  <Link
                    href="/request-a-quote"
                    className="flex items-center justify-center rounded-xl border border-neutral-800 bg-[#222222] py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#111111] transition w-full"
                  >
                    <FileText className="mr-2 h-4 w-4 text-[#F97316]" /> REQUEST A QUOTE →
                  </Link>
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="rounded-3xl border border-neutral-800 overflow-hidden shadow-2xl bg-neutral-900 h-[420px]">
                <iframe
                  title="Fast Nds Bags Location Map"
                  src={COMPANY_INFO.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#F5F1EB] border border-[#E8E1D5] p-5 text-xs">
                <div>
                  <span className="font-heading font-extrabold uppercase text-[#111111]">GET MAP DIRECTIONS:</span>
                  <p className="text-[#6B6B6B] text-xs">90 Feet Rd, Gopinath Colony, Dharavi, Mumbai</p>
                </div>
                <a
                  href={COMPANY_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center rounded-xl bg-[#111111] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#222222] shrink-0 ml-3 transition"
                >
                  <ExternalLink className="mr-1.5 h-3.5 w-3.5 text-[#F97316]" /> OPEN GOOGLE MAPS
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Quote Form */}
      <section className="py-16 sm:py-24 bg-[#F5F1EB] border-t border-[#E8E1D5]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <QuoteForm />
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
