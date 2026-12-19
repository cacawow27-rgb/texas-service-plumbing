export interface ServiceLocation {
  slug: string;
  name: string;
  county: string;
  isHomeBase?: boolean;
  summary: string;
  localNotes: string;
  commonNeeds: string[];
  featuredServiceSlugs: string[];
}

export const SERVICE_LOCATIONS: ServiceLocation[] = [
  {
    slug: "farmers-branch",
    name: "Farmers Branch",
    county: "Dallas County",
    isHomeBase: true,
    summary:
      "Our home base at 3071 Longmeade Dr. We provide fast, dependable residential and small-business plumbing throughout Farmers Branch.",
    localNotes:
      "Many Farmers Branch homes built in the mid-to-late 20th century feature aging copper or cast-iron drain lines that benefit from camera inspections, leak detection, and modern PVC or copper replacements.",
    commonNeeds: [
      "Water leak detection & slab/supply pipe repairs",
      "Drain snaking, hydro jetting & camera inspections",
      "Water heater & tankless water heater service",
    ],
    featuredServiceSlugs: ["water-leak-detection", "drainage-inspection-with-camera", "water-heater-installation-and-repair"],
  },
  {
    slug: "carrollton",
    name: "Carrollton",
    county: "Dallas / Denton County",
    summary:
      "Just minutes north of our Farmers Branch shop, we serve homeowners and small businesses across Carrollton.",
    localNotes:
      "From established neighborhoods near Downtown Carrollton to growing commercial corridors, our licensed plumbers handle everything from daily fixture repairs to full drain and water heater installations.",
    commonNeeds: [
      "Clean drain with jetter & declogging",
      "Kitchen sink, garbage disposal & faucet hookups",
      "Copper & PVC piping repair",
    ],
    featuredServiceSlugs: ["clean-drain-with-jetter", "kitchen-sink-and-garbage-disposal-repair-and-installation", "fix-leaking-and-damaged-pipes"],
  },
  {
    slug: "dallas",
    name: "Dallas",
    county: "Dallas County",
    summary:
      "Reliable residential and small-business plumbing services across North Dallas and surrounding Dallas neighborhoods.",
    localNotes:
      "Dallas properties span historic homes to modern commercial spaces. We bring over 10 years of experience diagnosing complex drain issues, gas lines, and water heater systems.",
    commonNeeds: [
      "Drainage systems installation & camera inspection",
      "Gas and electric water heater hookups",
      "Home remodeling plumbing",
    ],
    featuredServiceSlugs: ["drainage-systems-installation", "gas-and-electric", "home-remodeling-plumbing"],
  },
  {
    slug: "coppell",
    name: "Coppell",
    county: "Dallas County",
    summary:
      "Trusted residential and commercial plumbing repairs and installations for Coppell homeowners and businesses.",
    localNotes:
      "Coppell homes often rely on high-demand water heaters and multi-bath plumbing systems. We provide thorough diagnostics, valve replacements, and leak repairs.",
    commonNeeds: [
      "Tankless & standard water heater repair",
      "Shower installation & bathtub valve replacement",
      "Water leak detection",
    ],
    featuredServiceSlugs: ["tankless-water-heater-repair-and-installation", "shower-installation", "water-leak-detection"],
  },
  {
    slug: "addison",
    name: "Addison",
    county: "Dallas County",
    summary:
      "Prompt plumbing service for Addison residences, townhomes, and small businesses.",
    localNotes:
      "Right next door to Farmers Branch, Addison properties—especially small businesses and townhomes—count on us for clean drain jetting, fixture hookups, and reliable repairs.",
    commonNeeds: [
      "Commercial & residential drain cleaning",
      "Faucet, wash basin & toilet hookups",
      "Water heater hookups and repair",
    ],
    featuredServiceSlugs: ["clean-drain-with-jetter", "wash-basin-plumbing", "water-heater-hookups-and-repair"],
  },
  {
    slug: "university-park",
    name: "University Park",
    county: "Dallas County",
    summary:
      "Careful, quality workmanship for University Park homes, remodels, and established plumbing systems.",
    localNotes:
      "University Park homeowners value clean workmanship and attention to detail—whether upgrading bathroom fixtures, repairing copper piping, or inspecting older sewer lines.",
    commonNeeds: [
      "Copper piping repair & installation",
      "Home remodeling plumbing & shower installations",
      "Drainage inspection with camera",
    ],
    featuredServiceSlugs: ["copper-piping-repair-and-installation", "home-remodeling-plumbing", "drainage-inspection-with-camera"],
  },
  {
    slug: "highland-park",
    name: "Highland Park",
    county: "Dallas County",
    summary:
      "Licensed, insured, and bonded plumbing service for Highland Park residences and estates.",
    localNotes:
      "From precision fixture installations to discreet leak detection and tankless water heater maintenance, we deliver reliable results with clear communication.",
    commonNeeds: [
      "Water leak detection & pipe repair",
      "Tankless water heater service",
      "Kitchen & bathroom fixture installations",
    ],
    featuredServiceSlugs: ["water-leak-detection", "tankless-water-heater-repair-and-installation", "faucet-hookups-and-installation"],
  },
  {
    slug: "irving",
    name: "Irving",
    county: "Dallas County",
    summary:
      "Full-service plumbing repair and installation for Irving homes and small businesses.",
    localNotes:
      "Irving's mix of established neighborhoods and Las Colinas businesses requires versatile plumbing support, from main drain declogging to water heater and gas line repairs.",
    commonNeeds: [
      "Drain snaking & main line declogging",
      "Gas and electric water heater service",
      "Fix leaking and damaged pipes",
    ],
    featuredServiceSlugs: ["drain-snaking-and-declogging", "water-heater-installation-and-repair", "fix-leaking-and-damaged-pipes"],
  },
  {
    slug: "grapevine",
    name: "Grapevine",
    county: "Tarrant County",
    summary:
      "Dependable plumbing repairs, drain cleaning, and water heater services for Grapevine.",
    localNotes:
      "Whether dealing with seasonal heavy rains requiring sump pump protection or everyday kitchen and bath repairs, Grapevine customers can count on our experienced team.",
    commonNeeds: [
      "Sump pump installation & drainage systems",
      "Water heater repair & installation",
      "Toilet & shower plumbing hookups",
    ],
    featuredServiceSlugs: ["sump-pump-installation", "water-heater-installation-and-repair", "toilet-installation-and-plumbing-hookup"],
  },
  {
    slug: "lewisville",
    name: "Lewisville",
    county: "Denton County",
    summary:
      "Affordable, reliable plumbing services for Lewisville homeowners and local businesses.",
    localNotes:
      "Just up I-35E from Farmers Branch, Lewisville properties rely on us for fast drain cleaning, pipe repairs, and water heater replacements.",
    commonNeeds: [
      "PVC & copper piping repair",
      "Drain cleaning & camera inspections",
      "Water heater hookups and repair",
    ],
    featuredServiceSlugs: ["pvc-piping-repair-and-installation", "drain-snaking-and-declogging", "water-heater-hookups-and-repair"],
  },
  {
    slug: "richardson",
    name: "Richardson",
    county: "Dallas / Collin County",
    summary:
      "Experienced residential and small-business plumbing service across Richardson.",
    localNotes:
      "Many Richardson homes feature mature trees near sewer lines and older slab piping. Camera inspections and hydro jetting help keep drains flowing smoothly.",
    commonNeeds: [
      "Drainage inspection with camera & jetting",
      "Water leak detection",
      "Garbage disposal & kitchen sink repair",
    ],
    featuredServiceSlugs: ["drainage-inspection-with-camera", "water-leak-detection", "kitchen-sink-and-garbage-disposal-repair-and-installation"],
  },
  {
    slug: "frisco",
    name: "Frisco",
    county: "Collin / Denton County",
    summary:
      "Modern plumbing repair, tankless water heater service, and fixture installations in Frisco.",
    localNotes:
      "Frisco's newer homes and growing small businesses often feature tankless water heaters, multi-zone plumbing, and kitchen/bath upgrades.",
    commonNeeds: [
      "Tankless water heater repair & installation",
      "Faucet, shower & toilet installations",
      "Home remodeling plumbing",
    ],
    featuredServiceSlugs: ["tankless-water-heater-repair-and-installation", "shower-installation", "home-remodeling-plumbing"],
  },
  {
    slug: "plano",
    name: "Plano",
    county: "Collin County",
    summary:
      "Complete residential and small-business plumbing services throughout Plano.",
    localNotes:
      "From North Texas soil-shift pipe leaks to water heater replacements and drain declogging, our licensed team provides honest, affordable solutions in Plano.",
    commonNeeds: [
      "Fix leaking and damaged pipes",
      "Water heater installation & repair",
      "Drain cleaning & declogging",
    ],
    featuredServiceSlugs: ["fix-leaking-and-damaged-pipes", "water-heater-installation-and-repair", "clean-drain-with-jetter"],
  },
  {
    slug: "garland",
    name: "Garland",
    county: "Dallas County",
    summary:
      "Reliable, affordable plumbing repairs and installations for Garland homes and businesses.",
    localNotes:
      "Garland homeowners and small businesses trust Texas Service Plumbing for straightforward estimates, durable pipe repairs, and responsive drain and water heater service.",
    commonNeeds: [
      "Drain snaking & drainage system installation",
      "Copper & PVC pipe repairs",
      "Water heater hookups and repair",
    ],
    featuredServiceSlugs: ["drain-snaking-and-declogging", "copper-piping-repair-and-installation", "water-heater-installation-and-repair"],
  },
];

export function getLocationBySlug(slug: string): ServiceLocation | undefined {
  return SERVICE_LOCATIONS.find((l) => l.slug === slug);
}
