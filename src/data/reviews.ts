export interface VerifiedReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  source: string;
  date: string;
  text: string;
}

/**
 * Verified customer reviews structure.
 * Intentionally empty until genuine, verifiable reviews are imported by the business.
 * Never populate with fabricated testimonials.
 */
export const VERIFIED_REVIEWS: VerifiedReview[] = [];
