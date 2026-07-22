const ASSET_BASE =
  "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other";

export const site = {
  name: "Accredian",
  email: "enterprise@accredian.com",
  address:
    "4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana",
  logo: `${ASSET_BASE}/logo.webp`,
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export const hero = {
  title: "Next-Gen Expertise For Your Enterprise",
  subtitle: "Cultivate high-performance teams through expert learning.",
  highlights: ["Tailored Solutions", "Industry Insights", "Expert Guidance"],
  image: `${ASSET_BASE}/corporate-big-hero-v4.webp`,
};

export const stats = [
  {
    value: 10,
    suffix: "K+",
    label: "Professionals Trained For Exceptional Career Success",
  },
  {
    value: 200,
    suffix: "+",
    label: "Sessions Delivered With Unmatched Learning Excellence",
  },
  {
    value: 5,
    suffix: "K+",
    label: "Active Learners Engaged In Dynamic Courses",
  },
];

export const clients = [
  { name: "Reliance", logo: `${ASSET_BASE}/rel.png` },
  { name: "HCL", logo: `${ASSET_BASE}/hcl.png` },
  { name: "IBM", logo: `${ASSET_BASE}/ibm.png` },
  { name: "CRIF", logo: `${ASSET_BASE}/crif.png` },
  { name: "ADP", logo: `${ASSET_BASE}/adp.svg` },
  { name: "Bayer", logo: `${ASSET_BASE}/bayer.svg` },
];

export const edgePoints = [
  {
    icon: "GraduationCap",
    title: "Expert-Led Sessions",
    description:
      "Programs delivered by senior practitioners from top global companies.",
  },
  {
    icon: "Puzzle",
    title: "Custom Curriculum",
    description:
      "Every program is mapped to your team's roles, goals and skill gaps.",
  },
  {
    icon: "Briefcase",
    title: "Hands-On Learning",
    description:
      "Real case studies and capstone projects, not just theory slides.",
  },
  {
    icon: "CalendarClock",
    title: "Flexible Delivery",
    description:
      "Live online, on-site or hybrid — sessions that fit your schedule.",
  },
  {
    icon: "LineChart",
    title: "Measurable Outcomes",
    description:
      "Assessments and progress reports at every stage of the journey.",
  },
  {
    icon: "Headset",
    title: "Dedicated Support",
    description:
      "A program manager and doubt-resolution support for every cohort.",
  },
];

export const domains = [
  {
    title: "Product & Innovation Hub",
    description: "Product strategy, discovery and go-to-market execution.",
  },
  {
    title: "Gen-AI Mastery",
    description: "Practical generative AI skills for everyday business use.",
  },
  {
    title: "Leadership Elevation",
    description: "Decision-making and people leadership for managers.",
  },
  {
    title: "Tech & Data Insights",
    description: "Data science, analytics and modern engineering practices.",
  },
  {
    title: "Operations Excellence",
    description: "Lean thinking, process design and delivery efficiency.",
  },
  {
    title: "Digital Enterprise",
    description: "Digital transformation playbooks for legacy businesses.",
  },
  {
    title: "Fintech Innovation Lab",
    description: "Payments, lending and the technology reshaping finance.",
  },
];

export const segments = [
  {
    title: "Program Specific",
    description: "End-to-end programs like Project Management and PMP prep.",
    image: `${ASSET_BASE}/project-management-v2.webp`,
  },
  {
    title: "Industry Specific",
    description: "Courses built around the realities of your sector.",
    image: `${ASSET_BASE}/digital-transformation-v2.webp`,
  },
  {
    title: "Topic Specific",
    description: "Deep dives into focused topics like Data Science and AI.",
    image: `${ASSET_BASE}/data-science-v2.webp`,
  },
  {
    title: "Level Specific",
    description: "Tracks tailored for ICs, managers and senior leadership.",
    image: `${ASSET_BASE}/senior-management-v2.webp`,
  },
];

export const audiences = [
  {
    icon: "Code",
    title: "Tech Professionals",
    description: "Enhance expertise, embrace tech, drive innovation.",
  },
  {
    icon: "Users",
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate in tech environments.",
  },
  {
    icon: "Rocket",
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth.",
  },
  {
    icon: "Award",
    title: "Senior Professionals",
    description: "Strengthen leadership, enhance strategic decisions.",
  },
];

export const catFramework = [
  {
    letter: "C",
    title: "Customize",
    description:
      "We start with your context — team structure, goals and current skill levels — and shape the program around them.",
  },
  {
    letter: "A",
    title: "Apply",
    description:
      "Learning is anchored in application: live projects, case studies and scenarios drawn from your industry.",
  },
  {
    letter: "T",
    title: "Transform",
    description:
      "Outcomes are tracked and reinforced so new skills turn into lasting changes in how your team works.",
  },
];

export const deliverySteps = [
  {
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
  },
  {
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
  },
  {
    title: "Flexible Program Delivery",
    description:
      "Deliver adaptable programs aligned with industry and organizational needs.",
  },
];

export const faqCategories = [
  {
    label: "About the Course",
    items: [
      {
        question:
          "What types of corporate training programs does Accredian offer?",
        answer:
          "We offer program-specific, industry-specific, topic-specific and level-specific training — from short focused workshops to multi-month upskilling journeys across data, AI, product, leadership and operations.",
      },
      {
        question: "What domain specializations are available?",
        answer:
          "Current domains include Product & Innovation, Gen-AI, Leadership, Tech & Data, Operations Excellence, Digital Enterprise and Fintech. New domains are added based on industry demand.",
      },
      {
        question: "Can the curriculum be customized for our team?",
        answer:
          "Yes — customization is the default, not an add-on. Every engagement starts with a skill gap analysis, and the curriculum, case studies and projects are shaped around your goals.",
      },
    ],
  },
  {
    label: "About the Delivery",
    items: [
      {
        question: "How are the sessions delivered?",
        answer:
          "Programs run as live online sessions, on-site workshops or a hybrid of both. All live sessions are interactive and recordings are shared with participants.",
      },
      {
        question: "How long does a typical program run?",
        answer:
          "Anywhere from a one-day workshop to a six-month structured program, depending on the depth of the skills being built and your team's availability.",
      },
      {
        question: "Do participants receive a certificate?",
        answer:
          "Yes, every participant who completes the program receives a certificate of completion from Accredian.",
      },
    ],
  },
  {
    label: "Miscellaneous",
    items: [
      {
        question: "How do we get started?",
        answer:
          "Fill in the enquiry form on this page and our team will reach out within one business day to schedule a discovery call.",
      },
      {
        question: "Is there a minimum team size for corporate programs?",
        answer:
          "Most cohorts run with 10 or more participants, but we can discuss options for smaller teams as well.",
      },
    ],
  },
];

export const testimonials = [
  {
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
    company: "ADP",
    logo: `${ASSET_BASE}/adp.svg`,
  },
  {
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
    company: "Bayer",
    logo: `${ASSET_BASE}/bayer.svg`,
  },
  {
    quote:
      "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
    company: "Reliance",
    logo: `${ASSET_BASE}/rel.png`,
  },
];

export const footerLinks = [
  { label: "About", href: "https://accredian.com/" },
  { label: "Blog", href: "https://blog.accredian.com/" },
  { label: "Why Accredian", href: "https://accredian.com/" },
  { label: "Contact Us", href: "#enquire" },
];
