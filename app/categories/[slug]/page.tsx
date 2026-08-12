'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import ProductCard from '@/components/ProductCard';
import QuoteForm from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';
import { BAG_CATEGORIES, COMPANY_INFO, ProductItem } from '@/lib/company-data';
import {
  FileText,
  MessageSquare,
  CheckCircle2,
  ArrowLeft,
  Ruler,
  Layers,
  Package,
  X
} from 'lucide-react';

export default function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const category = BAG_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const [selectedProductForModal, setSelectedProductForModal] = useState<ProductItem | null>(null);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
    `Hello Fast Nds Bags, I am interested in ordering bulk quantities for ${category.name}. Please discuss options and quote.`
  )}`;

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#171717] flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      <JsonLd />
      <Header />

      {/* Breadcrumb Navigation Bar */}
      <div className="bg-[#111111] border-b border-neutral-800 text-xs py-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center space-x-2 text-[#6B6B6B]">
          <Link href="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-white">Categories</Link>
          <span>/</span>
          <span className="text-[#F97316] font-bold uppercase">{category.name}</span>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#111111] text-white py-16 sm:py-24 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Link
                href="/categories"
                className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#F97316] hover:underline"
              >
                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Back to All Categories
              </Link>

              <div className="inline-block rounded-full bg-[#222222] px-3.5 py-1 text-[10px] font-extrabold text-[#F97316] border border-neutral-800 uppercase tracking-widest">
                {category.badge || 'BULK BAG MANUFACTURING'}
              </div>

              <h1 className="font-heading text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
                {category.name} MANUFACTURER
              </h1>

              <p className="text-xs sm:text-sm text-[#6B6B6B] leading-relaxed max-w-2xl">
                {category.fullDesc}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/request-a-quote?category=${encodeURIComponent(category.name)}`}
                  className="flex items-center justify-center rounded-xl bg-[#F97316] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg hover:bg-[#ea580c] transition"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  REQUEST QUOTE FOR {category.name} →
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-xl border border-neutral-800 bg-[#171717] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#222222] transition"
                >
                  <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" />
                  WHATSAPP QUERY
                </a>
              </div>
            </div>

            {/* Category Hero Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900">
                <img
                  src={category.heroImage}
                  alt={`${category.name} Manufacturer Mumbai`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#111111]/90 p-3 backdrop-blur-md border border-neutral-800 text-xs text-[#6B6B6B]">
                  <span className="font-bold text-white">Direct Dharavi Workshop:</span> Custom dimensions, logo screen printing, embroidery & zipper selections available.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications & Material Grid */}
      <section className="py-16 bg-[#FFF9F3] border-b border-[#E8E1D5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Applications */}
            <div className="rounded-2xl border border-[#E8E1D5] bg-[#F5F1EB] p-6">
              <h3 className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#111111] mb-4 flex items-center">
                <Package className="mr-2 h-4 w-4 text-[#F97316]" /> Suitable Applications
              </h3>
              <ul className="space-y-2.5 text-xs text-[#171717]">
                {category.applications.map((app) => (
                  <li key={app} className="flex items-start">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Available Fabrics */}
            <div className="rounded-2xl border border-[#E8E1D5] bg-[#F5F1EB] p-6">
              <h3 className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#111111] mb-4 flex items-center">
                <Layers className="mr-2 h-4 w-4 text-[#F97316]" /> Available Fabrics
              </h3>
              <ul className="space-y-2.5 text-xs text-[#171717]">
                {category.materials.map((mat) => (
                  <li key={mat} className="flex items-start">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customization Options */}
            <div className="rounded-2xl border border-[#E8E1D5] bg-[#F5F1EB] p-6">
              <h3 className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#111111] mb-4 flex items-center">
                <Ruler className="mr-2 h-4 w-4 text-[#F97316]" /> Customization Options
              </h3>
              <ul className="space-y-2.5 text-xs text-[#171717]">
                {category.customizationOptions.map((opt) => (
                  <li key={opt} className="flex items-start">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-[#F5F1EB]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F97316]">
              SAMPLE MODELS
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-[#111111] uppercase tracking-tight mt-1">
              {category.name} SAMPLE MODELS
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#6B6B6B]">
              Sample designs manufactured in our Dharavi facility. All models can be customized for your bulk order.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {category.products.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                categoryName={category.name}
                onEnquire={(p) => setSelectedProductForModal(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-20 bg-[#FFF9F3] border-t border-[#E8E1D5]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <QuoteForm initialCategory={category.name} />
        </div>
      </section>

      {/* Modal Popup */}
      {selectedProductForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl border border-[#E8E1D5] bg-[#FFF9F3] p-6 shadow-2xl space-y-4">
            <button
              onClick={() => setSelectedProductForModal(null)}
              className="absolute right-4 top-4 rounded-full bg-[#111111] p-2 text-white hover:bg-[#222222]"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#F97316]">
              MODEL ENQUIRY
            </div>
            <h3 className="font-heading text-xl font-black text-[#111111] uppercase">
              {selectedProductForModal.name}
            </h3>
            <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-neutral-900">
              <img
                src={selectedProductForModal.image}
                alt={selectedProductForModal.name}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-xs text-[#6B6B6B]">
              {selectedProductForModal.shortDesc}
            </p>
            <div className="flex gap-3 pt-2">
              <Link
                href={`/request-a-quote?category=${encodeURIComponent(category.name)}&product=${encodeURIComponent(selectedProductForModal.name)}`}
                onClick={() => setSelectedProductForModal(null)}
                className="flex-1 rounded-xl bg-[#F97316] py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white hover:bg-[#ea580c]"
              >
                PROCEED TO QUOTE FORM →
              </Link>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                  `Hello Fast Nds Bags, I am interested in bulk manufacturing of: ${selectedProductForModal.name} (${category.name}). Please share options.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl border border-[#111111] bg-[#111111] py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white hover:bg-[#222222]"
              >
                CHAT ON WHATSAPP
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
