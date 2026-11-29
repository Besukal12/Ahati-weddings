export type ServiceItem = {
  slug: string;
  label: string;
  image: string;
  tagline: string;
  description: string;
  includes: string[];
};

// Planning areas described by Ahati. Package scope is agreed directly with the client.
export const SERVICES: ServiceItem[] = [
  { slug: "budget-management", label: "Budget Management", image: "/Ahati-decor.jpg", tagline: "Keep wedding decisions connected to your budget.", description: "Ahati can help organize your wedding budget, priorities, and cost decisions as part of the agreed planning scope.", includes: ["Discuss budget and priorities", "Organize estimated costs", "Track planning decisions", "Coordinate budget considerations with suppliers"] },
  { slug: "vendor-management", label: "Vendor Management", image: "/wedding-production.webp", tagline: "Bring suppliers into one coordinated plan.", description: "Ahati helps coordinate the vendors and service providers involved in your wedding, with responsibilities agreed before planning begins.", includes: ["Identify vendor needs", "Coordinate supplier communication", "Align vendor details with the timeline", "Support vendor coordination"] },
  { slug: "wedding-timeline", label: "Wedding Timeline", image: "/Ahati-decor2.jpg", tagline: "Give every important moment its place.", description: "A wedding timeline helps couples, families, and service providers understand the sequence and timing of the celebration.", includes: ["Organize key milestones", "Prepare event-day schedule", "Coordinate timing with participants", "Review schedule changes"] },
  { slug: "rehearsal-coordination", label: "Rehearsal Coordination", image: "/Ahati-decor.webp", tagline: "Prepare the people and program ahead of time.", description: "Ahati can help organize rehearsal arrangements and clarify the schedule and responsibilities before the wedding.", includes: ["Coordinate rehearsal schedule", "Communicate arrangements", "Help participants understand timing", "Review the wedding-day sequence"] },
  { slug: "day-coordination", label: "Wedding Day Coordination", image: "/ahati_hero_image.png", tagline: "Keep the planned day moving with care.", description: "Wedding-day coordination focuses on the agreed schedule, supplier coordination, and helping the celebration move through its planned moments.", includes: ["Review the agreed plan", "Coordinate the timeline", "Communicate with vendors and participants", "Oversee the planned sequence"] },
  { slug: "protocol", label: "Protocol & Participants", image: "/Ahati-decor2.jpg", tagline: "Help everyone understand their part.", description: "Ahati can help organize participant roles and wedding protocol details in consultation with the couple and families.", includes: ["Discuss participant roles", "Organize protocol details", "Coordinate communication", "Align roles with the event schedule"] },
  { slug: "family-committee", label: "Family Committee Formation", image: "/wedding catering.webp", tagline: "Help families organize around shared responsibilities.", description: "Ahati supports the process of forming and organizing a family wedding committee, with responsibilities based on the family's needs.", includes: ["Discuss committee needs", "Help identify responsibilities", "Organize communication", "Connect committee tasks to the plan"] },
  { slug: "pre-wedding-education", label: "Pre-Wedding Education", image: "/Ahati-decor.webp", tagline: "Make space for preparation before the celebration.", description: "Ahati offers pre-wedding education as part of its wedding support. Topics and arrangements should be confirmed directly with Ahati.", includes: ["Discuss preparation needs", "Confirm education topics", "Arrange agreed sessions", "Support couple and family preparation"] },
];
