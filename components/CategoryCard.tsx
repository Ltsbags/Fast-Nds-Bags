import React from 'react';
import Link from 'next/link';
import { BagCategory } from '@/lib/company-data';
import { ArrowUpRight } from 'lucide-react';

interface CategoryCardProps {
  category: BagCategory;
  index?: number;
}

export default function CategoryCard({ category, index = 1 }: CategoryCardProps) {
  const indexFormatted = String(index).padStart(2, '0');

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#111111] text-white border border-neutral-800 transition-all duration-300 hover:border-[#F97316] hover:shadow-2xl"
    >
      {/* Category Image Wrapper with Zoom & Gradient */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
        {/*
          IMAGE PLACEHOLDER SYSTEM:
          Replace src below with actual company product photo:
          e.g. /images/categories/${category.slug}.webp
        */}
        <img
          src={category.heroImage}
          alt={`${category.name} Manufacturer Mumbai`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:opacity-90"
          loading="lazy"
        />

        {/* Overlay Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent transition-opacity duration-300 opacity-80 group-hover:opacity-90" />

        {/* Index Number Badge */}
        <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
          <span className="font-heading text-xs font-black tracking-widest text-[#F97316] bg-[#111111]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-neutral-800">
            {indexFormatted}
          </span>
        </div>

        {/* Hover Arrow Button Top Right */}
        <div className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#111111]/80 text-white backdrop-blur-md border border-neutral-800 transition-all duration-300 group-hover:bg-[#F97316] group-hover:text-white group-hover:scale-110">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Content Area */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 bg-[#111111] border-t border-neutral-800/80">
        <div>
          <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-[#F97316]">
            {category.name}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#6B6B6B] line-clamp-2">
            {category.shortDesc}
          </p>
        </div>

        <div className="mt-4 pt-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-neutral-400 border-t border-neutral-900 group-hover:text-white">
          <span>Explore Models</span>
          <span className="text-[#F97316] font-mono">→</span>
        </div>
      </div>
    </Link>
  );
}
