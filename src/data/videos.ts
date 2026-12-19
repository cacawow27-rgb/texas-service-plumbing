export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  thumbnail: string;
  category: string;
  description: string;
}

export const VIDEOS: VideoItem[] = [
  {
    id: "vid-1",
    youtubeId: "xe7lyUfIQoo",
    title: "Service Plumbing",
    thumbnail: "/assets/videos/xe7lyUfIQoo.jpg",
    category: "General Plumbing",
    description:
      "Overview of residential and small-business plumbing repair and installation work by Texas Service Plumbing.",
  },
  {
    id: "vid-2",
    youtubeId: "RpMB8jcor0s",
    title: "How Having Plumbing Issues Might Look Like",
    thumbnail: "/assets/videos/RpMB8jcor0s.jpg",
    category: "Diagnostics",
    description:
      "Real-world examples of common household and commercial plumbing issues encountered in the field.",
  },
  {
    id: "vid-3",
    youtubeId: "nyGXnnJWuZY",
    title: "Example of Plumbing Issues",
    thumbnail: "/assets/videos/nyGXnnJWuZY.jpg",
    category: "Repairs",
    description:
      "Field look at pipe and fixture issues and why timely professional repair helps protect your property.",
  },
  {
    id: "vid-4",
    youtubeId: "X3UjclCkSbg",
    title: "Water Heaters & More",
    thumbnail: "/assets/videos/X3UjclCkSbg.jpg",
    category: "Water Heaters",
    description:
      "Water heater installation, hookups, and plumbing system service by Texas Service Plumbing.",
  },
  {
    id: "vid-5",
    youtubeId: "2zTR3EROPdo",
    title: "Sewer Issues & Other Examples",
    thumbnail: "/assets/videos/2zTR3EROPdo.jpg",
    category: "Drain & Sewer",
    description:
      "Examples of sewer line and drainage problems addressed by our licensed plumbing team.",
  },
  {
    id: "vid-6",
    youtubeId: "I3LgEmdkewk",
    title: "Texas Service Plumbing Services",
    thumbnail: "/assets/videos/I3LgEmdkewk.jpg",
    category: "Company",
    description:
      "A closer look at the plumbing services offered across Farmers Branch, Carrollton, and North Texas.",
  },
];
