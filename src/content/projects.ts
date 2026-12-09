/**
 * Featured projects.
 *
 * To add a project, copy an entry and fill it in. Put screenshots in
 * /public/projects/ and reference them as "/projects/my-screenshot.jpg".
 * Leave `liveUrl` / `repoUrl` out to hide those buttons.
 * Entries with `placeholder: true` render as clearly marked empty slots.
 */

export type Project = {
  id: string;
  title: string;
  /** Short line shown above the title. */
  kicker?: string;
  description: string;
  tags: string[];
  /** Path under /public. 4:3 or square works best. */
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  repoUrl?: string;
  year?: string;
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    id: "costing-management",
    title: "Costing Management",
    kicker: "Manufacturing Costing and Quotation Management",
    description:
      "Organize costing requests and customer quotation workflows through a dedicated application for manufacturing businesses.",
    tags: ["Manufacturing", "Costing", "Quotations"],
    image: "/projects/costing-management.jpg",
    imageAlt: "Costing and margin app shown on a phone and laptop with cost charts",
  },
  {
    id: "cnc-setup-sheets",
    title: "CNC Setup Sheets",
    kicker: "Digital CNC Setup Sheets for Machine Shops",
    description:
      "Manage CNC setup documentation digitally, keeping important setup information, tooling details, machine information, and supporting engineering documents organized and accessible.",
    tags: ["Machine Shops", "CNC", "Documentation"],
    image: "/projects/cnc-setup-sheets.jpg",
    imageAlt: "Machinist using the CNC setup sheet application on a rugged laptop on the shop floor",
  },
  {
    id: "tool-crib",
    title: "Tool Crib App",
    kicker: "Tool Management System",
    description:
      "ToolCrib is a tool management system designed to manage tool-related information and administrative tasks within an organization. It also offers complete tracking of tool usage, availability, maintenance schedules, and detailed reports on tool utilization to help with ongoing maintenance and efficient allocation of resources.",
    tags: ["Inventory", "Maintenance", "Reporting"],
    image: "/projects/tool-crib.jpg",
    imageAlt: "Tool Crib application showing a list of tools on a desktop monitor",
  },
  {
    id: "it-ticketing",
    title: "IT Ticketing Application",
    kicker: "Manufacturing IT Support",
    description:
      "Keep your production lines and administrative systems running without costly downtime. Texono's manufacturing IT ticketing system centralizes technical support requests across your front office, engineering stations, and CNC machining floor into a clear, prioritized queue.",
    tags: ["IT Support", "Ticketing", "Manufacturing"],
    image: "/projects/it-ticketing.jpg",
    imageAlt: "IT ticket system screens: switchboard, new ticket form and ticket history",
  },
];
