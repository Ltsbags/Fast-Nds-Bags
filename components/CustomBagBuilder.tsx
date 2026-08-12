'use client';

import React, { useState } from 'react';
import { COMPANY_INFO } from '@/lib/company-data';
import {
  Sliders,
  Check,
  MessageSquare,
  Sparkles,
  Info
} from 'lucide-react';
import Link from 'next/link';

export default function CustomBagBuilder() {
  const [selectedCategory, setSelectedCategory] = useState('Backpacks & College Bags');
  const [selectedMaterial, setSelectedMaterial] = useState('Heavy Duty Polyester (600D / 1000D)');
  const [selectedBranding, setSelectedBranding] = useState('High Density Embroidery');
  const [selectedCompartments, setSelectedCompartments] = useState('Double Compartment + Tech Sleeve');
  const [selectedZipper, setSelectedZipper] = useState('Standard Heavy-Duty Zippers');
  const [selectedQuantity, setSelectedQuantity] = useState('100 - 500 units');
  const [customColor, setCustomColor] = useState('Navy Blue / Black Combo');

  const getCustomSpecText = () => {
    return `*CUSTOM BAG MANUFACTURING SPECIFICATION*
----------------------------------------
*Category:* ${selectedCategory}
*Material:* ${selectedMaterial}
*Branding:* ${selectedBranding}
*Compartments:* ${selectedCompartments}
*Zipper Type:* ${selectedZipper}
*Color Scheme:* ${customColor}
*Target Quantity:* ${selectedQuantity}
----------------------------------------
*Manufacturer:* Fast Nds Bags (Dharavi, Mumbai)`;
  };

  const whatsappConfigUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(getCustomSpecText())}`;

  return (
    <div className="rounded-3xl border border-neutral-800 bg-[#111111] p-6 text-white shadow-2xl sm:p-10">
      <div className="mb-8 border-b border-neutral-800 pb-6">
        <div className="inline-flex items-center space-x-2 rounded-full bg-[#222222] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#F97316] border border-neutral-800 mb-3">
          <Sliders className="h-3.5 w-3.5" />
          <span>Interactive Custom Configurator</span>
        </div>
        <h3 className="font-heading text-2xl font-black text-white uppercase sm:text-3xl">
          TAILOR-MADE CUSTOM BAG CONFIGURATOR
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B] max-w-2xl">
          Select components to generate a preliminary production specification sheet for our Dharavi, Mumbai factory team.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Options (Spans 2 cols) */}
        <div className="space-y-6 lg:col-span-2">
          {/* Step 1: Base Type */}
          <div>
            <label className="block text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2">
              1. Select Base Bag Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                'School Bags',
                'Backpacks & College Bags',
                'Laptop Bags',
                'Tote Bags',
                'Jute Bags',
                'Duffle & Travel Bags',
                'Sling Bags',
                'Gym Bags',
                'Custom Utility Bags'
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl border p-3 text-left text-xs font-bold uppercase tracking-wider transition ${
                    selectedCategory === cat
                      ? 'border-[#F97316] bg-[#222222] text-[#F97316]'
                      : 'border-neutral-800 bg-[#171717] text-neutral-300 hover:border-neutral-700 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="line-clamp-1">{cat}</span>
                    {selectedCategory === cat && <Check className="h-3.5 w-3.5 text-[#F97316] shrink-0 ml-1" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Outer Fabric */}
          <div>
            <label className="block text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2">
              2. Outer Fabric Material
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Heavy Duty Polyester (600D / 1000D)',
                'Waterproof Nylon Ripstop',
                '100% Heavy Cotton Canvas',
                'Natural Laminated Hessian Jute',
                'PU Synthetic Leather',
                'Non-woven Laminated Blend'
              ].map((mat) => (
                <button
                  key={mat}
                  type="button"
                  onClick={() => setSelectedMaterial(mat)}
                  className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
                    selectedMaterial === mat
                      ? 'border-[#F97316] bg-[#222222] text-[#F97316]'
                      : 'border-neutral-800 bg-[#171717] text-neutral-300 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="line-clamp-1">{mat}</span>
                    {selectedMaterial === mat && <Check className="h-3.5 w-3.5 text-[#F97316] shrink-0 ml-1" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Logo Branding */}
          <div>
            <label className="block text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2">
              3. Branding Method
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                'Screen Printing',
                'High Density Embroidery',
                'Rubber / Silicone Badge',
                'Embossed Metal Plate',
                'Sublimation Print',
                'Plain (No Logo)'
              ].map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBranding(brand)}
                  className={`rounded-xl border p-2.5 text-left text-xs font-semibold transition ${
                    selectedBranding === brand
                      ? 'border-[#F97316] bg-[#222222] text-[#F97316]'
                      : 'border-neutral-800 bg-[#171717] text-neutral-300 hover:border-neutral-700'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Quantity & Colors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2">
                4. Quantity
              </label>
              <select
                value={selectedQuantity}
                onChange={(e) => setSelectedQuantity(e.target.value)}
                className="w-full rounded-xl border border-neutral-800 bg-[#171717] p-3 text-xs text-neutral-200 focus:border-[#F97316] focus:outline-none"
              >
                <option value="50 - 100 units">50 - 100 units</option>
                <option value="100 - 500 units">100 - 500 units</option>
                <option value="500 - 1,000 units">500 - 1,000 units</option>
                <option value="1,000 - 5,000 units">1,000 - 5,000 units</option>
                <option value="5,000+ units">5,000+ units (Large Bulk)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2">
                5. Color Combo
              </label>
              <input
                type="text"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
                placeholder="Navy Blue / Black Combo"
                className="w-full rounded-xl border border-neutral-800 bg-[#171717] p-3 text-xs text-neutral-200 focus:border-[#F97316] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Spec Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#171717] p-6 shadow-xl">
          <div>
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#F97316] flex items-center">
                <Sparkles className="mr-1.5 h-4 w-4" />
                Live Spec Sheet
              </span>
              <span className="rounded bg-[#222222] px-2 py-0.5 text-[10px] text-neutral-400 font-mono">
                Factory Spec
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between border-b border-neutral-800 pb-1.5">
                <span className="text-[#6B6B6B]">Category:</span>
                <span className="font-bold text-white text-right">{selectedCategory}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-800 pb-1.5">
                <span className="text-[#6B6B6B]">Fabric:</span>
                <span className="font-semibold text-neutral-300 text-right">{selectedMaterial}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-800 pb-1.5">
                <span className="text-[#6B6B6B]">Branding:</span>
                <span className="font-semibold text-neutral-300 text-right">{selectedBranding}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-800 pb-1.5">
                <span className="text-[#6B6B6B]">Quantity:</span>
                <span className="font-bold text-[#F97316] text-right">{selectedQuantity}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-800 pb-1.5">
                <span className="text-[#6B6B6B]">Colors:</span>
                <span className="font-semibold text-white text-right">{customColor}</span>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-[#222222] p-3 text-[11px] text-neutral-400 border border-neutral-800 flex items-start space-x-2">
              <Info className="h-4 w-4 text-[#F97316] shrink-0 mt-0.5" />
              <span>
                Our Dharavi workshop will review fabric availability and sample lead times for your specification.
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <a
              href={whatsappConfigUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-xl bg-[#F97316] py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition hover:bg-[#ea580c]"
            >
              <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" />
              Discuss Spec on WhatsApp
            </a>

            <Link
              href={`/request-a-quote?category=${encodeURIComponent(selectedCategory)}`}
              className="flex w-full items-center justify-center rounded-xl border border-neutral-800 bg-[#111111] py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#222222]"
            >
              Request Quote →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
