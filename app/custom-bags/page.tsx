import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CustomBagBuilder from '@/components/CustomBagBuilder';
import QuoteForm from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';
import { COMPANY_INFO, CUSTOMIZATION_FIELDS } from '@/lib/company-data';
import { Sliders, CheckCircle2 } from 'lucide-react';

export const metadata = {
  title: 'Custom Bag Manufacturing | Fast Nds Bags - Dharavi Mumbai',
  description: 'Design and manufacture custom bags tailored to your specifications with Fast Nds Bags in Dharavi, Mumbai.',
};

export default function CustomBagsPage() {
  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#171717] flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      <JsonLd />
      <Header />

      {/* Hero Banner */}
      <section className="bg-[#111111] text-white py-16 sm:py-24 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 rounded-full bg-[#222222] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#F97316] border border-neutral-800">
              <Sliders className="h-3 w-3 text-[#F97316]" />
              <span>CUSTOM BAG MANUFACTURING</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
              NEED BAGS MADE TO YOUR REQUIREMENTS?
            </h1>

            <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed">
              Share your bag type, quantity, preferred material, size, design and other requirements. Our team in Dharavi, Mumbai can review your enquiry and discuss manufacturing possibilities.
            </p>
          </div>
        </div>
      </section>

      {/* Customization Possibilities */}
      <section className="py-16 bg-[#FFF9F3] border-b border-[#E8E1D5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F97316]">
              CUSTOMIZATION POSSIBILITIES
            </span>
            <h2 className="font-heading text-2xl font-black text-[#111111] uppercase tracking-tight mt-1">
              CUSTOMIZABLE BAG COMPONENTS & SPECS
            </h2>
            <p className="text-xs text-[#6B6B6B]">
              Specify any of the parameters below when submitting your bag manufacturing requirement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CUSTOMIZATION_FIELDS.map((field) => (
              <div
                key={field.name}
                className="rounded-2xl border border-[#E8E1D5] bg-[#F5F1EB] p-6 space-y-3"
              >
                <div className="font-heading text-xs font-black uppercase text-[#111111] flex items-center">
                  <CheckCircle2 className="mr-2 h-4 w-4 text-[#F97316]" />
                  {field.name}
                </div>
                <ul className="space-y-1.5 text-xs text-[#6B6B6B]">
                  {field.options.map((opt) => (
                    <li key={opt} className="flex items-center">
                      <span className="mr-2 text-[#F97316] font-bold">•</span> {opt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Custom Configurator */}
      <section className="py-20 bg-[#111111] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CustomBagBuilder />
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-[#F5F1EB]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <QuoteForm initialCategory="Custom Bags" />
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
