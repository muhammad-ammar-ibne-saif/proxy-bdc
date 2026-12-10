export type Block = { type: "h2" | "p"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "what-is-a-bdc-for-car-dealerships",
    title: "What a BDC does for a car dealership, and when you need one",
    description:
      "A plain explanation of the business development center: what it handles, how it differs from your sales team, and the signs it is time to outsource.",
    date: "2026-12-10",
    blocks: [
      {
        type: "p",
        text: "A business development center, usually called a BDC, is the team that deals with a dealership's leads before they walk through the door. It answers internet enquiries, makes outbound calls, sends texts and emails, and books appointments for the sales floor.",
      },
      { type: "h2", text: "What a BDC handles" },
      {
        type: "p",
        text: "Most BDC work falls into three groups. The first is new leads from your website, third party sites and manufacturer programs. The second is customers already in your database, such as people who bought a few years ago or enquired and never visited. The third is the service side: reminders, recall follow-up and booking maintenance visits.",
      },
      { type: "h2", text: "How it differs from your sales team" },
      {
        type: "p",
        text: "Salespeople are at their best in front of customers. A BDC takes the work that happens before that point, so the first conversation is already warm and the visit is already on the calendar. When salespeople try to do both, online leads tend to wait until the floor is quiet.",
      },
      { type: "h2", text: "Signs it is time to get help" },
      {
        type: "p",
        text: "If leads are sitting in your CRM without a recorded call, if appointments are booked only when someone has a spare moment, or if your service department has open capacity while customers are overdue for maintenance, a dedicated follow-up team is worth considering.",
      },
      { type: "h2", text: "Build or outsource" },
      {
        type: "p",
        text: "Building a BDC means hiring, training, scheduling and managing people, and replacing them when they leave. Outsourcing moves that work to a provider who runs the team for you. Whichever you choose, make sure every conversation is logged in your own CRM so you can see what was said.",
      },
    ],
  },
];
