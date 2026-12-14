import { siteConfig } from "@/lib/site-config";

export default function PrivacyPolicy() {
    return (
        <main className="m-auto my-10 max-w-5xl space-y-5 px-3">
        <h1 className="font-bold">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">
          Template placeholder. Replace this page with a privacy policy reviewed for
          your jurisdiction before going to production.
        </p>
        <p>
          {siteConfig.name} collects only the information needed to operate the
          service: the e-mail address used to sign in, the profile information you
          choose to publish, and the offers you create.
        </p>
        <p>
          Your e-mail address is used to send authentication links. Public profile
          and offer content is visible to other visitors of the site.
        </p>
        <p>
          Edit this page to describe your legal basis, retention period, cookies,
          analytics, sub-processors and the process for requesting access,
          correction or deletion of personal data.
        </p>
        <p>
          {siteConfig.links.contact ? (
            <>For privacy questions, use the contact link available on the site.</>
          ) : (
            <>Add a contact address or link in <code>src/lib/site-config.ts</code> before publishing.</>
          )}
        </p>
      </main>
    )
}
