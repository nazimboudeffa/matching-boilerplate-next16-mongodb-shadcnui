import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function SiteLogo() {
  return (
    <Link href="/" aria-label={siteConfig.name}>
      <h1 className="flex items-center text-2xl font-bold">
        {siteConfig.logo.image ? (
          <Image
            src={siteConfig.logo.image}
            alt={siteConfig.name}
            width={160}
            height={40}
            className="h-8 w-auto"
          />
        ) : (
          <>
            <span style={{ color: siteConfig.colors.primaryLight }}>
              {siteConfig.logo.text}
            </span>
            <span style={{ color: siteConfig.colors.primary }}>
              {" "}
              {siteConfig.logo.accent}
            </span>
          </>
        )}
      </h1>
    </Link>
  );
}
