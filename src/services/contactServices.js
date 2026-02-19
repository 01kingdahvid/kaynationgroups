/**
 * emailService.js
 * Centralized EmailJS service for Kay Groups
 * 
 * Setup:
 * 1. Go to https://www.emailjs.com → sign up / log in
 * 2. Add Service → connect your Gmail account → copy SERVICE_ID
 * 3. Create a template for each form → copy each TEMPLATE_ID
 * 4. Account → API Keys → copy your PUBLIC_KEY
 * 5. Paste all IDs into src/lib/utils/constants.js  (see below)
 */

import emailjs from "@emailjs/browser";
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_CONTACT,
  EMAILJS_TEMPLATE_CONSULTATION,
  EMAILJS_TEMPLATE_APPLY,
} from "@/lib/utils/constants";

// ─── initialise once (call this in your root layout or _app) ────────────────
export function initEmailJS() {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

// ─── helpers ────────────────────────────────────────────────────────────────

/**
 * Generic sender – wraps emailjs.send so every form goes through one place.
 * @param {string} templateId
 * @param {object} templateParams  – must match your EmailJS template variables
 * @returns {Promise<{success: boolean, error?: string}>}
 */
async function sendEmail(templateId, templateParams) {
  try {
    await emailjs.send(EMAILJS_SERVICE_ID, templateId, templateParams);
    return { success: true };
  } catch (err) {
    console.error("[EmailJS] send error:", err);
    return { success: false, error: err?.text ?? "Failed to send email." };
  }
}

// ─── Form 1 · ContactForm (simple GET IN TOUCH) ──────────────────────────────
/**
 * Template variables expected by EmailJS template "contact_form":
 *   {{from_name}}  {{from_email}}  {{message}}
 */
export function sendContactForm({ name, email, message }) {
  return sendEmail(EMAILJS_TEMPLATE_CONTACT, {
    from_name: name,
    from_email: email,
    message,
  });
}

// ─── Form 2 · ContactSection (KNES academic consultation) ───────────────────
/**
 * Template variables expected by EmailJS template "consultation_form":
 *   {{full_name}}  {{phone_number}}  {{from_email}}  {{current_location}}
 *   {{study_country}}  {{university_interest}}  {{funding_plan}}  {{questions}}
 */
export function sendConsultationForm({
  fullName,
  phoneNumber,
  email,
  currentLocation,
  studyCountry,
  universityInterest,
  fundingPlan,
  questions,
}) {
  return sendEmail(EMAILJS_TEMPLATE_CONSULTATION, {
    full_name: fullName,
    phone_number: phoneNumber,
    from_email: email,
    current_location: currentLocation,
    study_country: studyCountry || "Not specified",
    university_interest: universityInterest || "Not specified",
    funding_plan: fundingPlan,
    questions: questions || "None",
  });
}

// ─── Form 3 · ApplyForm (study-abroad application) ───────────────────────────
/**
 * Template variables expected by EmailJS template "apply_form":
 *   {{first_name}}  {{last_name}}  {{from_email}}  {{phone}}
 *   {{country}}  {{course}}  {{university}}  {{destination}}  {{message}}
 */
export function sendApplyForm({
  firstName,
  lastName,
  email,
  phone,
  country,
  course,
  university,
  destination,
  message,
}) {
  return sendEmail(EMAILJS_TEMPLATE_APPLY, {
    first_name: firstName,
    last_name: lastName,
    from_email: email,
    phone,
    country: country || "Not specified",
    course,
    university: university || "Not specified",
    destination,
    message: message || "None",
  });
}