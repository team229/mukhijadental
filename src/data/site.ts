export const siteConfig = {
  name: "Mukhija Dental and ENT centre",
  shortName: "Mukhija Dental Clinic",
  tagline: "Best Dental Clinic in Sonipat",
  url: "https://www.mukhijadentalclinic.com",
  phone: "+91-7206722618",
  phoneAlt: "+91-7206722618",
  email: "info@mukhijadentalclinic.com",
  address: "Model Town, Sonepat, Haryana, India",
  googleRating: 4.9,
  googleReviews: 64,
  hours: "Mon–Sat: 9:00 AM – 2:00 PM & 4:30 – 7:30 PM · Sun: 9:00 AM – 2:00 PM",
};

export type SocialIconName = "instagram" | "facebook" | "google";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconName;
}

export const socialLinks: SocialLink[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/dr.mukhija_dental_centre/",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mukhijadental/",
    icon: "facebook",
  },
  {
    label: "Google Business Profile",
    href: "https://share.google/PpNrQz3XqrAlN85Ko",
    icon: "google",
  },
];

export const navigation = [
  { label: "Home", href: "/" },
  {
    label: "The Practice",
    href: "#",
    children: [
      { label: "Team of Specialists", href: "/team-of-specialists/" },
      { label: "Clinic Tour", href: "/clinic-tour/" },
      { label: "Technology", href: "/technology/" },
    ],
  },
  {
    label: "Treatments",
    href: "/services/",
    children: [
      { label: "Dental Implants", href: "/services/dental-implants/" },
      { label: "Cosmetic Dentistry", href: "/services/cosmetic-dentistry/" },
      { label: "Gums Treatment", href: "/services/gums-treatment/" },
      { label: "Kids Dentistry", href: "/services/kids-dentistry/" },
      { label: "Teeth Cleaning", href: "/services/teeth-cleaning/" },
      { label: "Orthodontics Treatment", href: "/services/orthodontics-treatment/" },
      { label: "Maxillofacial Surgery", href: "/services/maxillofacial-surgery/" },
      { label: "Emergency Dentistry", href: "/services/emergency-dentistry/" },
      { label: "Crowns & Bridges", href: "/services/crowns-bridges/" },
      { label: "Root Canal Treatment", href: "/services/root-canal/" },
      { label: "Oral Cancer Detection", href: "/services/oral-cancer-detection/" },
      { label: "Painless Dental Treatment", href: "/services/painless-dental-treatment/" },
    ],
  },
  {
    label: "Credibility",
    href: "/credibility/",
    children: [
      { label: "Awards & Recognitions", href: "/credibility/awards-recognitions/" },
      { label: "Testimonials", href: "/credibility/testimonials/" },
      { label: "Video Testimonials", href: "/credibility/video-testimonials/" },
      { label: "Accreditation", href: "/credibility/accreditation/" },
    ],
  },
  {
    label: "Cases",
    href: "/cases/",
    children: [
      { label: "Patient Gallery", href: "/patient-gallery/" },
      { label: "Virtual Smile Makeover", href: "/virtual-smile-makeover/" },
    ],
  },
  { label: "Smile Analysis", href: "/smile-analysis/" },
  { label: "Blog", href: "/blog/" },
  {
    label: "Locations",
    href: "/locations/",
    children: [
      { label: "Sonipat", href: "/locations/sonipat/" },
      { label: "Murthal", href: "/locations/murthal-sonipat/" },
      { label: "Kundli", href: "/locations/kundli-sonipat/" },
      { label: "Model Town", href: "/locations/model-town-sonipat/" },
      { label: "Sector 8", href: "/locations/sector-8-sonipat/" },
      { label: "Sector 9", href: "/locations/sector-9-sonipat/" },
      { label: "Sector 12", href: "/locations/sector-12-sonipat/" },
      { label: "Sector 14", href: "/locations/sector-14-sonipat/" },
      { label: "Sector 15", href: "/locations/sector-15-sonipat/" },
      { label: "Sector 23", href: "/locations/sector-23-sonipat/" },
      { label: "Sector 35", href: "/locations/sector-35-sonipat/" },
      { label: "Bayanpur", href: "/locations/bayanpur-sonipat/" },
      { label: "Omaxe City", href: "/locations/omaxe-city-sonipat/" },
      { label: "Jeevan Nagar", href: "/locations/jeevan-nagar-sonipat/" },
    ],
  },
  { label: "Contact Us", href: "/contact-us/" },
];

export const procedures = [
  "General Consultation (First visit)",
  "Basic Extractions",
  "Bonding",
  "Bridges",
  "Cavity Fillings",
  "Ceramic Veneers",
  "Complete Dentures",
  "Crowns",
  "Dental Implants (Immediate Function)",
  "Dental Implants (Two Stage)",
  "Gap Closures",
  "Gum Surgeries",
  "Implant Supported Dentures",
  "Instant Tooth Whitening",
  "Invisible Braces",
  "Partial Dentures",
  "Professional Clean Up",
  "Root Canal Treatment",
  "Scaling",
  "Smile Designing / Smile Makeover",
  "Surgical Extraction of Impacted Teeth",
];

export const appointmentTimes = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM",
  "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
  "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM",
];

export const homeTreatments = [
  { title: "Dental Implants", description: "Get naturally looking teeth with dental implant treatment.", href: "/services/dental-implants/", icon: "🦷" },
  { title: "Smile Makeover", description: "Get the aesthetically-improved smile you've always wanted.", href: "/services/cosmetic-dentistry/", icon: "✨" },
  { title: "Root Canal Treatment", description: "Painless single sitting root canal with modern techniques.", href: "/services/root-canal/", icon: "🔬" },
  { title: "Metal Free Crowns & Bridges", description: "Replace lost or damaged teeth with metal-free crowns.", href: "/services/crowns-bridges/", icon: "👑" },
  { title: "Zoom Teeth Whitening", description: "Flaunt a pearly white smile with teeth whitening.", href: "/services/cosmetic-dentistry/", icon: "💎" },
  { title: "Invisible Aligner Braces", description: "Straighten teeth painlessly with invisible aligners.", href: "/services/orthodontics-treatment/", icon: "😁" },
  { title: "Laser Gum Treatment", description: "Get a brighter smile with laser gum lift treatment.", href: "/services/gums-treatment/", icon: "🌿" },
  { title: "Kids Dentistry", description: "Gentle, patient-focused dental care for children.", href: "/services/kids-dentistry/", icon: "👶" },
];

export const technologies = [
  { title: "Digital X-Rays", description: "In-house digital dental and oral X-rays for faster diagnoses." },
  { title: "OPG Imaging", description: "Full-mouth panoramic imaging for comprehensive treatment planning." },
  { title: "Ultrasonic Cleaning", description: "Quick, thorough teeth cleaning that's comfortable." },
  { title: "Advanced Implant Planning", description: "Detailed imaging for precise implant placement." },
  { title: "Laser Dentistry", description: "Minimally invasive gum and soft tissue procedures." },
  { title: "Panoramic Imaging", description: "Full mouth imaging for comprehensive treatment planning." },
];

export const testimonials = [
  { name: "Priya Sharma", location: "Sonipat", text: "I had a wonderful experience with the entire team — everyone was kind, thoughtful, and attentive. Dr. Mukhija and the staff made my implant procedure stress-free!", rating: 5 },
  { name: "Rajesh Kumar", location: "Murthal", text: "Excellent experience for root canal treatment. The procedure was painless, and the staff's personal touch made it completely stress-free. Highly recommend!", rating: 5 },
  { name: "Anita Verma", location: "Kundli", text: "Got teeth whitening and veneers — very satisfied with the results. The staff is professional, skilled, and compassionate. Best dental clinic in Sonipat!", rating: 5 },
  { name: "Vikram Singh", location: "Sector 12", text: "Dr. Mukhija transformed my smile with crowns and implants. The precision and care were outstanding from start to finish. Couldn't be happier!", rating: 5 },
  { name: "Neha Gupta", location: "Model Town", text: "Fantastic experience! The staff was incredibly friendly and professional. Dr. Mukhija's expertise ensured top-notch dental care. I highly recommend!", rating: 5 },
  { name: "Suresh Patel", location: "Omaxe City", text: "Great dentist experience — staff were friendly and helpful, incredibly clean clinic, and procedures up to the highest standards.", rating: 5 },
];

export const faqs = [
  { question: "Is Mukhija Dental and ENT centre suitable for children?", answer: "Yes. We offer dedicated kids' dentistry designed to make young patients comfortable, from their very first checkup onward." },
  { question: "Do you handle dental emergencies?", answer: "We treat urgent issues including severe toothaches, bleeding gums, and trauma-related dental injuries. Call ahead so our team can prepare for your visit." },
  { question: "Is the clinic wheelchair accessible?", answer: "Yes, we offer wheelchair-accessible parking and facilities to make sure care is comfortable for every patient." },
  { question: "Which areas do you serve?", answer: "We regularly treat patients from Sonepat, Murthal, Kundli, Sector 12, Sector 14, Sector 15, Sector 35, and Omaxe City." },
  { question: "Do I need a referral for implants or surgery?", answer: "No. Our in-house team handles consultations, imaging, and treatment planning for implants and maxillofacial surgery directly." },
];
