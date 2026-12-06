import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { emailOTP } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { Resend } from "resend";

import { db } from "#/lib/db";
import * as schema from "#/lib/db/schemas";

let resend: Resend | null = null;

function getResend(): Resend {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY belum diset");
  }
  resend ??= new Resend(process.env.RESEND_API_KEY);
  return resend;
}

export const betterAuthInstance = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {
        if (process.env.NODE_ENV === "development") {
          console.log(`[dev] OTP ${type} untuk ${email}: ${otp}`);
          return;
        }
        const { error } = await getResend().emails.send({
          from: "onboarding@resend.dev",
          to: email,
          subject: type === "sign-in" ? "Your sign-in code" : "Your verification code",
          html: `Your code is <strong>${otp}</strong>.`,
        });
        if (error) throw new Error(`Resend: ${error.message}`);
      },
    }),
    tanstackStartCookies(),
  ],
  advanced: { cookiePrefix: "pekat_coffee" },
});
