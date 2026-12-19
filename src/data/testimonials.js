/**
 * Client Testimonials — SHETTIYAR GROUP
 *
 * Set `hasVerifiedTestimonials: true` and populate `testimonialsData` with
 * genuine, client-authorised quotes only. Never invent customer reviews.
 */
export const hasVerifiedTestimonials = false;

export const testimonialsNotice =
  'SHETTIYAR GROUP publishes client endorsements strictly with written client attribution. Verified partner quotes are added here once formally approved for publication.';

export const testimonialsData = [];

export const showTestimonialsSection =
  hasVerifiedTestimonials && testimonialsData.length > 0;
