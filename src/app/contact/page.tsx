import type { Metadata } from "next";
import Image from "next/image";
import PatternDivider from "@/components/PatternDivider";
import ContactForm from "@/components/ContactForm";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Contact xTend Yourself Hair Salon | Hair Salon Appointments in Cave Creek AZ",
};

export default function ContactPage() {
  return (
    <>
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
            <p className="mt-1 mb-5 text-sm font-semibold tracking-wide text-teal-dark uppercase">
              By Appointment Only
            </p>
            <ContactForm />
          </div>
        </div>
      </PatternDivider>

      <Testimonials />
    </>
  );
}
