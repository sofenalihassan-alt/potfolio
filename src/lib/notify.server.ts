import type { ContactInput } from "./contact-schema";
import { site } from "./site";

// Only called after the insert succeeds. Never log message content or credentials.
export async function notifyOwner(data: ContactInput) {
  const key = process.env["RESEND_API_KEY"];
  if (!key) return "disabled";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        from: process.env["RESEND_FROM"] || "Ali Hassan Portfolio <portfolio@skillserve.store>",
        to: [site.email],
        reply_to: data.email,
        subject: "Portfolio enquiry — " + data.subject.replace(/[\r\n]+/g, " "),
        text: [
          "New portfolio message",
          "",
          "Name: " + data.name,
          "Email: " + data.email,
          "Subject: " + data.subject,
          "",
          data.message,
        ].join("\n"),
      }),
    });
    if (response.ok) return "accepted";
    console.warn("Portfolio email rejected", response.status);
  } catch {
    console.warn("Portfolio email request failed");
  }
  return "failed";
}
