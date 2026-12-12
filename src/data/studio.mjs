export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
  { label: 'Team', path: '/team' },
];

export const washStages = [
  { name: 'Dirty', image: 'dirty', title: 'Start with dirt', description: 'Every wash starts with a look at the finish.' },
  { name: 'Foam', image: 'foam', title: 'Lay on the foam', description: 'Snow foam loosens the dirt on the paint.' },
  { name: 'Rinse', image: 'rinse', title: 'Rinse it clear', description: 'A pressure rinse washes the foam away.' },
  { name: 'Clean', image: 'clean', title: 'See the finish', description: 'The clean paint catches the studio lights.' },
];

export const packages = [
  {
    name: 'Rinse',
    price: '$39',
    summary: 'A hand wash and dry for routine exterior care.',
    includes: ['Exterior prewash', 'Hand wash', 'Filtered air dry'],
  },
  {
    name: 'Restore',
    price: '$149',
    summary: 'More time for exterior decontamination and interior cleaning.',
    includes: ['Hand wash and dry', 'Clay bar treatment', 'Interior detail'],
  },
  {
    name: 'Showroom',
    price: '$590',
    summary: 'A package for paint refinement and exterior protection.',
    includes: ['Paint preparation', 'Machine polishing', 'Ceramic coating'],
  },
];

export const team = [
  { title: 'Marco Reyes', description: 'Paint inspection and correction.' },
  { title: 'Jonah Pike', description: 'Exterior washing and decontamination.' },
  { title: 'Theo Lang', description: 'Interior surfaces, upholstery and leather.' },
  { title: 'Sam Okafor', description: 'Coatings and finish protection.' },
];

export const bays = [
  { title: 'Wash', description: 'Start with the paint, wheels and glass.' },
  { title: 'Decontamination', description: 'Remove deposits that a wash leaves behind.' },
  { title: 'Correction & protection', description: 'Refine the finish and prepare it for protection.' },
  { title: 'Interior', description: 'Give seats, carpets and trim their own work area.' },
];

export const products = [
  { title: 'Snow foam', description: 'Loosens dirt during the exterior prewash.' },
  { title: 'Iron and tar remover', description: 'Targets bonded deposits on suitable surfaces.' },
  { title: 'Ceramic coating', description: 'Adds a protective layer to prepared paint.' },
  { title: 'Leather and trim care', description: 'Cleans and conditions compatible interior surfaces.' },
];

export const questions = [
  { title: 'Which package should I choose?', description: 'Start with Rinse for a maintenance wash. Consider Restore for a deeper clean or Showroom for finish work.' },
  { title: 'Can I choose an individual service?', description: 'Yes. The service menu lists individual treatments alongside the packages.' },
  { title: 'How long does a visit take?', description: 'The estimated time is listed on each service page. Coatings and correction may need additional time.' },
  { title: 'Do you work on the interior?', description: 'Interior Detail includes upholstery, carpets, leather and trim.' },
  { title: 'Is pricing in this demo final?', description: 'The prices are examples. They do not create a quote or a reservation.' },
  { title: 'Can I book a real appointment here?', description: 'This is a local demonstration. It does not reserve appointments or send requests.' },
];
