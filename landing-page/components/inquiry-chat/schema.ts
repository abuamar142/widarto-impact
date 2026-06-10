import { getQuestions } from "./config";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const summaryLabels: Record<string, string> = {
  name: "Name",
  role: "Role",
  company: "Company",
  website: "Website",
  businessLocation: "Location",
  primaryMarket: "Primary Market",
  services: "Services",
  brandStage: "Brand Stage",
  category: "Category",
  projectDescription: "Project",
  mainChallenge: "Challenge",
  startDate: "Start Date",
  targetLaunchDate: "Target Launch",
  investmentRange: "Investment",
  revenueRange: "Revenue",
  email: "Email",
  howDidYouHear: "Source",
};

export function validateQuestion(
  questionIndex: number,
  value: unknown
): Record<string, string | undefined> {
  const questions = getQuestions();
  const question = questions[questionIndex];
  if (!question) return {};

  const errors: Record<string, string | undefined> = {};

  if (question.inputType === "options") {
    const arr = Array.isArray(value) ? value : [];
    if (question.required && arr.length === 0) {
      errors[question.fieldKey || ""] = "Please select at least one option";
    }
    return errors;
  }

  if (question.inputType === "review") {
    return errors;
  }

  // text, textarea, email, date
  const text = String(value || "").trim();
  if (question.required && !text) {
    errors[question.fieldKey || ""] = "This field is required";
    return errors;
  }

  if (question.inputType === "email" && text) {
    if (!EMAIL_RE.test(text)) {
      errors[question.fieldKey || ""] = "Please enter a valid email address";
    }
  }

  return errors;
}
