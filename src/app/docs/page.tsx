"use client";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function Docs() {
    return (
        <main className="m-auto my-10 max-w-5xl space-y-5 px-3 text-center">
        <h1 className="font-bold">Documentation</h1>
        <p>{siteConfig.name}: {siteConfig.tagline.toLowerCase()}.</p>
        <p>
          You can browse {siteConfig.offer.plural}, publish a {siteConfig.offer.singular}, or explore {siteConfig.provider.singular} profiles.
        </p>
        <p>
        <Link href="/jobs" className="text-blue-500 hover:underline">
          Browse {siteConfig.offer.label}
        </Link>
        </p>
        <p>
        <Link href="/u" className="text-blue-500 hover:underline">
          Browse Profiles
        </Link>
        </p>
        <p>
            Technical documentation lives in the <code>doc/</code> folder of the repository.
        </p>
        {siteConfig.links.github && (
          <p>
              If you find a bug feel free to open an issue on <Link href={siteConfig.links.github} className="text-blue-500 hover:underline">GitHub</Link>.
          </p>
        )}
        {siteConfig.links.contact && (
          <p>
              If you have any questions or suggestions, feel free to <Link href={siteConfig.links.contact} className="text-blue-500 hover:underline">contact us</Link>.
          </p>
        )}
      </main>
    )
}
