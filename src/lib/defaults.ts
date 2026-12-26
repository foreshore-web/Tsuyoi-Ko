// Default site content. Seeded into the database on first run, then edited in /admin.
// Demo content for a fictional studio: every name, time, price and address is invented.

export type Img = string; // image id in the images table ('' = none)

export interface Program {
  id: string; name: string; ages: string; minAge: number; maxAge: number; length: string;
  blurb: string; learns: string[]; price: string; monthlyFee: number; image: Img; alt: string;
}
export interface Session { id: string; day: number; program: string; start: string; end: string }

export const defaultContent = {
  seo: {
    title: 'Tsuyoi Ko · Kids’ Taekwondo in Antigonish, NS',
    description: 'Tsuyoi Ko (強い子, strong kid) is a kids’ taekwondo studio in Antigonish, Nova Scotia. Classes for ages 4–14. Book a free trial class.',
  },
  studio: {
    name: 'Tsuyoi Ko',
    kanji: '強い子',
    street: '2nd floor, 101 Main Street',
    town: 'Antigonish, NS',
    postal: 'B2G 2B5',
    parking: 'Free parking behind the building.',
    phone: '(902) 555-0142',
    email: 'hello@tsuyoiko.example',
    deskHours: [
      { days: 'Mon – Thu', hours: '4:00 – 7:30 PM' },
      { days: 'Friday', hours: '5:30 – 7:30 PM' },
      { days: 'Saturday', hours: '8:30 AM – 12:00 PM' },
      { days: 'Sunday', hours: 'Closed' },
    ],
  },
  hero: {
    image: 'flying-kick',
    alt: 'A boy in a white uniform and black belt mid-air in a jumping kick, framed by a red neon light',
    nameLine1: 'Tsuyoi',
    nameLine2: 'Ko',
    ledeStrong: 'Strong kid.',
    lede: 'Taekwondo for ages 4–14 in Antigonish, Nova Scotia.',
    cta: 'Book a free trial',
    nextFallback: 'Classes Monday to Saturday, after school and Saturday mornings.',
  },
  traits: {
    heading: 'Strong looks like this',
    lede: 'Kicks are the fun part. What they take home is the rest.',
    items: [
      { word: 'Confidence', line: 'Standing tall, looking up, using a big voice when it counts.', image: 'girl-closeup', alt: 'A girl with a red belt looking straight at the camera in a guard stance' },
      { word: 'Focus', line: 'Eyes on the target. Listening the first time. Finishing the set.', image: 'girl-closeup-no-glove-punch', alt: 'A girl with pigtails throwing a punch, eyes locked forward' },
      { word: 'Respect', line: 'Bow in, bow out. Every partner gets thanked, every time.', image: 'taekwondo-kids-group', alt: 'A group of students in white uniforms standing together and smiling' },
      { word: 'Grit', line: 'Missing the board, resetting, and breaking it on the next try.', image: 'boy-closeup-3', alt: 'A boy in a black-collared uniform standing calmly under red light' },
    ],
  },
  programs: {
    heading: 'Pick their class',
    lede: 'Grouped by age, so a shy six-year-old is never on the mat with a twelve-year-old.',
    linkLabel: 'Try {program} free',
    items: [
      { id: 'tigers', name: 'Little Tigers', ages: 'Ages 4–6', minAge: 4, maxAge: 6, length: '30 min', blurb: 'Balance, listening and the loudest kihap in the building. Games first, kicks second, and every class ends with a high five.', learns: ['Stances and front kicks', 'Taking turns, waiting, listening', 'Stripe tests every 6 weeks'], price: '$85 / month', monthlyFee: 85, image: 'group-landscape', alt: 'A row of smiling young students in white uniforms with red collars' },
      { id: 'juniors', name: 'Juniors', ages: 'Ages 7–10', minAge: 7, maxAge: 10, length: '45 min', blurb: 'Forms, kicking drills and their first board break. Juniors start leading warm-ups and learn to coach a partner.', learns: ['Poomsae forms and combinations', 'Board breaking from yellow belt', 'Light, padded partner drills'], price: '$105 / month', monthlyFee: 105, image: 'group-kicking', alt: 'Two boys holding high side kicks in a line of students on a dark mat' },
      { id: 'youth', name: 'Youth', ages: 'Ages 11–14', minAge: 11, maxAge: 14, length: '60 min', blurb: 'Olympic-style sparring, real self-defence and leadership. Senior students help run Little Tigers on Saturdays.', learns: ['Sparring in full protective gear', 'Self-defence and boundaries', 'Assistant-coach program'], price: '$105 / month', monthlyFee: 105, image: 'taekwondo-kids-group-punching', alt: 'A focused boy in red sparring gloves throwing a punch, classmates behind him' },
      { id: 'family', name: 'Family Sparring', ages: 'Kids 7+ with a grown-up', minAge: 7, maxAge: 14, length: '60 min', blurb: 'Friday night, one kid and one adult, padded up. Nobody goes easy on the grown-ups.', learns: ['Pad work and partner drills', 'No experience needed for adults', 'Included with Unlimited'], price: '$40 / month add-on', monthlyFee: 40, image: 'girl-closeup-punch-1', alt: 'A girl in a red sparring glove throwing a straight punch' },
    ] as Program[],
  },
  schedule: {
    heading: 'The week',
    lede: 'All times Atlantic. Arrive ten minutes early to change and bow in.',
    restDay: 'Rest day. Stretch, eat, sleep.',
    sessions: [
      { id: 'mon-tigers', day: 1, program: 'tigers', start: '16:30', end: '17:00' },
      { id: 'mon-juniors', day: 1, program: 'juniors', start: '17:15', end: '18:00' },
      { id: 'mon-youth', day: 1, program: 'youth', start: '18:15', end: '19:15' },
      { id: 'tue-juniors', day: 2, program: 'juniors', start: '17:15', end: '18:00' },
      { id: 'tue-youth', day: 2, program: 'youth', start: '18:15', end: '19:15' },
      { id: 'wed-tigers', day: 3, program: 'tigers', start: '16:30', end: '17:00' },
      { id: 'wed-juniors', day: 3, program: 'juniors', start: '17:15', end: '18:00' },
      { id: 'wed-youth', day: 3, program: 'youth', start: '18:15', end: '19:15' },
      { id: 'thu-tigers', day: 4, program: 'tigers', start: '16:30', end: '17:00' },
      { id: 'thu-juniors', day: 4, program: 'juniors', start: '17:15', end: '18:00' },
      { id: 'fri-family', day: 5, program: 'family', start: '18:00', end: '19:00' },
      { id: 'sat-tigers', day: 6, program: 'tigers', start: '09:00', end: '09:30' },
      { id: 'sat-juniors', day: 6, program: 'juniors', start: '09:45', end: '10:30' },
      { id: 'sat-youth', day: 6, program: 'youth', start: '10:45', end: '11:45' },
    ] as Session[],
  },
  bands: {
    pricingImage: 'boy-closeup',
    pricingAlt: 'A young boy with a black belt standing in a guard stance under a red neon line',
    beltsImage: 'girl-closeup-one-arm',
    beltsAlt: 'A girl with a red belt and white sparring gloves throwing a punch, classmates blurred behind her',
  },
  pricing: {
    heading: 'Prices, straight up',
    lede: 'Month to month. No sign-up fee, no contracts.',
    demoNote: 'Demo prices for a fictional studio.',
    siblingDiscount: 15,
    plans: [
      { name: 'Free trial', price: '$0', per: 'one class', lines: ['One full class in your kid’s age group', 'Loaner uniform, keep the white belt', 'Ten minutes with the coach after'], featured: true, cta: 'Book it' },
      { name: 'Little Tigers', price: '$85', per: 'per month', lines: ['Two classes a week', 'Ages 4–6', 'Uniform included from month two'], featured: false, cta: '' },
      { name: 'Juniors & Youth', price: '$105', per: 'per month', lines: ['Two classes a week', 'Ages 7–14', 'Uniform included from month two'], featured: false, cta: '' },
      { name: 'Unlimited', price: '$139', per: 'per month', lines: ['Every class in your age group', 'Friday Family Sparring included', 'Ages 7–14'], featured: false, cta: '' },
    ],
    notes: [
      'Siblings save 15% on every additional kid.',
      'Belt tests are $35, roughly every three months.',
      'No contracts. Stop any time with 30 days’ notice.',
      'Prices in Canadian dollars, plus HST.',
    ],
  },
  belts: {
    heading: 'White belt to black belt',
    lede: 'Kids test about every three months. With steady training, a junior black belt (poom) takes three to four years.',
    items: [
      { name: 'White', hex: '#f6f6f4', when: 'Day one' },
      { name: 'Yellow', hex: '#f4c51c', when: 'Around month 6' },
      { name: 'Green', hex: '#2fa65a', when: 'Around month 12' },
      { name: 'Blue', hex: '#2f63e0', when: 'Around month 18' },
      { name: 'Red', hex: '#e2232f', when: 'Around month 24' },
      { name: 'Black', hex: '#000000', when: 'Year 3–4' },
    ],
  },
  coaches: {
    heading: 'Your coaches',
    lede: 'Certified black belts, first aid trained and vulnerable sector checked.',
    demoNote: 'Demo coaches: these people are fictional.',
    items: [
      { name: 'Master Hana Seo', rank: '5th Dan · Head instructor', line: 'Started at six, competed nationally for nine years, opened Tsuyoi Ko to teach the kid she used to be.', image: 'master-hana-seo', alt: 'Master Hana Seo smiling with arms crossed in a black-collared uniform' },
      { name: 'Coach Liam MacIsaac', rank: '3rd Dan · Juniors & Youth', line: 'Antigonish born, StFX kinesiology grad, has broken roughly 2,000 boards and still counts.', image: 'coach-liam-macisaac', alt: 'Coach Liam MacIsaac smiling with arms crossed in a black-collared uniform' },
      { name: 'Coach Priya Raman', rank: '2nd Dan · Little Tigers', line: 'Early childhood educator by day. Knows exactly how long a four-year-old can stand still (eleven seconds).', image: 'coach-priya-raman', alt: 'Coach Priya Raman smiling with arms crossed in a black-collared uniform' },
    ],
    oathIntro: 'The oath. We say it at the end of every class.',
    oath: [
      'I will be strong in body and kind in heart.',
      'I will listen first and try my best.',
      'I will tell the truth, even when it’s hard.',
      'I will use taekwondo to protect, never to bully.',
    ],
  },
  faq: {
    heading: 'Parents ask',
    items: [
      { q: 'My kid has never done a sport. Is that okay?', a: 'That’s most of our first-timers. Every class is split by age and belt, and white belts get a coach right beside them for the first few weeks.' },
      { q: 'What should they wear to the free trial?', a: 'Comfy clothes like a t-shirt and track pants. Taekwondo is barefoot. We lend a uniform for the class, and they keep the white belt.' },
      { q: 'Is it safe?', a: 'Little Tigers do no contact at all. Partner work starts in Juniors with pads, and sparring only happens in full protective gear. We keep one coach to every eight kids, and all coaches hold first aid and vulnerable sector checks.' },
      { q: 'Can I stay and watch?', a: 'Please do. There’s a parent bench along the window wall, and siblings are welcome.' },
      { q: 'Wait, isn’t taekwondo Korean?', a: 'It is, and we teach World Taekwondo curriculum. The name is Japanese: 強い子, “tsuyoi ko,” means strong kid. Master Seo grew up between Korea and Japan and the phrase stuck.' },
      { q: 'Do we need to sign a contract?', a: 'No. Pay month to month and stop any time with 30 days’ notice.' },
    ],
  },
  trial: {
    heading: 'Book a free trial',
    lede: 'One class, a loaner uniform, and ten minutes with the coach after. We’ll confirm a time within one business day.',
    image: 'boy-closeup-2',
    alt: 'A boy in a black-collared uniform in a guard stance, a red neon line behind him',
    labelParent: 'Your name',
    labelEmail: 'Email',
    labelPhone: 'Phone',
    kidsHeading: 'Kid’s info',
    labelChild: 'Kid’s first name',
    labelAge: 'Age',
    labelProgram: 'Class',
    labelSession: 'Day and time',
    programHint: 'Pick an age and we’ll suggest the right class.',
    labelNotes: 'Anything we should know?',
    notesPlaceholder: 'Allergies, nerves, a best friend who’s coming too…',
    addKid: 'Add another kid',
    removeKid: 'Remove',
    siblingNote: 'Siblings save {discount}% on every additional kid once you join.',
    privacy: 'We only use this to arrange your trial.',
    submit: 'Book my free trial',
    thankYouTitle: 'You’re on the mat.',
    thankYouMessage: 'Thanks, {parent}. We’ve saved a spot for {kids}. Check {email} for the details, and we’ll confirm within one business day.',
    againLabel: 'Book another family',
  },
  email: {
    fromName: 'Tsuyoi Ko Taekwondo',
    subject: 'Your free trial at Tsuyoi Ko is booked',
    body: 'Hi {parent},\n\nThanks for booking a free trial at Tsuyoi Ko. Here’s what we have:\n\n{trials}\n\nWhat to bring: comfy clothes, a water bottle, and bare feet on the mat. We’ll lend a uniform.\n\nArrive ten minutes early so we can say hi and get changed.\n\nSee you on the mat,\nMaster Hana Seo\nTsuyoi Ko Taekwondo · {studio_phone}',
  },
  visit: { heading: 'Find the dojang' },
  footer: {
    privacy: 'Trial requests are used only to contact you about the class you asked for, are never sold or shared, and are deleted after 12 months, in line with Canada’s PIPEDA. This site sets no tracking cookies.',
    accessibility: 'We aim for WCAG 2.2 AA. If anything here is hard to use, call or email and we’ll fix it.',
    demo: 'Tsuyoi Ko is a fictional studio built as a design demo. Names, class times, prices, the address and phone number are invented, and the photos are illustrative.',
    credit: 'Design by Ankit Luthra',
    creditName: 'Ankit Luthra',
    creditUrl: '',
    copyright: '© {year} Tsuyoi Ko Taekwondo. All rights reserved.',
    staffLogin: 'Staff login',
  },
};

export type Content = typeof defaultContent;
