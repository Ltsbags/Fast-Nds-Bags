export interface ProductItem {
  id: string;
  name: string;
  shortDesc: string;
  image: string;
  features: string[];
  specs: {
    material: string;
    compartments: string;
    capacity?: string;
    recommendedQty: string;
  };
}

export interface BagCategory {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  heroImage: string;
  badge?: string;
  applications: string[];
  materials: string[];
  customizationOptions: string[];
  products: ProductItem[];
}

export const COMPANY_INFO = {
  name: "FAST NDS BAGS",
  shortName: "Fast Nds Bags",
  category: "Bags Manufacturer",
  tagline: "Custom & Bulk Bag Manufacturing in Mumbai",
  subTagline: "Quality bag manufacturing for businesses, brands, schools & institutions from Dharavi, Mumbai.",
  address: {
    building: "1st Floor, unma/3-28 Sansar Hotel",
    street: "90 Feet Rd, Gopinath Colony",
    area: "Dharavi, Mumbai",
    state: "Maharashtra",
    pincode: "400017",
    country: "India",
    fullAddress: "1st Floor, unma/3-28 Sansar Hotel, 90 Feet Rd, Gopinath Colony, Dharavi, Mumbai, Maharashtra 400017, India"
  },
  phone: "+91 91362 91400",
  phoneRaw: "+919136291400",
  whatsappNumber: "+91 91362 91400",
  whatsappRaw: "919136291400",
  defaultWhatsappMessage: "Hello Fast Nds Bags, I am interested in your bag manufacturing services. I would like to discuss my requirement.",
  locationName: "Dharavi, Mumbai, Maharashtra, India",
  googleMapsUrl: "https://maps.google.com/?q=Sansar+Hotel,+90+Feet+Rd,+Gopinath+Colony,+Dharavi,+Mumbai,+Maharashtra+400017",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.439818804797!2d72.8532!3d19.0412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c92f15555555%3A0x123456789abcdef!2sDharavi%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const TRUST_HIGHLIGHTS = [
  {
    title: "Custom Manufacturing",
    description: "Designed around your exact material, size, and design requirements.",
    icon: "Ruler"
  },
  {
    title: "Bulk Orders",
    description: "Suitable for corporate, school, promotional, and commercial needs.",
    icon: "PackageCheck"
  },
  {
    title: "Multiple Bag Categories",
    description: "Wide spectrum from backpacks and laptop bags to eco jute & duffles.",
    icon: "Layers"
  },
  {
    title: "Mumbai Manufacturing",
    description: "Direct production based in Dharavi, Mumbai for direct enquiry.",
    icon: "MapPin"
  }
];

export const WHY_CHOOSE_US = [
  {
    title: "Manufacturing-Focused",
    description: "We focus on production quality, structural strength, and reliable bulk manufacturing built around your specifications.",
    icon: "Factory"
  },
  {
    title: "Customization Capabilities",
    description: "Bag designs, logo printing, zipper placement, pocket configurations, and fabrics can be developed to match client specs.",
    icon: "Sliders"
  },
  {
    title: "Multiple Applications",
    description: "Serving educational institutions, corporate gifting, retail brands, events, sports clubs, and travel requirements.",
    icon: "CheckCircle2"
  },
  {
    title: "Direct Manufacturer Enquiry",
    description: "Speak directly with the production team without intermediaries for clear communication on specs and timelines.",
    icon: "MessageSquarePhone"
  },
  {
    title: "Mumbai Location",
    description: "Located in Dharavi, Mumbai — a world-renowned hub for leather and textile craft with convenient transit access.",
    icon: "MapPin"
  }
];

export const MANUFACTURING_PROCESS = [
  {
    step: "01",
    title: "Requirement",
    desc: "Customer shares bag type, target quantity, preferred material, dimensions, and logo requirements.",
    checkpoint: "Requirement & Spec Gathering"
  },
  {
    step: "02",
    title: "Design & Specification",
    desc: "Requirements are reviewed, pattern cutting plan is drafted, and product specification is finalized.",
    checkpoint: "Pattern & Spec Finalization"
  },
  {
    step: "03",
    title: "Material & Production Prep",
    desc: "Fabrics, linings, zippers, webbings, and hardware materials are organized for cutting.",
    checkpoint: "Material Inspection"
  },
  {
    step: "04",
    title: "Manufacturing",
    desc: "Precision cutting, logo printing/embroidery, and heavy-duty stitching across specialized machines.",
    checkpoint: "Precision Stitching"
  },
  {
    step: "05",
    title: "Quality Check",
    desc: "Finished bags undergo seam stress testing, zipper smoothness checks, and loose thread trimming.",
    checkpoint: "Quality Assurance"
  },
  {
    step: "06",
    title: "Dispatch",
    desc: "Completed orders are systematically packed and prepared for local delivery or nationwide transport.",
    checkpoint: "Safe Packaging & Transit"
  }
];

export const BAG_CATEGORIES: BagCategory[] = [
  {
    id: "school-bags",
    slug: "school-bags",
    name: "School Bags",
    shortDesc: "Durable, ergonomic backpacks designed for school and educational requirements.",
    fullDesc: "Our school bags are manufactured with reinforced stitching, water-resistant outer fabrics, padded shoulder straps, and organized book compartments. Built to withstand daily student use with long-lasting zipper assemblies.",
    heroImage: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=80",
    badge: "Popular for Educational Institutions",
    applications: ["Primary & Secondary Schools", "Educational Coaching Centers", "Institutional Uniform Kits", "CSR Distribution Drives"],
    materials: ["Heavy Duty Polyester (600D / 1000D)", "Water-resistant Nylon", "Breathable Mesh Padding", "High Tensile Zippers"],
    customizationOptions: ["School Logo Printing / Rubber Badge", "Custom Color Combinations", "Water Bottle Pockets", "Reflective Safety Strips"],
    products: [
      {
        id: "sb-01",
        name: "Standard Institutional School Backpack",
        shortDesc: "Double-compartment bag with front organizer and dual mesh side pockets.",
        image: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80",
        features: ["2 Main Compartments", "Padded Back Support", "Reinforced Bottom Panel", "Heavy Duty Zip Pullers"],
        specs: { material: "600D Polyester", compartments: "2 Main + 1 Front", capacity: "22 Liters", recommendedQty: "50+ units" }
      },
      {
        id: "sb-02",
        name: "Ergonomic Junior School Bag",
        shortDesc: "Lightweight school bag designed with extra shoulder padding for younger students.",
        image: "https://images.unsplash.com/photo-1546938576-6e6a64f317cc?auto=format&fit=crop&w=800&q=80",
        features: ["Chest Harness Strap", "Name Tag Holder", "Water Repellent Fabric", "Vibrant Color Options"],
        specs: { material: "Polyester / Nylon Blend", compartments: "2 Compartments", capacity: "16 Liters", recommendedQty: "50+ units" }
      }
    ]
  },
  {
    id: "college-backpacks",
    slug: "college-backpacks",
    name: "College & Backpack Bags",
    shortDesc: "Practical, stylish, and high-capacity backpacks for students and daily commuting.",
    fullDesc: "Designed for high school, college students, and active commuters. Features modern silhouettes, multi-pocket organizers, earphone/charging cord pass-throughs, and heavy-duty wear-resistant fabrics.",
    heroImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
    badge: "High Capacity & Trendy",
    applications: ["College & University Students", "Coaching Institutes", "Youth Brand Promotions", "Daily Urban Commute"],
    materials: ["High-density Polyester", "PU Coated Canvas", "Ripstop Nylon", "YKK/Durable Zippers"],
    customizationOptions: ["Custom Brand Screen Printing", "Embroidery Patches", "Custom Inner Lining", "USB Port Integration"],
    products: [
      {
        id: "cb-01",
        name: "Multi-Pocket College Backpack",
        shortDesc: "3-compartment college backpack with internal sleeve and side utility straps.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        features: ["3 Large Compartments", "Internal Stationery Divider", "Breathable Air-Mesh Back", "Reinforced Top Handle"],
        specs: { material: "1000D Polyester", compartments: "3 Main + 2 Side", capacity: "30 Liters", recommendedQty: "50+ units" }
      },
      {
        id: "cb-02",
        name: "Urban Trendsetter Backpack",
        shortDesc: "Sleek matte finish backpack for youth brands and college merchandise.",
        image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80",
        features: ["Minimalist Front Panel", "Hidden Security Pocket", "Key Fob Hook", "Water Resistant Zipper Guards"],
        specs: { material: "Matte PU Canvas", compartments: "2 Main + 1 Secret", capacity: "26 Liters", recommendedQty: "50+ units" }
      }
    ]
  },
  {
    id: "laptop-bags",
    slug: "laptop-bags",
    name: "Laptop Bags",
    shortDesc: "Professional padded laptop backpacks and briefcases built for office & business.",
    fullDesc: "Engineered specifically for corporate professionals, tech companies, and business travel. Features high-density shock-absorbing foam sleeves (for 14” to 17” laptops), luggage trolley straps, and structured office organizers.",
    heroImage: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1000&q=80",
    badge: "Corporate & Executive Choice",
    applications: ["Corporate Welcome Kits", "IT & Tech Firms", "Executive Gifting", "Business Travel"],
    materials: ["Balistic Polyester", "Premium Synthetic Leather", "High-Density EVA Foam Sleeve", "Metal Hardware Fittings"],
    customizationOptions: ["Debossed / Embossed Metal Logo Plate", "Subtle Corporate Embroidery", "Custom Padded Laptop Divider", "Trolley Strap Integration"],
    products: [
      {
        id: "lb-01",
        name: "Executive Padded Laptop Backpack",
        shortDesc: "Structured 15.6 inch laptop backpack with dedicated tablet pouch and trolley sleeve.",
        image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80",
        features: ["360° Shock Cushion Sleeve", "Trolley Pass-Through Strap", "Quick-Access Top Pocket", "Ergonomic S-Curve Straps"],
        specs: { material: "Ballistic Polyester", compartments: "2 Main + Tech Pouch", capacity: "24 Liters", recommendedQty: "25+ units" }
      },
      {
        id: "lb-02",
        name: "Convertible Executive Briefcase Laptop Bag",
        shortDesc: "Dual-mode briefcase and shoulder bag with premium metal hardware for executives.",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
        features: ["Detachable Shoulder Strap", "Document Separator", "Metal Zip Pullers", "Water-resistant Outer Sheath"],
        specs: { material: "Premium PU / Twill Fabric", compartments: "Main Laptop + File Sleeve", capacity: "18 Liters", recommendedQty: "25+ units" }
      }
    ]
  },
  {
    id: "tote-bags",
    slug: "tote-bags",
    name: "Tote Bags",
    shortDesc: "Reusable, durable, and promotional canvas & cotton tote bags for brands and retail.",
    fullDesc: "Ideal for retail brands, exhibitions, promotional giveaways, and eco-friendly packaging. Available with heavy-duty stitched handles, gusset bottom options, custom edge stitching, and vibrant screen printing.",
    heroImage: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
    badge: "High Brand Exposure",
    applications: ["Retail Store Packaging", "Trade Show & Event Giveaways", "Fashion Brands", "Corporate Event Swag"],
    materials: ["100% Heavy Cotton Canvas", "Unbleached Natural Duck Fabric", "Laminated Non-woven", "Polyester Blend"],
    customizationOptions: ["Full Surface Screen Printing", "Zipper Top Closure", "Inner Mobile Pocket", "Longer Shoulder Handles"],
    products: [
      {
        id: "tb-01",
        name: "Heavy Cotton Canvas Zipper Tote",
        shortDesc: "Structured canvas tote bag with zip closure, bottom gusset, and interior phone pocket.",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
        features: ["Top Zipper Closure", "Reinforced Cross-Stitch Handles", "Bottom Gusset for Depth", "Eco-Friendly Fabric"],
        specs: { material: "350 GSM Cotton Canvas", compartments: "Main + Inner Zip Pocket", capacity: "15 Liters", recommendedQty: "100+ units" }
      },
      {
        id: "tb-02",
        name: "Promotional Shopping Tote",
        shortDesc: "Open-top lightweight tote bag designed for maximum print area during marketing events.",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
        features: ["Large Print Area", "Flat-folding Design", "Durable Shoulder Straps", "Cost-Effective Bulk Pricing"],
        specs: { material: "Natural Cotton / Non-Woven", compartments: "1 Open Compartment", capacity: "12 Liters", recommendedQty: "100+ units" }
      }
    ]
  },
  {
    id: "jute-bags",
    slug: "jute-bags",
    name: "Jute Bags",
    shortDesc: "Eco-conscious natural jute and hessian bags for eco-friendly branding and gifting.",
    fullDesc: "Manufactured using premium laminated golden jute fiber. Highly durable, 100% biodegradable, and stylishly tailored for return gifts, conference kits, grocery carry bags, and eco-promotions.",
    heroImage: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80",
    badge: "100% Sustainable & Eco-Friendly",
    applications: ["Wedding & Return Gifts", "Corporate Eco Conferences", "Grocery & Organic Stores", "Exhibition Packaging"],
    materials: ["Natural Laminated Jute", "Juco (Jute-Cotton Blend)", "Cotton Rope Handles", "Cane / Bamboo Handles"],
    customizationOptions: ["Azo-free Screen Printing", "Colored Side Gussets", "Clear PVC Window", "Snap Button / Velcro Closure"],
    products: [
      {
        id: "jb-01",
        name: "Executive Laminated Jute Conference Bag",
        shortDesc: "Premium jute bag with cotton webbed handles and internal waterproof lamination.",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
        features: ["Inner Lamination for Stiffness", "Padded Rope Handles", "Eco-Friendly Print Inks", "Structured Standing Base"],
        specs: { material: "Natural Hessian Jute", compartments: "Main Open / Button", capacity: "14 Liters", recommendedQty: "100+ units" }
      },
      {
        id: "jb-02",
        name: "Jute Jar & Bottle Packaging Tote",
        shortDesc: "Specialized jute tote bag with internal padded dividers for jar/bottle gifting.",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
        features: ["Padded Internal Separators", "Clear Window Panel", "Durable Stitched Edge", "Natural Aesthetic"],
        specs: { material: "Fine Export Grade Jute", compartments: "Divided Compartments", capacity: "10 Liters", recommendedQty: "100+ units" }
      }
    ]
  },
  {
    id: "duffle-bags",
    slug: "duffle-bags",
    name: "Duffle Bags",
    shortDesc: "Spacious, heavy-duty duffle bags suitable for travel, gym, sports, and weekend getaways.",
    fullDesc: "High-capacity duffle bags engineered with double-stitched stress points, padded shoulder straps, shoe compartments, and tough water-repellent fabrics. Perfect for gym chains, sports teams, and travel promotions.",
    heroImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
    badge: "Heavy-Duty & Versatile",
    applications: ["Sports Teams & Clubs", "Gym Member Welcome Kits", "Weekend Travel Kits", "Corporate Sales Incentives"],
    materials: ["Tough 1000D Nylon", "Polyester Canvas", "Waterproof Tarpaulin Base", "Heavy Metal D-Rings"],
    customizationOptions: ["Separate Shoe Compartment", "Side Zip Utility Pockets", "Custom Shoulder Pad Branding", "Waterproof Bottom Guard"],
    products: [
      {
        id: "db-01",
        name: "Sports & Gym Duffle with Shoe Pocket",
        shortDesc: "Durable duffle bag featuring an isolated side shoe pouch and adjustable shoulder strap.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        features: ["Ventilated Shoe Tunnel", "Water-resistant Base", "Padded Carry Grip", "Large U-Zip Opening"],
        specs: { material: "1000D Polyester", compartments: "Main + Shoe Pouch + Side Zip", capacity: "38 Liters", recommendedQty: "30+ units" }
      },
      {
        id: "db-02",
        name: "Weekender Travel Duffle Bag",
        shortDesc: "Elegant travel duffle designed for overnight business trips and flight hand-luggage.",
        image: "https://images.unsplash.com/photo-1565026057447-b88ae876f2aa?auto=format&fit=crop&w=800&q=80",
        features: ["Flight Carry-On Sized", "Internal Mesh Pocket", "Protective Base Feet", "Removable Shoulder Strap"],
        specs: { material: "Textured Poly-Nylon", compartments: "Main + 2 Exterior Zips", capacity: "45 Liters", recommendedQty: "30+ units" }
      }
    ]
  },
  {
    id: "sling-bags",
    slug: "sling-bags",
    name: "Sling Bags",
    shortDesc: "Compact, cross-body bags for casual use, travel essentials, and security storage.",
    fullDesc: "Ergonomic cross-body sling bags featuring multi-tier anti-theft zipper compartments, key keepers, adjustable chest straps, and lightweight splash-proof fabrics. Ideal for urban mobility and modern brand merchandise.",
    heroImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80",
    badge: "Compact & Tactical",
    applications: ["Urban Mobility Brands", "Travel Organizer Kits", "Event Merchandise", "Delivery & Field Staff Kits"],
    materials: ["High Density Nylon Ripstop", "Water Repellent Canvas", "Tactical Webbing", "Adjustable Quick-Release Buckles"],
    customizationOptions: ["Reversible Strap D-Rings", "Hidden Passport Slot", "Custom Zipper Pull Tabs", "Reflective Piping"],
    products: [
      {
        id: "slb-01",
        name: "Tactical Crossbody Utility Sling",
        shortDesc: "Multi-zip compact sling bag for wallet, phone, power bank, and travel documents.",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
        features: ["Reversible Left/Right Strap", "Key Fob Holder", "Anti-Scratch Lining", "Compact Profile"],
        specs: { material: "Waterproof Polyester", compartments: "3 Zippered Slots", capacity: "6 Liters", recommendedQty: "50+ units" }
      }
    ]
  },
  {
    id: "travel-bags",
    slug: "travel-bags",
    name: "Travel Bags",
    shortDesc: "Functional and rugged travel gear designed for short getaways and long-distance journeys.",
    fullDesc: "Heavy-duty luggage-grade travel bags crafted to handle weight and tough transit conditions. Built with reinforced stress bartacks, heavy gauge zippers, and smart packing compartments.",
    heroImage: "https://images.unsplash.com/photo-1565026057447-b88ae876f2aa?auto=format&fit=crop&w=1000&q=80",
    badge: "High Durability",
    applications: ["Tour & Travel Operators", "Corporate Offsite Kits", "Long Distance Commuters", "Airline Merchandise"],
    materials: ["Reinforced Jacquard Polyester", "High-denier Nylon", "Heavy Duty Metal Zippers"],
    customizationOptions: ["Custom Name Tag Slot", "Extra Compression Straps", "Heavy Bottom Cushioning"],
    products: [
      {
        id: "trb-01",
        name: "Expedition High-Capacity Travel Holdall",
        shortDesc: "Heavy-duty expandable travel holdall with reinforced handles and luggage feet.",
        image: "https://images.unsplash.com/photo-1565026057447-b88ae876f2aa?auto=format&fit=crop&w=800&q=80",
        features: ["Expandable Main Cavity", "Double Stitched Stress Nodes", "Lockable Zip Pullers", "Dual Side Handles"],
        specs: { material: "Heavy Jacquard Nylon", compartments: "Main Cavity + 3 External", capacity: "55 Liters", recommendedQty: "30+ units" }
      }
    ]
  },
  {
    id: "gym-bags",
    slug: "gym-bags",
    name: "Gym Bags",
    shortDesc: "Practical, moisture-resistant bags designed specifically for sports, fitness, and active lifestyles.",
    fullDesc: "Designed with moisture-resistant interior linings, mesh ventilation panels for wet towels or gym shoes, and quick-access water bottle holders. Perfect for fitness studios and athletic brands.",
    heroImage: "https://images.unsplash.com/photo-1512412046876-f386342eddb3?auto=format&fit=crop&w=1000&q=80",
    badge: "Breathable & Water Resistant",
    applications: ["Fitness Centers & Gyms", "Crossfit Boxes", "Personal Trainer Welcome Kits", "Sports Academies"],
    materials: ["Lightweight Waterproof Nylon", "Breathable Mesh", "Antibacterial Interior Lining"],
    customizationOptions: ["Water Bottle Holder Mesh", "Custom Zipper Color", "Gym Brand Logo Printing"],
    products: [
      {
        id: "gb-01",
        name: "Active Fitness Gym Bag",
        shortDesc: "Compact round gym bag with wet pocket and shoulder pad.",
        image: "https://images.unsplash.com/photo-1512412046876-f386342eddb3?auto=format&fit=crop&w=800&q=80",
        features: ["Waterproof Wet Clothes Pocket", "Air Mesh Vents", "Compact Cylindrical Shape", "Lightweight"],
        specs: { material: "420D Nylon Ripstop", compartments: "Main + Wet Pocket", capacity: "25 Liters", recommendedQty: "50+ units" }
      }
    ]
  },
  {
    id: "shopping-bags",
    slug: "shopping-bags",
    name: "Shopping Bags",
    shortDesc: "Custom shopping, packaging, and retail carry bags built for store utility and marketing.",
    fullDesc: "High-volume custom shopping carry bags designed for retail chains, boutiques, supermarkets, and exhibitions. Highly cost-effective and printable across large surfaces.",
    heroImage: "https://images.unsplash.com/photo-1572584642822-6f8de0243c93?auto=format&fit=crop&w=1000&q=80",
    badge: "Cost-Effective Bulk Production",
    applications: ["Retail Boutiques & Supermarkets", "Exhibition Shopping", "Brand Packaging", "Product Delivery Bags"],
    materials: ["Laminated Non-woven Fabric", "Poly-Canvas", "Recycled Cotton"],
    customizationOptions: ["Custom Size Dimensions", "Full Color Offset / Flexo Printing", "Padded Handle Loop"],
    products: [
      {
        id: "shp-01",
        name: "Laminated Retail Shopping Carry Bag",
        shortDesc: "High-strength retail carry bag with box bottom and soft web handles.",
        image: "https://images.unsplash.com/photo-1572584642822-6f8de0243c93?auto=format&fit=crop&w=800&q=80",
        features: ["High Loading Capacity", "Foldable Storage", "Custom Color Piping", "Full Surface Branding"],
        specs: { material: "120 GSM Laminated Fabric", compartments: "Single Cavity", capacity: "18 Liters", recommendedQty: "200+ units" }
      }
    ]
  },
  {
    id: "drawstring-bags",
    slug: "drawstring-bags",
    name: "Drawstring Bags",
    shortDesc: "Lightweight, easy-pack cinch sacks for events, sports, school activities, and promotions.",
    fullDesc: "Quick cinch drawstring bags crafted with thick durable drawcords, metal eyelet reinforcements, and zip front pocket options. Perfect for marathons, school sports days, and trade shows.",
    heroImage: "https://images.unsplash.com/photo-1577733966973-d680bffd2e80?auto=format&fit=crop&w=1000&q=80",
    badge: "Fast & Economical",
    applications: ["Marathons & Sports Events", "School Sports Day Kits", "Trade Show Handouts", "Summer Camp Bags"],
    materials: ["210D Waterproof Polyester", "Cotton Canvas", "Mesh Panels"],
    customizationOptions: ["Thick 8mm Drawstrings", "Front Zipper Pocket", "Reflective Strip", "Custom Corner Grommets"],
    products: [
      {
        id: "ds-01",
        name: "Marathon & Event Drawstring Cinch Bag",
        shortDesc: "Durable polyester cinch sack with metal eyelets and front zip pocket.",
        image: "https://images.unsplash.com/photo-1577733966973-d680bffd2e80?auto=format&fit=crop&w=800&q=80",
        features: ["Thick Comfort Cords", "Reinforced Leatherette Corners", "Front Zipper Pocket", "Water Repellent"],
        specs: { material: "210D Polyester", compartments: "Main Cinch + Zip Pocket", capacity: "12 Liters", recommendedQty: "100+ units" }
      }
    ]
  },
  {
    id: "custom-bags",
    slug: "custom-bags",
    name: "Custom Bags",
    shortDesc: "Tailor-made bag solutions manufactured strictly according to client-supplied specifications.",
    fullDesc: "Have a unique bag design, custom shape, or specialized application requirement? Our Dharavi, Mumbai facility develops custom bags tailored to your exact measurements, fabric specs, pocket layouts, and logo requirements.",
    heroImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
    badge: "Complete Design Flexibility",
    applications: ["Medical Equipment Bags", "Delivery & Courier Pouches", "Specialized Instrument Cases", "Custom Brand Concepts"],
    materials: ["Any Fabric / Leather / Jute / Nylon / Canvas on Request", "Custom Foam Thickness", "Custom Hardware"],
    customizationOptions: ["100% Bespoke Dimensions", "Custom Hardware Sourcing", "Sample Prototyping", "Specialized Lining"],
    products: [
      {
        id: "cst-01",
        name: "Bespoke Custom Bag Manufacturing",
        shortDesc: "Send your technical tech pack, drawing, or reference sample to start custom prototyping.",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
        features: ["Tailored Pattern Making", "Sample Review Before Bulk", "Custom Hardware Sourcing", "Custom Labeling"],
        specs: { material: "Client Selected", compartments: "As per Spec", capacity: "Custom", recommendedQty: "50+ units" }
      }
    ]
  }
];

export const CUSTOMIZATION_FIELDS = [
  {
    name: "Material / Fabric",
    options: ["Polyester (600D / 1000D)", "Waterproof Nylon", "Cotton Canvas", "Natural Jute", "PU Synthetic Leather", "Juco / Blend"]
  },
  {
    name: "Capacity & Size",
    options: ["Compact (10L - 15L)", "Standard (16L - 25L)", "Large (26L - 40L)", "Extra Large Travel (40L+)", "Custom Dimensions"]
  },
  {
    name: "Branding & Logo Method",
    options: ["Screen Printing", "High Density Embroidery", "Rubber / Silicone Badge", "Embossed Metal Plate", "Sublimation Print"]
  },
  {
    name: "Compartments & Pockets",
    options: ["Single Main Compartment", "Double Compartment", "Triple Compartment + Tech Sleeve", "Isolated Shoe Pocket", "Hidden Anti-Theft Pocket"]
  },
  {
    name: "Zippers & Pullers",
    options: ["Standard Heavy-Duty Zippers", "Waterproof Zipper Seals", "Custom Metal Zip Pullers", "Lockable Dual Sliders"]
  },
  {
    name: "Internal Cushioning",
    options: ["Standard 5mm EPE Foam", "High Density 10mm EVA Cushion", "Air-Mesh Back Cushioning", "Unpadded Light Shield"]
  }
];

export const LOCAL_SEO_KEYWORDS = [
  "bags manufacturer in Mumbai",
  "bag manufacturer in Dharavi",
  "bags manufacturer Mumbai",
  "custom bag manufacturer Mumbai",
  "backpack manufacturer Mumbai",
  "school bag manufacturer Mumbai",
  "tote bag manufacturer Mumbai",
  "jute bag manufacturer Mumbai",
  "laptop bag manufacturer Mumbai",
  "duffle bag manufacturer Mumbai",
  "custom bags manufacturer India"
];
