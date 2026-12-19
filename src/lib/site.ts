// VahanSaarthi site settings: edit here to change contact details everywhere.
export const SITE = {
  name: 'VahanSaarthi',
  tagline: 'Trusted drivers across Uttar Pradesh',
  phone: '9120002511',
  phoneDisplay: '+91 91200 02511',
  whatsapp: '919120002511',
  email: '', // add later
  region: 'Uttar Pradesh',
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:+91${SITE.phone}`;

export const SERVICES = [
  {
    id: 'full-time',
    title: 'Full-time driver',
    short: 'A dedicated driver for your car, every day, on a monthly plan.',
    points: ['Fixed daily hours', 'Monthly salary plan', 'Replacement if unavailable'],
    icon: 'calendar',
  },
  {
    id: 'part-time',
    title: 'Part-time driver',
    short: 'Book a driver by the hour or by the day, whenever you need one.',
    points: ['Hourly or daily booking', 'Office, school or market runs', 'Same-day bookings'],
    icon: 'clock',
  },
  {
    id: 'occasion',
    title: 'Occasions & events',
    short: 'Weddings, functions, family trips and events, with a well-dressed driver.',
    points: ['Weddings and functions', 'Family and religious trips', 'Multi-day bookings'],
    icon: 'sparkles',
  },
  {
    id: 'airport',
    title: 'Airport pickup & drop',
    short: 'On-time pickup and drop for flights from every UP airport.',
    points: ['Flight-time aware', 'Early-morning and late-night', 'Lucknow, Varanasi, Agra and more'],
    icon: 'plane',
  },
  {
    id: 'station',
    title: 'Railway station pickup',
    short: 'Pickup and drop at railway stations, timed to your train.',
    points: ['Platform coordination', 'Luggage help', 'Day or night'],
    icon: 'train',
  },
  {
    id: 'bus',
    title: 'Bus stand pickup',
    short: 'Hassle-free pickup and drop at bus stands across the state.',
    points: ['City and roadways bus stands', 'Waiting on delays', 'Safe late-night travel'],
    icon: 'bus',
  },
  {
    id: 'outstation',
    title: 'Outstation & one-way trips',
    short: 'Long-distance trips within UP and beyond, one-way or round trip.',
    points: ['Experienced highway drivers', 'One-way or return', 'Night-driving drivers'],
    icon: 'route',
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]['id'];

// Major cities and all districts are served; these are highlighted on the home page.
export const CITIES = [
  'Lucknow', 'Kanpur', 'Prayagraj', 'Varanasi', 'Agra', 'Noida', 'Ghaziabad', 'Meerut',
  'Gorakhpur', 'Bareilly', 'Aligarh', 'Moradabad', 'Ayodhya', 'Jhansi', 'Mathura', 'Saharanpur',
];

export const UP_DISTRICTS = [
  'Agra','Aligarh','Ambedkar Nagar','Amethi','Amroha','Auraiya','Ayodhya','Azamgarh','Baghpat','Bahraich','Ballia','Balrampur',
  'Banda','Barabanki','Bareilly','Basti','Bhadohi','Bijnor','Budaun','Bulandshahr','Chandauli','Chitrakoot','Deoria','Etah',
  'Etawah','Farrukhabad','Fatehpur','Firozabad','Gautam Buddha Nagar (Noida)','Ghaziabad','Ghazipur','Gonda','Gorakhpur',
  'Hamirpur','Hapur','Hardoi','Hathras','Jalaun','Jaunpur','Jhansi','Kannauj','Kanpur Dehat','Kanpur Nagar','Kasganj',
  'Kaushambi','Kushinagar','Lakhimpur Kheri','Lalitpur','Lucknow','Maharajganj','Mahoba','Mainpuri','Mathura','Mau','Meerut',
  'Mirzapur','Moradabad','Muzaffarnagar','Pilibhit','Pratapgarh','Prayagraj','Raebareli','Rampur','Saharanpur','Sambhal',
  'Sant Kabir Nagar','Shahjahanpur','Shamli','Shravasti','Siddharthnagar','Sitapur','Sonbhadra','Sultanpur','Unnao','Varanasi',
];

export const VEHICLE_TYPES = ['Hatchback', 'Sedan', 'SUV / MUV', 'Luxury car', 'Automatic', 'Manual', 'Tempo Traveller', 'Commercial vehicle'];
