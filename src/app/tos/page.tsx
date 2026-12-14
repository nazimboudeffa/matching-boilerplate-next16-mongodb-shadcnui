import { siteConfig } from "@/lib/site-config";

export default function TermsOfService() {
    return (
      <main className="m-auto my-10 max-w-5xl space-y-5 px-3">
        <h1 className="font-bold">Terms of Service</h1>
        <p className="text-sm text-muted-foreground">
          Template placeholder. Replace this page with terms of service reviewed
          for your jurisdiction before going to production.
        </p>
        <p>
          By using {siteConfig.name}, you agree to use the service lawfully and to
          provide accurate information in your profile and offers.
        </p>
        <p>
          You are responsible for the content you publish and for the interactions
          you have with other users. {siteConfig.name} is provided as-is, without
          warranty of availability or fitness for a particular purpose.
        </p>
        <p>
          Edit this page to describe account rules, prohibited content, moderation,
          intellectual property, liability limits, termination and applicable law.
        </p>
        <p>
          {siteConfig.links.contact ? (
            <>For questions about these terms, use the contact link available on the site.</>
          ) : (
            <>Add a contact address or link in <code>src/lib/site-config.ts</code> before publishing.</>
          )}
        </p>
      </main>
    )
}
