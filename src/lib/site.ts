// VahanSaarthi site settings: edit here to change contact details everywhere.
export const SITE = {
  name: 'VahanSaarthi',
  tagline: 'Safar aapka, saath hamara',
  phone: '9120002511',
  phoneDisplay: '+91 91200 02511',
  whatsapp: '919120002511',
  email: '', // add later
  region: 'Uttar Pradesh',
  instagram: 'https://www.instagram.com/vahansaarth',
  facebook: 'https://www.facebook.com/share/1H2aFXmT2Q/',
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:+91${SITE.phone}`;

export const SERVICE_GROUPS = [
  { id: 'driver', label: 'Driver on demand', blurb: 'A professional driver for your car, for a few hours, every day or a special trip.' },
  { id: 'pickup', label: 'Pickup & drop', blurb: 'On-time pickups and drops at airports, railway stations and bus stands.' },
  { id: 'care', label: 'Car care & learning', blurb: 'Keep your car spotless, or learn to drive in your own car.' },
] as const;

export const SERVICES = [
  {
    id: 'full-time', group: 'driver', popular: true,
    title: 'Full-time driver',
    short: 'A dedicated, verified driver for your car every day, on a monthly arrangement.',
    points: ['Fixed daily duty hours', 'Monthly plan', 'Replacement if your driver is on leave'],
    icon: 'calendar', page: '',
  },
  {
    id: 'part-time', group: 'driver', popular: false,
    title: 'Part-time driver',
    short: 'Book a driver by the hour or for the day, whenever you need one.',
    points: ['Hourly or daily booking', 'Office, school and market runs', 'Same-day bookings'],
    icon: 'clock', page: '',
  },
  {
    id: 'occasion', group: 'driver', popular: false,
    title: 'Occasions & events',
    short: 'Weddings, functions, family and religious trips, with a well-dressed driver.',
    points: ['Weddings and functions', 'Family and pilgrimage trips', 'Single or multi-day'],
    icon: 'sparkles', page: '',
  },
  {
    id: 'outstation', group: 'driver', popular: false,
    title: 'Outstation & one-way trips',
    short: 'Long-distance trips within UP and beyond, one-way or round trip.',
    points: ['Experienced highway drivers', 'One-way or return', 'Night-driving drivers'],
    icon: 'route', page: '',
  },
  {
    id: 'airport', group: 'pickup', popular: false,
    title: 'Airport pickup & drop',
    short: 'On-time pickup and drop for flights at every airport in UP.',
    points: ['Planned around your flight time', 'Early-morning and late-night', 'Lucknow, Varanasi, Agra and more'],
    icon: 'plane', page: '',
  },
  {
    id: 'station', group: 'pickup', popular: false,
    title: 'Railway station pickup',
    short: 'Pickup and drop at railway stations, timed to your train.',
    points: ['Platform coordination', 'Help with luggage', 'Day or night'],
    icon: 'train', page: '',
  },
  {
    id: 'bus', group: 'pickup', popular: false,
    title: 'Bus stand pickup',
    short: 'Hassle-free pickup and drop at city and roadways bus stands.',
    points: ['City and roadways bus stands', 'Waits if the bus is late', 'Safe late-night travel'],
    icon: 'bus', page: '',
  },
  {
    id: 'car-cleaning', group: 'care', popular: false,
    title: 'Car cleaning at your doorstep',
    short: 'A trained car cleaner at your home on a daily, weekly or monthly plan.',
    points: ['Daily, weekly or monthly plans', 'Exterior wash and interior vacuum', 'At your parking spot'],
    icon: 'droplets', page: '/car-cleaning',
  },
  {
    id: 'driving-training', group: 'care', popular: false,
    title: 'Learn driving in your car',
    short: 'Learn to drive in your own car with a patient, experienced driver.',
    points: ['Beginner to confident', 'Traffic, parking and highway practice', 'Flexible timings at your home'],
    icon: 'graduation', page: '/learn-driving',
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
