export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  commonProblems: string[];
  howItWorks: string[];
  benefits: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export interface ServiceCategory {
  slug: string;
  name: string;
  description: string;
  iconName: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "leak-detection-and-pipe-repair",
    name: "Leak Detection and Pipe Repair",
    description:
      "Accurate water leak detection and durable pipe repair for residential and small-business properties.",
    iconName: "Droplets",
  },
  {
    slug: "drain-services",
    name: "Drain Services",
    description:
      "Camera drain inspections, hydro jetting, drain snaking, declogging, and full drainage system installations.",
    iconName: "Waves",
  },
  {
    slug: "water-heater-services",
    name: "Water Heater Services",
    description:
      "Standard and tankless water heater installation, hookups, and reliable repair for gas and electric units.",
    iconName: "Flame",
  },
  {
    slug: "pipe-installation-and-repair",
    name: "Pipe Installation and Repair",
    description:
      "Professional copper and PVC piping repair, replacement, and new line installation built to industry standards.",
    iconName: "Wrench",
  },
  {
    slug: "kitchen-and-bathroom-plumbing",
    name: "Kitchen and Bathroom Plumbing",
    description:
      "Faucets, kitchen sinks, garbage disposals, showers, toilets, and wash basin plumbing hookups and repairs.",
    iconName: "Bath",
  },
  {
    slug: "other-plumbing-services",
    name: "Other Plumbing Services",
    description:
      "Home remodeling plumbing, sump pump installation, and gas and electric plumbing-related connections.",
    iconName: "Hammer",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "water-leak-detection",
    title: "Water Leak Detection",
    categorySlug: "leak-detection-and-pipe-repair",
    categoryName: "Leak Detection and Pipe Repair",
    shortDescription:
      "Locate hidden water leaks behind walls, under slabs, or in supply lines before they cause costly property damage.",
    fullDescription:
      "Even a small hidden water leak can lead to structural damage, mold growth, and unexpectedly high water bills. Texas Service Plumbing provides thorough water leak detection for homes and small businesses in Farmers Branch and across North Texas to pinpoint the source of moisture and recommend the right repair.",
    image: "/assets/gallery/water-leaks/water-leaks-01.jpg",
    commonProblems: [
      "Unexplained increases in monthly water bills",
      "Damp spots, discoloration, or warm areas on floors and walls",
      "Sound of running water when all fixtures are turned off",
      "Drop in water pressure throughout the home or business",
    ],
    howItWorks: [
      "Contact our team to describe the signs of a leak and schedule an inspection.",
      "Our licensed plumbers evaluate exposed and concealed supply lines, valves, and fixtures.",
      "We isolate the affected line or section to confirm the leak location.",
      "We provide a clear estimate and complete the repair cleanly and efficiently.",
    ],
    benefits: [
      "Helps prevent extensive water damage to flooring, drywall, and framing",
      "Reduces ongoing water waste and utility costs",
      "Performed by licensed, insured, and bonded professionals",
      "Free estimates before repair work begins",
    ],
    faqs: [
      {
        question: "What are the most common signs of a hidden water leak?",
        answer:
          "Common signs include higher-than-normal water bills, musty odors, damp drywall or baseboards, warm spots on slab floors, and a water meter that continues moving when fixtures are off.",
      },
      {
        question: "Do you provide free estimates for leak repairs?",
        answer:
          "Yes, Texas Service Plumbing offers free estimates. Call (214) 524-9869 or submit our online estimate request form to get started.",
      },
    ],
    relatedSlugs: ["fix-leaking-and-damaged-pipes", "copper-piping-repair-and-installation", "drainage-inspection-with-camera"],
  },
  {
    slug: "fix-leaking-and-damaged-pipes",
    title: "Fix Leaking and Damaged Pipes",
    categorySlug: "leak-detection-and-pipe-repair",
    categoryName: "Leak Detection and Pipe Repair",
    shortDescription:
      "Prompt, reliable repair for burst, corroded, cracked, or dripping supply and drain pipes.",
    fullDescription:
      "Leaking or damaged pipes put your home or small business at immediate risk of water damage. With over 10 years of experience, Texas Service Plumbing repairs compromised water and drain lines using durable materials and proven workmanship.",
    image: "/assets/gallery/reparations/reparations-01.jpg",
    commonProblems: [
      "Active drips under sinks, behind toilets, or near water heaters",
      "Corroded or pinhole-leaking copper water lines",
      "Cracked PVC drain pipes or loose joint fittings",
      "Weather-damaged or aging exterior and crawlspace piping",
    ],
    howItWorks: [
      "We inspect the damaged pipe section and shut off the localized water supply safely.",
      "We assess surrounding piping to ensure adjacent joints are sound.",
      "Damaged sections are cut out and replaced with code-compliant copper or PVC piping.",
      "We pressure-test the repair and check for zero leaks before wrapping up.",
    ],
    benefits: [
      "Stops active water intrusion and protects structural surfaces",
      "Restores dependable water pressure and flow",
      "Backed by quality workmanship and affordable rates",
    ],
    faqs: [
      {
        question: "Should a leaking pipe be patched or replaced?",
        answer:
          "Temporary patches rarely hold long-term. Our plumbers evaluate the condition of the pipe and replace damaged sections properly so the repair lasts.",
      },
    ],
    relatedSlugs: ["water-leak-detection", "copper-piping-repair-and-installation", "pvc-piping-repair-and-installation"],
  },
  {
    slug: "drainage-inspection-with-camera",
    title: "Drainage Inspection with Camera",
    categorySlug: "drain-services",
    categoryName: "Drain Services",
    shortDescription:
      "See inside your drain and sewer lines with video camera inspection to diagnose recurring clogs and line damage.",
    fullDescription:
      "Guesswork in sewer and drain repairs wastes time and money. Texas Service Plumbing uses drainage camera inspections to look directly inside residential and small-business drain lines, identifying blockages, root intrusion, bellies, or pipe deterioration.",
    image: "/assets/gallery/drain-reparations/drain-reparations-01.jpg",
    commonProblems: [
      "Recurring drain backups after previous snaking",
      "Slow drains across multiple fixtures at once",
      "Suspected tree root intrusion or cracked sewer lines",
      "Pre-remodel or property inspection of existing drainage lines",
    ],
    howItWorks: [
      "A waterproof, flexible inspection camera is fed into the drain cleanout or access point.",
      "Live video feed reveals the interior condition of the pipe.",
      "We pinpoint the exact nature and depth of any obstruction or damage.",
      "We recommend targeted cleaning (snaking or jetting) or pipe repair based on what the camera shows.",
    ],
    benefits: [
      "Eliminates unnecessary digging or guesswork",
      "Identifies root causes of chronic drainage problems",
      "Provides clear visibility into pipe material and condition",
    ],
    faqs: [
      {
        question: "When should I request a camera drain inspection?",
        answer:
          "A camera inspection is especially helpful when drains back up repeatedly, multiple fixtures drain slowly, or you suspect sewer line damage.",
      },
    ],
    relatedSlugs: ["clean-drain-with-jetter", "drain-snaking-and-declogging", "drainage-systems-installation"],
  },
  {
    slug: "clean-drain-with-jetter",
    title: "Clean Drain with Jetter",
    categorySlug: "drain-services",
    categoryName: "Drain Services",
    shortDescription:
      "High-pressure hydro jetting to scour away grease, scale, sludge, and stubborn drain buildup.",
    fullDescription:
      "Standard snaking can punch a hole through a clog, but heavy grease, soap buildup, and sediment often remain on pipe walls. Cleaning drains with a hydro jetter uses pressurized water to thoroughly clear the full interior diameter of your drain lines.",
    image: "/assets/gallery/drain-cleaning/drain-cleaning-01.jpg",
    commonProblems: [
      "Heavy kitchen grease and food buildup in commercial or home drains",
      "Recurring slow drains that return shortly after snaking",
      "Scale and mineral accumulation inside older drain lines",
      "Sludge buildup in main sewer or floor drains",
    ],
    howItWorks: [
      "We evaluate the drain line to confirm it is structurally suitable for jetting.",
      "A specialized jetter hose and nozzle are inserted into the drain access.",
      "High-pressure water streams scour pipe walls 360 degrees and flush debris downstream.",
      "We verify smooth drainage flow before completing the service.",
    ],
    benefits: [
      "Thoroughly cleans pipe walls rather than just piercing a clog",
      "Effective for tough grease, sludge, and buildup",
      "Helps reduce the frequency of repeat drain backups",
    ],
    faqs: [
      {
        question: "Does the Save $45 coupon apply to hydro jetting?",
        answer:
          "Per the original coupon terms, the Save $45 coupon does not apply to hydro jetting and video inspections. Call us for a free estimate on your drain service.",
      },
    ],
    relatedSlugs: ["drainage-inspection-with-camera", "drain-snaking-and-declogging", "drainage-systems-installation"],
  },
  {
    slug: "drain-snaking-and-declogging",
    title: "Drain Snaking and Declogging",
    categorySlug: "drain-services",
    categoryName: "Drain Services",
    shortDescription:
      "Fast, effective mechanical snaking to clear clogged sinks, tubs, showers, toilets, and main lines.",
    fullDescription:
      "A backed-up sink, shower, or toilet disrupts your entire day. Texas Service Plumbing provides reliable drain snaking and declogging for residential and small-business fixtures in Farmers Branch and North Texas.",
    image: "/assets/gallery/drain-cleaning/drain-cleaning-02.jpg",
    commonProblems: [
      "Standing water in kitchen sinks, bathroom basins, or shower pans",
      "Gurgling sounds when toilets or tubs drain",
      "Hair, soap scum, and debris blockages",
      "Clogged branch or main drain lines",
    ],
    howItWorks: [
      "We inspect the clogged fixture and determine the best access point.",
      "Using professional plumbing augers/snakes, we break up or retrieve the obstruction.",
      "We flush the line thoroughly to confirm clear, steady drainage.",
    ],
    benefits: [
      "Quickly restores normal sink, tub, and toilet use",
      "Safer for pipes than harsh chemical drain cleaners",
      "Performed by experienced, licensed plumbers",
    ],
    faqs: [
      {
        question: "Are chemical drain cleaners safe for my pipes?",
        answer:
          "Repeated use of harsh chemical drain cleaners can damage certain pipes and fittings. Mechanical snaking clears the blockage safely without corrosive chemicals.",
      },
    ],
    relatedSlugs: ["clean-drain-with-jetter", "drainage-inspection-with-camera", "toilet-installation-and-plumbing-hookup"],
  },
  {
    slug: "drainage-systems-installation",
    title: "Drainage Systems Installation",
    categorySlug: "drain-services",
    categoryName: "Drain Services",
    shortDescription:
      "Complete drainage piping and system installation for new builds, additions, and replacements.",
    fullDescription:
      "Properly sloped, vented, and sealed drainage systems are essential for trouble-free plumbing. Texas Service Plumbing installs residential and small-business drainage systems, replacing deteriorated lines or adding new drain runs.",
    image: "/assets/gallery/drain-reparations/drain-reparations-02.jpg",
    commonProblems: [
      "Collapsed or severely deteriorated older drain lines",
      "Improperly sloped drains causing chronic backups",
      "New bathroom, kitchen, or laundry additions needing drain lines",
    ],
    howItWorks: [
      "We plan the drainage layout, pipe sizing, and proper slope requirements.",
      "We excavate or open access areas carefully as needed.",
      "New PVC or approved drainage piping and fittings are installed and vented.",
      "We test the system for proper flow and watertight joints.",
    ],
    benefits: [
      "Long-term reliability for your property's wastewater system",
      "Built to meet plumbing code and industry standards",
      "Reduces risk of recurring clogs and sewer odors",
    ],
    faqs: [
      {
        question: "Can you replace old cast-iron drain lines with PVC?",
        answer:
          "Yes, we regularly repair and replace aging drainage piping with durable modern PVC systems.",
      },
    ],
    relatedSlugs: ["pvc-piping-repair-and-installation", "drainage-inspection-with-camera", "home-remodeling-plumbing"],
  },
  {
    slug: "water-heater-installation-and-repair",
    title: "Water Heater Installation and Repair",
    categorySlug: "water-heater-services",
    categoryName: "Water Heater Services",
    shortDescription:
      "Complete installation and repair for residential and small-business standard tank water heaters.",
    fullDescription:
      "Consistent hot water is essential for daily comfort and business operations. Texas Service Plumbing installs and repairs gas and electric water heaters, handling everything from thermostats and heating elements to full unit replacements.",
    image: "/assets/services/our-services-1.jpg",
    commonProblems: [
      "No hot water or water turning lukewarm too quickly",
      "Water pooling around the base of the water heater tank",
      "Rust-colored hot water or rumbling sediment noises",
      "Pilot light or burner issues on gas water heaters",
    ],
    howItWorks: [
      "We inspect your existing water heater, supply lines, shut-off valves, and venting.",
      "We determine whether a targeted repair or a full replacement is the most practical option.",
      "For new installations, we safely disconnect the old unit, set the new tank, and connect water, drain pan, and gas or electric hookups.",
      "We test heating operation, pressure relief, and all connections.",
    ],
    benefits: [
      "Reliable hot water supply for your home or business",
      "Safe, code-compliant gas, electric, and venting connections",
      "Affordable rates and free estimates",
    ],
    faqs: [
      {
        question: "Do you service both gas and electric water heaters?",
        answer:
          "Yes, we install, hook up, and repair both gas and electric water heaters.",
      },
    ],
    relatedSlugs: ["tankless-water-heater-repair-and-installation", "water-heater-hookups-and-repair", "gas-and-electric"],
  },
  {
    slug: "tankless-water-heater-repair-and-installation",
    title: "Tankless Water Heater Repair and Installation",
    categorySlug: "water-heater-services",
    categoryName: "Water Heater Services",
    shortDescription:
      "Space-saving tankless water heater installation, diagnostics, and repair for on-demand hot water.",
    fullDescription:
      "Tankless water heaters deliver hot water on demand while freeing up valuable utility space. Texas Service Plumbing provides tankless water heater installation and repair to keep your unit operating efficiently.",
    image: "/assets/services/our-services-1.jpg",
    commonProblems: [
      "Inconsistent water temperature or sudden cold-water bursts",
      "Error codes or ignition failures on tankless units",
      "Mineral scale buildup reducing flow and heating efficiency",
      "Upgrading from a traditional tank to a tankless system",
    ],
    howItWorks: [
      "We evaluate your property's hot water demand, gas/electrical capacity, and venting.",
      "For repairs, we diagnose sensors, flow valves, burners, or scale issues.",
      "For installations, we mount the unit, connect water and fuel lines, and test operation.",
    ],
    benefits: [
      "Continuous on-demand hot water when properly sized",
      "Compact wall-mounted design saves floor space",
      "Professional installation and hookups by licensed plumbers",
    ],
    faqs: [
      {
        question: "Can you replace my standard tank with a tankless water heater?",
        answer:
          "Yes, we can evaluate your existing water, venting, and gas or electrical setup and provide a free estimate for a tankless installation.",
      },
    ],
    relatedSlugs: ["water-heater-installation-and-repair", "water-heater-hookups-and-repair", "gas-and-electric"],
  },
  {
    slug: "water-heater-hookups-and-repair",
    title: "Water Heater Hookups and Repair",
    categorySlug: "water-heater-services",
    categoryName: "Water Heater Services",
    shortDescription:
      "Safe water heater hookups, shut-off valves, flex lines, expansion tanks, and component repairs.",
    fullDescription:
      "Proper hookups are critical for water heater safety and longevity. Texas Service Plumbing handles water heater hookups and component repairs—including shut-off valves, supply lines, T&P relief valves, and drain lines.",
    image: "/assets/services/our-services-1.jpg",
    commonProblems: [
      "Leaking shut-off valves or corroded water supply connectors",
      "Dripping temperature and pressure (T&P) relief valves",
      "Hookups needed for a newly purchased water heater unit",
    ],
    howItWorks: [
      "We inspect the unit location, water lines, drain pan, and fuel connections.",
      "We install or replace valves, connectors, and required safety components.",
      "We test the hookup under full operating pressure and temperature.",
    ],
    benefits: [
      "Prevents leaks at connection points",
      "Ensures safe pressure relief and shut-off control",
      "Clean, reliable workmanship",
    ],
    faqs: [
      {
        question: "Can you hook up a water heater I already purchased?",
        answer:
          "Yes, we provide water heater hookup and repair services. Contact us at (214) 524-9869 to discuss your unit and schedule an estimate.",
      },
    ],
    relatedSlugs: ["water-heater-installation-and-repair", "tankless-water-heater-repair-and-installation", "copper-piping-repair-and-installation"],
  },
  {
    slug: "copper-piping-repair-and-installation",
    title: "Copper Piping Repair and Installation",
    categorySlug: "pipe-installation-and-repair",
    categoryName: "Pipe Installation and Repair",
    shortDescription:
      "Expert copper water line repair, soldering, repiping, and new copper pipe installations.",
    fullDescription:
      "Copper piping is known for durability and reliability in residential and commercial water distribution. Texas Service Plumbing repairs pinhole leaks, replaces corroded copper sections, and installs new copper lines with precision.",
    image: "/assets/gallery/reparations/reparations-02.jpg",
    commonProblems: [
      "Pinhole leaks or green oxidation along copper water pipes",
      "Leaking soldered joints or aging compression fittings",
      "Adding new copper supply lines for fixtures or water heaters",
    ],
    howItWorks: [
      "We shut off water and drain the affected copper line.",
      "Corroded or damaged copper is removed cleanly.",
      "New copper tubing and fittings are fitted, soldered, or pressed to industry standards.",
      "Lines are flushed and pressure-tested for leaks.",
    ],
    benefits: [
      "Durable, long-lasting water supply piping",
      "Clean, watertight joints performed by experienced plumbers",
      "Ideal for both repairs and new fixture supply lines",
    ],
    faqs: [
      {
        question: "Why do copper pipes develop pinhole leaks?",
        answer:
          "Over time, water chemistry, age, or abrasion can thin copper walls. Replacing affected sections restores reliable water flow.",
      },
    ],
    relatedSlugs: ["fix-leaking-and-damaged-pipes", "pvc-piping-repair-and-installation", "water-leak-detection"],
  },
  {
    slug: "pvc-piping-repair-and-installation",
    title: "PVC Piping Repair and Installation",
    categorySlug: "pipe-installation-and-repair",
    categoryName: "Pipe Installation and Repair",
    shortDescription:
      "Reliable PVC drain, waste, vent, and supply piping repair and installation.",
    fullDescription:
      "PVC piping is widely used in modern drainage, waste, vent, and certain cold-water applications. Texas Service Plumbing repairs cracked or separated PVC lines and installs new PVC piping for renovations and replacements.",
    image: "/assets/gallery/drain-reparations/drain-reparations-03.jpg",
    commonProblems: [
      "Cracked PVC drain pipes or leaking glued joints",
      "Root damage or ground shifting affecting exterior PVC lines",
      "New PVC drain or vent runs for fixture installations",
    ],
    howItWorks: [
      "We locate the damaged or unvented PVC section.",
      "We cut out compromised piping and prepare clean, square pipe ends.",
      "New schedule-rated PVC pipe and fittings are primed, cemented, and aligned.",
      "We test flow and inspect every joint for leaks.",
    ],
    benefits: [
      "Corrosion-resistant and smooth interior for better drain flow",
      "Cost-effective, durable piping solution",
      "Installed with proper slope and secure hangers",
    ],
    faqs: [
      {
        question: "Can you repair a leaking PVC drain pipe under my sink or slab?",
        answer:
          "Yes, we repair and replace PVC piping for interior drains, main lines, and outdoor drainage runs.",
      },
    ],
    relatedSlugs: ["drainage-systems-installation", "copper-piping-repair-and-installation", "fix-leaking-and-damaged-pipes"],
  },
  {
    slug: "faucet-hookups-and-installation",
    title: "Faucet Hookups and Installation",
    categorySlug: "kitchen-and-bathroom-plumbing",
    categoryName: "Kitchen and Bathroom Plumbing",
    shortDescription:
      "Clean, leak-free installation and hookup for kitchen, bathroom, laundry, and utility faucets.",
    fullDescription:
      "Upgrading or replacing a faucet improves both daily convenience and water efficiency. Texas Service Plumbing installs and hooks up all styles of kitchen, bathroom, and utility faucets, ensuring supply lines and shut-off valves are tight and dependable.",
    image: "/assets/gallery/plumbing-issues/plumbing-issues-01.jpg",
    commonProblems: [
      "Constantly dripping or stiff faucet handles",
      "Leaking around the faucet base or under-sink supply lines",
      "Installing a new kitchen pull-down or bathroom widespread faucet",
    ],
    howItWorks: [
      "We shut off under-sink angle stops and disconnect the old faucet.",
      "We clean the mounting surface and install the new faucet assembly.",
      "Supply lines and drain connections are hooked up and tested.",
    ],
    benefits: [
      "Prevents under-sink leaks that damage cabinetry",
      "Properly aligned and sealed fixture installation",
      "Fast, tidy service for homes and small businesses",
    ],
    faqs: [
      {
        question: "Do you replace angle stop valves when installing a new faucet?",
        answer:
          "If existing shut-off valves are corroded or leaking, we can replace them during the faucet installation so your fixture has reliable shut-off control.",
      },
    ],
    relatedSlugs: ["kitchen-sink-and-garbage-disposal-repair-and-installation", "wash-basin-plumbing", "home-remodeling-plumbing"],
  },
  {
    slug: "kitchen-sink-and-garbage-disposal-repair-and-installation",
    title: "Kitchen Sink and Garbage Disposal Repair and Installation",
    categorySlug: "kitchen-and-bathroom-plumbing",
    categoryName: "Kitchen and Bathroom Plumbing",
    shortDescription:
      "Installation and repair for kitchen sinks, P-traps, drain baskets, and garbage disposals.",
    fullDescription:
      "Your kitchen sink and garbage disposal work hard every day. Texas Service Plumbing repairs leaking sink drains, jammed or broken disposals, and installs new kitchen sinks and disposal units with proper drainage and sealing.",
    image: "/assets/gallery/reparations/reparations-03.jpg",
    commonProblems: [
      "Humming, jammed, or leaking garbage disposal units",
      "Leaking sink strainers, P-traps, or dishwasher drain connections",
      "Installing a new undermount, drop-in, or farmhouse kitchen sink",
    ],
    howItWorks: [
      "We inspect the sink drain assembly, P-trap, and disposal mounting.",
      "For repairs, we clear jams, replace worn seals, or fix drain connections.",
      "For installations, we mount the sink or disposal, connect plumbing and dishwasher lines, and test under full water flow.",
    ],
    benefits: [
      "Keeps kitchen cabinets dry and free from drain leaks",
      "Quiet, dependable garbage disposal operation",
      "Correct drain slope and trap configuration",
    ],
    faqs: [
      {
        question: "My garbage disposal hums but won't spin—can it be repaired?",
        answer:
          "Sometimes a jam or reset issue can be cleared, while internal motor failure or housing leaks require replacement. We'll inspect it and give you an honest recommendation.",
      },
    ],
    relatedSlugs: ["faucet-hookups-and-installation", "drain-snaking-and-declogging", "home-remodeling-plumbing"],
  },
  {
    slug: "shower-installation",
    title: "Shower Installation",
    categorySlug: "kitchen-and-bathroom-plumbing",
    categoryName: "Kitchen and Bathroom Plumbing",
    shortDescription:
      "Shower valve replacement, bathtub-to-shower plumbing rough-ins, and shower fixture installation.",
    fullDescription:
      "From replacing worn bathtub and shower valves to plumbing a full bathroom upgrade, Texas Service Plumbing delivers watertight shower installations that maintain steady temperature and pressure.",
    image: "/assets/gallery/bathtub-valve-replacement/bathtub-valve-replacement-01.jpg",
    commonProblems: [
      "Leaking showerheads or tub spouts caused by worn shower valves",
      "Sudden hot or cold temperature swings in the shower",
      "Rough-in plumbing needed for a shower remodel or new enclosure",
    ],
    howItWorks: [
      "We shut off water and access the shower valve and risers.",
      "New mixing valves, shower arms, drains, and trim are installed and secured.",
      "We pressure-test behind the wall before sealing and verify steady flow.",
    ],
    benefits: [
      "Eliminates behind-the-wall valve leaks",
      "Smooth temperature control and reliable water pressure",
      "See real examples in our Bathtub Valve Replacement gallery",
    ],
    faqs: [
      {
        question: "Can you replace an old bathtub or shower valve without redoing the whole bathroom?",
        answer:
          "In many cases, yes. Our plumbers work carefully to access and replace the valve cleanly. View our Bathtub Valve Replacement before-and-after photos in the gallery.",
      },
    ],
    relatedSlugs: ["toilet-installation-and-plumbing-hookup", "home-remodeling-plumbing", "wash-basin-plumbing"],
  },
  {
    slug: "toilet-installation-and-plumbing-hookup",
    title: "Toilet Installation and Plumbing Hookup",
    categorySlug: "kitchen-and-bathroom-plumbing",
    categoryName: "Kitchen and Bathroom Plumbing",
    shortDescription:
      "Secure toilet installation, wax ring replacement, flange repair, and supply hookups.",
    fullDescription:
      "A properly installed toilet shouldn't rock, leak at the base, or run continuously. Texas Service Plumbing handles new toilet installations, wax ring and flange repairs, and water supply hookups for homes and small businesses.",
    image: "/assets/gallery/plumbing-issues/plumbing-issues-02.jpg",
    commonProblems: [
      "Water seeping around the base of the toilet",
      "Loose or rocking toilet due to a damaged closet flange",
      "Upgrading to a new standard or comfort-height toilet",
    ],
    howItWorks: [
      "We shut off the water, drain the tank, and remove the existing toilet if replacing.",
      "We inspect the floor flange and install a new wax ring or seal.",
      "The toilet is set level, bolted securely, hooked up to the supply line, and flush-tested.",
    ],
    benefits: [
      "Prevents hidden subfloor water damage from base leaks",
      "Firm, level seating with zero wobbling",
      "Clean, prompt installation",
    ],
    faqs: [
      {
        question: "What if the toilet flange is cracked or rusted?",
        answer:
          "We inspect the closet flange every time we pull a toilet and can repair or replace damaged flanges before setting the new unit.",
      },
    ],
    relatedSlugs: ["drain-snaking-and-declogging", "shower-installation", "wash-basin-plumbing"],
  },
  {
    slug: "wash-basin-plumbing",
    title: "Wash Basin Plumbing",
    categorySlug: "kitchen-and-bathroom-plumbing",
    categoryName: "Kitchen and Bathroom Plumbing",
    shortDescription:
      "Bathroom sink, pedestal basin, and commercial wash basin drain and supply plumbing.",
    fullDescription:
      "Whether it's a residential bathroom vanity, a pedestal sink, or a commercial utility wash basin, Texas Service Plumbing installs and repairs basin drains, traps, supply lines, and faucets.",
    image: "/assets/gallery/plumbing-issues/plumbing-issues-03.jpg",
    commonProblems: [
      "Slow-draining bathroom wash basins",
      "Leaking pop-up drain assemblies or P-traps",
      "Supply and drain rough-in for new vanity or utility basins",
    ],
    howItWorks: [
      "We inspect the basin mounting, supply stops, and drain trap.",
      "We repair or install new drain assemblies, traps, and supply lines.",
      "We fill and drain the basin to verify a completely dry seal.",
    ],
    benefits: [
      "Clean, drip-free vanity and utility basin connections",
      "Properly sealed traps to prevent sewer odors",
      "Reliable service for homes and small businesses",
    ],
    faqs: [
      {
        question: "Do you install plumbing for commercial utility or hand-washing basins?",
        answer:
          "Yes, Texas Service Plumbing serves both residential properties and small businesses throughout Farmers Branch and North Texas.",
      },
    ],
    relatedSlugs: ["faucet-hookups-and-installation", "toilet-installation-and-plumbing-hookup", "drain-snaking-and-declogging"],
  },
  {
    slug: "home-remodeling-plumbing",
    title: "Home Remodeling Plumbing",
    categorySlug: "other-plumbing-services",
    categoryName: "Other Plumbing Services",
    shortDescription:
      "Kitchen, bathroom, and laundry room plumbing reroutes, rough-ins, and fixture installations for remodels.",
    fullDescription:
      "Remodeling a kitchen, bathroom, or utility area often requires moving water supply lines, relocating drains, and installing new fixtures. Texas Service Plumbing partners with homeowners and small businesses to ensure remodel plumbing is done right the first time.",
    image: "/assets/gallery/reparations/reparations-04.jpg",
    commonProblems: [
      "Relocating sinks, showers, tubs, or toilets during a renovation",
      "Upgrading outdated galvanized or corroded piping behind open walls",
      "Adding new fixture hookups for laundry rooms or wet bars",
    ],
    howItWorks: [
      "We review your remodel layout and fixture locations.",
      "We complete rough-in water and drain piping while walls/floors are accessible.",
      "After finishes are complete, we return for trim-out and final fixture hookups.",
    ],
    benefits: [
      "Done right the first time before walls are closed",
      "Clean copper, PVC, and drainage work built to code",
      "Experienced with residential and small-business renovations",
    ],
    faqs: [
      {
        question: "When should I call a plumber during a home remodel?",
        answer:
          "Call early in the planning phase so supply and drain rough-ins can be coordinated before framing, tile, or drywall is installed.",
      },
    ],
    relatedSlugs: ["shower-installation", "kitchen-sink-and-garbage-disposal-repair-and-installation", "drainage-systems-installation"],
  },
  {
    slug: "sump-pump-installation",
    title: "Sump Pump Installation",
    categorySlug: "other-plumbing-services",
    categoryName: "Other Plumbing Services",
    shortDescription:
      "Dependable sump pump installation and discharge piping to help protect low-lying areas from water accumulation.",
    fullDescription:
      "Heavy North Texas rainstorms or groundwater seepage can threaten crawlspaces, basements, and low-lying utility areas. Texas Service Plumbing installs sump pumps and proper check-valved discharge piping to move unwanted water safely away from your property.",
    image: "/assets/gallery/drain-reparations/drain-reparations-04.jpg",
    commonProblems: [
      "Standing water in crawlspaces or low utility rooms after rain",
      "Aging or failing sump pumps that no longer cycle properly",
      "Missing check valves causing water to flow back into the pit",
    ],
    howItWorks: [
      "We assess the low point, basin requirements, and discharge routing.",
      "We install the sump pump, float switch, check valve, and PVC discharge line.",
      "We test the float trigger and pump cycle to confirm reliable operation.",
    ],
    benefits: [
      "Helps protect foundations and interior spaces from water intrusion",
      "Automatic float-activated pumping when water rises",
      "Proper check-valve and discharge piping installation",
    ],
    faqs: [
      {
        question: "Do you install the discharge piping along with the sump pump?",
        answer:
          "Yes, we install the sump pump unit, check valve, and PVC discharge line as a complete working setup.",
      },
    ],
    relatedSlugs: ["drainage-systems-installation", "pvc-piping-repair-and-installation", "water-leak-detection"],
  },
  {
    slug: "gas-and-electric",
    title: "Gas and Electric",
    categorySlug: "other-plumbing-services",
    categoryName: "Other Plumbing Services",
    shortDescription:
      "Gas pipe repair, gas line hookups, and gas & electric water heater and appliance plumbing connections.",
    fullDescription:
      "Gas piping and water heater fuel connections demand strict safety and precision. Texas Service Plumbing provides gas pipe repairs, leak checks, pressure testing, and gas or electric plumbing hookups for water heaters and household appliances.",
    image: "/assets/gallery/gas-pipe/gas-pipe-01.jpg",
    commonProblems: [
      "Suspected gas pipe leaks or aging black-iron gas lines",
      "Gas or electric hookups required for new water heaters",
      "Gas line repairs or shut-off valve replacements",
    ],
    howItWorks: [
      "We inspect gas piping, shut-off valves, and appliance connections.",
      "Repairs or new gas pipe installations are completed with approved materials and thread sealants.",
      "We perform thorough leak and pressure testing before restoring service.",
    ],
    benefits: [
      "Safety-first approach by licensed, insured, and bonded professionals",
      "Experienced with both gas and electric water heater configurations",
      "Real gas pipe repair examples visible in our Photo Gallery",
    ],
    faqs: [
      {
        question: "Do you work on gas lines for water heaters and plumbing appliances?",
        answer:
          "Yes, we handle gas pipe repairs, installations, and gas and electric water heater hookups. View our Gas Pipe gallery for examples of our work.",
      },
    ],
    relatedSlugs: ["water-heater-installation-and-repair", "water-heater-hookups-and-repair", "copper-piping-repair-and-installation"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(categorySlug: string): ServiceItem[] {
  return SERVICES.filter((s) => s.categorySlug === categorySlug);
}
