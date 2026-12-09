/**
 * Central site content. Edit text, links and asset paths here.
 * Components read from this file, so nothing else needs changing.
 */

export const site = {
  name: "Abdul Karim",
  role: "Software Engineer",
  /** Used for canonical URLs and Open Graph. Set to your real domain after deploying. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://abdulkarim.dev",
  description:
    "Abdul Karim is a Software Engineer with 4+ years of experience building scalable applications, secure integrations and modern web solutions across the .NET ecosystem.",

  /**
   * Brand assets. Put your files in /public and set the paths below.
   * Set a path to null to show the marked placeholder slot instead.
   *
   * portrait: /public/images/portrait.jpg  (tall photo, at least 1200px high)
   * logo:     /public/brand/logo.svg       (SVG or transparent PNG)
   */
  assets: {
    portrait: {
      src: "/images/portrait.jpg" as string | null,
      width: 1254,
      height: 1254,
      alt: "Portrait of Abdul Karim, Software Engineer",
    },
    logo: {
      src: "/brand/logo.png" as string | null,
      width: 1000,
      height: 162,
      alt: "Abdul Karim logo",
    },
  },

  contact: {
    email: "abdulkarimdotnet@gmail.com",
    phoneDisplay: "+92 305 8652958",
    phoneE164: "+923058652958",
    whatsapp: "https://wa.me/923058652958",
    linkedin: "https://www.linkedin.com/in/abdul-karim-42b435216",
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Software Engineer | 4+ Years Experience",
    /** Words wrapped in *asterisks* are highlighted in orange. */
    headline: "Engineering *Digital Experiences* That Make an *Impact.*",
    intro:
      "I'm Abdul Karim, a Software Engineer specializing in building scalable applications, modern web solutions, secure integrations, and intelligent digital systems.",
    support: "Turning complex ideas into reliable, high-performance software.",
    primaryCta: { label: "Explore My Work", href: "#projects" },
    secondaryCta: { label: "Let's Talk" },
  },

  about: {
    heading: "Behind Every Great Solution Is *Thoughtful Engineering.*",
    paragraphs: [
      "I'm Abdul Karim, a Software Engineer with over four years of professional experience in designing, developing, and maintaining software applications.",
      "My work focuses on building secure, scalable, and high-performance applications using modern technologies across the .NET ecosystem.",
      "I enjoy solving complex technical challenges, developing customized business solutions, integrating secure payment systems, and creating applications that deliver meaningful value.",
    ],
    facts: [
      "4+ Years of Experience",
      "Software Engineering",
      "Full-Stack Development",
      "Scalable Application Development",
    ],
  },

  contactSection: {
    heading: "Have a Project in Mind? *Let's Build Something Exceptional.*",
    text: "I'm always interested in discussing challenging ideas, innovative products, and opportunities to build meaningful digital solutions.",
  },
} as const;

export type Site = typeof site;
