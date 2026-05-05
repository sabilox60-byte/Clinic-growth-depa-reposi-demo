const AGENCY_WHATSAPP = "393793646181";

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${AGENCY_WHATSAPP}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  bookAudit: "Hello, I'd like to book a 30-min Growth Audit for my clinic.",
  discussSprint: "Hello, I'd like to discuss the Sprint tier for my clinic.",
  discussGrowth: "Hello, I'd like to discuss the Growth tier for my clinic.",
  domination: "Hello, I'd like to inquire about the Domination tier (by invitation).",
  general: "Hello, I'd like to learn more about Clinic Growth Department.",
};
