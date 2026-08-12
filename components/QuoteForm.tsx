'use client';

import React, { useState } from 'react';
import { COMPANY_INFO, BAG_CATEGORIES } from '@/lib/company-data';
import {
  Send,
  MessageSquare,
  CheckCircle2,
  Upload,
  X,
  Phone,
  Printer,
  Sparkles,
  Building2,
  User,
  Mail,
  MapPin,
  Layers,
  Package,
  Ruler
} from 'lucide-react';

interface QuoteFormProps {
  initialCategory?: string;
  initialProduct?: string;
  compact?: boolean;
}

export default function QuoteForm({ initialCategory = '', initialProduct = '', compact = false }: QuoteFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    bagCategory: initialCategory || 'School Bags',
    estimatedQuantity: '100 - 500 units',
    preferredMaterial: 'Heavy Duty Polyester (600D)',
    requiredSize: 'Standard Bag Size',
    brandingRequired: 'Screen Printing (Logo)',
    deliveryLocation: 'Mumbai, Maharashtra',
    additionalRequirements: initialProduct ? `Interested in bulk production of model: ${initialProduct}` : '',
  });

  const [referenceFile, setReferenceFile] = useState<{ name: string; url: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedQuoteId, setSubmittedQuoteId] = useState<string | null>(null);

  // Sync props when changed
  const [prevCat, setPrevCat] = useState(initialCategory);
  const [prevProd, setPrevProd] = useState(initialProduct);

  if (prevCat !== initialCategory || prevProd !== initialProduct) {
    setPrevCat(initialCategory);
    setPrevProd(initialProduct);
    if (initialCategory) {
      setFormData((prev) => ({ ...prev, bagCategory: initialCategory }));
    }
    if (initialProduct) {
      setFormData((prev) => ({
        ...prev,
        additionalRequirements: `Interested in bulk production of model: ${initialProduct}`
      }));
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const fakeUrl = URL.createObjectURL(file);
      setReferenceFile({ name: file.name, url: fakeUrl });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const randomCode = `FNB-${Math.floor(10000 + Math.random() * 90000)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedQuoteId(randomCode);
    }, 600);
  };

  const getFormattedWhatsappText = () => {
    return `*NEW MANUFACTURING QUOTE REQUEST*
*Ref Code:* ${submittedQuoteId}
----------------------------------------
*Name:* ${formData.fullName}
*Company:* ${formData.companyName || 'N/A'}
*Phone:* ${formData.phone}
*Email:* ${formData.email || 'N/A'}
----------------------------------------
*Category:* ${formData.bagCategory}
*Quantity:* ${formData.estimatedQuantity}
*Material:* ${formData.preferredMaterial}
*Size Spec:* ${formData.requiredSize}
*Branding:* ${formData.brandingRequired}
*Location:* ${formData.deliveryLocation}
----------------------------------------
*Additional Specs:* ${formData.additionalRequirements || 'None'}
${referenceFile ? `*Reference Image:* Attached (${referenceFile.name})` : ''}

*Source:* Website Quote Form (Fast Nds Bags)`;
  };

  const whatsappQuoteUrl = submittedQuoteId
    ? `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(getFormattedWhatsappText())}`
    : '#';

  if (submittedQuoteId) {
    return (
      <div className="rounded-3xl border border-[#E8E1D5] bg-[#FFF9F3] p-8 sm:p-12 no-print shadow-xl">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/10 text-[#10B981]">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <span className="mt-4 inline-block rounded-full bg-[#111111] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#F97316]">
            Ref ID: {submittedQuoteId}
          </span>
          <h3 className="font-heading mt-3 text-2xl font-black uppercase text-[#111111] sm:text-3xl">
            Enquiry Received
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B] max-w-xl mx-auto">
            Thank you, <strong className="text-[#111111]">{formData.fullName}</strong>. Our Dharavi workshop team will review your specifications and contact you shortly.
          </p>
        </div>

        {/* Ticket summary */}
        <div className="mt-8 rounded-2xl border border-[#E8E1D5] bg-[#F5F1EB] p-6 text-xs text-[#171717] space-y-3">
          <div className="font-bold text-[#111111] text-sm border-b border-[#E8E1D5] pb-2 flex justify-between items-center uppercase tracking-wider">
            <span>Enquiry Specs Summary</span>
            <span className="text-xs font-mono text-[#F97316]">{submittedQuoteId}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <div><strong className="text-[#111111]">Name:</strong> {formData.fullName}</div>
            <div><strong className="text-[#111111]">Company:</strong> {formData.companyName || 'Not specified'}</div>
            <div><strong className="text-[#111111]">Phone:</strong> {formData.phone}</div>
            <div><strong className="text-[#111111]">Category:</strong> {formData.bagCategory}</div>
            <div><strong className="text-[#111111]">Quantity:</strong> {formData.estimatedQuantity}</div>
            <div><strong className="text-[#111111]">Material:</strong> {formData.preferredMaterial}</div>
            <div><strong className="text-[#111111]">Branding:</strong> {formData.brandingRequired}</div>
            <div><strong className="text-[#111111]">Delivery:</strong> {formData.deliveryLocation}</div>
          </div>
          {formData.additionalRequirements && (
            <div className="pt-2 border-t border-[#E8E1D5] text-[#6B6B6B]">
              <strong className="text-[#111111]">Notes:</strong> {formData.additionalRequirements}
            </div>
          )}
        </div>

        {/* Action CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappQuoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center rounded-xl bg-[#111111] py-4 px-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#222222]"
          >
            <MessageSquare className="mr-2 h-4 w-4 text-[#10B981]" />
            Send Spec Sheet via WhatsApp
          </a>

          <button
            onClick={() => window.print()}
            className="flex items-center justify-center rounded-xl border border-[#111111] bg-transparent py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#111111] transition hover:bg-[#111111] hover:text-white"
          >
            <Printer className="mr-2 h-4 w-4" />
            Print Spec Sheet
          </button>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setSubmittedQuoteId(null);
              setFormData({
                fullName: '',
                companyName: '',
                phone: '',
                email: '',
                bagCategory: 'School Bags',
                estimatedQuantity: '100 - 500 units',
                preferredMaterial: 'Heavy Duty Polyester (600D)',
                requiredSize: 'Standard Bag Size',
                brandingRequired: 'Screen Printing (Logo)',
                deliveryLocation: 'Mumbai, Maharashtra',
                additionalRequirements: '',
              });
              setReferenceFile(null);
            }}
            className="text-xs font-bold text-[#F97316] uppercase tracking-wider hover:underline"
          >
            Submit Another Enquiry →
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-3xl border border-[#E8E1D5] bg-[#FFF9F3] ${
        compact ? 'p-6' : 'p-8 sm:p-12 shadow-xl'
      }`}
    >
      <div className="mb-8">
        <span className="inline-block rounded-full bg-[#111111] px-3.5 py-1 text-[10px] font-extrabold text-[#F97316] uppercase tracking-widest mb-3">
          DIRECT FACTORY ENQUIRY
        </span>
        <h3 className="font-heading text-2xl font-black uppercase text-[#111111] sm:text-3xl">
          REQUEST MANUFACTURING QUOTE
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#6B6B6B]">
          Fill in your bag requirements. Our Dharavi production desk will reply with competitive pricing and sample options.
        </p>
      </div>

      <div className="space-y-5 text-xs sm:text-sm">
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
              Full Name <span className="text-[#F97316]">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6B6B6B]" />
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Rahul Sharma"
                className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] py-3 pl-10 pr-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
              Company / Brand
            </label>
            <div className="relative">
              <Building2 className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6B6B6B]" />
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="ABC Enterprise / Brand Name"
                className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] py-3 pl-10 pr-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
              Phone / WhatsApp <span className="text-[#F97316]">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6B6B6B]" />
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 91362 91400"
                className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] py-3 pl-10 pr-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6B6B6B]" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="contact@company.com"
                className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] py-3 pl-10 pr-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
              Bag Category <span className="text-[#F97316]">*</span>
            </label>
            <div className="relative">
              <Layers className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6B6B6B] pointer-events-none" />
              <select
                name="bagCategory"
                value={formData.bagCategory}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] py-3 pl-10 pr-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none appearance-none"
              >
                {BAG_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
              Quantity Range <span className="text-[#F97316]">*</span>
            </label>
            <div className="relative">
              <Package className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6B6B6B] pointer-events-none" />
              <select
                name="estimatedQuantity"
                value={formData.estimatedQuantity}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] py-3 pl-10 pr-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none appearance-none"
              >
                <option value="50 - 100 units">50 - 100 units</option>
                <option value="100 - 500 units">100 - 500 units</option>
                <option value="500 - 1,000 units">500 - 1,000 units</option>
                <option value="1,000 - 5,000 units">1,000 - 5,000 units</option>
                <option value="5,000+ units">5,000+ units (Large Bulk)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Row 4 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
              Preferred Material
            </label>
            <select
              name="preferredMaterial"
              value={formData.preferredMaterial}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] py-3 px-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none"
            >
              <option value="Heavy Duty Polyester (600D)">Heavy Duty Polyester (600D)</option>
              <option value="Waterproof Nylon">Waterproof Nylon</option>
              <option value="100% Cotton Canvas">100% Cotton Canvas</option>
              <option value="Natural Hessian Jute">Natural Hessian Jute</option>
              <option value="PU Synthetic Leather">PU Synthetic Leather</option>
              <option value="Non-Woven Laminated">Non-Woven Laminated</option>
              <option value="Suggest Material as per budget">Suggest Material as per budget</option>
            </select>
          </div>

          <div>
            <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
              Logo Branding Method
            </label>
            <select
              name="brandingRequired"
              value={formData.brandingRequired}
              onChange={handleChange}
              className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] py-3 px-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none"
            >
              <option value="Screen Printing (Logo)">Screen Printing (Logo)</option>
              <option value="High Density Embroidery">High Density Embroidery</option>
              <option value="Rubber / Silicone Badge">Rubber / Silicone Badge</option>
              <option value="Embossed Metal Plate">Embossed Metal Plate</option>
              <option value="Sublimation Full Color">Sublimation Full Color</option>
              <option value="Plain / No Logo">Plain / No Logo</option>
            </select>
          </div>
        </div>

        {/* Additional Specs */}
        <div>
          <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
            Dimensions & Special Instructions
          </label>
          <textarea
            name="additionalRequirements"
            rows={3}
            value={formData.additionalRequirements}
            onChange={handleChange}
            placeholder="Specify dimension preferences, pocket requirements, zipper type, target budget or timeline..."
            className="w-full rounded-xl border border-[#E8E1D5] bg-[#F5F1EB] p-4 text-[#111111] focus:border-[#F97316] focus:bg-white focus:outline-none"
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block font-bold uppercase tracking-wider text-xs text-[#111111] mb-1.5">
            Attach Tech Pack / Reference Image
          </label>
          {referenceFile ? (
            <div className="flex items-center justify-between rounded-xl border border-[#10B981] bg-[#10B981]/10 p-3 text-[#111111]">
              <div className="flex items-center space-x-2 truncate">
                <Upload className="h-4 w-4 text-[#10B981] shrink-0" />
                <span className="truncate text-xs font-bold">{referenceFile.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setReferenceFile(null)}
                className="rounded-full p-1 hover:bg-[#10B981]/20 text-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-[#E8E1D5] bg-[#F5F1EB] p-5 text-center transition hover:border-[#F97316]">
              <div className="space-y-1">
                <Upload className="mx-auto h-5 w-5 text-[#6B6B6B]" />
                <div className="text-xs font-bold text-[#111111]">
                  Click to upload sketch or reference image
                </div>
                <div className="text-[10px] text-[#6B6B6B]">PNG, JPG, PDF up to 10MB</div>
              </div>
              <input type="file" onChange={handleFileUpload} accept="image/*,.pdf" className="hidden" />
            </label>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center rounded-2xl bg-[#F97316] py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition hover:bg-[#ea580c] active:scale-98 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>PROCESSING ENQUIRY...</span>
            ) : (
              <span className="flex items-center">
                <Send className="mr-2 h-4 w-4" />
                SUBMIT QUOTE REQUEST →
              </span>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
