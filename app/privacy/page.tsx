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
    <article className="mx-auto max-w-3xl px-4 py-10 text-sm leading-7 text-slate-700 md:px-6 md:py-14 md:text-base [&_h2]:font-semibold [&_h2]:text-slate-950">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold leading-tight text-slate-950 md:text-4xl">
          Privacy policy
        </h1>
        <p className="text-sm text-slate-500">
          Effective <time dateTime="2026-12-12">December 12, 2026</time>
        </p>
        <p>
          This policy explains how SLK Auto Repair handles information when you
          visit our website, request a quote, or contact us through the site.
        </p>
      </header>

      <div className="divide-y divide-slate-200 border-y border-slate-200">
        <section className="space-y-2 py-5">
          <h2 className="text-lg">Information we collect</h2>
          <p>
            The quote form asks for your name, email address, service location,
            vehicle details, and a description of the service or problem. You
            can also provide a phone number, VIN, engine details, and mileage.
            If you email or text us, we receive the contact details and message
            you send.
          </p>
          <p>
            Our hosting and security provider may process information about
            your visit, such as your IP address, browser information, and
            request details.
          </p>
        </section>

        <section className="space-y-2 py-5">
          <h2 className="text-lg">How we use information</h2>
          <p>
            We use your information to review your request, send a confirmation,
            respond with a quote or questions, and coordinate service you
            request. We use technical information to serve the site, diagnose
            errors, and prevent spam and abuse.
          </p>
        </section>

        <section className="space-y-2 py-5">
          <h2 className="text-lg">Who helps us handle it</h2>
          <p>
            Cloudflare hosts and protects the site. Its Turnstile service checks
            for automated submissions. Resend delivers the quote notification
            to us and the confirmation to you. Our email and text messaging
            providers handle replies and follow-up. We may also disclose
            information when required by law.
          </p>
        </section>

        <section className="space-y-2 py-5">
          <h2 className="text-lg">Do Not Track</h2>
          <p>
            Browsers that send a Do Not Track signal receive the same site and
            security checks as other browsers. We authorize third-party data
            collection through the site only for hosting, security, and quote
            delivery.
            Read the{" "}
            <a
              href="https://developers.cloudflare.com/turnstile/reference/turnstile-privacy-addendum/"
              className="font-medium text-brand-primary underline underline-offset-2"
            >
              Cloudflare Turnstile Privacy Addendum
            </a>{" "}
            for details about its security checks.
          </p>
        </section>

        <section className="space-y-2 py-5">
          <h2 className="text-lg">Questions about your information</h2>
          <p>
            Quote requests and follow-up messages are handled through our
            business inbox. For a privacy question or to request access, a
            correction, or deletion, email{" "}
            <a
              href={`mailto:${contactEmail}`}
              className="break-words font-medium text-brand-primary underline underline-offset-2"
            >
              {contactEmail}
            </a>
            .
          </p>
        </section>

        <section className="space-y-2 py-5">
          <h2 className="text-lg">Changes to this policy</h2>
          <p>
            We will post updates on this page and update the effective date
            above when this policy changes.
          </p>
        </section>
      </div>
    </article>
  );
}
