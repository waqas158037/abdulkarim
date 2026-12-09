/**
 * Featured projects.
 *
 * To add a real project, copy an entry, fill it in, and set `placeholder: false`
 * (or delete the field). Put screenshots in /public/projects/ and reference
 * them as "/projects/my-screenshot.jpg". Leave `liveUrl` / `repoUrl` undefined
 * to hide those buttons.
 *
 * Entries with `placeholder: true` render as clearly marked empty slots.
 * Delete them once your real projects are in.
 */

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  /** Path under /public, e.g. "/projects/event-platform.jpg". 16:10 works best. */
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  repoUrl?: string;
  year?: string;
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    id: "slot-1",
    title: "Project slot 01",
    description: "Reserved for a featured project. Details, screenshots and links will be added here.",
    tags: ["Coming soon"],
    placeholder: true,
  },
  {
    id: "slot-2",
    title: "Project slot 02",
    description: "Reserved for a featured project. Details, screenshots and links will be added here.",
    tags: ["Coming soon"],
    placeholder: true,
  },
  {
    id: "slot-3",
    title: "Project slot 03",
    description: "Reserved for a featured project. Details, screenshots and links will be added here.",
    tags: ["Coming soon"],
    placeholder: true,
  },
  {
    id: "slot-4",
    title: "Project slot 04",
    description: "Reserved for a featured project. Details, screenshots and links will be added here.",
    tags: ["Coming soon"],
    placeholder: true,
  },
];
