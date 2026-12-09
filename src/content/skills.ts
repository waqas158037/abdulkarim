export type SkillCategory = {
  id: string;
  label: string;
  summary: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend",
    summary: "Server-side foundations across the .NET ecosystem.",
    skills: ["C#", ".NET", ".NET Core", "ASP.NET Core", "MVC", "VB.NET", "Entity Framework"],
  },
  {
    id: "frontend",
    label: "Frontend",
    summary: "Interfaces built for clarity and responsiveness.",
    skills: ["Angular", "Blazor", "JavaScript", "jQuery", "HTML", "CSS", "Bootstrap", "Ajax"],
  },
  {
    id: "database",
    label: "Database",
    summary: "Data modelling, querying and persistence.",
    skills: ["Microsoft SQL Server", "SQLite", "LINQ"],
  },
  {
    id: "cloud",
    label: "Cloud & Tools",
    summary: "Platforms and tooling for shipping reliably.",
    skills: [
      "Microsoft Azure",
      "AWS",
      "Git",
      "GitHub",
      "TFS",
      "Visual Studio",
      "SQL Server Management Studio",
    ],
  },
  {
    id: "security",
    label: "API & Security",
    summary: "Integrations that are secure by design.",
    skills: ["RESTful APIs", "JWT Authentication", "OAuth", "Payment Integration"],
  },
];
