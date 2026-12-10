export type Service = {
  slug: string;
  title: string;
  short: string;
  headline: string;
  intro: string;
  handles: string[];
  flow: { title: string; body: string }[];
  goodFor: string;
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "sales-bdc",
    title: "Sales BDC",
    short: "Fast follow-up on new internet leads, and appointments set for your sales floor.",
    headline: "Every new lead gets a call, a text and a booked visit",
    intro:
      "Internet leads go cold quickly. Our agents contact each one by phone, text and email, find out what the customer wants and book a time to visit your store.",
    handles: [
      "New leads from your website, third party sites and manufacturer programs",
      "Outbound calls and texts to qualify interest and confirm a vehicle",
      "Showroom appointments and test drives on your calendar",
      "No shows and reschedules, followed up until the customer decides",
      "Inbound calls your team cannot pick up",
      "Clear notes logged in your CRM after every conversation",
    ],
    flow: [
      { title: "Lead arrives", body: "The lead lands in your CRM from any source you connect." },
      { title: "Agent reaches out", body: "We call, text and email using scripts you approve." },
      { title: "Appointment set", body: "The customer picks a time and gets a confirmation." },
      { title: "Handoff to your team", body: "Your salespeople see the notes and greet a warm customer." },
    ],
    goodFor:
      "Dealerships where salespeople are busy with customers in the store and online leads wait too long for a reply.",
    metaTitle: "Sales BDC for dealerships",
    metaDescription:
      "Outsourced sales BDC for car dealerships. Remote agents follow up on internet leads by phone, text and email and book showroom appointments.",
  },
  {
    slug: "service-bdc",
    title: "Service BDC",
    short: "Service appointments, recall follow-up and maintenance reminders, handled for you.",
    headline: "Keep the service lane full without adding to your staff",
    intro:
      "Customers forget maintenance and ignore recall letters. Our agents reach out, answer questions and book the service visit, so your advisors can focus on the cars in the bay.",
    handles: [
      "Service appointments booked by phone and text",
      "Recall follow-up for customers who have not responded",
      "Maintenance reminders based on time and mileage",
      "Appointment confirmations to reduce no shows",
      "Follow-up after a visit to check the customer is happy",
      "Reaching customers who have not been in for a while",
    ],
    flow: [
      { title: "We get the list", body: "Recalls, due services or lapsed customers from your system." },
      { title: "Agent reaches out", body: "A friendly call or text in your dealership's name." },
      { title: "Visit booked", body: "The slot goes straight onto your service schedule." },
      { title: "Confirmed and followed up", body: "A reminder before the visit and a check in after." },
    ],
    goodFor:
      "Dealerships with a service department that has open capacity, or customers who stopped coming back after the first year.",
    metaTitle: "Service BDC for dealerships",
    metaDescription:
      "Service BDC outsourcing for dealerships. We book service appointments, follow up on recalls and send maintenance reminders for you.",
  },
  {
    slug: "outbound-campaigns",
    title: "Outbound campaigns",
    short: "Past customers, lost leads, trade-in invitations and service specials.",
    headline: "Turn your existing database into appointments",
    intro:
      "Your CRM already holds people who bought, almost bought or never replied. We run focused call and text campaigns to bring them back in.",
    handles: [
      "Past customers who may be ready for their next vehicle",
      "Lost leads that never booked a visit",
      "Trade-in and appraisal invitations",
      "Service specials and seasonal offers",
      "Campaign lists cleaned and prioritized before we start",
      "A summary of results when each campaign ends",
    ],
    flow: [
      { title: "Pick the audience", body: "We agree on who to contact and why." },
      { title: "Write the message", body: "Scripts and texts that match your offer and brand voice." },
      { title: "Agents run the campaign", body: "Calls and texts go out over days, not all at once." },
      { title: "Review the results", body: "You see who responded and which appointments were booked." },
    ],
    goodFor:
      "Dealerships with a large database, slow weeks to fill, or a promotion that needs people on the phone.",
    metaTitle: "Outbound BDC campaigns",
    metaDescription:
      "Outbound call and text campaigns for dealerships: past customers, lost leads, trade-in invitations and service specials.",
  },
];

export const steps = [
  {
    title: "Discovery call",
    body: "We learn where your leads come from, your store hours, your inventory and how you like to talk to customers.",
  },
  {
    title: "Setup and CRM access",
    body: "You give us access to your CRM and lead sources. Together we agree on scripts, appointment rules and handoffs.",
  },
  {
    title: "Agents start follow-up",
    body: "Our agents contact every lead by phone, text and email and book appointments on your calendar.",
  },
  {
    title: "Weekly reporting",
    body: "Each week you get a report on leads worked and appointments set, with notes on what to adjust.",
  },
];

export const benefits = [
  {
    title: "Costs less than an in-house team",
    body: "No salaries, benefits, desks or software seats to cover. You pay for the service you use.",
  },
  {
    title: "Leads are answered quickly",
    body: "Following up fast is the whole job. Agents are assigned to your account so leads are not waiting for a free person.",
  },
  {
    title: "No hiring or training",
    body: "We recruit, train and manage the agents. If someone leaves, your coverage does not.",
  },
  {
    title: "Grows when you do",
    body: "Add a store, a service or a campaign and we add agents. Scale back just as easily.",
  },
];

export const promises = [
  {
    title: "Weekly reporting",
    body: "A written summary of leads worked, appointments set and next steps, every week.",
  },
  {
    title: "Work inside your CRM",
    body: "Calls, texts and notes are logged where your team already looks.",
  },
  {
    title: "One named contact",
    body: "A person on our side who knows your account and answers your messages.",
  },
  {
    title: "Your scripts, your voice",
    body: "Agents speak for your dealership using wording you have approved.",
  },
];

export const faqs = [
  {
    q: "What is a BDC?",
    a: "A business development center is the team that handles lead follow-up for a dealership: calling and texting leads, setting appointments and re-engaging past customers. Proxy BDC provides that team remotely, so you do not have to build it yourself.",
  },
  {
    q: "Do you replace my sales team?",
    a: "No. We take over follow-up and appointment setting so your salespeople can spend their time with customers in the store.",
  },
  {
    q: "Which CRM do you work in?",
    a: "We work inside your CRM. Tell us which one you use on the discovery call and we will confirm access before we start.",
  },
  {
    q: "How fast do you respond to leads?",
    a: "Speed is the point of the service. During setup we agree on response expectations for each lead source and for your store hours.",
  },
  {
    q: "Who are the agents?",
    a: "Trained agents who work remotely and follow the scripts and rules you approve. They speak for your dealership, not for us.",
  },
  {
    q: "How can I see what is happening?",
    a: "Every call, text and note is logged in your CRM, and you receive a report each week. Your named contact is available if you want to review anything in more detail.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing depends on how many locations you have, your lead volume and which services you want. Request a quote and we will give you a clear number after a short discovery call.",
  },
  {
    q: "Can I start with one service?",
    a: "Yes. You can start with one service and add others later.",
  },
  {
    q: "What are the contract terms?",
    a: "Terms are set out in the agreement we share after the discovery call, so you can read them before you commit.",
  },
];

export const testimonials: { quote: string; name: string; role: string; dealership: string }[] = [];

export const clientLogos: { name: string; src: string }[] = [];
