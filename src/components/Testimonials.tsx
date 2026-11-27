import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Her professional approach and attention to detail hooked me forever!",
    name: "Danielle Gilmore",
  },
  {
    quote: "Never have I had so much hair envy going on as when Niki did my hair",
    name: "Hannah Folconer",
  },
  {
    quote: "I came out of the salon with amazing bouncy sexy curls and loved it!",
    name: "Karen Pereira",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="text-center">
            <div className="mb-4 flex justify-center gap-0.5">
              <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
              <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
              <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
              <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
              <Star width={20} height={20} fill="#facc15" stroke="#facc15" />
            </div>
            <blockquote className="text-ink/80">&quot;{t.quote}&quot;</blockquote>
            <figcaption className="mt-3 font-bold text-ink/70">{t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
