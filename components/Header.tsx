'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { COMPANY_INFO, BAG_CATEGORIES } from '@/lib/company-data';
import {
  Phone,
  MessageSquare,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  FileText
} from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset dropdown on path change
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileMenuOpen(false);
    setCategoriesDropdownOpen(false);
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Categories', href: '/categories', hasDropdown: true },
    { name: 'Manufacturing', href: '/manufacturing' },
    { name: 'Custom Bags', href: '/custom-bags' },
    { name: 'Contact', href: '/contact' },
  ];

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(COMPANY_INFO.defaultWhatsappMessage)}`;

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#FFF9F3]/95 backdrop-blur-md text-[#171717] border-b border-[#E8E1D5] transition-all duration-200">
        {/* Top Micro Information Bar */}
        <div className="border-b border-[#E8E1D5]/60 bg-[#F5F1EB] py-1.5 text-[11px] font-medium text-[#6B6B6B]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3">
              <span className="uppercase tracking-widest text-[#171717] font-semibold">
                BAGS MANUFACTURER • DHARAVI • MUMBAI
              </span>
            </div>

            <div className="flex items-center space-x-5">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center text-[#171717] transition hover:text-[#F97316] font-semibold"
              >
                <Phone className="mr-1.5 h-3 w-3 text-[#F97316]" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center text-[#171717] transition hover:text-[#F97316] font-semibold sm:flex"
              >
                <MessageSquare className="mr-1.5 h-3 w-3 text-[#10B981]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Minimalist Header Bar */}
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-200 sm:px-6 lg:px-8 ${isScrolled ? 'py-3' : 'py-4'}`}>
          {/* Brand Logo */}
          <Link href="/" className="group flex items-center space-x-3">
            <div className="flex flex-col">
              <span className="font-heading text-xl font-extrabold tracking-wider text-[#111111] uppercase sm:text-2xl transition group-hover:text-[#F97316]">
                FAST NDS BAGS
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B6B6B]">
                Factory • Dharavi Mumbai
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation Links */}
          <nav className="hidden items-center space-x-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setCategoriesDropdownOpen(true)}
                    onMouseLeave={() => setCategoriesDropdownOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                        isActive
                          ? 'text-[#F97316]'
                          : 'text-[#171717] hover:text-[#F97316]'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className={`ml-1 h-3.5 w-3.5 transition-transform ${categoriesDropdownOpen ? 'rotate-180 text-[#F97316]' : 'text-[#6B6B6B]'}`} />
                    </Link>

                    {/* Mega Category Dropdown Menu */}
                    {categoriesDropdownOpen && (
                      <div className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 rounded-2xl border border-[#E8E1D5] bg-[#FFF9F3] p-5 shadow-2xl animate-in fade-in slide-in-from-top-2">
                        <div className="mb-3 flex items-center justify-between border-b border-[#E8E1D5] pb-2">
                          <span className="text-[11px] font-extrabold tracking-widest text-[#F97316] uppercase">
                            BAG MANUFACTURING CATEGORIES
                          </span>
                          <Link
                            href="/categories"
                            className="text-xs font-bold text-[#111111] hover:text-[#F97316] flex items-center"
                          >
                            View All Categories <ArrowRight className="ml-1 h-3 w-3" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {BAG_CATEGORIES.map((cat, idx) => (
                            <Link
                              key={cat.id}
                              href={`/categories/${cat.slug}`}
                              className="group flex items-center rounded-xl p-2 transition hover:bg-[#F5F1EB]"
                            >
                              <span className="text-[10px] font-bold text-[#F97316] mr-2 w-4">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <div>
                                <div className="text-xs font-bold text-[#111111] group-hover:text-[#F97316]">
                                  {cat.name}
                                </div>
                                <div className="line-clamp-1 text-[11px] text-[#6B6B6B]">
                                  {cat.shortDesc}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    isActive ? 'text-[#F97316]' : 'text-[#171717] hover:text-[#F97316]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons Right */}
          <div className="hidden items-center space-x-3 lg:flex">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center rounded-lg border border-[#111111] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] transition hover:bg-[#111111] hover:text-white"
            >
              <MessageSquare className="mr-1.5 h-3.5 w-3.5 text-[#10B981]" />
              WhatsApp
            </a>

            <Link
              href="/request-a-quote"
              className="flex items-center rounded-lg bg-[#F97316] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#ea580c] active:scale-95"
            >
              <span>Request Quote →</span>
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center space-x-2 lg:hidden">
            <Link
              href="/request-a-quote"
              className="rounded-lg bg-[#F97316] px-3 py-1.5 text-xs font-bold text-white uppercase tracking-wider"
            >
              Quote
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg bg-[#F5F1EB] p-2 text-[#111111] hover:bg-[#E8E1D5] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-[85px] z-50 flex flex-col bg-[#FFF9F3] border-t border-[#E8E1D5] lg:hidden animate-in fade-in">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <nav className="space-y-2 border-b border-[#E8E1D5] pb-6">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block rounded-xl px-4 py-3 text-sm font-bold uppercase tracking-wider transition ${
                        isActive
                          ? 'bg-[#111111] text-white'
                          : 'text-[#171717] hover:bg-[#F5F1EB] hover:text-[#F97316]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              <div className="space-y-3">
                <Link
                  href="/request-a-quote"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl bg-[#F97316] py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white shadow-md"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Request a Quote
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-xl border border-[#111111] py-3.5 text-center text-xs font-bold uppercase tracking-wider text-[#111111]"
                >
                  <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" />
                  WhatsApp Direct Desk
                </a>
              </div>

              <div className="rounded-2xl bg-[#F5F1EB] p-4 text-xs text-[#6B6B6B] border border-[#E8E1D5]">
                <div className="font-bold text-[#111111] uppercase tracking-wider mb-1">Fast Nds Bags</div>
                <div>{COMPANY_INFO.address.fullAddress}</div>
                <div className="mt-2 font-bold text-[#F97316]">Phone: {COMPANY_INFO.phone}</div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Contact Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center border-t border-[#E8E1D5] bg-[#111111] p-2 lg:hidden shadow-2xl">
        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="flex flex-1 items-center justify-center py-2 text-center text-xs font-bold uppercase tracking-wider text-white border-r border-neutral-800"
        >
          <Phone className="mr-1.5 h-3.5 w-3.5 text-[#F97316]" /> CALL
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center py-2 text-center text-xs font-bold uppercase tracking-wider text-[#10B981] border-r border-neutral-800"
        >
          <MessageSquare className="mr-1.5 h-3.5 w-3.5 text-[#10B981]" /> WHATSAPP
        </a>
        <Link
          href="/request-a-quote"
          className="flex flex-1 items-center justify-center py-2 text-center text-xs font-bold uppercase tracking-wider text-[#F97316]"
        >
          <FileText className="mr-1.5 h-3.5 w-3.5 text-[#F97316]" /> QUOTE
        </Link>
      </div>
    </>
  );
}
