import avatarFarah from '@/assets/images/avatar_farah_1797662080439.jpg';
import avatarUsman from '@/assets/images/avatar_usman_1797662080885.jpg';
import avatarAyeshaZain from '@/assets/images/avatar_ayesha_zain_1797662080053.jpg';
import avatarKamran from '@/assets/images/avatar_kamran_1797662083124.jpg';
import avatarMaria from '@/assets/images/avatar_maria_1797662082868.jpg';
import avatarTanveer from '@/assets/images/avatar_tanveer_1797662082285.jpg';

export const clinic = {
  name: 'Islamabad Smile Dental Clinic',
  shortName: 'Islamabad Smile',
  phone: '+92 300 1234567',
  whatsapp: '+92 300 1234567',
  email: 'info@islamabadsmile.pk',
  address: 'Shop 14, Jinnah Boulevard, Sector F-7 Markaz, Islamabad, Pakistan',
  hours: [
    { days: 'Monday – Friday', time: '10:00 AM – 9:00 PM' },
    { days: 'Saturday', time: '11:00 AM – 8:00 PM' },
    { days: 'Sunday', time: 'By appointment only' },
  ],
};

export const services = [
  {
    id: 'general',
    title: 'General Dentistry',
    tagline: 'Everyday care for the whole family',
    description:
      'Routine checkups, professional scaling and polishing, and fluoride treatments that keep your teeth healthy year-round. We catch small problems before they become painful and expensive.',
    price: 'From PKR 3,000',
    image:
      'https://images.pexels.com/photos/4687906/pexels-photo-4687906.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    points: ['Checkups & oral exams', 'Scaling & polishing', 'Fluoride application', 'Tooth-colored fillings'],
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    tagline: 'A smile you will love to show off',
    description:
      'Professional teeth whitening, porcelain veneers, and complete smile makeovers designed around your face and personality. Subtle, natural-looking results — never artificial.',
    price: 'From PKR 15,000',
    image:
      'https://images.pexels.com/photos/12474261/pexels-photo-12474261.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    points: ['Teeth whitening', 'Porcelain veneers', 'Smile makeovers', 'Cosmetic bonding'],
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics & Aligners',
    tagline: 'Straight teeth at any age',
    description:
      'From traditional braces for teenagers to nearly invisible clear aligners for working professionals, we plan every case digitally so you can see your future smile before treatment begins.',
    price: 'From PKR 180,000',
    image:
      'https://images.pexels.com/photos/3812720/pexels-photo-3812720.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    points: ['Clear aligners', 'Metal & ceramic braces', 'Retainers', 'Digital smile planning'],
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    tagline: 'Permanent, natural-feeling replacements',
    description:
      'Replace missing teeth with titanium implants that look, feel, and work like your own. Guided placement, quality systems, and careful follow-up give you a restoration built to last.',
    price: 'From PKR 90,000',
    image:
      'https://images.pexels.com/photos/305567/pexels-photo-305567.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    points: ['Single-tooth implants', 'Implant bridges', 'Bone grafting', 'Guided surgery'],
  },
  {
    id: 'kids',
    title: 'Pediatric Dentistry',
    tagline: 'Gentle care for little smiles',
    description:
      'A child-friendly team, a calm environment, and plenty of patience. We focus on prevention and making every visit positive, so your child grows up without dental fear.',
    price: 'From PKR 2,500',
    image:
      'https://images.pexels.com/photos/7800568/pexels-photo-7800568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    points: ['Gentle checkups', 'Sealants & fluoride', 'Habit counselling', 'Painless fillings'],
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    tagline: 'Same-day relief when it hurts',
    description:
      'Severe toothache, a broken tooth, or a knocked-out tooth — call us and we will do our best to see you the same day. Fast relief, honest advice, and a clear plan forward.',
    price: 'Same-day slots available',
    image:
      'https://images.pexels.com/photos/3945608/pexels-photo-3945608.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    points: ['Toothache relief', 'Broken tooth repair', 'Re-implantation', 'Abscess treatment'],
  },
];

export const team = [
  {
    name: 'Dr. Ayesha Khan',
    role: 'Principal Dentist & Founder',
    credentials: 'BDS, MSc (London) — 15+ years of experience',
    bio: 'Founder of the clinic, specialising in cosmetic and restorative dentistry. Dr. Khan trained in the UK and is known for her calm, patient-first approach.',
    image:
      'https://images.pexels.com/photos/8413334/pexels-photo-8413334.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Hamza Tariq',
    role: 'Implantologist & Oral Surgeon',
    credentials: 'BDS, FCPS (Implantology) — 12+ years of experience',
    bio: 'Leads our implant and surgical cases. Dr. Tariq has placed more than 2,000 implants and regularly trains young dentists in guided implant surgery.',
    image:
      'https://images.pexels.com/photos/14235194/pexels-photo-14235194.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Sana Malik',
    role: 'Orthodontist',
    credentials: 'BDS, MDS (Orthodontics) — 10+ years of experience',
    bio: 'Your aligner and braces specialist. Dr. Malik designs every treatment plan digitally and has transformed hundreds of smiles across Islamabad.',
    image:
      'https://images.pexels.com/photos/6627836/pexels-photo-6627836.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Dr. Bilal Ahmed',
    role: 'Pediatric Dentist',
    credentials: 'BDS, MDS (Pediatric Dentistry) — 8+ years of experience',
    bio: 'The person children ask for by name. Dr. Bilal specialises in anxiety-free dental visits for kids and preventive care for growing smiles.',
    image:
      'https://images.pexels.com/photos/37458054/pexels-photo-37458054.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const testimonials = [
  {
    name: 'Farah Siddiqui',
    area: 'F-7, Islamabad',
    avatar: avatarFarah,
    text: 'I had avoided dentists for years out of fear. The team here explained everything, worked gently, and my root canal was completely painless. I finally smile in photos again.',
    treatment: 'Root canal & crown',
  },
  {
    name: 'Usman Raza',
    area: 'Bahria Town',
    avatar: avatarUsman,
    text: 'Got my clear aligners done here. The digital plan showed me the final result before I even started, and eight months later my teeth look exactly like that plan.',
    treatment: 'Clear aligners',
  },
  {
    name: 'Ayesha & Zain',
    area: 'DHA Phase 2',
    avatar: avatarAyeshaZain,
    text: 'Both my kids actually look forward to their dental visits. Dr. Bilal is wonderful with children — patient, funny, and never rushes them.',
    treatment: 'Pediatric care',
  },
  {
    name: 'Kamran Sheikh',
    area: 'G-11, Islamabad',
    avatar: avatarKamran,
    text: 'Cracked a molar on a Sunday and was in severe pain. They saw me the same evening, and the extraction was quick and comfortable. Very professional setup.',
    treatment: 'Emergency care',
  },
  {
    name: 'Maria Anwar',
    area: 'E-11, Islamabad',
    avatar: avatarMaria,
    text: 'Professional whitening before my wedding and the results were fantastic — bright but completely natural. The staff even followed up the next week to check on me.',
    treatment: 'Teeth whitening',
  },
  {
    name: 'Tanveer Alam',
    area: 'Gulberg Greens',
    avatar: avatarTanveer,
    text: 'Two implants placed with zero drama. Clean clinic, modern equipment, transparent pricing — the final cost was exactly what they quoted at the start.',
    treatment: 'Dental implants',
  },
];

export const gallery = [
  {
    src: 'https://images.pexels.com/photos/6809645/pexels-photo-6809645.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    caption: 'Reception & waiting lounge',
  },
  {
    src: 'https://images.pexels.com/photos/305567/pexels-photo-305567.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    caption: 'Surgery suite',
  },
  {
    src: 'https://images.pexels.com/photos/6809639/pexels-photo-6809639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    caption: 'Fully equipped treatment room',
  },
  {
    src: 'https://images.pexels.com/photos/6812429/pexels-photo-6812429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    caption: 'Consultation at the front desk',
  },
  {
    src: 'https://images.pexels.com/photos/11816813/pexels-photo-11816813.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    caption: 'Sterilisation & hygiene station',
  },
  {
    src: 'https://images.pexels.com/photos/9062527/pexels-photo-9062527.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    caption: 'Modern operatory',
  },
];
