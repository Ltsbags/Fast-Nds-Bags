import React from 'react';
import Link from 'next/link';
import { ProductItem } from '@/lib/company-data';
import { Check, FileText, MessageSquare } from 'lucide-react';

interface ProductCardProps {
  product: ProductItem;
  categoryName: string;
  onEnquire?: (product: ProductItem) => void;
}

export default function ProductCard({ product, categoryName, onEnquire }: ProductCardProps) {
  const whatsappUrl = `https://wa.me/919136291400?text=${encodeURIComponent(
    `Hello Fast Nds Bags, I am interested in ordering bulk quantities of: ${product.name} (${categoryName}). Please share details.`
  )}`;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E8E1D5] bg-[#FFF9F3] transition-all duration-300 hover:border-[#F97316] hover:shadow-xl group">
      {/* Product Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F1EB]">
        {/*
          IMAGE PLACEHOLDER SYSTEM:
          Replace src below with actual product photo
        */}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute right-3 top-3 z-10">
          <span className="rounded-md bg-[#111111]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F97316] backdrop-blur-sm border border-neutral-800">
            Min: {product.specs.recommendedQty}
          </span>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="text-[10px] font-extrabold tracking-widest text-[#F97316] uppercase">
            {categoryName}
          </span>
          <h4 className="font-heading text-lg font-bold text-[#111111] mt-1 group-hover:text-[#F97316] transition">
            {product.name}
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-[#6B6B6B] line-clamp-2">
            {product.shortDesc}
          </p>

          {/* Specs Summary Table */}
          <div className="mt-4 rounded-xl bg-[#F5F1EB] p-3 text-xs text-[#171717] space-y-1.5 border border-[#E8E1D5]">
            <div className="flex justify-between">
              <span className="text-[#6B6B6B]">Material:</span>
              <span className="font-semibold">{product.specs.material}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B6B6B]">Compartments:</span>
              <span className="font-semibold">{product.specs.compartments}</span>
            </div>
            {product.specs.capacity && (
              <div className="flex justify-between">
                <span className="text-[#6B6B6B]">Capacity:</span>
                <span className="font-semibold">{product.specs.capacity}</span>
              </div>
            )}
          </div>

          {/* Features Checklist */}
          <div className="mt-4 space-y-1.5">
            {product.features.map((feat) => (
              <div key={feat} className="flex items-center text-xs text-[#171717]">
                <Check className="mr-2 h-3.5 w-3.5 text-[#10B981] shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action CTAs */}
        <div className="mt-6 pt-4 border-t border-[#E8E1D5] grid grid-cols-2 gap-2">
          {onEnquire ? (
            <button
              onClick={() => onEnquire(product)}
              className="flex items-center justify-center rounded-xl bg-[#F97316] py-2.5 px-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#ea580c] active:scale-95"
            >
              <FileText className="mr-1.5 h-3.5 w-3.5" />
              Enquire
            </button>
          ) : (
            <Link
              href={`/request-a-quote?category=${encodeURIComponent(categoryName)}&product=${encodeURIComponent(product.name)}`}
              className="flex items-center justify-center rounded-xl bg-[#F97316] py-2.5 px-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#ea580c] active:scale-95 text-center"
            >
              <FileText className="mr-1.5 h-3.5 w-3.5" />
              Enquire
            </Link>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-xl border border-[#111111] bg-[#111111] py-2.5 px-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#222222] active:scale-95"
          >
            <MessageSquare className="mr-1.5 h-3.5 w-3.5 text-[#10B981]" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
