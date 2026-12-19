export interface BusinessHour {
  day: string;
  dayIndex: number; // 0 = Sunday, 6 = Saturday
  open: string | null; // "08:00" 24h format
  close: string | null; // "20:00" 24h format
  display: string;
}

export const BUSINESS_INFO = {
  name: "Texas Service Plumbing",
  phone: "(214) 524-9869",
  phoneHref: "tel:+12145249869",
  email: "texasserviceplumbing@hotmail.com",
  emailHref: "mailto:texasserviceplumbing@hotmail.com",
  address: {
    street: "3071 Longmeade Dr",
    city: "Farmers Branch",
    state: "Texas",
    stateAbbr: "TX",
    zip: "75234",
    country: "United States",
    full: "3071 Longmeade Dr, Farmers Branch, Texas 75234",
    lat: 32.9277,
    lng: -96.8748,
  },
  timezone: "America/Chicago",
  description:
    "Texas Service Plumbing is a full-service plumbing company based in Farmers Branch, Texas, providing residential and small-business plumbing repair and installation services.",
  mission:
    "We know that unexpected plumbing repairs can be expensive, not to mention the damage it can cause to one of your most valuable assets – your home or business. Our mission is to improve your quality of life and peace of mind. We always get the job done right the first time and strive to do it at rates that are affordable.",
  positioning: [
    "Over 10 years of experience",
    "Licensed, insured and bonded professionals",
    "Affordable plumbing services",
    "Quality workmanship",
    "Reliable plumbing repairs",
    "Free estimates",
  ],
  logoPath: "/assets/logo/texas-service-plumbing-logo.png",
  vanImagePath: "/assets/hero/home-2.jpg",
  heroWrenchImagePath: "/assets/hero/home-1.jpg",
  hours: [
    { day: "Sunday", dayIndex: 0, open: null, close: null, display: "Closed" },
    { day: "Monday", dayIndex: 1, open: "08:00", close: "20:00", display: "8:00 AM – 8:00 PM" },
    { day: "Tuesday", dayIndex: 2, open: "08:00", close: "20:00", display: "8:00 AM – 8:00 PM" },
    { day: "Wednesday", dayIndex: 3, open: "08:00", close: "20:00", display: "8:00 AM – 8:00 PM" },
    { day: "Thursday", dayIndex: 4, open: "08:00", close: "20:00", display: "8:00 AM – 8:00 PM" },
    { day: "Friday", dayIndex: 5, open: "08:00", close: "20:00", display: "8:00 AM – 8:00 PM" },
    { day: "Saturday", dayIndex: 6, open: "08:00", close: "17:30", display: "8:00 AM – 5:30 PM" },
  ] as BusinessHour[],
  social: {
    facebook: "https://facebook.com/txsserviceplumbing",
    instagram: "https://instagram.com/texasserviceplumbing",
    youtube: "https://youtube.com/channel/UCdKvf34L85Dql3uiDB2HGvg",
  },
  directories: [
    {
      name: "HomeAdvisor",
      badge: "Best Rated",
      url: "https://www.homeadvisor.com/rated.TexasServicePlumbing.48435959.html",
      description: "View our verified HomeAdvisor profile and service listing.",
    },
    {
      name: "Angi (Angie's List)",
      badge: "Best Rated",
      url: "https://www.angieslist.com/companylist/us/tx/farmers-branch/texas-service-plumbing-reviews-8714274.htm",
      description: "Read customer feedback and ratings on Angi.",
    },
    {
      name: "Thumbtack",
      badge: "Best Rated",
      url: "https://www.thumbtack.com/tx/dallas/plumbing/texas-service-plumbing/service/121020147315680341?project_pk=401777790834737156",
      description: "Explore our Thumbtack service profile for Dallas & North Texas.",
    },
    {
      name: "Yelp",
      badge: "Find Us On",
      url: "https://www.yelp.com/biz/texas-service-plumbing-dallas",
      description: "Check out Texas Service Plumbing on Yelp.",
    },
    {
      name: "Google",
      badge: "Find Us",
      url: "https://www.google.com/search?q=Texas+Service+Plumbing+Farmers+Branch+TX",
      description: "Find Texas Service Plumbing on Google Search & Maps.",
    },
  ],
};
