export type FormKind = "early_access" | "partnership" | "funding" | "contact";

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "textarea" | "select" | "checkbox";
  required?: boolean;
  options?: string[];
  max?: number;
  hint?: string;
  autoComplete?: string;
  placeholder?: string;
};

const common = { max: 200 };

export const FORMS: Record<FormKind, { title: string; fields: Field[]; submit: string }> = {
  early_access: {
    title: "Early access registration",
    submit: "Get early access",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", ...common },
      { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email", ...common },
      { name: "country", label: "Country", type: "text", required: true, autoComplete: "country-name", ...common },
      {
        name: "employment_status",
        label: "Employment status",
        type: "select",
        required: true,
        options: ["Unemployed and looking for work", "Underemployed", "Student or recent graduate", "Self employed or freelancing", "Employed and looking for something better", "Other"],
      },
      { name: "desired_work", label: "What kind of work are you looking for?", type: "textarea", required: true, max: 1000, hint: "For example: graphic design, customer support, writing, data entry." },
    ],
  },
  partnership: {
    title: "Partnership enquiry",
    submit: "Send partnership enquiry",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", ...common },
      { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization", ...common },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", ...common },
      {
        name: "partnership_interest",
        label: "Partnership interest",
        type: "select",
        required: true,
        options: ["Foundation or development agency", "Employer", "University", "NGO or community organisation", "Government", "Technology partner", "Other"],
      },
      { name: "message", label: "How would you like to work with us?", type: "textarea", required: true, max: 2000 },
    ],
  },
  funding: {
    title: "Funding enquiry",
    submit: "Send funding enquiry",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", ...common },
      { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization", ...common },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", ...common },
      {
        name: "funding_interest",
        label: "Area of interest",
        type: "select",
        required: true,
        options: ["The founding $100,000 goal", "A specific funding stage", "Technical or in kind support", "Evaluation and research", "Not sure yet"],
      },
      { name: "message", label: "Tell us about your funding priorities", type: "textarea", required: true, max: 2000 },
      { name: "wants_concept_note", label: "I would like to receive the concept note when it is available", type: "checkbox" },
    ],
  },
  contact: {
    title: "Contact",
    submit: "Send message",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", ...common },
      { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email", ...common },
      { name: "topic", label: "Topic", type: "select", required: true, options: ["General enquiry", "Media and press", "Research and evaluation", "Impact framework request", "Something else"] },
      { name: "message", label: "Message", type: "textarea", required: true, max: 2000 },
    ],
  },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type Values = Record<string, string | boolean>;
export type Errors = Record<string, string>;

/** Shared by the browser and the API route, so the server never trusts the client. */
export function validate(kind: FormKind, values: Values, consent: boolean): Errors {
  const errors: Errors = {};
  for (const f of FORMS[kind].fields) {
    const v = values[f.name];
    if (f.type === "checkbox") continue;
    const s = typeof v === "string" ? v.trim() : "";
    if (f.required && !s) {
      errors[f.name] = f.type === "select" ? `Please choose an option for ${f.label.toLowerCase()}.` : `Please enter ${f.label.toLowerCase()}.`;
      continue;
    }
    if (s && f.type === "email" && !EMAIL.test(s)) errors[f.name] = "Please enter a valid email address, for example name@example.org.";
    if (s && f.max && s.length > f.max) errors[f.name] = `Please keep this under ${f.max} characters.`;
    if (s && f.type === "select" && !f.options?.includes(s)) errors[f.name] = "Please choose one of the options.";
  }
  if (!consent) errors.consent = "Please confirm that you have read the privacy notice and agree to us using your details to respond.";
  return errors;
}
