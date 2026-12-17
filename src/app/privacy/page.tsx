import { PageHero, SiteShell } from "@/components/site-shell";
import { AnalyticsPreferencesButton } from "@/components/analytics";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site-seo";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Privacy"
        title="Privacy policy"
        body="How Resolute Homes handles information submitted through our website and optional website analytics."
      />
      <main className="mx-auto max-w-3xl space-y-8 px-6 py-16 text-base leading-7 text-[#5b5148] lg:py-20">
        <p className="text-sm">Effective December 17, 2026.</p>
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1f1a17]">Contact inquiries</h2>
          <p>When you contact us, we receive the information you choose to provide, such as your name, email address, phone number, project type, and project details. We use it to respond to your inquiry, discuss your project, and coordinate the services you request. Our website uses an email delivery provider to send your inquiry to us.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1f1a17]">Website analytics</h2>
          <p>With your permission, we use Google Analytics and its cookies to understand website traffic and usage, including pages visited, traffic sources, device and browser information, and interactions with the website such as successful consultation requests and phone or email link clicks. Our custom analytics events do not include your name, email address, phone number, or contact form message.</p>
          <p>Learn more about <a href="https://policies.google.com/technologies/partner-sites" className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">how Google collects and processes information from sites that use its services</a>.</p>
          <p>You may decline analytics or change your preference at any time. We store your analytics choice in your browser so the site can remember it. Declining analytics does not affect your ability to browse the website or contact us.</p>
          <AnalyticsPreferencesButton />
        </section>
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#1f1a17]">Contact us</h2>
          <p>For privacy questions or requests regarding information you have provided, email <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">{CONTACT_EMAIL}</a>.</p>
        </section>
      </main>
    </SiteShell>
  );
}
