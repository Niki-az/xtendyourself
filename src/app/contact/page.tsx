import Image from "next/image";
import PatternDivider from "@/components/PatternDivider";
import ContactForm from "@/components/ContactForm";
import Testimonials from "@/components/Testimonials";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { CITY, fullAddress } from "@/lib/nav";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: `Contact & Book an Appointment | ${CITY}, AZ | xTend Yourself`,
  description:
    "Book your hair appointment at xTend Yourself Hair Salon — by appointment only. Send a message or call/text to get started.",
  path: "/contact",
  image: "/images/NikiOnHorseback.jpg",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <section className="mx-auto max-w-3xl px-6 py-16 text-ink/80">
        <h1 className="text-3xl font-bold sm:text-4xl">Contact Xtend Yourself Hair Salon</h1>
        <p className="mt-4">
          Have a question? Need a virtual consult? Contact me and I will reply within 24 hours. I am here to
          help.
        </p>
      </section>

      <PatternDivider topColor="#ffffff" bottomColor="#006b69" height="auto" className="py-16">
        <div className="mx-auto grid max-w-5xl items-stretch gap-0 overflow-hidden rounded-md shadow-xl sm:grid-cols-2">
          <div className="relative min-h-[360px]">
            <Image src="/images/NikiOnHorseback.jpg" alt="Niki Z. riding a horse on the beach" fill className="object-cover" />
          </div>
          <div className="bg-white p-8">
            <h2 className="text-xl font-bold text-ink/80">Contact Xtend Yourself</h2>
            <p className="mt-1 text-sm font-semibold tracking-wide text-teal-dark uppercase">
              By Appointment Only
            </p>
            <p className="mt-2 text-sm text-ink/80">
              A private studio with just one client on the property at a time.
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="-m-1 mb-5 inline-block p-1 text-sm text-ink/80 hover:text-teal-dark"
            >
              {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
            </a>
            <ContactForm />
          </div>
        </div>
      </PatternDivider>

      <Testimonials />
    </>
  );
}
