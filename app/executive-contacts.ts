// Public addresses confirmed against the official Executive Office configuration.
export const officialEmails = {
  ceo: "ceo@ourhlds.com",
  jarvis: "jarvis@ourhlds.com",
  friday: "friday@ourhlds.com",
  edith: "edith@ourhlds.com",
} as const;

// Company inquiries stay separate from the four individual profiles.
export const contactEmail = "contact@ourhlds.com";
export const contactLink = (subject = "") =>
  "mailto:" + contactEmail + (subject ? "?subject=" + encodeURIComponent(subject) : "");
