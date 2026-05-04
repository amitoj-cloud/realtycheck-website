// ============================================
// RealtyCheck — Listings Data
// Edit this file to add / update listings
// ============================================

const LISTINGS = [
  // ── RESIDENTIAL ──
  {
    id: 1,
    type: "residential",
    category: "Apartment",
    title: "4 BHK Luxury Apartment",
    location: "Golf Course Road, Gurugram",
    micromarket: "gurugram",
    price: "₹14.5 Cr",
    priceRaw: 145000000,
    area: "3,900 sq.ft",
    bedrooms: 4,
    bathrooms: 5,
    parking: 2,
    status: "For Sale",
    featured: true,
    highlights: ["Golf Course Views", "Club Membership", "Modular Kitchen"],
    description: "A beautifully appointed 4 BHK in one of Gurugram's most coveted addresses. Stunning views, premium finishes, and world-class amenities."
  },
  {
    id: 2,
    type: "residential",
    category: "Apartment",
    title: "3 BHK Premium Flat",
    location: "Sector 150, Noida",
    micromarket: "noida",
    price: "₹2.85 Cr",
    priceRaw: 28500000,
    area: "2,870 sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    status: "For Sale",
    featured: true,
    highlights: ["Sports City", "Expressway Connectivity", "Ready to Move"],
    description: "Spacious 3 BHK in Noida's premier residential township. Green surroundings, excellent connectivity, and top-tier school proximity."
  },
  {
    id: 3,
    type: "residential",
    category: "Villa",
    title: "5 BHK Independent Villa",
    location: "Dwarka Expressway, Gurugram",
    micromarket: "gurugram",
    price: "₹8.2 Cr",
    priceRaw: 82000000,
    area: "5,200 sq.ft",
    bedrooms: 5,
    bathrooms: 5,
    parking: 3,
    status: "For Sale",
    featured: true,
    highlights: ["Private Pool", "Terrace Garden", "Home Theatre"],
    description: "Exquisite villa with private pool in a gated estate. Thoughtfully designed interiors, landscaped garden, and proximity to the upcoming RRTS corridor."
  },
  {
    id: 4,
    type: "residential",
    category: "Apartment",
    title: "2 BHK Modern Flat",
    location: "Yamuna Expressway, Greater Noida",
    micromarket: "greater-noida",
    price: "₹95 Lakh",
    priceRaw: 9500000,
    area: "1,350 sq.ft",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    status: "For Sale",
    featured: false,
    highlights: ["Metro Proximity", "Sports Facilities", "24×7 Security"],
    description: "Affordable yet premium 2 BHK near the Yamuna Expressway. Ideal for first-time buyers and investors seeking strong rental yields."
  },
  {
    id: 5,
    type: "residential",
    category: "Penthouse",
    title: "Luxury Penthouse",
    location: "DLF Phase 5, Gurugram",
    micromarket: "gurugram",
    price: "₹9.8 Cr",
    priceRaw: 98000000,
    area: "5,800 sq.ft",
    bedrooms: 5,
    bathrooms: 6,
    parking: 4,
    status: "For Sale",
    featured: false,
    highlights: ["360° Views", "Private Terrace", "Smart Home"],
    description: "Ultra-luxury top-floor penthouse in a landmark Gurugram tower. Private terrace with panoramic city views, high-spec interiors, and concierge services."
  },
  {
    id: 6,
    type: "residential",
    category: "Apartment",
    title: "3 BHK Garden Apartment",
    location: "Greater Noida West",
    micromarket: "greater-noida",
    price: "₹1.22 Cr",
    priceRaw: 12200000,
    area: "1,650 sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    status: "For Sale",
    featured: false,
    highlights: ["Green Township", "Schools Nearby", "Ready Possession"],
    description: "Well-designed 3 BHK in a thriving township with excellent social infrastructure. Good rental demand from working professionals."
  },
  {
    id: 7,
    type: "residential",
    category: "Builder Floor",
    title: "4 BHK Builder Floor",
    location: "Greater Kailash II, South Delhi",
    micromarket: "south-delhi",
    price: "₹8.5 Cr",
    priceRaw: 85000000,
    area: "3,200 sq.ft",
    bedrooms: 4,
    bathrooms: 4,
    parking: 2,
    status: "For Sale",
    featured: false,
    highlights: ["South Delhi Address", "Stilt Parking", "Modular Kitchen"],
    description: "Premium builder floor in one of South Delhi's most sought-after localities. Independent entry, ample light, and superb connectivity to South Ex and GK markets."
  },
  {
    id: 8,
    type: "residential",
    category: "Apartment",
    title: "3 BHK Ready-to-Move",
    location: "Sector 137, Noida",
    micromarket: "noida",
    price: "₹1.45 Cr",
    priceRaw: 14500000,
    area: "1,760 sq.ft",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    status: "For Sale",
    featured: false,
    highlights: ["Noida Expressway", "IT Hub Proximity", "Gym & Pool"],
    description: "Ready-to-move 3 BHK in the heart of Noida's IT corridor. High rental demand, excellent ROI, and blue-chip developer delivery."
  },

  // ── COMMERCIAL ──
  {
    id: 9,
    type: "commercial",
    category: "Office Space",
    title: "Grade-A Office Floor",
    location: "Cyber City, Gurugram",
    micromarket: "gurugram",
    price: "₹185/sqft/mo",
    priceRaw: 185,
    area: "12,000 sq.ft",
    bedrooms: null,
    bathrooms: null,
    parking: 20,
    status: "For Lease",
    featured: true,
    highlights: ["LEED Platinum", "Plug & Play", "24×7 Ops"],
    description: "Premium Grade-A office space in the heart of Cyber City. Fully fitted plug-and-play option available. Surrounded by top MNC campuses."
  },
  {
    id: 10,
    type: "commercial",
    category: "Retail Space",
    title: "High-Street Retail",
    location: "Connaught Place, Delhi",
    micromarket: "delhi",
    price: "₹480/sqft/mo",
    priceRaw: 480,
    area: "2,200 sq.ft",
    bedrooms: null,
    bathrooms: null,
    parking: 4,
    status: "For Lease",
    featured: false,
    highlights: ["Prime Frontage", "Metro Connected", "High Footfall"],
    description: "Rare ground-floor retail opportunity at India's most iconic commercial hub. Unmatched visibility and foot traffic in the CBD."
  },
  {
    id: 11,
    type: "commercial",
    category: "Office Space",
    title: "IT Park Office Space",
    location: "Sector 62, Noida",
    micromarket: "noida",
    price: "₹70/sqft/mo",
    priceRaw: 70,
    area: "8,500 sq.ft",
    bedrooms: null,
    bathrooms: null,
    parking: 14,
    status: "For Lease",
    featured: false,
    highlights: ["IT/ITeS Zoned", "Ample Parking", "Metro Nearby"],
    description: "Well-maintained office space in Noida's established IT park. Suitable for tech companies and BPOs. Easy metro connectivity."
  },
  {
    id: 12,
    type: "commercial",
    category: "Warehouse",
    title: "Grade-A Logistics Hub",
    location: "NH-48, Manesar, Gurugram",
    micromarket: "gurugram",
    price: "₹32/sqft/mo",
    priceRaw: 32,
    area: "45,000 sq.ft",
    bedrooms: null,
    bathrooms: null,
    parking: 50,
    status: "For Lease",
    featured: false,
    highlights: ["High Dock Height", "CCTV & Security", "IMT Manesar Access"],
    description: "Modern logistics warehouse with 14m clear height, dock levelers, and fire sprinkler system. Ideal for e-commerce and FMCG occupiers."
  },
  {
    id: 13,
    type: "commercial",
    category: "Office Space",
    title: "Premium Office Tower",
    location: "Aerocity, Delhi",
    micromarket: "delhi",
    price: "₹225/sqft/mo",
    priceRaw: 225,
    area: "6,800 sq.ft",
    bedrooms: null,
    bathrooms: null,
    parking: 12,
    status: "For Lease",
    featured: true,
    highlights: ["Airport Adjacent", "IGBC Certified", "Hotel Cluster"],
    description: "Prestigious address adjacent to IGI Airport in Delhi's fastest growing commercial district. Ideal for aviation, hospitality, and consulting firms."
  },
  {
    id: 14,
    type: "commercial",
    category: "Co-working / Managed",
    title: "Managed Office Suites",
    location: "Sector 44, Gurugram",
    micromarket: "gurugram",
    price: "₹12,000/seat/mo",
    priceRaw: 12000,
    area: "Flexible (10–200 seats)",
    bedrooms: null,
    bathrooms: null,
    parking: null,
    status: "For Lease",
    featured: false,
    highlights: ["Fully Serviced", "Flexible Terms", "High-Speed Fibre"],
    description: "Premium managed office suites for startups and growing teams. Fully furnished, scalable, and ready to move in."
  }
];

// ── Card renderer shared across pages ──
function renderCard(listing) {
  const isCommercial = listing.type === 'commercial';
  const badgeClass = isCommercial ? 'property-card__badge--commercial' : '';
  const icon = isCommercial ? '🏢' : '🏠';

  const statsHtml = isCommercial
    ? `<div class="property-card__stat"><strong>${listing.area}</strong>Area</div>
       <div class="property-card__stat"><strong>${listing.parking ?? '—'} spots</strong>Parking</div>
       <div class="property-card__stat"><strong>${listing.status}</strong>Status</div>`
    : `<div class="property-card__stat"><strong>${listing.bedrooms} BHK</strong>Beds</div>
       <div class="property-card__stat"><strong>${listing.bathrooms}</strong>Baths</div>
       <div class="property-card__stat"><strong>${listing.area}</strong>Area</div>`;

  return `
    <div class="card property-card">
      <div class="property-card__image">
        <div class="property-card__image-placeholder">
          <span style="font-size:2.5rem">${icon}</span>
          <span>${listing.category}</span>
        </div>
        <span class="property-card__badge ${badgeClass}">${listing.status}</span>
      </div>
      <div class="property-card__content">
        <div class="property-card__price">${listing.price}</div>
        <div class="property-card__title">${listing.title}</div>
        <div class="property-card__location">
          <span>📍</span> ${listing.location}
        </div>
        <div class="property-card__stats">
          ${statsHtml}
        </div>
      </div>
    </div>`;
}
