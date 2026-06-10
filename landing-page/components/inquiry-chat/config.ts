import type { Option, ChatQuestion, Prompt } from "./types";

export const SUPPORT_OPTIONS: Option[] = [
  { title: "Brand Audit" },
  { title: "Brand Creation" },
  { title: "Brand Refresh" },
  { title: "Repositioning" },
  { title: "Brand Identity" },
  { title: "Packaging Design System" },
  { title: "Product Range Extension" },
  { title: "Launch / Go-to-Market Assets" },
  { title: "Not sure yet" },
];

export const PROJECT_OPTIONS: Option[] = [
  { title: "A new brand" },
  { title: "An existing brand preparing for launch" },
  { title: "A brand refresh" },
  { title: "A product line extension" },
  { title: "A repositioning project" },
  { title: "Something else" },
];

export const KICKOFF_OPTIONS: Option[] = [
  { title: "ASAP, somewhere within the next 2 weeks" },
  { title: "Soon, next month would be fantastic" },
  { title: "Within the next 3 months, at the latest" },
  { title: "No rush, whatever works best for your team" },
];

export const COMPLETION_OPTIONS: Option[] = [
  { title: "In 3 months" },
  { title: "Within the next 6 months" },
  { title: "In about a year" },
  { title: "Not sure yet" },
];

export const BUDGET_OPTIONS: Option[] = [
  { title: "USD 10,000 to 15,000", desc: "Focused single-scope engagement" },
  { title: "USD 15,000 to 30,000", desc: "Focused brand or packaging project, usually around 1 to 4 SKUs" },
  { title: "USD 30,000 to 50,000", desc: "Brand identity and packaging system, usually around 4 to 8 SKUs" },
  { title: "USD 50,000 to 100,000", desc: "Product range or portfolio transformation, usually around 8 to 15+ SKUs" },
  { title: "USD 100,000+", desc: "Multi-category brand system engagement" },
  { title: "Not sure yet, but we are ready to invest in the right scope" },
];

export const SOURCE_OPTIONS: Option[] = [
  { title: "A client referral" },
  { title: "A friend or colleague" },
  { title: "Google" },
  { title: "Instagram" },
  { title: "LinkedIn" },
  { title: "Behance" },
  { title: "World Brand Design Society" },
  { title: "I've been following your work for some time" },
  { title: "Other" },
];

function getGreeting(): string {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export function getIntroMessages(): Prompt[] {
  const greeting = getGreeting();
  return [
    { side: "wi", text: `${greeting}.` },
    { side: "wi", text: "I'm Eko, Founder and Creative Director of Widarto Impact." },
    { side: "client", text: "👋", emoji: true },
    { side: "client", text: "Nice to meet you, Eko." },
  ];
}

export function getQuestions(): ChatQuestion[] {
  return [
    {
      id: 1,
      wiPrompt: "Let's start with your name. What's your name?",
      inputType: "text",
      fieldKey: "fullName",
      label: "My name is",
      placeholder: "Joko",
      required: true,
    },
    {
      id: 2,
      wiPrompt: "And your role?",
      inputType: "text",
      fieldKey: "role",
      label: "I'm a",
      placeholder: "Marketing Director",
      required: true,
    },
    {
      id: 3,
      wiPrompt: "What company are you with?",
      inputType: "text",
      fieldKey: "company",
      label: "at",
      placeholder: "ACME Corp",
      required: true,
    },
    {
      id: 4,
      wiPrompt: "Do you have a website?",
      inputType: "text",
      fieldKey: "website",
      label: "Our website or social media is",
      placeholder: "https://...",
      required: false,
    },
    {
      id: 5,
      wiPrompt: "The pleasure is mine. What kind of support are you looking for?",
      inputType: "options",
      fieldKey: "support",
      label: "I am seeking a partner to help me with:",
      options: SUPPORT_OPTIONS,
      multi: true,
      required: true,
    },
    {
      id: 6,
      wiPrompt: "You came to the right place. Let's understand the ambition behind the project.",
      inputType: "options",
      fieldKey: "projectType",
      label: "My project is:",
      options: PROJECT_OPTIONS,
      multi: false,
      required: true,
    },
    {
      id: 7,
      wiPrompt: "What category or industry are you in?",
      inputType: "text",
      fieldKey: "category",
      label: "My category / industry is",
      placeholder: "Beverage, skincare, snacks, wellness...",
      required: true,
    },
    {
      id: 8,
      wiPrompt: "Tell us about your project. What do you want to build or improve?",
      inputType: "textarea",
      fieldKey: "wishTo",
      label: "I wish to",
      placeholder: "Tell us what you want to build, change, or improve",
      required: true,
    },
    {
      id: 9,
      wiPrompt: "What's your main challenge?",
      inputType: "textarea",
      fieldKey: "challenge",
      label: "Our main challenge right now is",
      placeholder: "Tell us what feels unclear, underperforming, or ready to evolve",
      required: false,
    },
    {
      id: 10,
      wiPrompt: "Understood. That gives us a clearer picture. When would you like to kick off the project?",
      inputType: "options",
      fieldKey: "kickOff",
      label: "We can start:",
      options: KICKOFF_OPTIONS,
      multi: false,
      required: true,
    },
    {
      id: 11,
      wiPrompt: "And when would you like to see the project completed?",
      inputType: "options",
      fieldKey: "completion",
      label: "I'm aiming for:",
      options: COMPLETION_OPTIONS,
      multi: false,
      required: true,
    },
    {
      id: 12,
      wiPrompt: "And to wrap up... What budget range did you have in mind for this whole mandate?",
      inputType: "options",
      fieldKey: "budget",
      label: "I would say:",
      options: BUDGET_OPTIONS,
      multi: false,
      required: true,
    },
    {
      id: 13,
      wiPrompt: "Great. We'll review the project with our team and get back to you shortly. Can I get your email address for follow-up?",
      inputType: "email",
      fieldKey: "email",
      label: "You can reach me at",
      placeholder: "you@email.com",
      required: true,
    },
    {
      id: 14,
      wiPrompt: "Thank you. One quick question before we wrap up. How did you hear about Widarto Impact?",
      inputType: "options",
      fieldKey: "source",
      label: "I found you through:",
      options: SOURCE_OPTIONS,
      multi: false,
      required: false,
    },
    {
      id: 15,
      wiPrompt: "Please review your answers before submitting.",
      inputType: "review",
      required: false,
    },
  ];
}
