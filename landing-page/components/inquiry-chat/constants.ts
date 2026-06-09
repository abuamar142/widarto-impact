import type { Option, StepConfig } from "./types";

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

export function getGreeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export function getStepConfig(): StepConfig[] {
  const greeting = getGreeting();
  return [
    {
      prompts: [
        { side: "wi", html: `${greeting}.` },
        { side: "wi", html: "I'm Eko, Founder and Creative Director of Widarto Impact." },
        { side: "client", html: "👋", emoji: true },
        { side: "client", html: "Nice to meet you, Eko." },
      ],
      card: null,
    },
    {
      prompts: [{ side: "wi", html: "<strong>Let's start with your name and role.</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "name", label: "My name is", placeholder: "John Doe" },
          { key: "role", label: "I'm a", placeholder: "Marketing Director" },
        ],
        showBack: false,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>What company are you with?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "company", label: "at", placeholder: "ACME Corp" },
          { key: "website", label: "Our website", placeholder: "https://..." },
        ],
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>Where is your business based?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "businessLocation", label: "City / Country", placeholder: "Jakarta, Indonesia" },
          { key: "primaryMarket", label: "Primary Market", placeholder: "United States, GCC, Southeast Asia..." },
        ],
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>Which services are you interested in?</strong>" }],
      card: {
        type: "option",
        label: "I need help with:",
        dataKey: "services",
        options: SERVICE_OPTIONS,
        multi: true,
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>What stage is your brand at?</strong>" }],
      card: {
        type: "option",
        label: "My project is:",
        dataKey: "brandStage",
        options: BRAND_STAGE_OPTIONS,
        multi: false,
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>Tell us about your project.</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "category", label: "Category / Industry", placeholder: "Beverage, skincare, snacks..." },
          { key: "projectDescription", label: "I wish to", placeholder: "What do you want to build or improve?", textarea: true },
          { key: "mainChallenge", label: "Our main challenge", placeholder: "What's unclear or underperforming?", textarea: true },
        ],
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>When would you like to start?</strong>" }],
      card: {
        type: "option",
        label: "We can start:",
        dataKey: "startDate",
        options: START_DATE_OPTIONS,
        multi: false,
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>Do you have a target launch date?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "targetLaunchDate", label: "Target launch date", placeholder: "YYYY-MM-DD", type: "date" },
        ],
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>What budget range do you have in mind?</strong>" }],
      card: {
        type: "option",
        label: "Investment range:",
        dataKey: "investmentRange",
        options: INVESTMENT_OPTIONS,
        multi: false,
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>What's your current annual revenue range?</strong>" }],
      card: {
        type: "option",
        label: "Revenue range:",
        dataKey: "revenueRange",
        options: REVENUE_OPTIONS,
        multi: false,
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>What's your email?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "email", label: "You can reach me at", placeholder: "you@email.com", type: "email" },
        ],
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>How did you hear about us?</strong>" }],
      card: {
        type: "text",
        fields: [
          { key: "howDidYouHear", label: "I found you through", placeholder: "Google, Instagram, referral..." },
        ],
        showBack: true,
      },
    },
    {
      prompts: [{ side: "wi", html: "<strong>Please review your answers and submit.</strong>" }],
      card: { type: "summary", showBack: true },
    },
  ];
}
