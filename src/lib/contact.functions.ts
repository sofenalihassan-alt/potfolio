import { notifyOwner } from "./notify.server";
import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { contactSchema } from "./contact-schema";

export type ContactResult = { ok: true } | { ok: false; error: string };

export const submitContactMessage = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }): Promise<ContactResult> => {
    // Bots fill the hidden field; pretend success so they don't retry.
    if (data.website) return { ok: true };

    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (
      !url &&
      !key &&
      !process.env["VERCEL"] &&
      !process.env["AWS_LAMBDA_FUNCTION_NAME"] &&
      !process.env["NETLIFY"]
    ) {
      try {
        const { saveMessage } = await import("./inbox.server");
        await saveMessage(data);
        return { ok: true };
      } catch {
        return { ok: false, error: "Unable to save your message. Please email me directly." };
      }
    }
    if (!url || !key) {
      console.error("Contact form: backend configuration missing");
      return {
        ok: false,
        error: "The contact service isn't configured yet. Please email me directly.",
      };
    }

    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
            h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const { error } = await supabase.from("contact_messages").insert({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    if (error) {
      console.error("Contact form insert failed:", error.message);
      return {
        ok: false,
        error: "Something went wrong sending your message. Please try again or email me directly.",
      };
    }
    await notifyOwner(data);
    return { ok: true };
  });
