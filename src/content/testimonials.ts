/**
 * Real parent quotes only, with written permission. Never invent one.
 * While this list is empty the testimonials section is not rendered.
 */
export type Testimonial = { quote: { de: string; en: string }; author: string; place: string };
export const testimonials: Testimonial[] = [];
