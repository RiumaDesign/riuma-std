export interface OwnerProfile {
  name: string;
  brand: string;
  subBrand: string;
  role: string;
  titles: string[];
  education: {
    degree: string;
    major: string;
    institution: string;
    period: string;
    status: string;
  };
  location: string;
  heroHeadline: string;
  heroStatement: string;
  brandStatement: string;
  bioShort: string;
  bioLong: string[];
  areasOfInterest: string[];
  socials: {
    github: string;
    behance: string;
    dribbble: string;
    pinterest: string;
    linkedin: string;
    instagram: string;
    youtube: string;
    email: string;
  };
}

export const owner: OwnerProfile = {
  name: "Slamet Rifaudin",
  brand: "RIUMA STD",
  subBrand: "Riuma Studio / Riuma STD",
  role: "Developer · Designer · Creative Technologist",
  titles: [
    "Developer",
    "Designer",
    "Creative Technologist",
  ],
  education: {
    degree: "S1",
    major: "Teknik Informatika",
    institution: "Universitas Muhammadiyah Magelang",
    period: "2023 — Present",
    status: "Active Student",
  },
  location: "Indonesia",
  heroHeadline: "Digital work, technology & visual experience.",
  heroStatement: "Building digital products, visual systems, and meaningful experiences through creative technology.",
  brandStatement: "Where technology meets visual thinking.",
  bioShort:
    "I'm Slamet Rifaudin, an Informatics Engineering student and developer exploring the intersection of technology, software design, and digital experiences.",
  bioLong: [
    "I operate Riuma STD as a personal digital studio and experimental sandbox. Here, software engineering principles merge with disciplined visual design, minimalist ergonomics, and creative technology.",
    "Currently pursuing my undergraduate degree in Informatics Engineering (S1 Teknik Informatika) at Universitas Muhammadiyah Magelang. My work spans full-stack web platforms, software quality assurance, embedded IoT systems, and network security analysis.",
    "I believe in craft over noise: prioritizing lean architecture, typographic clarity, responsive performance, and purposeful digital utilities.",
  ],
  areasOfInterest: [
    "Software Development",
    "Web Engineering",
    "UI/UX & Visual Systems",
    "Software Testing & QA",
    "Network Security & PCAP Analysis",
    "Automation & Scripting",
    "IoT & Embedded Telemetry",
    "Creative Technology",
  ],
  socials: {
    github: "https://github.com/slametrifaudin",
    behance: "https://behance.net/slametrifaudin",
    dribbble: "https://dribbble.com/slametrifaudin",
    pinterest: "https://pinterest.com/slametrifaudin",
    linkedin: "https://linkedin.com/in/slametrifaudin",
    instagram: "https://instagram.com/slametrifaudin",
    youtube: "https://youtube.com/@slametrifaudin",
    email: "rifaudin.work@gmail.com",
  },
};
