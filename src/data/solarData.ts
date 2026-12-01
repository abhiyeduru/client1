export const BUSINESS_INFO = {
  name: 'Ramesh Solar Energy',
  brandIdentity: 'Bright Future Solar',
  tagline: 'Clean Energy. Lower Bills. Better Tomorrow.',
  secondaryTagline: 'Go Solar. Go Smart. Go Green.',
  phones: [
    { display: '8591514202', href: 'tel:+918591514202', whatsapp: '918591514202' },
    { display: '7021907758', href: 'tel:+917021907758', whatsapp: '917021907758' },
  ],
  primaryWhatsapp: '918591514202',
  email: 'rameshramulu1988@gmail.com',
  address:
    'Rum No. 2, Chawl No. 7, Vasant Boir Chawl, Rahul Nagar, Chinchpada Gaon, Kalyan East, Near Angel English School, Maharashtra – 421306, India.',
  serviceRegions: ['Kalyan East & West', 'Thane', 'Navi Mumbai', 'Mumbai & MMR', 'Maharashtra'],
  mapQuery:
    'Chinchpada+Gaon,+Kalyan+East,+Near+Angel+English+School,+Maharashtra+421306',
  googleMapsLink:
    'https://www.google.com/maps/search/?api=1&query=Chinchpada+Gaon+Kalyan+East+Near+Angel+English+School+Maharashtra+421306',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solar Solutions', href: '#solutions' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface SolarService {
  id: string;
  title: string;
  shortTag: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  capacityRange: string;
}

export const SOLAR_SOLUTIONS: SolarService[] = [
  {
    id: 'residential',
    title: 'Residential Solar Solutions',
    shortTag: 'Homes & Housing Societies',
    description: 'Reliable and affordable solar power systems for homes.',
    image: '/images/residential-solar.jpg',
    imageAlt: 'Residential rooftop solar panel installation on a sunny home in Maharashtra',
    highlights: [
      'On-grid, hybrid & battery backup setups',
      'Compact space-saving rooftop mounting',
      'Net metering support for lower monthly bills',
    ],
    capacityRange: '1 kW – 10 kW+',
  },
  {
    id: 'commercial',
    title: 'Commercial Solar Solutions',
    shortTag: 'Offices, Clinics & Showrooms',
    description: 'Reduce operating costs and improve business sustainability.',
    image: '/images/commercial-solar.jpg',
    imageAlt: 'Commercial building rooftop fitted with raised solar photovoltaic arrays',
    highlights: [
      'Daytime peak-load tariff savings',
      'Elevated pergola structures preserving roof utility',
      'Clean ESG & green business branding',
    ],
    capacityRange: '10 kW – 100 kW',
  },
  {
    id: 'industrial',
    title: 'Industrial Solar Solutions',
    shortTag: 'Factories & Warehouses',
    description: 'High-capacity solar systems for maximum energy efficiency.',
    image: '/images/industrial-solar.jpg',
    imageAlt: 'High-capacity industrial factory rooftop solar panel arrays',
    highlights: [
      'Heavy-duty shed & RCC mounting structures',
      'Engineered for high daytime industrial loads',
      'Fast ROI and long-term energy predictability',
    ],
    capacityRange: '100 kW – MW Scale',
  },
  {
    id: 'epc-maintenance',
    title: 'Solar EPC & Maintenance',
    shortTag: 'End-to-End Engineering & Care',
    description: 'End-to-end solar installation, engineering and maintenance support.',
    image: '/images/epc-maintenance.jpg',
    imageAlt: 'Solar engineers inspecting rooftop solar panels and inverter systems',
    highlights: [
      'Site engineering, structural design & commissioning',
      'Preventive cleaning & inverter health checks',
      'Rapid local technical support across MMR',
    ],
    capacityRange: 'Full Lifecycle Care',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Reliable solar solutions',
    detail: 'Engineered with durable panels, weather-resistant mounting, and certified safety hardware built for Maharashtra monsoons and summers.',
  },
  {
    title: 'Affordable investment',
    detail: 'Transparent pricing tailored to your roof area and electricity bill, designed to maximize energy value for every rupee invested.',
  },
  {
    title: 'Long-term energy savings',
    detail: 'Protect your family or business from rising grid tariffs with decades of clean daytime power generation.',
  },
  {
    title: 'Sustainable energy solutions',
    detail: 'Reduce carbon emissions and power a cleaner, greener Kalyan, Mumbai, and Maharashtra.',
  },
] as const;

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'quality',
    title: 'Top Quality Products',
    description: 'Premium solar panels and trusted inverters.',
  },
  {
    id: 'team',
    title: 'Expert Team',
    description: 'Experienced engineers and technicians.',
  },
  {
    id: 'custom',
    title: 'Customized Solutions',
    description: 'Solar systems tailored to customer requirements and budgets.',
  },
  {
    id: 'net-metering',
    title: 'Net Metering Assistance',
    description: 'Documentation and approval assistance.',
  },
  {
    id: 'support',
    title: 'After-Sales Support',
    description: 'Dedicated maintenance and performance support.',
  },
] as const;

export const SOLAR_BENEFITS = [
  {
    id: 'reduce-bills',
    title: 'Reduce Electricity Bills',
    description: 'Generate your own clean electricity during peak sunlight hours and significantly lower monthly utility payouts.',
    accent: 'Lower Monthly Outflow',
  },
  {
    id: 'abundant-energy',
    title: 'Abundant Solar Energy',
    description: 'Harness Maharashtra’s plentiful year-round sunshine to turn idle rooftop space into a productive power asset.',
    accent: '300+ Sunny Days',
  },
  {
    id: 'affordable-investment',
    title: 'Affordable Investment',
    description: 'Flexible system sizing options engineered to match household budgets and commercial capex goals.',
    accent: 'Smart Payback',
  },
  {
    id: 'property-value',
    title: 'Increase Property Value',
    description: 'Modern solar-ready homes and commercial buildings attract higher buyer interest and long-term asset appeal.',
    accent: 'Future-Ready Asset',
  },
  {
    id: 'eco-friendly',
    title: 'Eco-Friendly and Sustainable Energy',
    description: 'Cut fossil-fuel dependency, reduce greenhouse emissions, and contribute to a cleaner environment.',
    accent: 'Zero Emissions',
  },
  {
    id: 'long-term-savings',
    title: 'Long-Term Savings',
    description: 'Enjoy predictable energy costs and durable performance built to deliver returns year after year.',
    accent: '25-Year Design Life',
  },
] as const;

export const INSTALLATION_PROCESS = [
  {
    step: '01',
    title: 'Contact Our Team',
    description: 'Call, WhatsApp, or submit an enquiry with your monthly electricity bill and property location.',
  },
  {
    step: '02',
    title: 'Free Site Survey',
    description: 'Our engineers visit your rooftop in Kalyan, Mumbai, or nearby regions to assess shade, roof area, and wiring.',
  },
  {
    step: '03',
    title: 'Customized Solar Proposal',
    description: 'Receive a tailored kW capacity plan, component specs, clear quote, and estimated bill savings.',
  },
  {
    step: '04',
    title: 'Installation & Setup',
    description: 'Safe, neat, weather-proof mounting, inverter setup, earthing, and clean cabling by trained technicians.',
  },
  {
    step: '05',
    title: 'System Activation & Support',
    description: 'Net metering coordination, system commissioning, handover briefing, and ongoing after-sales support.',
  },
] as const;
