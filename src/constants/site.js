import mthLogoImg from '../assets/images/mth-logo.png'
import mthFooterLogoImg from '../assets/images/mth-footer-logo.png'
import mthFrontViewImg from '../assets/images/mth-front-view.jpeg'
import mthSittingAreaImg from '../assets/images/mth-sitting-area.jpeg'
import mthServicesCelebrationImg from '../assets/images/mth-services-celebration.jpg'
import mthJoyMomentsImg from '../assets/images/mth-joy-moments.jpg'
import mthEveningWalkImg from '../assets/images/mth-evening-walk.jpeg'
import mthGardenPathImg from '../assets/images/mth-garden-path.jpeg'
import mthCampusGroundsImg from '../assets/images/mth-campus-grounds.jpeg'
import mthElderPortraitImg from '../assets/images/mth-elder-portrait.png'
import medicalCampImg from '../assets/images/medical-camp.jpg'

export const SITE_NAME = "Mother Teresa's Home for Elders"
export const SITE_SHORT_NAME = 'Mother Teresa Home'
export const TRUST_NAME = 'Shree Peter Memorial (SPM) Trust'
export const SITE_MOTTO = 'Peace I leave with you...'
export const SITE_TAGLINE =
  'A compassionate 10-acre home in Virar, Mumbai offering palliative care, bedridden & paralysis support, mental health care, and dignified senior living since 1996.'

export const GMB_MAPS_URL =
  'https://www.google.com/maps/place/MOTHER+TERESA+OLD+AGE+HOME-Palliative+Care+%7CBedridden%7CMental+Health+Care%7CParalyzed%7CElderly%7CBest+Old+Age+Home+in+Virar+Near/@19.4305288,72.7736302,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7abf6ac11e1b3:0xb3e4225ac09f5e72!8m2!3d19.4305288!4d72.7736302'

export const SITE_IMAGES = {
  logo: mthLogoImg,
  footerLogo: mthFooterLogoImg,
  frontView: mthFrontViewImg,
  sittingArea: mthSittingAreaImg,
  servicesCelebration: mthServicesCelebrationImg,
  joyMoments: mthJoyMomentsImg,
  eveningWalk: mthEveningWalkImg,
  gardenPath: mthGardenPathImg,
  campusGrounds: mthCampusGroundsImg,
  elderPortrait: mthElderPortraitImg,
  medicalCamp: medicalCampImg,
}

export const SITE_CONTACT = {
  email: 'info@motherteresahome.in',
  phonePrimary: '+91 88796 46870',
  phoneLines: '+91 88796 46870 / 71 / 76',
  phoneSecondary: '+91 89999 81194',
  phoneHospital: '+91 89569 89049',
  addressPrimary:
    "Satpala Rajodi Road, Behind St. Joseph's College, Virar West, Palghar, Mumbai, Maharashtra 401301",
  addressSecondary:
    'Shop No. B/11, Highrise, L.M. Road, Opp. Mary Immaculate Girls High School, Borivali West, Mumbai 400103',
  addressBorivaliBranch:
    'Holy Cross Tower, IC Colony, Holy Cross Road, Borivali West, Mumbai 400103',
  hours: 'Tue – Sun, 10:00 AM – 6:00 PM IST',
}

// Placeholder payment handles — replace with verified Trust UPI ID & Bank details before going live
export const UPI_DETAILS = {
  upiId: 'example@upi',
  payeeName: "Mother Teresa's Home for Elders",
  bankName: 'Example Bank Name',
  accountName: 'Shree Peter Memorial Trust (Placeholder)',
  accountNumber: '0000 0000 0000 0000',
  ifscCode: 'EXMP0000000',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Care Services', to: '/programs' },
  { label: 'Contact Us', to: '/contact' },
]

export const DONATION_CAUSES = [
  'Where Needed Most',
  'Sponsor A Homeless Elder (₹15,000/mo)',
  'One Month Grocery & Utilities (₹35,000/mo)',
  'Monthly Medicines & ICU Care (₹20,000/mo)',
  'Sponsor A Birthday Celebration',
  '40 Rooms Expansion & Safety Wall / CCTV',
]

export const DONATION_PRESET_AMOUNTS = [
  { id: 'amt-100', amount: 100, popular: false, wide: false },
  { id: 'amt-250', amount: 250, popular: true, wide: false },
  { id: 'amt-300', amount: 300, popular: false, wide: false },
  { id: 'amt-500', amount: 500, popular: false, wide: false },
  { id: 'amt-1000', amount: 1000, popular: false, wide: false },
  { id: 'amt-2000', amount: 2000, popular: false, wide: false },
  { id: 'amt-4500', amount: 4500, popular: false, wide: true },
]

export const MONTHLY_SUPPORTED_AMOUNTS = [300, 500, 1000, 2000, 4500]

export const DONATION_BENEFITS = [
  '24/7 Nursing & Palliative Care',
  'Bedridden & Paralyzed Elder Support',
  'Mental Health & Psychiatric Rehabilitation',
  'Monthly Medicines & ICU Medical Units',
  'Nutritious Meals (Veg & Non-Veg Kitchens)',
  'Shelter for Homeless Senior Citizens',
  'Birthday Celebrations with Our Elders',
  '40 Rooms Expansion & 24/7 Campus Security',
]

export const DONATION_SPONSORSHIPS = [
  {
    title: 'Sponsor A Homeless Elder',
    cost: 'Approx. ₹15,000 / month',
    detail:
      'We care for 15+ homeless elders brought in by local authorities—providing full shelter, food, clothes, and medical supervision.',
  },
  {
    title: 'One Month Grocery & Utilities',
    cost: 'Approx. ₹35,000 / month',
    detail:
      'Covers monthly groceries, fresh vegetables, milk, biscuits, soaps, and toiletries for 80–100+ elderly residents.',
  },
  {
    title: 'Monthly Medicines & Care',
    cost: 'Approx. ₹20,000 / month',
    detail:
      'Supports daily prescription medicines, vitamin supplements, syrups, and palliative nursing supplies.',
  },
  {
    title: 'Donate / Sponsor A Birthday',
    cost: 'Celebrate With Elders',
    detail:
      'Pledge your or your child’s birthday, or sponsor an elder’s birthday with cake, snacks, and small gifts.',
  },
]

export const DONATION_PROCESS_STEPS = [
  {
    step: 1,
    title: 'Scan & Contribute',
    description:
      'Scan the UPI QR code or use bank transfer to send any amount securely and directly.',
  },
  {
    step: 2,
    title: 'Share Your Details',
    description:
      'Send your transaction screenshot and contact info so our Virar office can acknowledge your gift.',
  },
  {
    step: 3,
    title: 'Care Reaches Residents',
    description:
      'Your contribution directly funds meals, daily medicines, nursing care, and shelter for 100+ elders.',
  },
  {
    step: 4,
    title: 'Visit Our Virar Campus',
    description:
      'We warmly invite donors and families to visit our Virar ashram and spend time with our residents.',
  },
]

export const DONATION_FAQS = [
  {
    question: "Who runs Mother Teresa's Home for Elders?",
    answer:
      'Mother Teresa’s Home for Elders in Virar, Mumbai is an initiative of Shree Peter Memorial (SPM) Trust, founded in 1996 and serving elderly, bedridden, and vulnerable adults for over two decades.',
  },
  {
    question: 'What types of medical and elder care do you provide?',
    answer:
      'We specialize in Palliative Care, Semi-Palliative Care, Geriatric Care, and Psychiatric / Mental Health Care—supporting bedridden elders, paralysis patients, epilepsy cases, and pre/post-operative recovery with 24/7 nursing staff and doctors on call.',
  },
  {
    question: 'How are meals and dietary needs managed?',
    answer:
      'We maintain separate Vegetarian and Non-Vegetarian kitchens with dedicated utensils. An in-house dietician plans and updates the menu every 15 days, along with nutritional supplements and vitamins.',
  },
  {
    question: 'Can we sponsor groceries, medicines, or celebrate a birthday at the Home?',
    answer:
      'Yes. Donors regularly sponsor monthly groceries (~₹35,000), monthly medicines (~₹20,000), a homeless elder’s care (~₹15,000/month), or celebrate birthdays with cake, snacks, and gifts for our 80–100+ residents.',
  },
  {
    question: 'Can families visit the Virar campus before donating or seeking admission?',
    answer:
      'Yes, visitors are warmly welcome at our 10-acre Virar West campus (Satpala Rajodi Road) Tuesday through Sunday between 10:00 AM and 6:00 PM. You can also reach our Virar or Borivali offices by phone.',
  },
  {
    question: 'How do I receive an acknowledgement or receipt after scanning the QR code?',
    answer:
      'After completing your UPI or bank transfer, please share your payment screenshot and details at info@motherteresahome.in or +91 88796 46870 so our office can issue your official receipt.',
  },
]

export const NGO_PROGRAMS = [
  {
    id: 'palliative-bedridden',
    title: 'Palliative & Bedridden Care',
    category: 'Sponsor A Homeless Elder (₹15,000/mo)',
    subtitle: '24/7 Specialized Geriatric & Nursing Support',
    image: mthSittingAreaImg,
    imageAlt: 'Elderly residents resting comfortably in the shaded courtyard of Mother Teresa Home',
    impactMetric: '24/7 trained nursing care',
    description:
      'Dedicated residential care for bedridden and semi-bedridden senior citizens (male and female) living with terminal illness or severe frailty—offering compassionate assistance, hygiene, and comfort every hour.',
    highlights: [
      'Round-the-clock trained nursing & attendant care',
      'Single, double, and assisted living care units',
      'Compassionate palliative & terminal illness comfort',
    ],
  },
  {
    id: 'paralysis-rehab',
    title: 'Paralysis & Post-Operative Care',
    category: 'Monthly Medicines & ICU Care (₹20,000/mo)',
    subtitle: 'Mobility, Physiotherapy & Recovery',
    image: medicalCampImg,
    imageAlt: 'Doctor conducting a medical checkup and monitoring blood pressure for a senior resident',
    impactMetric: '300+ successful recoveries',
    description:
      'Structured medical and rehabilitative support for seniors recovering from paralysis, epilepsy, physical handicaps, or pre and post-operative conditions—guided by doctors on call and nursing staff.',
    highlights: [
      'Pre & post-operative nursing supervision',
      'Paralysis, mobility & physical handicap assistance',
      'Regular doctor evaluations & medicine scheduling',
    ],
  },
  {
    id: 'mental-health',
    title: 'Mental Health & Psychiatric Care',
    category: '40 Rooms Expansion & Safety Wall / CCTV',
    subtitle: 'Psychiatry Care & Safe Shelter',
    image: mthJoyMomentsImg,
    imageAlt: 'Caregivers and senior residents sharing warm laughter in the courtyard',
    impactMetric: 'Safe 10-acre protected campus',
    description:
      'A dedicated psychiatric and mental health care wing providing safe shelter, daily medication, counseling, and respectful companionship for mentally challenged and vulnerable adults and elders.',
    highlights: [
      'Structured psychiatric supervision & care',
      'Safe living environment for homeless & abandoned adults',
      'Emotional support, prayer hall & calming routines',
    ],
  },
  {
    id: 'icu-medical',
    title: 'Geriatric Medical & ICU Support',
    category: 'Monthly Medicines & ICU Care (₹20,000/mo)',
    subtitle: 'In-House ICU, Geriatric Units & Pharmacy',
    image: mthFrontViewImg,
    imageAlt: 'Mother Teresa Home for Elders building in Virar surrounded by trees',
    impactMetric: 'In-house ICU & doctor on call',
    description:
      'Equipped with dedicated Geriatric Units, Palliative Care Units, an in-house ICU setup, and visiting multi-specialty doctors so seniors receive timely medical intervention without stressful delays.',
    highlights: [
      'In-house ICU unit & geriatric care wards',
      'Doctor available on premises during working hours',
      'Daily vital monitoring & vitamin supplementation',
    ],
  },
  {
    id: 'nutrition-living',
    title: 'Nutritious Kitchens & Joyful Living',
    category: 'One Month Grocery & Utilities (₹35,000/mo)',
    subtitle: 'Dietician-Planned Meals & 10-Acre Virar Campus',
    image: mthServicesCelebrationImg,
    imageAlt: 'Nursing staff and elderly residents celebrating a birthday with cake',
    impactMetric: '100+ members cared for daily',
    description:
      'Separate Vegetarian and Non-Vegetarian kitchens with dedicated utensils, menus updated every 15 days by an in-house dietician, plus birthday celebrations, evening walks, and green grounds near Rajodi Beach.',
    highlights: [
      'Separate Veg & Non-Veg kitchens and utensils',
      'In-house dietician planning menus every 15 days',
      '10-acre green campus with walking paths & chapel',
    ],
  },
]

export const IMPACT_STATS = [
  { value: '100+', label: 'Old Age Members' },
  { value: '20+', label: 'Dedicated Support Staff' },
  { value: '300+', label: 'Successful Treatments' },
  { value: 'Since 1996', label: 'SPM Trust Legacy' },
]

export const LEADERSHIP_TEAM = [
  {
    role: 'Our Inspiration',
    name: 'Late Peter Lobo',
  },
  {
    role: 'Our Dedication',
    name: 'Late Teresa Lobo',
  },
  {
    role: 'Chief Consultant',
    name: 'PradipKumar Karnik',
  },
]

export const CERTIFICATIONS_LIST = [
  'National Mahila Rattan Gold Medal',
  'Indira Gandhi Sadbhavna Award',
  'Part of Tata CSR Hub (TISS)',
]
