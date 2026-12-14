import { business } from "./site";

export const projectTypes = [
  "New fence",
  "Fence repair",
  "Storm damage repair",
  "Gate",
  "Other / not sure",
] as const;

export const limits = {
  name: 80,
  phone: 30,
  email: 120,
  location: 120,
  description: 1500,
} as const;

export type EstimateFields = {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  description: string;
};

export type EstimateErrors = Partial<Record<keyof EstimateFields, string>>;

/** Trims input and drops anything that is not a string. */
export function normalizeEstimate(input: unknown): EstimateFields {
  const source = (input ?? {}) as Record<string, unknown>;
  const text = (key: keyof EstimateFields) => {
    const value = source[key];
    return typeof value === "string" ? value.trim() : "";
  };
  // Single-line fields must not carry line breaks into an email subject.
  const line = (key: keyof EstimateFields) => text(key).replace(/\s+/g, " ");

  return {
    name: line("name"),
    phone: line("phone"),
    email: line("email"),
    projectType: line("projectType"),
    location: line("location"),
    description: text("description"),
  };
}

/** Shared by the browser and the server so the rules cannot drift apart. */
export function validateEstimate(fields: EstimateFields): EstimateErrors {
  const errors: EstimateErrors = {};
  const { name, phone, email, projectType, location, description } = fields;

  if (name.length < 2) errors.name = "Enter your name.";
  else if (name.length > limits.name) errors.name = "That name is too long.";

  const digits = phone.replace(/\D/g, "");
  if (!phone && !email) {
    errors.phone = "Enter a phone number or an email address.";
  } else if (
    phone &&
    (digits.length < 10 || digits.length > 15 || phone.length > limits.phone || !/^[\d\s().+-]+$/.test(phone))
  ) {
    errors.phone = "Enter a phone number with area code.";
  }
  if (email && (email.length > limits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))) {
    errors.email = "Check the email address.";
  }

  if (!(projectTypes as readonly string[]).includes(projectType)) {
    errors.projectType = "Choose a project type.";
  }

  if (location.length < 2) errors.location = "Enter the town or address of the project.";
  else if (location.length > limits.location) errors.location = "That location is too long.";

  if (description.length < 10) errors.description = "Add a few details (at least 10 characters).";
  else if (description.length > limits.description) {
    errors.description = `Keep the description under ${limits.description} characters.`;
  }

  return errors;
}

export function estimateSubject(fields: EstimateFields): string {
  return `Estimate request: ${fields.projectType} — ${fields.name}`;
}

export function estimateBody(fields: EstimateFields): string {
  return [
    `Name: ${fields.name}`,
    `Phone: ${fields.phone || "(not given)"}`,
    `Email: ${fields.email || "(not given)"}`,
    `Project type: ${fields.projectType}`,
    `Project location: ${fields.location}`,
    "",
    "Project details:",
    fields.description,
  ].join("\n");
}

export function estimateMailto(fields: EstimateFields): string {
  const subject = encodeURIComponent(estimateSubject(fields));
  const body = encodeURIComponent(estimateBody(fields).replace(/\r?\n/g, "\r\n"));
  return `mailto:${business.email}?subject=${subject}&body=${body}`;
}
