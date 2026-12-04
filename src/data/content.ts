export const SITE_CONTACT = {
  orgName: 'Restoration Diversion Services',
  helplineDisplay: '(310) 617-4079',
  helplineHref: 'tel:3106174079',
  officeDisplay: '(310) 639-1695',
  officeHref: 'tel:3106391695',
  email: 'dropin@restorationdiversion.org',
  emailHref: 'mailto:dropin@restorationdiversion.org',
  street: '208 N. Long Beach Blvd',
  cityStateZip: 'Compton, CA 90221',
  fullAddress: '208 N. Long Beach Blvd, Compton, CA 90221',
  hoursShort: 'Tue – Fri · 10:00 AM – 5:00 PM',
  hoursLong: 'Tuesday through Friday, 10:00 AM to 5:00 PM',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=208+N+Long+Beach+Blvd+Compton+CA+90221',
  instagramUrl: 'https://instagram.com/rdsdropin_208',
  instagramHandle: '@rdsdropin_208',
  facebookUrl: 'https://www.facebook.com/restoration.diversion',
  facebookLabel: 'Facebook',
  amazonWishlistUrl: 'https://www.amazon.com/hz/wishlist/ls/G853AD7449BG?ref_=wl_share',
} as const;

export interface NavLink {
  to: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { to: '/', label: 'Home' },
  { to: '/program', label: 'Program' },
  { to: '/about', label: 'About Us' },
  { to: '/events', label: 'Events' },
  { to: '/stories', label: "Survivors' Stories" },
  { to: '/news', label: 'News & Press' },
  { to: '/get-help', label: 'Get Help' },
  { to: '/contact', label: 'Contact Us' },
];

export interface HeroSlide {
  img: string;
  eyebrow: string;
  title: string;
  text: string;
  primary: { label: string; href?: string; to?: string };
  secondary: { label: string; to: string };
  /** Optional CSS object-position, to keep the subject visible when the image is cropped. */
  imgPosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    img: '/images/dropin-center-exterior.jpg',
    imgPosition: '60% center',
    eyebrow: 'Restore • Empower • Transform',
    title: 'From the Blade to a different future.',
    text: 'Located on Long Beach Boulevard in the heart of the Blade, RDS meets women where they are, providing safety, healing, sisterhood, and a pathway from crisis to independence.',
    primary: { label: 'Donate Now', href: '#donate' },
    secondary: { label: 'Explore Our Programs', to: '/program' },
  },
  {
    img: '/images/case-management.jpg',
    imgPosition: '75% center',
    eyebrow: 'We Rise Together',
    title: 'From surviving to thriving.',
    text: 'Leaving trafficking is not the end of the journey. It is often the beginning. RDS walks alongside women through outreach, crisis intervention, stabilization, healing, education, employment, and independence.',
    primary: { label: 'Meet Our Team', to: '/about' },
    secondary: { label: 'Our Sisterhood', to: '/stories' },
  },
  {
    // Mirrored copy of the client's photo so the subject sits on the right, clear of the headline.
    img: '/images/isolation-curb-hero.jpg',
    imgPosition: '65% center',
    eyebrow: 'One Sisterhood • One Purpose • One Heart',
    title: 'Trafficking creates isolation. RDS creates connection.',
    text: 'Through the RDS Sisterhood, women encourage one another, celebrate accomplishments, and reach back to support women who are newer to the journey. You are not alone.',
    primary: { label: 'Read Their Stories', to: '/stories' },
    secondary: { label: 'Upcoming Events', to: '/events' },
  },
];

export interface StatItem {
  value: string;
  label: string;
}

const IMPACT_METRICS = {
  survivorsServed: '250',
  totalVisits: '1,065',
  monthlyWalkIns: '89',
  exitsOrRescues: '36',
} as const;

export const HOME_STATS: StatItem[] = [
  { value: IMPACT_METRICS.survivorsServed, label: 'Unduplicated survivors served' },
  { value: IMPACT_METRICS.totalVisits, label: 'Total participant visits' },
  { value: IMPACT_METRICS.monthlyWalkIns, label: 'Walk-in visits per month' },
  { value: IMPACT_METRICS.exitsOrRescues, label: 'Exits or rescues from trafficking' },
];

export const HOME_VALUES = [
  {
    title: 'Trauma-Informed',
    icon: 'heartHand',
    text: "Every interaction is grounded in empathy, safety, and respect for each woman's pace and choices.",
  },
  {
    title: 'Whole Woman',
    icon: 'homeHeart',
    text: 'We address the whole woman, not simply what happened to her. Housing, health, safety, and emotional wellness together.',
  },
  {
    title: 'Community-Driven',
    icon: 'compass',
    text: 'No one organization can meet every need of a survivor. RDS serves as a bridge, connecting each woman with a larger network.',
  },
  {
    title: 'Sisterhood',
    icon: 'users',
    text: 'We Rise Together. We Heal Together. We Win Together. Replacing isolation with connection, belonging, and encouragement.',
  },
];

export interface ProgramItem {
  title: string;
  tag: string;
  icon: string;
  img: string;
  text: string;
  short: string;
  points: string[];
}

export const PROGRAMS: ProgramItem[] = [
  {
    title: 'Drop-In Center',
    tag: '208 N. Long Beach Blvd, Compton',
    icon: 'building',
    img: '/images/dropin-living-room.jpg',
    text: 'Located on Long Beach Boulevard in the heart of the Blade, the RDS Drop-In Center is a safe, welcoming, trauma-informed, nonjudgmental space. A woman can walk through our doors into an environment created to offer safety, dignity, resources, and hope. A hygiene bag can become the beginning of a relationship, and that relationship can lead to housing, counseling, education, employment, and independence.',
    short: 'A safe refuge on Long Beach Boulevard where a first visit for food and rest can become the beginning of a whole new future.',
    points: [
      'Food, clothing, and hygiene supplies',
      'Safety tools and personal safety resources',
      'A quiet place to sit and someone willing to listen',
      'A judgment-free, trauma-informed space',
    ],
  },
  {
    title: 'Crisis Intervention & Case Management',
    tag: 'Individualized support',
    icon: 'heartShield',
    img: '/images/case-management.jpg',
    text: 'RDS provides individualized support based upon each woman\'s needs and goals. We don\'t just ask, "What happened to you?" We help determine, "What do you need now, and where do you want to go next?" This includes exit assistance, safety planning, emergency housing, relocation, transportation, advocacy, and ongoing follow-up.',
    short: 'We help address tonight\'s crisis while working toward tomorrow\'s stability.',
    points: [
      'Human trafficking exit assistance',
      'Individualized case management & safety planning',
      'Emergency housing & relocation',
      'Resource navigation & public benefits advocacy',
    ],
  },
  {
    title: 'Mental Health & The Serenity Room',
    tag: 'Trauma-informed emotional support',
    icon: 'heartHand',
    img: '/images/serenity-room.jpg',
    text: 'The Serenity Room is a private, peaceful space at the Drop-In Center where participants receive trauma-informed mental-health and emotional support in an environment where they have already developed trust. Trauma does not automatically end when exploitation ends. RDS is committed to addressing the whole woman.',
    short: 'A private, peaceful space for trauma-informed counseling where trust has already been built.',
    points: [
      'Onsite counseling in the Serenity Room',
      'Trauma-informed emotional support',
      'Behavioral-health provider connections',
      'Peer support and group sessions',
    ],
  },
  {
    title: 'Housing & Basic Needs',
    tag: 'From tonight\'s crisis to tomorrow\'s stability',
    icon: 'homeHeart',
    img: '/images/hero-housing-safety.jpg',
    text: 'RDS assists women experiencing immediate crisis with emergency hotel stays when a woman decides to leave trafficking, so she never has to go back out again. We provide shelter connections, transitional housing, relocation assistance, and longer-term housing navigation.',
    short: 'Immediate hotel stays when a woman decides to leave. She never has to go back out again.',
    points: [
      'Emergency hotel assistance',
      'Safe shelter placement & relocation',
      'Transitional & longer-term housing navigation',
      'Ongoing case management support',
    ],
  },
  {
    title: 'Education & Employment',
    tag: 'Compton College partnership',
    icon: 'briefcase',
    img: '/images/hero-education.jpg',
    text: 'RDS connects participants with colleges, GED resources, FAFSA navigation, and paid internship opportunities. Through our close relationship with Compton College, each woman receives one-on-one enrollment counseling, financial counseling, and student-support programs. Economic independence is also a form of safety.',
    short: 'GED prep, college enrollment through Compton College, job readiness, paid internships, and career pathways.',
    points: [
      'GED preparation & college enrollment',
      'FAFSA & financial aid navigation',
      'Job readiness, résumés & interview prep',
      'Paid internships & work experience',
    ],
  },
  {
    title: 'Street Outreach',
    tag: 'Meeting women where they are',
    icon: 'compass',
    img: '/images/hero-street-outreach.jpg',
    text: 'Not every woman experiencing exploitation is ready to walk into a service agency. RDS conducts outreach in high-risk areas, providing food, hygiene products, clothing, safety resources, trafficking information, and pathways into services. The message is: "When you\'re ready, there is somewhere you can go."',
    short: 'Outreach in high-risk areas with one message: when you\'re ready, there is somewhere you can go.',
    points: [
      'Outreach in high-risk areas along the Blade',
      'Food, hygiene products & safety resources',
      'Trafficking information & crisis resources',
      'Compton Human Trafficking Task Force leadership',
    ],
  },
  {
    title: 'RDS Workshop',
    tag: 'Structured 4-week empowerment curriculum',
    icon: 'scale',
    img: '/gallery/graduation-11.jpg',
    text: 'RDS hosts court- and non-court-ordered Survivor Diversion Workshops alongside ongoing supportive classes at our Drop-In Center. Grounded in the "Ending The Game" curriculum, our structured 4-week workshop series equips women with practical tools in personal empowerment, goal-setting, women\'s self-defense, healthy boundaries, financial literacy, parenting, anger management, wellness education, and job readiness.',
    short: 'A structured 4-week diversion and empowerment series covering "Ending The Game," self-defense, goal-setting, and life skills.',
    points: [
      '4-week Diversion Workshop & "Ending The Game"',
      "Women's self-defense & personal safety training",
      'Goal-setting, anger management & parenting classes',
      'Financial literacy, wellness & job-readiness sessions',
    ],
  },
];

export const TIMELINE = [
  {
    year: '2009',
    title: 'RDS is founded',
    text: 'A small outreach effort begins on Long Beach Boulevard, meeting survivors where they are.',
    icon: 'flag',
  },
  {
    year: '2013',
    title: 'Drop-In Center opens',
    text: 'A dedicated physical space offers daily refuge, meals, and hygiene resources.',
    icon: 'building',
  },
  {
    year: '2017',
    title: 'Survivor Diversion Program launches',
    text: 'Court partnerships create a real alternative to prosecution, offering mentorship instead of punishment.',
    icon: 'scale',
  },
  {
    year: '2022',
    title: 'Regional housing network expands',
    text: 'Multi-county partnerships bring emergency and transitional housing within reach.',
    icon: 'plant',
  },
  {
    year: 'Today',
    title: 'A full continuum of care',
    text: 'From crisis to independence, RDS walks with survivors at every stage of their journey.',
    icon: 'compass',
  },
];

export const VOLUNTEER_AREAS = [
  {
    title: 'Drop-In Center Support',
    text: 'Greet guests, serve meals, organize care closets, and help keep the Center welcoming day to day.',
  },
  {
    title: 'Survivor Mentorship',
    text: 'Walk alongside a survivor through the Diversion Program and Adopt Her Journey as a consistent, caring presence.',
  },
  {
    title: 'Skills & Employment Workshops',
    text: 'Lead a résumé, job-readiness, financial literacy, or wellness session for our Supportive Services participants.',
  },
];

export const PROGRAM_STATS: StatItem[] = [
  { value: IMPACT_METRICS.survivorsServed, label: 'Survivors served to date' },
  { value: IMPACT_METRICS.monthlyWalkIns, label: 'Walk-in visits per month' },
  { value: IMPACT_METRICS.exitsOrRescues, label: 'Exits from trafficking' },
  { value: '0', label: 'Judgment at our door' },
];

export const ABOUT_STATS: StatItem[] = [
  { value: '17+', label: 'Years of continuous service' },
  { value: IMPACT_METRICS.totalVisits, label: 'Total participant visits' },
  { value: IMPACT_METRICS.survivorsServed, label: 'Unduplicated survivors served' },
  { value: '40+', label: 'Community partners' },
];

export const ABOUT_VALUES = [
  {
    title: 'Trauma-Informed',
    icon: 'heartHand',
    text: "Every interaction is grounded in empathy, safety, and respect for each woman's pace and choices.",
  },
  {
    title: 'Whole Woman',
    icon: 'homeHeart',
    text: 'We address the whole woman, not simply what happened to her. Housing, health, safety, and emotional wellness together.',
  },
  {
    title: 'Community Partnership',
    icon: 'users',
    text: 'No one organization can meet every need. RDS serves as a bridge, connecting each woman with the larger community network.',
  },
  {
    title: 'From Surviving to Thriving',
    icon: 'plant',
    text: 'Our model follows the full continuum: Outreach → Crisis → Safety → Stabilization → Healing → Sisterhood → Education → Employment → Independence → Leadership.',
  },
];

export interface TeamMember {
  name: string;
  /** Leave empty if not yet confirmed; the card simply omits it. */
  role: string;
  img: string;
  /** Optional. Cards without a bio are shown without the "Read Full Bio" link. */
  bio: string;
}

/** RDS staff, per the client's RDS Website Update 2 list. */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Deatra Handy, MPA',
    role: 'Executive Director',
    img: '/images/team/deatra-handy.jpg',
    bio: '',
  },
  {
    name: 'Brena Robinson',
    role: 'Lead Case Manager',
    img: '/images/team/brena-robinson.jpg',
    bio: '',
  },
  {
    name: 'DeAija Lewis',
    role: 'Service Specialist',
    img: '/images/team/deaija-lewis.jpg',
    bio: '',
  },
];

export interface BoardMember {
  name: string;
  role: string;
  img: string;
}

export const BOARD_MEMBERS: BoardMember[] = [
  { name: 'Pamela A. Bryant', role: 'President', img: '/images/team/pamela-bryant.jpg' },
  { name: 'Saundra Bishop', role: 'Secretary', img: '/images/team/saundra-bishop.jpg' },
  { name: 'Capril Anderson', role: 'Board Member', img: '/images/team/capril-anderson.jpg' },
  { name: 'Deatra Handy', role: 'Board Member', img: '/images/team/deatra-handy.jpg' },
  { name: 'Ken Henry', role: 'Board Member', img: '/images/team/ken-henry.jpg' },
];

export const PARTNERS = [
  { name: "Compton District Attorney's Office", icon: 'scale' },
  { name: 'California Victim Compensation Board', icon: 'scale' },
  { name: 'Compton College', icon: 'compass' },
  { name: 'Local law enforcement agencies', icon: 'users' },
  { name: 'Faith-based organizations', icon: 'heartHand' },
  { name: 'Regional shelters & housing partners', icon: 'homeHeart' },
];

export interface FAQItem {
  q: string;
  a: string;
}

export const FAQS: FAQItem[] = [
  {
    q: 'Who can access RDS services?',
    a: 'Anyone impacted by human trafficking, whether arriving through a court referral, walking into the Drop-In Center, or reaching out on behalf of a loved one. Every service is confidential and free of charge.',
  },
  {
    q: 'Do I need a referral to visit the Drop-In Center?',
    a: 'No. The Drop-In Center is a walk-in safe space at 208 N. Long Beach Blvd. Come as you are whenever you need rest, a shower, a hot meal, safety supplies, or someone to talk to.',
  },
  {
    q: 'What is the Survivor Diversion Program?',
    a: 'A court- and non-court-ordered pathway for individuals impacted by trafficking-related charges. Through a structured 4-week curriculum covering self-defense, goal-setting, empowerment, and "Ending The Game" workshops, participants receive mentorship toward healing and self-sufficiency.',
  },
  {
    q: 'How can I support RDS?',
    a: 'Donate, volunteer at the Drop-In Center, sponsor a survivor through Adopt Her Journey mentorship, or partner with us as a civic group, business, or faith community. Every form of support directly reaches women rebuilding their lives.',
  },
];

export const CONTACT_FAQS: FAQItem[] = [
  {
    q: 'Do I need an appointment or referral to visit the Drop-In Center?',
    a: 'No appointment or referral is ever required. Our doors at 208 N. Long Beach Blvd are open for walk-ins Tuesday through Friday, 10:00 AM to 5:00 PM. Come as you are, whenever you are ready.',
  },
  {
    q: 'Is my visit and conversation truly confidential?',
    a: 'Yes, 100%. RDS operates with strict trauma-informed privacy and confidentiality protocols. We protect your safety, your identity, and your personal story at all times.',
  },
  {
    q: 'What should I do if I am in immediate danger after hours?',
    a: 'Call our 24/7 confidential helpline at (310) 617-4079 right away. If you are in immediate life-threatening physical danger, call 911 or visit the nearest safe public facility.',
  },
  {
    q: 'How can service providers, attorneys, or courts refer a participant?',
    a: 'Agencies and legal advocates can connect with our leadership and intake team by calling our office at (310) 639-1695, our 24/7 line at (310) 617-4079, or emailing dropin@restorationdiversion.org for court-mandated diversion or voluntary supportive intake.',
  },
];

export const FEATURED_EVENT = {
  title: 'Compton Human Trafficking Task Force (CHTTF)',
  type: 'Task Force & Community',
  date: 'Quarterly Convenings · Dollarhide Community Center',
  schedule: 'Quarterly Convening',
  place: 'Douglas F. Dollarhide Community Center, 301 N. Tamarind Ave, Compton, CA 90220',
  text: 'Sponsored by Restoration Diversion Services and chaired by Executive Director Deatra Handy, MPA, the Compton Human Trafficking Task Force unites Mayor Emma Sharif, Compton City Council members, survivors, community-based organizations, law enforcement, healthcare providers, and advocates in a coordinated community response to human trafficking. Reach out to RDS to join upcoming convenings at the Dollarhide Community Center.',
  img: '/gallery/RDSMeeting3.jpg',
};

export interface UpcomingEvent {
  day: string;
  mon: string;
  schedule: string;
  title: string;
  time: string;
  place: string;
  type: string;
  icon: string;
  text: string;
}

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    day: 'REC',
    mon: 'BI-WK',
    schedule: 'Bi-Weekly Recurring',
    title: 'Sisterhood Empowerment & Wellness Circles',
    time: '11:00 AM – 1:00 PM',
    place: 'RDS Drop-In Center · 208 N. Long Beach Blvd',
    type: 'Sisterhood',
    icon: 'heartHand',
    text: 'Trauma-informed group sessions focusing on healing, self-defense, life skills, peer support, and goal-setting for drop-in guests and program participants.',
  },
  {
    day: 'QTR',
    mon: 'CHTTF',
    schedule: 'Quarterly Convening',
    title: 'Compton Human Trafficking Task Force Convening',
    time: '12:30 PM – 3:00 PM',
    place: 'Douglas F. Dollarhide Community Center · 301 N. Tamarind Ave, Compton, CA 90220',
    type: 'Task Force',
    icon: 'users',
    text: 'Collaborative convening sponsored by RDS bringing together Compton city officials, service providers, law enforcement, and community advocates to coordinate anti-trafficking efforts.',
  },
  {
    day: 'OPEN',
    mon: 'TUE–FRI',
    schedule: 'Tuesday – Friday',
    title: 'Drop-In Center Essentials & Resource Distribution',
    time: '10:00 AM – 5:00 PM',
    place: '208 N. Long Beach Blvd, Compton, CA 90221',
    type: 'Community Care',
    icon: 'briefcase',
    text: 'Walk-in hospitality providing hot meals, hygiene bags, fresh clothing, personal safety tools, shower access, and individualized case management.',
  },
  {
    day: 'REC',
    mon: 'MTHLY',
    schedule: 'Monthly Orientation',
    title: 'Volunteer & Adopt Her Journey Orientation',
    time: '5:30 PM – 7:00 PM',
    place: '208 N. Long Beach Blvd & Virtual Options',
    type: 'Training',
    icon: 'compass',
    text: 'Orientation covering trauma-informed awareness, confidentiality guidelines, and practical ways to support the RDS Drop-In Center and survivor mentorship.',
  },
];

export const WAYS_WE_GATHER = [
  {
    title: 'Task Force Meetings',
    icon: 'users',
    text: 'RDS plays a leadership role in convening the CHTTF at the Dollarhide Community Center, bringing together survivors, service providers, law enforcement, and city leaders.',
  },
  {
    title: 'Survivor Voices',
    icon: 'heartHand',
    text: 'Survivors courageously share their experiences, progress, and hope for the future. Their voices remind everyone why this collaborative work matters.',
  },
  {
    title: 'Community Partnerships',
    icon: 'compass',
    text: 'No single organization can meet every need. When we put all of our pieces together, the picture we create is beautiful: a survivor who is healing, restored, empowered, and thriving.',
  },
];

export interface PastEvent {
  title: string;
  date: string;
  tag: string;
  img: string;
  description: string;
}

export const PAST_EVENTS: PastEvent[] = [
  {
    title: 'City Pride Magazine Awards Gala at The Proud Bird',
    date: 'August 8, 2026',
    tag: 'Awards Gala',
    img: '/gallery/rds-proud-bird-cover.jpg',
    description:
      'City Pride Magazine extended a special invitation to RDS participants and Executive Director Deatra Handy, MPA to attend its Awards Gala at the historic Proud Bird in Los Angeles. Guests experienced an uplifting evening of community recognition, networking, and celebration alongside civic leaders.',
  },
  {
    title: 'RDS Diversion Program Graduation at The Secret Place',
    date: 'April 24, 2026',
    tag: 'Graduation',
    img: '/gallery/graduation-2.jpg',
    description:
      'Restoration Diversion Services hosted its 2026 Diversion Program Graduation ceremony at The Secret Place Church in Compton, joined by Mayor Emma Sharif, families, and community leaders to celebrate graduates who completed RDS personal development, healing, and empowerment workshops.',
  },
  {
    title: 'RDS 2026 Open House & Serenity Room Unveiling',
    date: 'January 2026',
    tag: 'Open House',
    img: '/images/serenity-room.jpg',
    description:
      'Restoration Diversion Services welcomed community organizations, prospective volunteers, law enforcement representatives, and Compton neighbors to 208 N. Long Beach Blvd to learn about RDS programs and celebrate the newly completed Serenity Room sponsored by the Manhattan Beach Rotary Club.',
  },
  {
    title: 'Compton Human Trafficking Task Force Relaunch',
    date: 'October 29, 2025',
    tag: 'Task Force',
    img: '/gallery/RDSMeeting3.jpg',
    description:
      'Sponsored by RDS at the Douglas F. Dollarhide Community Center (301 N. Tamarind Ave), the relaunch of the Compton Human Trafficking Task Force united Mayor Emma Sharif, Compton City Council members, keynote speaker Ken Henry, law enforcement, and survivor speakers around collaborative action.',
  },
  {
    title: 'RDS Diversion Graduation at Dollarhide Center',
    date: 'April 25, 2025',
    tag: 'Graduation',
    img: '/gallery/graduation-1.jpg',
    description:
      'City officials, law enforcement partners, loved ones, and community advocates gathered at the Douglas F. Dollarhide Community Center in Compton to honor graduates who completed RDS diversion classes in self-defense, goal-setting, and personal empowerment.',
  },
];

export const EVENT_STATS: StatItem[] = [
  { value: '150+', label: 'Attendees at Soroptimist anti-trafficking forum' },
  { value: '20', label: "Participants trained in women's self-defense" },
  { value: '25+', label: 'Care packages assembled by partner circles' },
  { value: '6+', label: 'Nonprofit & civic forums addressed by RDS' },
];

/** Survivor stories carried over verbatim from the original RDS website (restorationdiversionservices.com/survivors-stories). */
export interface SurvivorStory {
  id: string;
  quote: string;
  paragraphs: string[];
}

export const SURVIVOR_STORIES: SurvivorStory[] = [
  {
    id: 'Story 208-5',
    quote: 'RDS has given me the tools and support to begin healing and reclaim my future.',
    paragraphs: [
      'About six years ago, in 2017, I found myself ensnared in the devastating world of sex trafficking. It all began when I met and started dating a man who, at first, seemed like a dream. However, things took a dark turn in December of that year when he put a gun to my head and forced me to travel to Las Vegas to sell my body. Terrified and feeling trapped, I was arrested while in Vegas but couldn’t bring myself to tell the authorities what was really happening because he constantly threatened my life. After being released, he promised that I would no longer have to sell my body. Unfortunately, that was just another lie, and the abuse only grew worse over time.',
      'In April 2020, I made my first attempt to escape, but he found me and began tracking my every move. His grip on me was suffocating, and the mental, physical, and emotional abuse completely shattered my sense of self-worth. It wasn’t until September 20, 2022, when a friend of mine helped me flee while he was distracted by a new girl, that I was finally able to break free from his control.',
      'The trauma I endured left me isolated. I lost everything: my friends, my family, my home, my car, and all sense of security. But thanks to RESTORATION DIVERSION SERVICES (RDS), I have been able to rebuild my life. With their help, support, and resources, I am now standing on firmer ground. I have found a job, and I am blessed to have a beautiful baby girl who brings light into my life. RDS has given me the tools and support to begin healing and reclaim my future.',
    ],
  },
  {
    id: 'Story 208-3',
    quote: 'The team at RDS has given me something I hadn’t felt in years, hope.',
    paragraphs: [
      'I never imagined my life would lead me into the world of human trafficking. Yet, the circumstances I faced, the influences surrounding me, and the pressure I felt all pushed me in that direction. When I was younger, I found myself in desperate need of money, and I didn’t understand the weight of what I was stepping into. I was completely unaware that I was being used for profit by people who claimed to care for me.',
      'I started very young, and before I even realized it, this life became my reality, a lifestyle I never intended to live. The allure of fast, easy money was impossible to resist when I felt like I had no other options. It seemed like a quick fix for the struggles I was facing, and I became accustomed to the rhythm of it all.',
      'At first, I didn’t even see the money I earned. Being so young and naive, those around me exploited my vulnerability and took control of what I worked for. I was left with nothing but a sense of being used and abandoned. Over time, I started to piece things together. I became a little smarter and more aware of the world I was trapped in. That awareness, however, came with a painful realization: I was completely alone.',
      'This feeling of loneliness wasn’t unfamiliar. Having grown up in the system, I was used to being on my own. But the longer I stayed in this lifestyle, the darker it became. Chaos, danger, and instability surrounded me daily, and the effects on my mental health were devastating. I often felt like my mind was unraveling, weighed down by the emotional and physical toll this life brought.',
      'For a long time, it felt like I had no choice, like this was the only way I could survive. Without any support or guidance, I quickly learned that life was incredibly hard. It was a constant battle to stay afloat. Eventually, though, I reached a breaking point. I decided I had to stop letting people take advantage of me and my earnings. I knew I needed to protect myself because no one else would. People had already taken so much from me: my trust, my time, my sense of worth. I couldn’t let it continue.',
      'Now, I’m focused on completely turning my life around. My goal is to build a stable, independent future. I want to learn new ways to support myself, ways that don’t involve selling my body. Unfortunately, I’ve encountered many barriers along the way. My mother, for example, refuses to give me my birth certificate or Social Security card. She claims they’re hers to keep and that I need to figure out how to get my own. But I’ve never been taught how to navigate these systems, leaving me feeling stuck and frustrated.',
      'Despite these challenges, I’m determined to push forward. I want to go to school, become educated, and work toward building a career. My dream is to get a stable job, save up for an apartment and a car, and finally have a place to call my own. I also know I need to work on my mental health. A therapist could help me untangle the pain and trauma I’ve carried for so long.',
      'One day, while walking down Long Beach Boulevard, I met Ms. Brown. She stopped me and told me about RDS, a program that could help me. I didn’t know what to expect at first, but her words gave me a glimmer of hope. She explained the services they offer and reassured me that I could turn to them whenever I needed support.',
      'True to their word, RDS has been there for me during some of my hardest moments. When I was hurt, they took me to the clinic to make sure I was okay. They also helped me start planning my next steps, including getting back into school. They’ve been a consistent source of encouragement and kindness, and their support has meant more to me than I can express.',
      'The team at RDS has given me something I hadn’t felt in years, hope. They’ve shown me that change is possible, even when it feels like the odds are stacked against me. With their help, I’m ready to take the steps necessary to rebuild my life, step by step, toward the future I’ve always dreamed of.',
    ],
  },
  {
    id: 'Story 208-4',
    quote: 'I left that life behind and have never looked back.',
    paragraphs: [
      'My story began in December 2016, during a dark period in my life. After witnessing the murder of my first love, I found myself introduced to the world of prostitution. Seeking escape, I moved to Las Vegas, where I started associating with the wrong crowd, people who always had money and new things but no visible means of work.',
      'It all started when my aunt’s stepdaughter asked me to pack a bag and come with her. I agreed, not knowing the journey ahead. She introduced me to my first pimp, who immediately put me to work on the blade. Six months later, I discovered I was pregnant with my first child. After giving birth, I made the difficult decision to grant temporary custody to my grandmother to try and get back on my feet.',
      'However, life didn’t go as planned. I returned to Las Vegas and eventually fell back into prostitution, this time with another man. During this period, I had two more children. Unfortunately, their father struggled with addiction, and I knew I had to leave for the sake of my kids.',
      'I moved back to Los Angeles to live with my grandfather, but after six and a half months, we had a falling out about my children, which resulted in him kicking us out. Homeless and vulnerable, I met another man who seemed to want a relationship but turned out to be a manipulative pimp. He put me on the blade on Figueroa Street.',
      'The turning point came when he walked out on us. At that moment, I realized it was time to escape, not just for myself but for the sake of my children. I left that life behind and have never looked back.',
      'Today, I am blessed, happy, and safe, thanks to the unwavering support and guidance of Ms. Handy and Ms. Brown at RESTORATION DIVERSION SERVICES. They helped me reclaim my life, and for that, I am forever grateful.',
    ],
  },
  {
    id: 'Story 208-1',
    quote: 'I’m ready to create a stable, independent life for myself and my son.',
    paragraphs: [
      'I’m 19 years old. I’ve been in “the life” for 12 months, starting on July 3, 2023. It all began when a friend of mine offered to help me make some money. She said she could show me how and invited me to meet her at a hotel room to get ready. She even brought an outfit for me. From there, she took me outside with her, and that’s how I got started.',
      'At first, I went along with it because I didn’t see another way to make money. But as time passed, I began to realize that this life wasn’t what I wanted for myself or my future. It became clear that I needed to make a change.',
      'I have big plans for my future, and leaving the life is the first step. I’m determined to get a legal job and build a better life for myself and my son. My top priority is gaining custody of him and providing him with the stable, loving environment he deserves. To achieve that, I want to get my own apartment so I can start living independently and create a safe space for us.',
      'I’ve been staying with my mom, but it hasn’t been easy. We’ve had some conflicts, especially regarding my younger brother. It’s made me even more determined to establish a life of my own.',
      'I’ve already started applying for jobs and taking steps to turn my life around. RDS has been a tremendous source of support throughout this journey. They’ve helped me find shelter when I needed it most, and their guidance has been invaluable. They’ve provided me with resources and advice that have made a real difference.',
      'With RDS’s help and my determination, I’m ready to create a stable, independent life for myself and my son. I’m committed to making positive changes and moving toward a brighter future.',
    ],
  },
];

export const BEHIND_STORY_STEPS = [
  {
    icon: 'compass',
    title: 'Outreach on the Blade',
    text: 'Someone from RDS reaches a woman where she is, with food, hygiene supplies, safety resources, and the message: "When you\'re ready, there is somewhere you can go."',
  },
  {
    icon: 'building',
    title: 'The Drop-In Center',
    text: 'She walks through the doors into safety, dignity, and hope. A hygiene bag can become the beginning of a relationship.',
  },
  {
    icon: 'heartHand',
    title: 'Stabilization & the Serenity Room',
    text: 'Case management, housing, safety planning, and trauma-informed mental health support in a space where trust has already been built.',
  },
  {
    icon: 'users',
    title: 'Sisterhood & Independence',
    text: 'Education, employment, financial empowerment, and a Sisterhood that carries beyond our walls. She reaches back for another woman.',
  },
];

export const STORY_STATS: StatItem[] = [
  { value: 'Housing', label: 'Safe placement for survivors in crisis' },
  { value: 'Healing', label: 'Ongoing counseling & case management' },
  { value: 'Work', label: 'Job readiness and stable employment' },
  { value: 'Hope', label: 'A future defined by the survivor' },
];

export interface GalleryImage {
  src: string;
  alt: string;
  /** CSS object-position value so faces stay centered in 4:3 preview tiles. */
  focus?: string;
}

export interface GalleryAlbum {
  title: string;
  date: string;
  description: string;
  images: GalleryImage[];
}

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    title: 'City Pride Magazine Awards Gala at The Proud Bird',
    date: 'August 8, 2026',
    description:
      'City Pride Magazine extended a special invitation to the RDS ladies to attend its Awards Gala on Saturday, August 8, 2026, held at the historic Proud Bird restaurant in Los Angeles. The evening provided the ladies with a unique opportunity to experience an elegant awards celebration while also gaining behind-the-scenes exposure to the preparation, coordination, and atmosphere of a professional community event.',
    images: [
      {
        src: '/gallery/rds-proud-bird-cover.jpg',
        alt: 'Executive Director Deatra Handy, MPA and RDS guests in front of the historic Corsair aircraft at The Proud Bird',
        focus: 'center 35%',
      },
      {
        src: '/gallery/proud-bird-1.jpg',
        alt: 'RDS guests smiling together at the City Pride Magazine Awards Gala',
        focus: 'center 15%',
      },
      {
        src: '/gallery/proud-bird-4.jpg',
        alt: 'RDS attendees posing in formal attire during the Awards Gala reception',
        focus: 'center 8%',
      },
      {
        src: '/gallery/proud-bird-6.jpg',
        alt: 'RDS leadership and participants celebrating together at The Proud Bird in Los Angeles',
        focus: 'center 8%',
      },
      {
        src: '/gallery/proud-bird-8.jpg',
        alt: 'Warm smiles outside the historic Proud Bird venue beneath the Corsair aircraft monument',
        focus: 'center 30%',
      },
    ],
  },
  {
    title: 'RDS Diversion Program Graduation 2026',
    date: 'April 24, 2026',
    description:
      'Restoration Diversion Services (RDS) proudly hosted its Diversion Program Graduation ceremony at The Secret Place Church in Compton. The celebration honored participants who completed a structured program focused on personal development, healing, accountability, and redirection, joined by Mayor Emma Sharif, community leaders, and loved ones.',
    images: [
      {
        src: '/gallery/graduation-1.jpg',
        alt: 'Graduates celebrating in caps and bouquets with CEO Pamela A. Bryant, Executive Director Deatra Handy, MPA, and Lead Case Manager Brena Robinson',
        focus: 'center 25%',
      },
      {
        src: '/gallery/graduation-2.jpg',
        alt: 'RDS Diversion Program Class of 2026 standing together with flowers at The Secret Place Church',
        focus: 'center 30%',
      },
      {
        src: '/gallery/graduation-3.jpg',
        alt: 'Smiling 2026 graduate in cap in front of the RDS Drop-In Center banner',
        focus: 'center 10%',
      },
      {
        src: '/gallery/graduation-4.jpg',
        alt: 'RDS Diversion Program graduate portrait in cap before the ceremony',
        focus: 'center 10%',
      },
      {
        src: '/gallery/graduation-5.jpg',
        alt: 'Joyful graduate in cap in front of the Restoration Diversion Services banner',
        focus: 'center 8%',
      },
      {
        src: '/gallery/graduation-6.jpg',
        alt: 'Compton Mayor Emma Sharif addressing the graduating class at the microphone',
        focus: '42% 30%',
      },
      {
        src: '/gallery/graduation-8.jpg',
        alt: 'Community pastor offering words of encouragement at The Secret Place Church podium',
        focus: 'center 15%',
      },
      {
        src: '/gallery/graduation-9.jpg',
        alt: 'Community supporter welcoming guests at the graduation sign-in table',
        focus: '38% 25%',
      },
      {
        src: '/gallery/graduation-11.jpg',
        alt: 'Graduate holding her glass completion plaque alongside Case Manager Alexis Lawrence',
        focus: 'center 20%',
      },
      {
        src: '/gallery/graduation-12.jpg',
        alt: 'Executive Director Deatra Handy, MPA honoring the resilience of the graduating class',
        focus: '45% 20%',
      },
      {
        src: '/gallery/graduation-13.jpg',
        alt: 'Graduate proudly displaying her RDS Diversion Workshop plaque with Case Manager Alexis Lawrence',
        focus: 'center 12%',
      },
      {
        src: '/gallery/graduation-14.jpg',
        alt: 'Graduate smiling and celebrating her milestone with ceremony guests',
        focus: 'center 12%',
      },
      {
        src: '/gallery/graduation-15.jpg',
        alt: 'Lead Case Manager Brena Robinson embracing a 2026 Diversion Program graduate',
        focus: 'center 20%',
      },
      {
        src: '/gallery/graduation-16.jpg',
        alt: 'Two graduates sharing laughter and celebration in the sanctuary',
        focus: 'center 28%',
      },
      {
        src: '/gallery/graduation-17.jpg',
        alt: 'Graduate celebrating in front of the RDS banner alongside Case Manager Alexis Lawrence',
        focus: 'center 5%',
      },
      {
        src: '/gallery/graduation-18.jpg',
        alt: 'Graduating class standing at the podium as a graduate shares her testimony',
        focus: '55% 25%',
      },
      {
        src: '/gallery/graduation-19.jpg',
        alt: 'Graduates embracing in a group hug on stage after sharing their stories',
        focus: 'center 35%',
      },
      {
        src: '/gallery/graduation-20.jpg',
        alt: 'Graduate speaking at the microphone surrounded by peers in caps',
        focus: '45% 25%',
      },
      {
        src: '/gallery/graduation-21.jpg',
        alt: 'Classmates applauding and encouraging one another at the podium',
        focus: 'center 28%',
      },
      {
        src: '/gallery/graduation-22.jpg',
        alt: 'Guest speaker offering a blessing and encouragement at The Secret Place Church',
        focus: '42% 25%',
      },
      {
        src: '/gallery/graduation-24.jpg',
        alt: 'Classmates comforting and supporting one another during an emotional moment',
        focus: 'center 20%',
      },
      {
        src: '/gallery/graduation-26.jpg',
        alt: 'Lead Case Manager Brena Robinson speaking to graduates and families at the ceremony',
        focus: 'center 22%',
      },
      {
        src: '/gallery/graduation-27.jpg',
        alt: 'Case Manager Alexis Lawrence celebrating with a graduate holding her completion award',
        focus: '55% 18%',
      },
      {
        src: '/gallery/graduation-28.jpg',
        alt: 'Graduate smiling alongside Case Manager Alexis Lawrence after plaque presentation',
        focus: 'center 20%',
      },
      {
        src: '/gallery/graduation-29.jpg',
        alt: 'Warm embrace between Case Manager Alexis Lawrence and a 2026 graduate',
        focus: 'center 22%',
      },
      {
        src: '/gallery/graduation-30.jpg',
        alt: 'Graduate standing proudly beside the Restoration Diversion Services Drop-In Center banner',
        focus: 'center 18%',
      },
      {
        src: '/gallery/graduation-31.jpg',
        alt: 'Graduates seated together holding their certificates and program reflections',
        focus: 'center 25%',
      },
    ],
  },
  {
    title: 'Compton Human Trafficking Task Force Meeting',
    date: 'July 23, 2026',
    description:
      'The Compton Human Trafficking Task Force convened at the Douglas F. Dollarhide Community Center, bringing together survivors, city officials, community organizations, service providers, law enforcement, and advocates committed to preventing human trafficking and supporting survivors. Sponsored by RDS.',
    images: [
      { src: '/gallery/RDSMeeting.jpg', alt: 'CHTTF Meeting: Speaker addressing attendees from the City of Compton podium', focus: 'center 12%' },
      { src: '/gallery/RDSMeeting2.jpg', alt: 'CHTTF Meeting: Survivor advocate speaking at the podium', focus: 'center 18%' },
      { src: '/gallery/RDSMeeting3.jpg', alt: 'CHTTF Meeting: Full task force session in the community hall', focus: 'center 35%' },
      { src: '/gallery/RDSMeeting5.jpg', alt: 'CHTTF Meeting: RDS Board President Pamela A. Bryant welcoming attendees from the podium', focus: 'center 20%' },
      { src: '/gallery/RDSMeeting6.jpg', alt: 'CHTTF Meeting: Community engagement and table dialogue', focus: 'center 14%' },
      { src: '/gallery/RDSMeeting7.jpg', alt: 'CHTTF Meeting: RDS Board President Pamela A. Bryant speaking with community partners', focus: 'center 18%' },
      { src: '/gallery/RDSMeeting8.jpg', alt: 'CHTTF Meeting: Attendee discussion and resource exchange', focus: '42% 20%' },
      { src: '/gallery/RDSMeeting9.jpg', alt: 'CHTTF Meeting: Compton City Council leadership addressing attendees', focus: 'center 15%' },
      { src: '/gallery/RDSMeeting10.jpg', alt: 'CHTTF Meeting: Resource sharing across service agencies', focus: 'center 15%' },
      { src: '/gallery/RDSMeeting11.jpg', alt: 'CHTTF Meeting: Community partner and municipal leaders in dialogue', focus: 'center 18%' },
      { src: '/gallery/RDSMeeting12.jpg', alt: 'CHTTF Meeting: Regional partners listening to presentations', focus: 'center 25%' },
      { src: '/gallery/RDSMeeting13.jpg', alt: 'CHTTF Meeting: Centering lived experience and survivor voices', focus: 'center 8%' },
      { src: '/gallery/RDSMeeting14.jpg', alt: 'CHTTF Meeting: Advocacy and trauma-informed response session', focus: 'center 18%' },
      { src: '/gallery/RDSMeeting16.jpg', alt: 'CHTTF Meeting: Community partner sharing frontline insights at the mic', focus: 'center 15%' },
      { src: '/gallery/RDSMeeting18.jpg', alt: 'CHTTF Meeting: Service providers coordinating referral pathways', focus: 'center 15%' },
      { src: '/gallery/RDSMeeting23.jpg', alt: 'CHTTF Meeting: City Pride Magazine representative speaking to task force attendees', focus: 'center 24%' },
      { src: '/gallery/RDSMeeting24.jpg', alt: 'CHTTF Meeting: Compton College Police partner addressing collaborative safety', focus: 'center 10%' },
      { src: '/gallery/RDSMeeting25.jpg', alt: 'CHTTF Meeting: Law enforcement partner discussing survivor-centered response', focus: 'center 18%' },
      { src: '/gallery/RDSMeeting27.jpg', alt: 'CHTTF Meeting: Civic advocate speaking during the partner roundtable', focus: 'center 12%' },
      { src: '/gallery/RDSMeeting28.jpg', alt: 'CHTTF Meeting: Partner networking and cross-sector alignment', focus: 'center 20%' },
      { src: '/gallery/RDSMeeting29.jpg', alt: 'CHTTF Meeting: Street outreach and crisis response discussion', focus: 'center 25%' },
      { src: '/gallery/RDSMeeting30.jpg', alt: 'CHTTF Meeting: Community partner addressing prevention strategies', focus: 'center 24%' },
      { src: '/gallery/RDSMeeting32.jpg', alt: 'CHTTF Meeting: Lead Case Manager Brena Robinson highlighting survivor empowerment pathways', focus: 'center 8%' },
      { src: '/gallery/RDSMeeting33.jpg', alt: 'CHTTF Meeting: Faith and community partners in attendance', focus: '48% 25%' },
      { src: '/gallery/RDSMeeting35.jpg', alt: 'CHTTF Meeting: Mental health and trauma recovery advocacy', focus: 'center 18%' },
      { src: '/gallery/RDSMeeting36.jpg', alt: 'CHTTF Meeting: Education and workforce partners', focus: 'center 8%' },
      { src: '/gallery/RDSMeeting37.jpg', alt: 'CHTTF Meeting: Career pathways and economic empowerment discussion', focus: 'center 25%' },
      { src: '/gallery/RDSMeeting38.jpg', alt: 'CHTTF Meeting: Regional advocate sharing housing and support resources', focus: 'center 8%' },
      { src: '/gallery/RDSMeeting40.jpg', alt: 'CHTTF Meeting: Community leaders uniting for Compton families', focus: 'center 10%' },
      { src: '/gallery/RDSMeeting41.jpg', alt: 'CHTTF Meeting: Shared vision for prevention and restoration', focus: 'center 18%' },
      { src: '/gallery/RDSMeeting43.jpg', alt: 'CHTTF Meeting: Presenter emphasizing that together we complete the picture', focus: 'center 18%' },
      { src: '/gallery/RDSMeeting44.jpg', alt: 'CHTTF Meeting: Anti-trafficking partner speaking at the Compton podium', focus: 'center 8%' },
      { src: '/gallery/RDSMeeting45.jpg', alt: 'CHTTF Meeting: United community coalition', focus: 'center 14%' },
      { src: '/gallery/RDSMeeting46.jpg', alt: 'CHTTF Meeting: Every partner holds an essential piece', focus: 'center 15%' },
      { src: '/gallery/RDSMeeting47.jpg', alt: 'CHTTF Meeting: Building lasting connections after the session', focus: 'center 8%' },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   Donate Page Data
───────────────────────────────────────────────────────────── */

export const DONATE_TIERS = [
  {
    amount: 25,
    title: 'Welcome Kit',
    icon: 'heartHand',
    impact: 'Provides a hot meal, hygiene essentials, fresh clothing, and a warm welcome for a woman walking through our doors for the very first time.',
  },
  {
    amount: 50,
    title: 'Safety & Transit',
    icon: 'compass',
    impact: 'Covers emergency transportation, bus passes, and immediate safety resources so a woman can reach shelter or services without returning to risk.',
  },
  {
    amount: 100,
    title: 'Healing Session',
    icon: 'heartShield',
    impact: 'Funds one full session of trauma-informed counseling in the Serenity Room, or a full day of individualized case management support.',
  },
  {
    amount: 250,
    title: 'Emergency Lodging',
    icon: 'homeHeart',
    impact: 'Sponsors one night of safe emergency hotel lodging when a woman decides to leave trafficking, so she never has to go back out again.',
  },
];

export const DONATE_IMPACT_STATS: StatItem[] = DONATE_TIERS.map((tier) => ({
  value: `$${tier.amount}`,
  label: tier.impact,
}));

export const WAYS_TO_GIVE = [
  {
    title: 'One-Time Gift',
    icon: 'heartHand',
    text: 'Make an immediate impact. Every dollar reaches survivors directly through meals, shelter, counseling, and crisis response.',
  },
  {
    title: 'Monthly Sustainer',
    icon: 'plant',
    text: 'Become a recurring supporter. Monthly gifts provide the stable funding that lets RDS plan ahead and serve more women consistently.',
  },
  {
    title: 'Material Drives',
    icon: 'building',
    text: 'Donate clothing, hygiene products, school supplies, or gift cards. Our Drop-In Center needs are ongoing and always welcomed.',
  },
  {
    title: 'Corporate & Faith Sponsorship',
    icon: 'users',
    text: 'Partner with RDS as a business, church, or civic organization. Sponsor events, fund programs, or host awareness campaigns.',
  },
];

export const DONOR_TESTIMONIALS = [
  {
    quote: 'Knowing that my monthly donation helps keep the Drop-In Center doors open gives me a deep sense of purpose.',
    name: 'Community Supporter',
    role: 'Monthly Sustainer since 2023',
  },
  {
    quote: 'Our church partnered with RDS for a care package drive and saw firsthand the dignity they bring to every woman who walks in.',
    name: 'Faith Community Partner',
    role: 'Annual Sponsor',
  },
  {
    quote: "I give because RDS doesn't just offer services, they offer sisterhood. That changes everything.",
    name: 'Individual Donor',
    role: 'Recurring Donor',
  },
];

export const FUND_ALLOCATION = [
  { label: 'Drop-In Center Operations', percentage: 35, color: 'bg-leaf-600' },
  { label: 'Emergency Housing & Lodging', percentage: 25, color: 'bg-clay-500' },
  { label: 'Education & Employment', percentage: 20, color: 'bg-olive-500' },
  { label: 'Street Outreach & Task Force', percentage: 15, color: 'bg-forest-700' },
  { label: 'Administration & Governance', percentage: 5, color: 'bg-sand-400' },
];

/* ─────────────────────────────────────────────────────────────
   RDS Newsletters Data
───────────────────────────────────────────────────────────── */

export interface NewsletterItem {
  title: string;
  issue: string;
  date: string;
  description: string;
  /** Downloadable PDF of the full issue. */
  pdfUrl: string;
  /** Page images, in order, for the in-browser reader. The first page doubles as the cover. */
  pages: string[];
}

const newsletterPages = (issue: number, count: number) =>
  Array.from({ length: count }, (_, i) => `/newsletters/issue-${issue}/page-${String(i + 1).padStart(2, '0')}.jpg`);

/** Newest issue first. */
export const RDS_NEWSLETTERS: NewsletterItem[] = [
  {
    title: 'A Survivor’s Journey: From Despair to Deliverance',
    issue: 'Issue 2',
    date: 'April 7, 2026',
    description:
      'Featuring “Five Feet From Freedom,” the story of how Mychaela found the courage to escape sex trafficking with the support of RDS and the Compton College Police, plus the 2026 Open House and Serenity Room unveiling.',
    pdfUrl: '/newsletters/rds-newsletter-issue-2.pdf',
    pages: newsletterPages(2, 10),
  },
  {
    title: 'A Quarter of Transformation',
    issue: 'Issue 1',
    date: 'October 2, 2025',
    description:
      'Our inaugural newsletter featuring frontline reflections, data at a glance (147 survivors served and 18 rescued since March 2024), Compton College VIP enrollment stories, and our April 2025 graduation at Dollarhide Center.',
    pdfUrl: '/newsletters/rds-newsletter-issue-1.pdf',
    pages: newsletterPages(1, 6),
  },
];

/* ─────────────────────────────────────────────────────────────
   News & Press Data
───────────────────────────────────────────────────────────── */

export interface ArticleItem {
  title: string;
  tag: string;
  date: string;
  img: string;
  summary: string;
  content?: string[];
  href?: string;
  source?: string;
  featured?: boolean;
}

export const NEWS_ARTICLES: ArticleItem[] = [
  {
    title: 'More Than a Makeover: A Reflection of the Woman Within',
    tag: 'Press Feature',
    date: 'August 6, 2026',
    img: '/gallery/proud-bird-6.jpg',
    href: 'https://citypridemagazine.com/more-than-a-makeover-a-reflection-of-the-woman-within/',
    source: 'City Pride Magazine · By Brena Robinson Rowe',
    featured: true,
    summary:
      'Written by Brena Robinson Rowe for City Pride Magazine, this portrait feature highlights how restorative self-care and stepping in front of the camera help women at RDS reclaim confidence, rediscover identity, and see their own strength.',
    content: [
      'Written by Brena Robinson Rowe for City Pride Magazine, this feature shares how an empowering portrait photoshoot for the women of Restoration Diversion Services became a celebration of self-worth, healing, and second chances.',
      'For women rebuilding their lives after exploitation along the Blade, caring for oneself and meeting one\'s reflection with compassion sends a clear message: "I matter."',
      'Surrounded by case managers, volunteers, and peers in the RDS Sisterhood, participants step forward seeing who they are becoming: resilient, capable, and deserving of every opportunity ahead.',
    ],
  },
  {
    title: 'Restoration Diversion Services Presents Compton’s Human Trafficking Task Force Community Meeting',
    tag: 'Task Force',
    date: 'July 31, 2026',
    img: '/gallery/RDSMeeting5.jpg',
    href: 'https://citypridemagazine.com/restoration-diversion-services-presents-comptons-human-trafficking-task-force-community-meeting/',
    source: 'City Pride Magazine · By Melanie Sambrano',
    summary:
      'City Pride Magazine covers the RDS-sponsored Compton Human Trafficking Task Force community meeting at the Dollarhide Community Center, uniting more than 30 civic, faith, law enforcement, and survivor advocates.',
    content: [
      'Reported by Melanie Sambrano with photos by Jakori Rodgers for City Pride Magazine, this article highlights the RDS-sponsored Compton Human Trafficking Task Force convening in Room 101 of the Douglas F. Dollarhide Community Center.',
      'Executive Director Deatra Handy, MPA opened the session centering the young women served on Long Beach Boulevard, followed by remarks from Board President Pamela A. Bryant and Lead Case Manager Brena Robinson on safe housing, vital documents, and wraparound care.',
      'Over 30 representatives from municipal offices, schools, faith ministries, law enforcement, and community organizations collaborated to strengthen trauma-informed intervention across Compton.',
    ],
  },
  {
    title: 'RDS Diversion Graduation: Honoring Resilience, Growth, and New Beginnings',
    tag: 'Graduation',
    date: 'April 27, 2026',
    img: '/gallery/graduation-1.jpg',
    href: 'https://citypridemagazine.com/rds-diversion-graduation/',
    source: 'City Pride Magazine · By Brena Robinson',
    summary:
      'City Pride Magazine celebrates RDS’s April 24, 2026 Diversion Program Graduation at The Secret Place Church in Compton, joined by Mayor Emma Sharif, families, and community leaders to honor graduates.',
    content: [
      'On Friday, April 24, 2026, Restoration Diversion Services hosted its Diversion Program Graduation ceremony at The Secret Place Church in Compton, celebrating women who completed RDS workshops focused on personal development, healing, accountability, and redirection.',
      'Joined by Compton Mayor Emma Sharif, Board President Pamela A. Bryant, Executive Director Deatra Handy, MPA, Lead Case Manager Brena Robinson, faith leaders, and family members, each graduate was presented with a commemorative glass plaque.',
      'Graduates courageously stepped to the microphone to share personal reflections on resilience, sisterhood, and their next chapters in education, employment, and independent living.',
    ],
  },
  {
    title: 'Compton Relaunches Human Trafficking Task Force to Protect Survivors and Provide Trauma Informed Care',
    tag: 'Press Feature',
    date: 'November 4, 2025',
    img: '/gallery/RDSMeeting3.jpg',
    href: 'https://citypridemagazine.com/compton-relaunches-human-trafficking-task-force-to-protect-survivors-and-provide-trauma-informed-care/',
    source: 'City Pride Magazine · By Marion Apio',
    summary:
      'Marion Apio reports for City Pride Magazine on the official October 29, 2025 relaunch of the Compton Human Trafficking Task Force chaired by RDS Executive Director Deatra Handy, MPA.',
    content: [
      'Covered by Marion Apio for City Pride Magazine, Compton city leaders and community partners gathered on October 29, 2025 at the Douglas F. Dollarhide Community Center to relaunch the Compton Human Trafficking Task Force.',
      'Chaired by RDS Executive Director Deatra Handy, MPA and co-sponsored by Mayor Emma Sharif and Compton City Council members, the coalition unites law enforcement, service providers, faith-based organizations, schools, and survivor leaders.',
      'Anchored by survivor testimonies and Ken Henry\'s keynote on effective collaboration, the task force advances prevention, protection, and trauma-informed restoration across the region.',
    ],
  },
  {
    title: 'RDS 2026 Open House Unveils Serenity Room Sponsored by Manhattan Beach Rotary',
    tag: 'Open House',
    date: 'January 2026',
    img: '/images/serenity-room.jpg',
    source: 'RDS Newsletter · Issue 2',
    summary:
      'Restoration Diversion Services welcomed community organizations, volunteers, law enforcement partners, and residents to its January 2026 Open House, unveiling the newly completed Serenity Room sponsored by the Manhattan Beach Rotary Club.',
    content: [
      'In January 2026, Restoration Diversion Services hosted an Open House at its Drop-In Center at 208 N. Long Beach Blvd in Compton, welcoming community organizations, prospective volunteers, law enforcement representatives, and neighbors to see its frontline mission firsthand.',
      'During the Open House, RDS celebrated the completion of its Serenity Room, a peaceful, dedicated counseling and relaxation sanctuary inside the Drop-In Center designed to support survivors\' emotional wellness and trauma recovery.',
      'RDS extends deep gratitude to the Manhattan Beach Rotary Club and Learning Facilitator Kathleen Terry for transforming a former storage space into the Serenity Room and providing an outdoor storage shed organized with the help of the Neptunians of Manhattan Beach.',
    ],
  },
  {
    title: 'Deltas, Omegas, and Community Partners Assemble Hygiene Bags & Care Packages',
    tag: 'Community',
    date: 'April 2026',
    img: '/images/dropin-living-room.jpg',
    source: 'RDS Newsletter · Issue 2',
    summary:
      'Volunteers from Delta Sigma Theta Sorority, Inc. and Omega Psi Phi Fraternity, Inc. joined RDS for a Regional Day of Service assembling hygiene kits, alongside generous care drives from South Bay and Compton faith circles.',
    content: [
      'The Deltas and Omegas Regional Day of Service, uniting the Compton Alumnae Chapter of Delta Sigma Theta Sorority, Inc. and Omega Psi Phi Fraternity, Inc. in partnership with RDS, brought volunteers together to assemble and distribute hygiene bags offering essential supplies, dignity, and connection.',
      'Support across the region continued to grow as the Women\'s Care Circle at the Center for Spiritual Living Redondo Beach assembled over 25 care packages along with clothing and financial contributions for Drop-In Center guests.',
      'Additional material drives from Black Girls Run Los Angeles, Crossroads United Women in Faith (donating personal safety tools, pepper spray, and toiletries), and The New Commandment MBC Ladies of Faith Bible Study and Prayer Ministry keep the Drop-In Center stocked for women walking in off the Blade.',
    ],
  },
  {
    title: 'RDS Receives Kindness Award from Kinecta Credit Union',
    tag: 'Recognition',
    date: 'February 2026',
    img: '/gallery/RDSMeeting7.jpg',
    source: 'RDS Newsletter · Issue 2',
    summary:
      'Kinecta Credit Union honored Restoration Diversion Services with a Kindness Award in recognition of its crisis intervention, safe housing navigation, and restorative support for survivors of human trafficking.',
    content: [
      'Restoration Diversion Services was honored to receive a Kindness Award and community contribution from Kinecta Credit Union in Manhattan Beach, celebrating RDS\'s daily work providing refuge and opportunity to women impacted by human trafficking.',
      'Joined by rotary and civic supporters at the award presentation, RDS leadership shared how community investments directly fund emergency hotel stays, transportation to safe shelter, hygiene kits, and trauma-informed case management.',
      'Recognition from regional partners like Kinecta Credit Union expands awareness across the South Bay and strengthens the network of support standing behind every woman who walks through the doors at 208 N. Long Beach Blvd.',
    ],
  },
  {
    title: 'Over 150 Attend Manhattan Beach Anti-Trafficking Forum Hosted by Soroptimists',
    tag: 'Awareness',
    date: 'January 15, 2026',
    img: '/gallery/RDSMeeting12.jpg',
    source: 'RDS Newsletter · Issue 2',
    summary:
      'Executive Director Deatra Handy, MPA joined fellow anti-trafficking panelists at the Joslyn Center in Manhattan Beach for a Soroptimist International South Bay forum attended by more than 150 community members.',
    content: [
      'More than 150 community members gathered at the Joslyn Center in Manhattan Beach for a Human Trafficking Awareness forum sponsored by Soroptimist International South Bay, featuring RDS Executive Director Deatra Handy, MPA as a featured panelist.',
      'Speaking alongside Sandra Pendleton-Dorton of Project Shield, Officer Inequez of the Manhattan Beach Police Department, and Megan Harbert of the Department of Public Health, Deatra shared frontline insights from Long Beach Boulevard and practical ways communities can support survivors.',
      'Over a five-month span, RDS also presented to more than six civic and service organizations, including the Rotary Club of Manhattan Beach, Zonta Club South Bay, Redondo Beach Rotary Club, and the EPA Community Fair at LAX.',
    ],
  },
  {
    title: "Compton College VIP Enrollment Pathways & Women's Self-Defense Classes",
    tag: 'Education',
    date: 'October 2025',
    img: '/images/case-management.jpg',
    source: 'RDS Newsletter · Issue 1',
    summary:
      'Through one-on-one Compton College registration support, CalVCB advocacy, a 4-week Diversion Class, and practical Women\'s Self-Defense workshops, RDS equips survivors for long-term safety and career independence.',
    content: [
      'Education continues to take center stage at Restoration Diversion Services through a close partnership with Compton College, where Nichole Smith and her student-support team welcome RDS participants with individualized registration guidance into Business, Nursing, and Certified Nursing Assistant (CNA) pathways.',
      'Alongside academic enrollment, RDS case managers connect survivors with California Victim Compensation Board (CalVCB) resources, transitional housing, bank account setup, and RDS\'s structured 4-week Diversion Class.',
      'At the Drop-In Center, RDS also hosted a Women\'s Self-Defense series training 20 participants in practical personal safety skills, pairing physical confidence with peer encouragement.',
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   Resources Hub Data
───────────────────────────────────────────────────────────── */

export const RESOURCE_LINKS = [
  {
    title: 'RDS Team & Governance',
    href: '/resources/team',
    icon: 'users',
    text: 'Meet the dedicated RDS staff and Board of Directors standing with survivors on the frontline in Compton.',
  },
  {
    title: 'Newsletter & Press',
    href: '/news',
    icon: 'book',
    text: 'Read official RDS Newsletters, City Pride Magazine press features, task force coverage, and community updates.',
  },
  {
    title: 'Events & Photo Gallery',
    href: '/events#gallery',
    icon: 'compass',
    text: 'Explore upcoming gatherings, task force meetings, graduation milestones, and our community photo gallery.',
  },
];

export const RESOURCE_NAV_ITEMS: NavLink[] = [
  { label: 'All Resources', to: '/resources' },
  { label: 'Our Team', to: '/resources/team' },
  { label: 'Donate', to: '/donate' },
];
