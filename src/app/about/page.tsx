"use client";
import Link from "next/link";
import { Globe, Briefcase, Users, Landmark, MessageSquare } from 'lucide-react';
import { siteConfig } from "@/lib/site-config";

export default function About() {
    return (
        <main className="m-auto my-10 max-w-5xl space-y-8 px-3 text-center">
            <h1 className="text-4xl font-bold flex items-center justify-center">
                <Users className="w-10 h-10 mr-3 text-blue-500" /> About {siteConfig.name}
            </h1>

            <section>
                <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center">
                    <Users className="w-6 h-6 mr-2 text-gray-700" /> What is {siteConfig.name}?
                </h2>
                <p className="mb-2">
                    {siteConfig.name}: {siteConfig.tagline.toLowerCase()}.
                    You can <Link href="/jobs" className="text-blue-500 hover:underline">browse {siteConfig.offer.plural}</Link> or <Link href="/u" className="text-blue-500 hover:underline">browse profiles</Link>.
                </p>
                <p>
                    Replace this paragraph with a short description of your own matching site,
                    its audience and what makes it different.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center">
                    <Landmark className="w-6 h-6 mr-2 text-gray-700" /> How it works
                </h2>
                <p className="mb-2">
                    {siteConfig.client.label} publish {siteConfig.offer.plural} and {siteConfig.provider.plural} present a public profile with their skills, rate and links.
                </p>
                <p className="mb-2">
                    Each side can then get in touch directly through the contact link provided on the {siteConfig.offer.singular} or profile.
                </p>
                <p className="mb-2">
                    Edit this section to describe your own business model, fees or commissions.
                </p>
            </section>

            <section>
                <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center">
                    <Briefcase className="w-6 h-6 mr-2 text-gray-700" /> Key features
                </h2>
                    <p>Publish {siteConfig.offer.plural} in {siteConfig.currencies.join(", ")}.</p>
                    <p>Add up to three main skills per {siteConfig.offer.singular}.</p>
                    <p>Profiles display a daily rate in {siteConfig.currency} for consistency.</p>
            </section>

            <section>
                <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center">
                    <Globe className="w-6 h-6 mr-2 text-gray-700" /> How to be contacted
                </h2>
                    <p>{siteConfig.client.label} can add an external apply link (form, booking page, etc.).</p>
                    <p>{siteConfig.provider.label} can link to their portfolio, LinkedIn or GitHub.</p>
            </section>

            <section>
                <h2 className="text-2xl font-semibold mb-4 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 mr-2 text-gray-700" /> Connect with us
                </h2>
                <p>
                    {siteConfig.links.github ? (
                        <>If you find a bug, please open an issue on <Link href={siteConfig.links.github} className="text-blue-500 hover:underline ml-1">GitHub</Link>.</>
                    ) : (
                        <>Add your support or contact link in <code>src/lib/site-config.ts</code> to display it here.</>
                    )}
                </p>
            </section>

            <p className="mt-6">
                Thank you for using {siteConfig.name}!
            </p>
        </main>
    )
}
