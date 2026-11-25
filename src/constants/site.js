import heroEducationImg from '../assets/images/hero-education.jpg'
import foodDriveImg from '../assets/images/food-drive.jpg'
import elderCareImg from '../assets/images/elder-care.jpg'
import medicalCampImg from '../assets/images/medical-camp.jpg'
import volunteersCommunityImg from '../assets/images/volunteers-community.jpg'
import storyMentoringImg from '../assets/images/story-mentoring.jpg'
import skillWorkshopImg from '../assets/images/skill-workshop.jpg'
import schoolKitsImg from '../assets/images/school-kits.jpg'
import donateImpactImg from '../assets/images/donate-impact.jpg'
import elderCelebrationImg from '../assets/images/elder-celebration.jpg'
import contactCentreImg from '../assets/images/contact-centre.jpg'

export const SITE_NAME = 'Will Donation NGO'
export const SITE_SHORT_NAME = 'Will Donation'
export const SITE_TAGLINE =
  'Working alongside communities to bring structured education, warm meals, dignified elder care, and accessible healthcare to families who need a fair chance.'

export const SITE_IMAGES = {
  heroEducation: heroEducationImg,
  foodDrive: foodDriveImg,
  elderCare: elderCareImg,
  medicalCamp: medicalCampImg,
  volunteersCommunity: volunteersCommunityImg,
  storyMentoring: storyMentoringImg,
  skillWorkshop: skillWorkshopImg,
  schoolKits: schoolKitsImg,
  donateImpact: donateImpactImg,
  elderCelebration: elderCelebrationImg,
  contactCentre: contactCentreImg,
}

export const SITE_CONTACT = {
  email: 'contact@willdonationngo.org',
  phone: '+91 98765 43210',
  addressPrimary: '12, Seva Sadan Marg, Community Welfare Hub, Mumbai, Maharashtra 400001',
  addressSecondary: 'Old Age Care Centre, Shanti Niketan Lane, Thane West, Maharashtra 400601',
  hours: 'Mon – Sat, 9:30 AM – 6:30 PM IST',
}

export const UPI_DETAILS = {
  upiId: 'willdonationngo@upi',
  payeeName: 'Will Donation NGO',
  quickAmounts: [0, 250, 500, 1000, 2000],
  bankName: 'State Bank of India',
  accountName: 'Will Donation NGO Trust',
  accountNumber: '0000 1234 5678 9012',
  ifscCode: 'SBIN0000123',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Contact Us', to: '/contact' },
]

export const DONATION_CAUSES = [
  'Where Needed Most',
  'Student Education Support',
  'Food Drive Initiatives',
  'Old Age Care Support',
  'Medical & Healthcare Support',
  'Community Welfare',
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

export const DONATION_IMPACT_NOTES = [
  { min: 4500, text: 'Supports a child’s structured learning, books, and mentorship for an entire quarter.' },
  { min: 2000, text: 'Provides essential ration kits and medical screening support for two vulnerable families.' },
  { min: 1000, text: 'Covers monthly school notebooks, learning supplies, and mentoring for a student.' },
  { min: 500, text: 'Helps fund warm community meals and senior citizen care supplies for a week.' },
  { min: 250, text: 'Provides freshly cooked nutritious meals for 5 children and community members.' },
  { min: 1, text: 'Every contribution adds up directly toward meals, notebooks, and essential care.' },
]

export const DONATION_BENEFITS = [
  'Student Education & Learning Support',
  'Food Drives & Essential Nutrition',
  'Elder Care & Senior Support',
  'Medical Equipment & Healthcare Support',
  'Skill Development & Mentorship',
  'Community Welfare & Essential Needs',
  'Support for Children & Families in Need',
  '80G Tax Exemption Receipt',
]

export const DONATION_PROCESS_STEPS = [
  {
    step: 1,
    title: 'You Make a Donation',
    description:
      'Choose your amount and complete your one-time or monthly contribution securely online.',
  },
  {
    step: 2,
    title: 'Donation Supports Programs',
    description:
      'Your contribution funds academic support, nutritious meals, healthcare equipment, and elder care.',
  },
  {
    step: 3,
    title: 'Communities Receive Support',
    description:
      'Children, seniors, and families receive structured guidance, essential supplies, and compassionate care.',
  },
  {
    step: 4,
    title: 'You Stay Connected',
    description:
      'Receive your official 80G tax receipt and follow on-ground impact stories and program updates.',
  },
]

export const DONATION_FAQS = [
  {
    question: 'What areas does Will Donation NGO support?',
    answer:
      'We support student education, food drives, elder care, medical equipment, skill development, mentorship, and essential community welfare initiatives.',
  },
  {
    question: 'How will my donation help children, families, and communities?',
    answer:
      'Your donation helps provide structured education, nutritious meals, care for senior citizens, medical assistance, learning resources, and essential community support.',
  },
  {
    question: 'Can I choose which cause my donation supports?',
    answer:
      'Yes. You can select your preferred cause in the donation form, and we will direct your contribution toward that program based on active on-ground needs.',
  },
  {
    question: 'Will I receive a donation receipt and 80G tax benefit?',
    answer:
      'Yes, an official donation receipt is generated for every contribution. Eligible donations qualify for 80G tax benefits under prevailing income-tax rules when you provide your PAN details.',
  },
  {
    question: 'How do monthly donations work?',
    answer:
      'Monthly recurring plans are available for ₹300, ₹500, ₹1,000, ₹2,000, and ₹4,500. You can switch between a one-time gift and a monthly plan directly inside the donation form.',
  },
  {
    question: 'Can companies support through CSR partnerships?',
    answer:
      'Yes. We welcome CSR collaborations for education centers, digital learning, healthcare drives, and community welfare initiatives. Reach out via our Contact Us page.',
  },
]

export const NGO_PROGRAMS = [
  {
    id: 'education',
    title: 'Student Education Support',
    category: 'Student Education Support',
    subtitle: 'Structured Academic & Learning Centres',
    image: schoolKitsImg,
    imageAlt: 'Happy schoolchildren holding new backpacks and notebooks in a sunlit courtyard',
    impactMetric: '1,200+ students mentored weekly',
    description:
      'Daily academic lectures, learning assessments, mentorship, school kits, and skill exposure for underserved children from primary grades through Standard 12th.',
    highlights: [
      'Regular learning assessments & study habits',
      'Books, stationery & digital learning access',
      'One-on-one mentorship & career guidance',
    ],
  },
  {
    id: 'hunger-care',
    title: 'Food Drive Initiatives',
    category: 'Food Drive Initiatives',
    subtitle: 'Nutritious Meals & Hunger Care',
    image: foodDriveImg,
    imageAlt: 'Volunteers serving freshly cooked meals during a community food drive',
    impactMetric: '45,000+ warm meals served',
    description:
      'Organized weekly and community food drives delivering freshly cooked nutritious meals and dry ration kits to daily-wage families and vulnerable households.',
    highlights: [
      'Freshly prepared community meal distributions',
      'Monthly essential ration kits for families',
      'Child nutrition & school meal support',
    ],
  },
  {
    id: 'old-age-care',
    title: 'Old Age Care Support',
    category: 'Old Age Care Support',
    subtitle: 'Dignity & Companionship for Seniors',
    image: elderCareImg,
    imageAlt: 'Elderly residents smiling and talking with a volunteer in a sunlit courtyard',
    impactMetric: '120+ senior citizens cared for daily',
    description:
      'Safe shelter, daily meals, routine health checkups, emotional companionship, and recreational activities for abandoned and elderly citizens.',
    highlights: [
      'Safe residential & community elder care',
      'Regular medical checkups & medicines',
      'Festival celebrations & companionship',
    ],
  },
  {
    id: 'med-aid',
    title: 'Medical & Healthcare Support',
    category: 'Medical & Healthcare Support',
    subtitle: 'Preventive Camps & Essential Medical Aid',
    image: medicalCampImg,
    imageAlt: 'Doctor conducting a checkup at an outdoor community medical camp',
    impactMetric: '85+ health camps organized',
    description:
      'Medical equipment support, preventive health screening camps, essential medicines, and emergency healthcare assistance for low-income communities.',
    highlights: [
      'Free preventive health & eye checkup camps',
      'Essential medical equipment & mobility aids',
      'Medicine assistance for chronic care',
    ],
  },
  {
    id: 'community-welfare',
    title: 'Community Welfare & Skill Development',
    category: 'Community Welfare',
    subtitle: 'Self-Reliance & Vocational Training',
    image: skillWorkshopImg,
    imageAlt: 'Women learning tailoring and sewing skills together in a sunlit workshop',
    impactMetric: '300+ active grassroots volunteers',
    description:
      'Vocational training, tailoring workshops, clothing and winter collection drives, and grassroots empowerment programs that help families achieve long-term self-reliance.',
    highlights: [
      'Youth & women vocational skill workshops',
      'Seasonal clothing & blanket collection drives',
      'Collaborative grassroots NGO outreach',
    ],
  },
]

export const IMPACT_STATS = [
  { value: '12,500+', label: 'Lives Impacted' },
  { value: '45,000+', label: 'Meals Served' },
  { value: '1,200+', label: 'Students Mentored' },
  { value: '12A & 80G', label: 'Certified NGO' },
]
