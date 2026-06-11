import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Contact form server function.
 * Receives name, email, and message from the contact form.
 * Currently logs server-side — plug in Nodemailer / Resend here for real email delivery.
 */
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1, "Name is required"),
      email: z.string().email("Valid email is required"),
      message: z.string().min(10, "Message must be at least 10 characters"),
    }),
  )
  .handler(async ({ data }) => {
    // TODO: Plug in email delivery (e.g. Nodemailer, Resend, SendGrid)
    // Example: await resend.emails.send({ from: 'studio@mathildefages.fr', to: 'studio@mathildefages.fr', subject: `New message from ${data.name}`, text: data.message })
    console.log("[contact] New message received:", {
      name: data.name,
      email: data.email,
      message: data.message,
      timestamp: new Date().toISOString(),
    });

    return { ok: true };
  });
