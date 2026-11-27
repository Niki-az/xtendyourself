export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-teal-dark pb-16 pt-14 text-center text-white">
      <div className="mx-auto max-w-3xl px-6">
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-orange uppercase">{eyebrow}</p>
        )}
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-4 text-white/85">{subtitle}</p>}
      </div>
    </section>
  );
}
