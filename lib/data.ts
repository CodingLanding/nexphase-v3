// ─── Metrics ───
export const metrics = [
  { value: 500, suffix: "+", label: "MW in Development" },
  { value: 12, suffix: "", label: "Active Sites" },
  { value: 5000, suffix: "+", label: "Acres Controlled" },
  { value: 6, suffix: "", label: "U.S. States" },
];

// ─── Three Pillars ───
export const pillars = [
  {
    title: "Energy",
    description:
      "Scalable power solutions: committed MW capacity through EMCs, IOUs, municipal authorities, and independent producers. Contractual ramp-up schedules for phased campus buildout. Grid-tied and on-site generation options including natural gas, solar, and BESS.",
    icon: "energy" as const,
  },
  {
    title: "Data",
    description:
      "Large-scale sites evaluated against hyperscale and AI compute criteria: power density, fiber connectivity, cooling infrastructure, environmental clearance, and zoning certainty. Institutional-grade diligence standards.",
    icon: "data" as const,
  },
  {
    title: "Development",
    description:
      "Full pre-development lifecycle from land origination to buyer delivery. Municipal engagement, utility negotiation, zoning and entitlement, environmental assessment, survey work, and incentive package assembly.",
    icon: "development" as const,
  },
];

// ─── Process Steps ───
export const processSteps = [
  {
    number: "01",
    title: "Identify",
    description:
      "Target power-rich markets with utility availability, municipal receptivity, and favorable economics.",
  },
  {
    number: "02",
    title: "Control",
    description:
      "Secure sites via MOUs/LOIs. Capital-light structure. Full diligence: power, zoning, environmental, fiber, water, geotech.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Parallel workstreams: utility commitments, zoning approvals, Phase 1 ESAs, water agreements, fiber assessments, incentive packages.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Turnkey, de-risked positions. Power committed, zoning confirmed, environmental cleared, incentives assembled.",
  },
];

// ─── Market Signal Stats ───
export const marketStats = [
  { value: "35 GW", label: "Projected U.S. data center power demand by 2030", color: "cyan" as const },
  { value: "3–5 yr", label: "Average utility interconnection queue in established markets", color: "blue" as const },
  { value: "60%+", label: "Hyperscale deployments delayed by power availability", color: "pearl" as const },
];

// ─── Site Listings ───
export type SiteStatus = "active" | "pipeline";

export interface Site {
  id: string;
  name: string;
  region: string;
  mw: string;
  acreage: string;
  status: SiteStatus;
  features: string[];
}

export const sites: Site[] = [
  {
    id: "se-a",
    name: "Southeast Campus A",
    region: "Georgia",
    mw: "200+",
    acreage: "500+",
    status: "active",
    features: ["Grid + On-Site Power", "Zoning Confirmed", "Fiber On-Site", "PILOT Negotiated"],
  },
  {
    id: "se-b",
    name: "Southeast Campus B",
    region: "Georgia",
    mw: "150+",
    acreage: "350+",
    status: "active",
    features: ["Utility Committed", "SUP Approved", "Dark Fiber Adjacent", "Tax Abatement"],
  },
  {
    id: "sw-a",
    name: "Southwest Site Alpha",
    region: "Texas",
    mw: "300+",
    acreage: "600+",
    status: "active",
    features: ["Dual Feed Available", "By-Right Zoning", "Carrier Diverse", "Incentive Package"],
  },
  {
    id: "mw-a",
    name: "Midwest Campus",
    region: "Indiana",
    mw: "100+",
    acreage: "250+",
    status: "pipeline",
    features: ["Municipal Power", "Entitlement In Progress", "Fiber Route Identified", "PILOT In Discussion"],
  },
  {
    id: "se-c",
    name: "Carolinas Site",
    region: "North Carolina",
    mw: "175+",
    acreage: "400+",
    status: "pipeline",
    features: ["EMC Partnership", "Zoning Application Filed", "Water Agreement Drafted", "State Credits Available"],
  },
  {
    id: "mw-b",
    name: "Plains Development",
    region: "Oklahoma",
    mw: "250+",
    acreage: "800+",
    status: "pipeline",
    features: ["Low-Cost Power", "Large Contiguous Acreage", "Municipal Support", "Emerging Market"],
  },
];

// ─── Team ───
export const team = [
  {
    name: "Jared Huckaby",
    title: "Founder, Managing Partner",
    statement:
      "Strategic direction, market expansion, and the capital partnerships that make sites into deployments.",
  },
  {
    name: "Charles Clement",
    title: "Founder, Managing Partner",
    statement:
      "Site origination, county and municipal relationships, and the utility negotiations that secure power.",
  },
  {
    name: "Tony Locey",
    title: "Partner",
    statement:
      "Deal structuring, partner engagement, and operational execution across the active portfolio.",
  },
];

// ─── Capabilities ───
export const capabilities = [
  "Land origination & site assembly",
  "Municipal & county engagement",
  "Utility negotiation & power procurement",
  "Zoning, entitlement & permitting",
  "Environmental due diligence",
  "ALTA/NSPS surveying",
  "Fiber connectivity assessment",
  "Water supply procurement",
  "Economic incentive assembly",
  "Buyer identification & transactions",
  "Pre-development lifecycle management",
  "Site marketing & memoranda",
];

// ─── Delivery Standards ───
export const deliveryStandards = [
  {
    title: "Power",
    description: "Committed MW with ramp-up schedules. Grid-tied and on-site generation options.",
  },
  {
    title: "Zoning & Entitlements",
    description: "SUPs, CUPs, by-right zoning. County confirmation letters.",
  },
  {
    title: "Fiber Connectivity",
    description: "Lit and dark fiber access. Carrier diversity assessment.",
  },
  {
    title: "Water & Cooling",
    description: "Municipal water purchase agreements for cooling infrastructure.",
  },
  {
    title: "Environmental & Survey",
    description: "Phase 1 ESA (ASTM E1527-21), ALTA/NSPS surveys, wetland and floodplain analysis.",
  },
  {
    title: "Incentives",
    description: "PILOT, tax abatement, sales tax exemptions, capital and job credits.",
  },
];

// ─── Advantages ───
export const advantages = [
  {
    title: "Power-First Site Selection",
    description:
      "In a market where power is the scarcest resource, we lead with power. Every site is anchored by utility capacity — everything else is assembled around that foundation.",
    callout: "Every site anchored by utility capacity",
  },
  {
    title: "Direct Municipal Relationships",
    description:
      "We invest in relationships before we invest in land. Years of building trust with county commissioners, economic development authorities, and community leaders create proprietary deal flow.",
    callout: "Proprietary deal flow from county-level trust",
  },
  {
    title: "Capital-Light Execution",
    description:
      "Full pre-development lifecycle. Minimal balance sheet exposure. MOU/LOI site control with entitlement conditions precedent — we de-risk positions before committing capital.",
    callout: "MOU/LOI control structure",
  },
];

// ─── Role Options (forms) ───
export const roleOptions = [
  "Site Selector",
  "Operator",
  "Developer",
  "Investor / Capital Partner",
  "Broker",
  "Other",
];

// ─── Power Requirement Options (modal form) ───
export const powerOptions = [
  "Under 10 MW",
  "10–50 MW",
  "50–100 MW",
  "100+ MW",
  "Not Sure",
];
