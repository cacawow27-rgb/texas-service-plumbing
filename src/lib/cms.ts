import { promises as fs } from "fs";
import path from "path";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";
import { VIDEOS, type VideoItem } from "@/data/videos";
import { COUPONS, type CouponItem } from "@/data/coupons";

export interface CMSOverrides {
  photos: GalleryItem[];
  videos: VideoItem[];
  coupons: CouponItem[];
}

export interface StoredSubmission {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  city: string;
  message: string;
  attachmentNames: string[];
  deliveryStatus: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const OVERRIDES_FILE = path.join(DATA_DIR, "cms-overrides.json");
const SUBMISSIONS_FILE = path.join(DATA_DIR, "submissions.json");

export async function readCMSOverrides(): Promise<CMSOverrides> {
  try {
    const raw = await fs.readFile(OVERRIDES_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return {
      photos: Array.isArray(parsed.photos) ? parsed.photos : [],
      videos: Array.isArray(parsed.videos) ? parsed.videos : [],
      coupons: Array.isArray(parsed.coupons) ? parsed.coupons : [],
    };
  } catch {
    return { photos: [], videos: [], coupons: [] };
  }
}

export async function writeCMSOverrides(data: CMSOverrides): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(OVERRIDES_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export async function getAllGalleryItems(): Promise<GalleryItem[]> {
  const overrides = await readCMSOverrides();
  return [...overrides.photos, ...GALLERY_ITEMS];
}

export async function getAllVideos(): Promise<VideoItem[]> {
  const overrides = await readCMSOverrides();
  return [...overrides.videos, ...VIDEOS];
}

export async function getAllCoupons(): Promise<CouponItem[]> {
  const overrides = await readCMSOverrides();
  return [...overrides.coupons, ...COUPONS];
}

export async function getSubmissions(): Promise<StoredSubmission[]> {
  try {
    const raw = await fs.readFile(SUBMISSIONS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
