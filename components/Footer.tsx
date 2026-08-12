import React from 'react';
import Link from 'next/link';
import { COMPANY_INFO, BAG_CATEGORIES } from '@/lib/company-data';
import {
  MapPin,
  Phone,
  MessageSquare,
  ArrowRight
} from 'lucide-react';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(COMPANY_INFO.defaultWhatsappMessage)}`;

  return (
    <footer className="bg-[#111111] text-white border-t border-neutral-800 font-sans">
      {/* Top Large Headline CTA Banner */}
      <div className="border-b border-neutral-800 py-16 sm:py-20 bg-[#171717]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase mb-2 block">
              START PRODUCTION
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase">
              LET&apos;S MAKE YOUR NEXT BAG.
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#6B6B6B] max-w-2xl">
              Discuss your custom design, fabric requirements, or bulk quantity needs directly with our Dharavi, Mumbai workshop.
            </p>
          </div>

          <Link
            href="/request-a-quote"
            className="shrink-0 flex items-center justify-center rounded-xl bg-[#F97316] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-xl transition hover:bg-[#ea580c] active:scale-95"
          >
            <span>REQUEST A QUOTE →</span>
          </Link>
        </div>
      </div>

      {/* Main Footer Links & Company Details */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Info & Address (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-heading text-2xl font-black tracking-wider text-white uppercase">
                FAST NDS BAGS
              </span>
            </Link>

            <p className="text-xs text-[#6B6B6B] leading-relaxed max-w-md">
              Bags Manufacturer based in Dharavi, Mumbai, Maharashtra. Specializing in custom design, school backpacks, corporate laptop bags, jute carry bags, and commercial bulk production for businesses across India.
            </p>

            <div className="space-y-2.5 text-xs text-neutral-300 pt-2">
              <div className="flex items-start">
                <MapPin className="mr-2.5 h-4 w-4 shrink-0 text-[#F97316] mt-0.5" />
                <span>
                  1st Floor, unma/3-28 Sansar Hotel, 90 Feet Rd, Gopinath Colony, Dharavi, Mumbai, Maharashtra 400017, India
                </span>
              </div>

              <div className="flex items-center">
                <Phone className="mr-2.5 h-4 w-4 shrink-0 text-[#F97316]" />
                <span>
                  Phone:{' '}
                  <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-bold text-white hover:text-[#F97316]">
                    +91 91362 91400
                  </a>
                </span>
              </div>

              <div className="flex items-center">
                <MessageSquare className="mr-2.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>
                  WhatsApp:{' '}
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#10B981] hover:underline">
                    +91 91362 91400
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#F97316] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              {[
                { name: 'Home', href: '/' },
                { name: 'About', href: '/about' },
                { name: 'Categories', href: '/categories' },
                { name: 'Manufacturing', href: '/manufacturing' },
                { name: 'Custom Bags', href: '/custom-bags' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-white transition">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Categories (4 cols) */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#F97316] mb-4">
              Bag Categories
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-neutral-400">
              {BAG_CATEGORIES.slice(0, 10).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  className="hover:text-white transition line-clamp-1"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6B6B6B]">
          <div>
            © 2026 Fast Nds Bags. All Rights Reserved. Bags Manufacturer in Dharavi, Mumbai.
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/request-a-quote" className="hover:text-white">Request Quote</Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-white">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
