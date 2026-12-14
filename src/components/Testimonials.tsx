"use client"

import { siteConfig } from "@/lib/site-config"

const testimonials = [
  {
    quote:
      "Placeholder testimonial. Replace this quote with real feedback from one of your users.",
    name: "Your first user",
    role: `Early ${siteConfig.provider.singular}`,
  },
  {
    quote:
      "Placeholder testimonial. Replace this quote with real feedback from one of your users.",
    name: "Your second user",
    role: `Early ${siteConfig.client.singular}`,
  },
  {
    quote:
      "Placeholder testimonial. Replace this quote with real feedback from one of your users.",
    name: "Your third user",
    role: "Community member",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Loved by {siteConfig.client.plural} &amp; {siteConfig.provider.plural}
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Hear what our users have to say about their experience on {siteConfig.name}.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="flex flex-col rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex-1">
                <p className="text-lg text-gray-700">{testimonial.quote}</p>
              </div>
              <div className="mt-6">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
