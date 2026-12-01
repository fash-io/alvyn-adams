// export const BLACK = "#f5f3ee";
// export const WHITE = "#0a0a0a";
// export const MID = "#ccc";
export const BLACK = "#0a0a0a";
export const WHITE = "#f5f3ee";
export const WHITE_HOVER = "#f0ede6";
export const BLACK_HOVER = "#1f1f1f";
export const MID = "#888";
export const MIDLIGHT = "#aaa";
export const BORDER = "#ddd";
export const ACCENT = "#6f6f6f";
export const ACCENT2 = "#fdcf06";

export const skills = [
  {
    name: "Frontend Development",
    sub: "Building responsive interfaces with React, Next.js, and modern UI systems",
    icons: [0, 1, 2, 3, 4]
  },
  {
    name: "Backend Engineering",
    sub: "Designing scalable APIs, authentication systems, and backend architecture",
    icons: [2, 7, 13, 14]
  },
  {
    name: "UI/UX & Visual Design",
    sub: "Interface design, branding, layouts, typography, and user-centered design thinking",
    icons: [5, 6, 12]
  },
  // {
  //   name: "Graphic & Brand Design",
  //   sub: "Logo design, poster design, visual identity systems, and creative direction",
  // },
  {
    name: "Creative Problem Solving",
    sub: "Structuring scalable applications, APIs, workflows, and technical systems",
    icons: [2, 7, 8, 10, 14,]
  },
  {
    name: "Creative Problem Solving",
    sub: "Combining design, engineering, and product thinking to build practical solutions",
    icons: [15, 16, 11, 9]
  },
];

export const educationData = [
  {
    bg: "BSc",
    label: "Education",
    name: "Babcock\nUniversity",
    detail: ["B.Sc. Computer Science", "Ilishan-Remo, Ogun State", "Nigeria"],
  },
  // {
  //   bg: "CERT",
  //   label: "Training",
  //   name: "Aptech\nTraining",
  //   detail: [
  //     "Professional Technical Training",
  //     "Software Development Track",
  //     "Nigeria",
  //   ],
  // },
  {
    bg: "LAB",
    label: "Experience",
    name: "New vision\nInstructor",
    detail: [
      "Frontend & Programming Tutor",
      "2024 — Jan 2025",
      "Abuja, Nigeria",
    ],
  },

  {
    bg: "FR",
    label: "Work",
    name: "Freelance\nDeveloper",
    detail: [
      "Frontend Development",
      "UI/UX & Brand Design",
      "2025 — Present",
    ],
  },
];

export const projects = [
  {
    num: "01",
    title: "Abuja Rentals",
    desc: "A modern rental and property discovery platform built for the Abuja housing market. Designed to simplify apartment hunting, property listings, bookings, and communication between renters, agents, and property owners with a clean and scalable user experience.",
    tags: ["Real Estate", "Full Stack", "Next.js"],
    desktop_image: '/works/abuja-rentals-desktop.webp',
    mobile_image: '/works/abuja-rentals-mobile.webp',

  },
  {
    num: "02",
    title: "ShowRoom",
    desc: "A redesigned movie discovery and entertainment platform focused on immersive browsing, personalized collections, reviews, ratings, and social engagement. Built with performance, modern UI systems, and scalable backend architecture in mind.",
    tags: ["Entertainment", "Web App", "NestJS"],
    desktop_image: '/works/showroom-desktop.webp',
    mobile_image: '/works/showroom-mobile.webp',

  },
  // {
  //   num: "03",
  //   title: "Vendor Marketplace",
  //   desc: "A marketplace platform for Instagram clothing vendors across Nigeria, enabling product listings, custom orders, escrow-style payments, delivery coordination, and vendor storefront management in one unified system.",
  //   tags: ["Marketplace", "E-Commerce", "Startup"],
  // },
  {
    num: "03",
    title: "Boma's Fashion House",
    desc: "A marketplace platform for Instagram clothing vendors across Nigeria, enabling product listings, custom orders, escrow-style payments, delivery coordination, and vendor storefront management in one unified system.",
    tags: ["Marketplace", "E-Commerce", "Startup"],
    desktop_image: '/works/bfh-desktop.webp',
    mobile_image: '/works/bfh-mobile.webp',

  },
  {
    num: "04",
    title: "Oflow",
    desc: "A marketplace platform for Instagram clothing vendors across Nigeria, enabling product listings, custom orders, escrow-style payments, delivery coordination, and vendor storefront management in one unified system.",
    tags: ["Marketplace", "E-Commerce", "Startup"],
    desktop_image: '/works/oflow-desktop.png',
  },

];

const H = [90, 270];
const V = [0, 180];
const TL = [90, 180];
const TR = [270, 180];
const BL = [0, 90];
const BR = [270, 0];
const X = [999, 999];

export const DIGITS = {
  0: [
    [TL, H, H, TR],
    [V, TL, TR, V],
    [V, V, V, V],
    [V, V, V, V],
    [V, BL, BR, V],
    [BL, H, H, BR],
  ],
  1: [
    [X, TL, TR, X],
    [X, V, V, X],
    [X, V, V, X],
    [X, V, V, X],
    [X, V, V, X],
    [X, BL, BR, X],
  ],
  2: [
    [TL, H, H, TR],
    [BL, H, TR, V],
    [TL, H, BR, V],
    [V, TL, H, BR],
    [V, BL, H, TR],
    [BL, H, H, BR],
  ],
  3: [
    [TL, H, H, TR],
    [BL, H, TR, V],
    [TL, H, BR, V],
    [BL, H, TR, V],
    [TL, H, BR, V],
    [BL, H, H, BR],
  ],
  4: [
    [TL, TR, TL, TR],
    [V, V, V, V],
    [V, BL, BR, V],
    [BL, H, TR, V],
    [X, X, V, V],
    [X, X, BL, BR],
  ],
  5: [
    [TL, H, H, TR],
    [V, TL, H, BR],
    [V, BL, H, TR],
    [BL, H, TR, V],
    [TL, H, BR, V],
    [BL, H, H, BR],
  ],
  6: [
    [TL, TR, X, X],
    [V, V, X, X],
    [V, BL, H, TR],
    [V, TL, TR, V],
    [V, BL, BR, V],
    [BL, H, H, BR],
  ],
  7: [
    [TL, H, H, TR],
    [BL, H, TR, V],
    [X, X, V, V],
    [X, X, V, V],
    [X, X, V, V],
    [X, X, BL, BR],
  ],
  8: [
    [TL, H, H, TR],
    [V, TL, TR, V],
    [V, BL, BR, V],
    [V, TL, TR, V],
    [V, BL, BR, V],
    [BL, H, H, BR],
  ],
  9: [
    [TL, H, H, TR],
    [V, TL, TR, V],
    [V, BL, BR, V],
    [BL, H, TR, V],
    [X, X, V, V],
    [X, X, BL, BR],
  ],
};

export const socialLinks = [
  // { image: "/icons/github.svg", link: 'https://github.com/fash-io' },
  // { image: "/icons/linkedin.png", link: 'https://www.linkedin.com/in/favour-fasipe-1a69b732a/' },
  { image: "/icons/phone.svg", link: 'tel:+2348035128561' },
  { image: "/icons/whatsapp.svg", link: 'https://wa.me/2348035128561' },
  // {image: "/icons/x.svg", link: 'https://x.com/favourfasi48'},
]

export const navLinks = ["about.tsx", "projects.tsx", "contact.tsx"];
export const images = [
  'hero/main_img_1.webp',
  'hero/main_img_2.webp',
  'hero/main_img_3.webp',
  'hero/main_img_4.webp',
  'hero/main_img_5.webp',
  'hero/main_img_6.webp',
  'hero/main_img_7.webp',
  'hero/main_img_8.webp',
  'hero/main_img_9.webp',
  'hero/main_img_10.webp',
  'hero/main_img_11.webp',
]

export const tools = [
  {
    title: 'React',
    icon: 'icons/react.svg',
    id: 0
  },
  {
    title: 'Next.js',
    icon: 'icons/nextjs.svg',
    id: 1
  },
  {
    title: 'TypeScript',
    icon: 'icons/typescript.svg',
    id: 2
  },
  {
    title: 'Tailwind CSS',
    icon: 'icons/tailwindcss.svg',
    id: 3
  },
  {
    title: 'GSAP',
    icon: 'icons/gsap.svg',
    id: 4
  },
  {
    title: 'Figma',
    icon: 'icons/figma.svg',
    id: 5
  },
  {
    title: 'Photoshop',
    icon: 'icons/photoshop.svg',
    id: 6
  },
  {
    title: 'Go',
    icon: 'icons/go.svg',
    id: 7
  },
  {
    title: 'ChatGPT',
    icon: 'icons/chatgpt.svg',
    id: 8
  },
  {
    title: 'Claude',
    icon: 'icons/claude.png',
    id: 9
  },
  {
    title: 'Git',
    icon: 'icons/git.svg',
    id: 10
  },
  {
    title: 'GitHub',
    icon: 'icons/github.svg',
    id: 11
  },
  {
    title: 'Illustrator',
    icon: 'icons/illustrator.svg',
    id: 12
  },
  {
    title: 'PostgreSQL',
    icon: 'icons/postgresql.svg',
    id: 13
  },
  {
    title: 'Python',
    icon: 'icons/python.svg',
    id: 14
  },
  {
    title: 'Spotify',
    icon: 'icons/spotify.svg',
    id: 15
  },
  {
    title: 'VS Code',
    icon: 'icons/vscode.svg',
    id: 16
  },

]