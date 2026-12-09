export type Experience = {
  company: string;
  position: string;
  start: string;
  end: string;
  description: string;
  highlights: string[];
};

/** Newest first. */
export const experience: Experience[] = [
  {
    company: "Zuggo",
    position: "Software Engineer",
    start: "June 2025",
    end: "Present",
    description:
      "Designed, developed, and maintained secure, scalable, and high-performance software applications.",
    highlights: [
      "Event Management System with AI-powered chatbot integration",
      "OAuth-based authentication",
      "CNC Setup Sheet Management System",
      "Secure Payment Solution",
      "Blazor and .NET Core development",
      "Azure Blob Storage integration",
    ],
  },
  {
    company: "White Wings Consulting",
    position: "Software Engineer",
    start: "March 2024",
    end: "June 2025",
    description:
      "Designed and maintained software applications focused on performance, scalability, and security.",
    highlights: [
      "Secure payment solutions",
      "Payment gateway integrations",
      "Cross-functional collaboration",
      "Improved user experience",
      "Code reviews and development best practices",
      "Agile methodologies",
    ],
  },
  {
    company: "DynamicBits",
    position: "Software Engineer",
    start: "January 2022",
    end: "February 2024",
    description:
      "Contributed to customized software solutions designed to meet the requirements of local businesses, working with a team focused on commitment, integrity, and professionalism.",
    highlights: [],
  },
];
