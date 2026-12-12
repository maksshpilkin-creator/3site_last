export const services = [
  {
    slug: 'hand-wash-and-dry',
    name: 'Hand Wash & Dry',
    duration: '45 min',
    summary: 'A gentle exterior wash for the paint, wheels and glass.',
    imageDescription: 'A detailer rinsing foam from a blue fender.',
    includes: ['Loosen road grime with a prewash', 'Wash the exterior by hand', 'Dry seams and trim with filtered air'],
  },
  {
    slug: 'interior-detail',
    name: 'Interior Detail',
    duration: '2 hours',
    summary: 'A thorough clean for upholstery, leather and the surfaces you touch every day.',
    imageDescription: 'A soft brush cleaning around a car’s center console.',
    includes: ['Vacuum seats, carpets and crevices', 'Steam-clean suitable surfaces', 'Clean and condition leather'],
  },
  {
    slug: 'clay-bar-treatment',
    name: 'Clay Bar Treatment',
    duration: '1 hour',
    summary: 'Remove bonded contaminants so clean paint feels smooth again.',
    imageDescription: 'A gloved hand working with blue detailing clay on a wet hood.',
    includes: ['Remove embedded iron particles', 'Treat suitable panels with detailing clay', 'Check the finish for remaining rough patches'],
  },
  {
    slug: 'paint-correction',
    name: 'Paint Correction',
    duration: '1 day',
    summary: 'Machine polishing to reduce swirls and improve the clarity of the finish.',
    imageDescription: 'A machine polisher working on a blue quarter panel.',
    includes: ['Measure and inspect the paint', 'Test and machine-polish suitable panels', 'Check the finish for haze and fine marks'],
  },
  {
    slug: 'ceramic-coating',
    name: 'Ceramic Coating',
    duration: '1–2 days',
    summary: 'A protective coating that makes routine exterior cleaning easier.',
    imageDescription: 'An applicator pad spreading ceramic coating across blue paint.',
    includes: ['Clean and prepare the paint', 'Apply the ceramic coating to prepared panels', 'Allow the finish to cure before handover'],
  },
  {
    slug: 'wheel-and-caliper-detail',
    name: 'Wheel & Caliper Detail',
    duration: '1.5 hours',
    summary: 'Focused cleaning for wheel faces, barrels and accessible brake calipers.',
    imageDescription: 'A detailing brush cleaning a black alloy wheel.',
    includes: ['Clean wheel faces and barrels', 'Remove grime from accessible calipers', 'Apply protection to suitable wheel surfaces'],
  },
  {
    slug: 'headlight-restoration',
    name: 'Headlight Restoration',
    duration: '1 hour',
    summary: 'Restore clarity to suitable hazy headlight lenses.',
    imageDescription: 'A polishing pad restoring a headlight lens.',
    includes: ['Wet-sand oxidized surfaces as needed', 'Polish the lenses for clarity', 'Apply UV protection to the restored finish'],
  },
  {
    slug: 'engine-bay-clean',
    name: 'Engine Bay Clean',
    duration: '1.5 hours',
    summary: 'Careful cleaning of accessible surfaces under the hood.',
    imageDescription: 'A detailing brush cleaning around an engine cover.',
    includes: ['Loosen built-up grease with a controlled rinse', 'Clean around sensitive components by hand', 'Treat suitable plastic and rubber trim'],
  },
];

export function servicePath(service) {
  return `/services/${service.slug}`;
}
