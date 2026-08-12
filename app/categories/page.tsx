'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CategoryCard from '@/components/CategoryCard';
import JsonLd from '@/components/JsonLd';
import { BAG_CATEGORIES } from '@/lib/company-data';
import { Search, Layers } from 'lucide-react';

export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const categoriesFiltered = BAG_CATEGORIES.filter((cat) => {
    const matchesSearch =
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.shortDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.materials.some((m) => m.toLowerCase().includes(searchTerm.toLowerCase()));

    if (activeFilter === 'all') return matchesSearch;
    if (activeFilter === 'school') return matchesSearch && (cat.id.includes('school') || cat.id.includes('college'));
    if (activeFilter === 'office') return matchesSearch && (cat.id.includes('laptop') || cat.id.includes('custom'));
    if (activeFilter === 'eco') return matchesSearch && (cat.id.includes('tote') || cat.id.includes('jute') || cat.id.includes('shopping'));
    if (activeFilter === 'travel') return matchesSearch && (cat.id.includes('duffle') || cat.id.includes('travel') || cat.id.includes('gym') || cat.id.includes('sling'));

    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#171717] flex flex-col font-sans selection:bg-[#F97316] selection:text-white">
      <JsonLd />
      <Header />

      {/* Hero Header */}
      <section className="bg-[#111111] text-white py-16 sm:py-20 border-b border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center space-x-2 rounded-full bg-[#222222] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#F97316] mb-3">
            <Layers className="h-3 w-3 text-[#F97316]" />
            <span>MANUFACTURING CATALOG</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
            BAG MANUFACTURING CATEGORIES
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B] max-w-2xl">
            Explore our complete range of bag styles manufactured for schools, corporate organizations, retail stores, and custom bulk inquiries from Dharavi, Mumbai.
          </p>

          {/* Search & Filter Bar */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-3xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 h-4 w-4 text-[#6B6B6B]" />
              <input
                type="text"
                placeholder="Search categories (e.g., Canvas, School, Laptop)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-neutral-800 bg-[#171717] py-3 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-[#6B6B6B] focus:border-[#F97316] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {[
                { id: 'all', label: 'All (12)' },
                { id: 'school', label: 'School/College' },
                { id: 'office', label: 'Corporate' },
                { id: 'eco', label: 'Eco/Totes' },
                { id: 'travel', label: 'Travel/Gym' },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition ${
                    activeFilter === filter.id
                      ? 'bg-[#F97316] text-white'
                      : 'bg-[#171717] border border-neutral-800 text-[#6B6B6B] hover:bg-[#222222] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 sm:py-24 bg-[#FFF9F3] flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {categoriesFiltered.length === 0 ? (
            <div className="rounded-3xl border border-[#E8E1D5] bg-[#F5F1EB] p-12 text-center max-w-md mx-auto my-12">
              <Layers className="mx-auto h-12 w-12 text-[#6B6B6B] mb-3" />
              <h3 className="font-heading text-lg font-bold uppercase text-[#111111]">No matching categories found</h3>
              <p className="mt-1 text-xs text-[#6B6B6B]">
                Try searching for another keyword or reset filters.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setActiveFilter('all');
                }}
                className="mt-4 rounded-xl bg-[#F97316] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categoriesFiltered.map((category, idx) => (
                <CategoryCard key={category.id} category={category} index={idx + 1} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
