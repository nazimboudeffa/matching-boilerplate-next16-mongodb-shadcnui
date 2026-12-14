"use client"
import Link from 'next/link'
import { buttonVariants } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

function Hero () {
    return (
    <section className="relative isolate px-6 pt-8 lg:px-8">
        <div className="mx-auto max-w-2xl py-20 sm:py-32 lg:py-40">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
              Connecting {siteConfig.client.plural} and {siteConfig.provider.plural}.{' '}
              <Link href="/auth/sign-in" className="font-semibold" style={{ color: siteConfig.colors.primary }}>
                Get started <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-balance text-xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              We connect {siteConfig.client.plural} worldwide with
              {' '}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: `linear-gradient(to right, ${siteConfig.colors.primaryLight}, ${siteConfig.colors.primary})`,
                }}
              >
              new {siteConfig.provider.plural} {' '}
              </span>
              and professionals
            </h1>
            <p className="mt-8 text-pretty text-lg font-medium text-gray-700 sm:text-xl/8">
              {siteConfig.name} connects {siteConfig.client.plural} from around the world with new {siteConfig.provider.plural} and skilled professionals. Post your {siteConfig.offer.singular}, discover global
              talents, and find the perfect match for your next project.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/jobs"
                className={`${buttonVariants({ variant: "default" })}`}
              >
                Browse {siteConfig.offer.label}
              </Link>
              <Link
                href="/u"
                className={`${buttonVariants({ variant: "outline" })}`}
              >
                Community
              </Link>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              backgroundImage: `linear-gradient(to top right, ${siteConfig.colors.primaryLight}, ${siteConfig.colors.primary})`,
            }}
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          />
        </div>
      </section>
    
    )
}

export default Hero