import type { Option, ChatQuestion, Prompt } from "./types";

export const SERVICE_OPTIONS: Option[] = [
  { title: "Brand Strategy", desc: "Positioning, architecture, naming" },
  { title: "Brand Identity", desc: "Visual system, guidelines, assets" },
  { title: "Packaging Design", desc: "Structural & graphic design" },
  { title: "Launch Assets", desc: "Go-to-market creative materials" },
  { title: "Web & eCommerce", desc: "Website design & development" },
  { title: "Content Production", desc: "Photography, video, copywriting" },
  { title: "Ongoing Support", desc: "Retainer-based creative partnership" },
  { title: "Need something else? Tell us more.", desc: "Custom requirements" },
];

export const BRAND_STAGE_OPTIONS: Option[] = [
  { title: "A new brand" },
  { title: "An existing brand preparing for launch" },
  { title: "A brand refresh" },
  { title: "A product line extension" },
  { title: "A repositioning project" },
];

export const START_DATE_OPTIONS: Option[] = [
  { title: "Immediately" },
  { title: "In a month" },
  { title: "In 2-3 months" },
  { title: "In 3-6 months" },
  { title: "6 months or later" },
];

export const INVESTMENT_OPTIONS: Option[] = [
  { title: "From USD 10,000 — Focused scope" },
  { title: "USD 15,000 — USD 25,000" },
  { title: "USD 25,000 — USD 50,000" },
  { title: "USD 50,000 — USD 75,000" },
  { title: "USD 75,000 — USD 100,000" },
  { title: "USD 100,000+" },
];

export const REVENUE_OPTIONS: Option[] = [
  { title: "Pre-revenue" },
  { title: "Under USD 500K" },
  { title: "USD 500K to 2M" },
  { title: "USD 2M to 10M" },
  { title: "USD 10M+" },
  { title: "Prefer not to disclose" },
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
      fieldKey: "name",
      label: "My name is",
      placeholder: "John Doe",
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
      label: "Our website",
      placeholder: "https://...",
      required: false,
    },
    {
      id: 5,
      wiPrompt: "Where is your business based?",
      inputType: "text",
      fieldKey: "businessLocation",
      label: "City / Country",
      placeholder: "Jakarta, Indonesia",
      required: true,
    },
    {
      id: 6,
      wiPrompt: "What's your primary market?",
      inputType: "text",
      fieldKey: "primaryMarket",
      label: "Primary Market",
      placeholder: "United States, GCC, Southeast Asia...",
      required: true,
    },
    {
      id: 7,
      wiPrompt: "Which services are you interested in?",
      inputType: "options",
      fieldKey: "services",
      label: "I need help with:",
      options: SERVICE_OPTIONS,
      multi: true,
      required: true,
    },
    {
      id: 8,
      wiPrompt: "What stage is your brand at?",
      inputType: "options",
      fieldKey: "brandStage",
      label: "My project is:",
      options: BRAND_STAGE_OPTIONS,
      multi: false,
      required: true,
    },
    {
      id: 9,
      wiPrompt: "What category or industry are you in?",
      inputType: "text",
      fieldKey: "category",
      label: "Category / Industry",
      placeholder: "Beverage, skincare, snacks...",
      required: true,
    },
    {
      id: 10,
      wiPrompt: "Tell us about your project. What do you want to build or improve?",
      inputType: "textarea",
      fieldKey: "projectDescription",
      label: "I wish to",
      placeholder: "Describe your project...",
      required: true,
    },
    {
      id: 11,
      wiPrompt: "What's your main challenge?",
      inputType: "textarea",
      fieldKey: "mainChallenge",
      label: "Our main challenge",
      placeholder: "What's unclear or underperforming?",
      required: false,
    },
    {
      id: 12,
      wiPrompt: "When would you like to start?",
      inputType: "options",
      fieldKey: "startDate",
      label: "We can start:",
      options: START_DATE_OPTIONS,
      multi: false,
      required: true,
    },
    {
      id: 13,
      wiPrompt: "Do you have a target launch date?",
      inputType: "date",
      fieldKey: "targetLaunchDate",
      label: "Target launch date",
      placeholder: "YYYY-MM-DD",
      required: false,
    },
    {
      id: 14,
      wiPrompt: "What budget range do you have in mind?",
      inputType: "options",
      fieldKey: "investmentRange",
      label: "Investment range:",
      options: INVESTMENT_OPTIONS,
      multi: false,
      required: true,
    },
    {
      id: 15,
      wiPrompt: "What's your current annual revenue range?",
      inputType: "options",
      fieldKey: "revenueRange",
      label: "Revenue range:",
      options: REVENUE_OPTIONS,
      multi: false,
      required: false,
    },
    {
      id: 16,
      wiPrompt: "What's your email?",
      inputType: "email",
      fieldKey: "email",
      label: "You can reach me at",
      placeholder: "you@email.com",
      required: true,
    },
    {
      id: 17,
      wiPrompt: "How did you hear about us?",
      inputType: "text",
      fieldKey: "howDidYouHear",
      label: "I found you through",
      placeholder: "Google, Instagram, referral...",
      required: false,
    },
    {
      id: 18,
      wiPrompt: "Please review your answers before submitting.",
      inputType: "review",
      required: false,
    },
  ];
}
