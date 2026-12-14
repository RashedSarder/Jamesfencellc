import "server-only";
import { business } from "./site";

/** Direct sending is on only when both values exist. See .env.example. */
export function mailerConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ESTIMATE_FROM_EMAIL;
  if (!apiKey || !from) return null;
  return { apiKey, from, to: process.env.ESTIMATE_TO_EMAIL || business.email };
}
