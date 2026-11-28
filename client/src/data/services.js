export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Therapies' },
  { id: 'thai', label: 'Thai & Stretching' },
  { id: 'ayurvedic', label: 'Kerala Ayurvedic' },
  { id: 'aroma', label: 'Aroma & Deep Tissue' },
  { id: 'jacuzzi', label: 'Jacuzzi & Couples' },
  { id: 'targeted', label: 'Express & Home Visits' },
];

export const MOOD_FILTERS = [
  { id: 'stress', label: 'Stress Relief', category: 'aroma' },
  { id: 'posture', label: 'Stiffness & Posture', category: 'thai' },
  { id: 'couple', label: 'Couple & Jacuzzi', category: 'jacuzzi' },
  { id: 'healing', label: 'Traditional Ayurveda', category: 'ayurvedic' },
];

// Demo rates (₹) — structured cleanly for instant updates with the store's final rate card
export const SERVICES = [
  {
    id: 'thai-dry',
    category: 'thai',
    name: 'Traditional Thai Dry Massage',
    tagline: 'Assisted yoga-inspired stretching & acupressure',
    description:
      'Performed on a cushioned floor mat in comfortable loose attire without oil. Rhythmic palm pressure and guided stretches release deep joint stiffness and restore energy.',
    benefits: ['Improves flexibility', 'Unlocks back & hip tightness', 'Oil-free therapy'],
    badge: 'Signature',
    moods: ['posture'],
    image: '/images/thai-massage.jpg',
    options: [
      { duration: '60 min', price: 1499 },
      { duration: '90 min', price: 2099 },
    ],
  },
  {
    id: 'full-body-stretching',
    category: 'thai',
    name: 'Full Body Stretching & Shiatsu',
    tagline: 'Meridian energy alignment & posture recovery',
    description:
      'Combines Japanese Shiatsu thumb-pressure points with gentle full-body Thai elongation—ideal for IT professionals, athletes, and travelers around Patia & Infocity.',
    benefits: ['Relieves desk posture strain', 'Boosts circulation', 'Restores mobility'],
    badge: null,
    moods: ['posture'],
    image: '/images/thai-massage.jpg',
    options: [
      { duration: '60 min', price: 1599 },
      { duration: '90 min', price: 2199 },
    ],
  },
  {
    id: 'kerala-abhyanga',
    category: 'ayurvedic',
    name: 'Authentic Kerala Abhyanga Therapy',
    tagline: 'Warm medicated herbal oil full-body ritual',
    description:
      'Traditional synchronized strokes using warm, herbal-infused Ayurvedic oils prepared to nourish fatigued tissues, calm the nervous system, and promote deep restorative sleep.',
    benefits: ['Detoxifies & nourishes skin', 'Calms vata & fatigue', 'Warm herbal oils'],
    badge: 'Most Popular',
    moods: ['healing', 'stress'],
    image: '/images/ayurveda-kerala.jpg',
    options: [
      { duration: '60 min', price: 1699 },
      { duration: '90 min', price: 2399 },
    ],
  },
  {
    id: 'holistic-rejuvenation',
    category: 'ayurvedic',
    name: 'Sukham Holistic Healing Ritual',
    tagline: 'Warm oil massage + herbal steam bath',
    description:
      'Our 10-year signature therapy pairing slow rhythmic Kerala bodywork with an aromatic herbal steam session to open pores and melt away accumulated stress.',
    benefits: ['Includes herbal steam', 'Deep muscular calm', 'Post-session herbal tea'],
    badge: '10-Yr Classic',
    moods: ['healing', 'stress'],
    image: '/images/ayurveda-kerala.jpg',
    options: [
      { duration: '75 min', price: 1999 },
      { duration: '105 min', price: 2699 },
    ],
  },
  {
    id: 'deep-tissue',
    category: 'aroma',
    name: 'Deep Tissue Recovery Massage',
    tagline: 'Focused myofascial release for stubborn knots',
    description:
      'Slow, deliberate strokes and firm elbow/forearm pressure target deeper muscle layers in the shoulders, lower back, and legs to dissolve chronic tension.',
    benefits: ['Targets chronic knots', 'Post-workout recovery', 'Customizable pressure'],
    badge: 'Most Popular',
    moods: ['posture'],
    image: '/images/aroma-therapy.jpg',
    options: [
      { duration: '60 min', price: 1699 },
      { duration: '90 min', price: 2299 },
    ],
  },
  {
    id: 'aromatherapy',
    category: 'aroma',
    name: 'Luxury Aromatherapy & Swedish Flow',
    tagline: 'Pure botanical essential oils & long soothing strokes',
    description:
      'Choose from calming lavender, uplifting lemongrass, or warm sandalwood blends paired with gentle Swedish effleurage for total sensory tranquility.',
    benefits: ['Reduces anxiety & insomnia', 'Gentle flowing pressure', 'Custom oil blend'],
    badge: null,
    moods: ['stress'],
    image: '/images/aroma-therapy.jpg',
    options: [
      { duration: '60 min', price: 1599 },
      { duration: '90 min', price: 2199 },
    ],
  },
  {
    id: 'balinese-massage',
    category: 'aroma',
    name: 'Balinese Hot Stone & Oil Therapy',
    tagline: 'Warm basalt stones blended with gentle stretching',
    description:
      'Heated volcanic stones glide along the spine and shoulders, warming tight muscles before soothing Balinese acupressure and long strokes.',
    benefits: ['Deep heat relaxation', 'Balances energy flow', 'Silky skin finish'],
    badge: null,
    moods: ['stress', 'healing'],
    image: '/images/aroma-therapy.jpg',
    options: [
      { duration: '60 min', price: 1799 },
      { duration: '90 min', price: 2499 },
    ],
  },
  {
    id: 'couple-jacuzzi',
    category: 'jacuzzi',
    name: 'Private Couple Spa & Jacuzzi Suite',
    tagline: 'Side-by-side full body massage + rose-petal Jacuzzi',
    description:
      'An intimate candlelit private suite for two featuring synchronized 60-minute Aroma or Deep Tissue massages followed by a warm floral hydrotherapy Jacuzzi soak.',
    benefits: ['Private couple suite', 'Floral Jacuzzi soak', 'Ideal for anniversaries'],
    badge: 'Couple Favorite',
    moods: ['couple'],
    image: '/images/jacuzzi-couple.jpg',
    options: [
      { duration: '90 min (For 2)', price: 3999 },
      { duration: '120 min (For 2)', price: 4999 },
    ],
  },
  {
    id: 'deep-jacuzzi-solo',
    category: 'jacuzzi',
    name: 'Deep Tissue / Aroma + Jacuzzi Retreat',
    tagline: 'Full-body therapy paired with warm hydrotherapy',
    description:
      'Elevate your solo massage with 30 minutes of warm bubbling Jacuzzi hydrotherapy to ease joint soreness and extend your post-massage glow.',
    benefits: ['Solo private Jacuzzi', 'Hydro-jet muscle relief', 'Bathrobe & shower kit'],
    badge: 'Luxury Pick',
    moods: ['couple', 'stress'],
    image: '/images/jacuzzi-couple.jpg',
    options: [
      { duration: '90 min', price: 2599 },
      { duration: '120 min', price: 3199 },
    ],
  },
  {
    id: 'foot-neck-express',
    category: 'targeted',
    name: 'Foot Reflexology & Neck-Shoulder Relief',
    tagline: 'Warm copper foot soak + tension-melting upper body focus',
    description:
      'Short on time? Begin with a warm floral foot soak and reflexology pressure points, then release tight neck, scalp, and shoulder muscles.',
    benefits: ['Perfect workday reset', 'Improves foot circulation', 'Zero full undress needed'],
    badge: 'Express',
    moods: ['stress', 'posture'],
    image: '/images/foot-reflexology.jpg',
    options: [
      { duration: '45 min', price: 999 },
      { duration: '60 min', price: 1299 },
    ],
  },
  {
    id: 'home-hotel-visit',
    category: 'targeted',
    name: 'Massage @ Your Home or Hotel (Patia)',
    tagline: 'Certified therapist arrives with oils & fresh linens',
    description:
      'Enjoy Sukham’s signature Relaxing, Deep Tissue, or Thai massage in the comfort of your Patia residence or Bhubaneswar hotel room.',
    benefits: ['Patia & nearby hotels', 'Fresh sanitized kit', 'Flexible evening slots'],
    badge: 'On-Demand',
    moods: ['stress'],
    image: '/images/hero-spa.jpg',
    options: [
      { duration: '60 min', price: 2299 },
      { duration: '90 min', price: 2999 },
    ],
  },
];
