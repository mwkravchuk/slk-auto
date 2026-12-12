import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { contactEmail } from "@/lib/business";
import { isHoldingSite } from "@/lib/siteMode";

export const metadata: Metadata = {
  title: "Privacy Policy - SLK Auto Repair",
  description:
    "How SLK Auto Repair handles website visits, quote requests, and privacy questions.",
};

export default function PrivacyPage() {
  if (isHoldingSite()) {
    redirect("/");
  }

  return (
    <article className="mx-auto max-w-2xl space-y-6 px-4 py-10 leading-7 text-slate-700 md:px-6 md:py-14 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-slate-950 [&_a]:text-brand-primary [&_a]:underline [&_a]:underline-offset-2">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-950 md:text-4xl">
          Privacy policy
        </h1>
        <p className="text-sm text-slate-500">
          Effective <time dateTime="2026-12-12">December 12, 2026</time>
        </p>
      </header>

      <section className="space-y-2">
        <h2>Quote requests</h2>
        <p>
          SLK Auto Repair uses your name, email, service location, vehicle
          details, and message to prepare a quote, contact you, and arrange
          service. Your phone number and VIN are optional. Resend delivers your
          request to our inbox and emails you a confirmation. Our email and
          text providers handle follow-up messages.
        </p>
      </section>

      <section className="space-y-2">
        <h2>Site visits and tracking</h2>
        <p>
          Cloudflare hosts this site. Its{" "}
          <a href="https://www.cloudflare.com/turnstile-privacy-policy/">
            Turnstile
          </a>{" "}
          service checks your IP address and browser details to block spam.
          When our service area map loads,{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            Google
          </a>{" "}
          receives your IP address and may use cookies to track activity across
          sites over time. Our site doesn’t respond to browser Do Not Track
          signals.
        </p>
      </section>

      <section className="space-y-2">
        <h2>Questions and updates</h2>
        <p>
          Email{" "}
          <a className="break-words" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>{" "}
          with questions or to request a copy, correction, or deletion of your
          information. We post changes here with a new effective date.
        </p>
      </section>
    </article>
  );
}
