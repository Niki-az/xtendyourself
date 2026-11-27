import SplitBanner from "@/components/SplitBanner";
import PhotoGallery from "@/components/PhotoGallery";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";
import { CITY } from "@/lib/nav";

export const metadata = buildMetadata({
  title: `XYS Luxury Hair Extension Prices | ${CITY}, AZ | xTend Yourself`,
  description:
    "Gold, Diamond, and Platinum XYS luxury hair extension packages — what's included, how long they last, and what each tier offers.",
  path: "/salon-services/hair-extension-prices",
  image: "/images/Ashley-4-Cropped.jpg",
});

const schema = serviceSchema({
  name: "XYS Luxury Hair Extensions",
  description: "Gold, Diamond, and Platinum luxury human hair extension packages with full installation and maintenance.",
  path: "/salon-services/hair-extension-prices",
});

const packages = [
  {
    name: "GOLD Package",
    detail: "(You save $320 with pre-pay)",
    sub: "(Priced at consultation)",
    intro:
      "If you want to achieve that long hair quickly, but do not have a big beauty budget, then these extensions could be for you. While fabulous, they do have their limitations.",
    notes:
      "Economy hair extensions are not reusable for multiple applications. Although rare, there is the potential for a slight change in quality after a couple of washes. Only available in a straight style. Offers minimal blended color options. Hair cannot be returned once installed.",
  },
  {
    name: "DIAMOND Package",
    detail: "(You save $320 with pre-pay)",
    sub: "18″ length – (Priced at consultation)\n20″ length – (Priced at consultation)",
    intro: "These extensions offer a bit more flexibility.",
    notes:
      "They are a lighter texture, so they tend to blend easily with finer hair types. These extensions can usually be reused for up to 2 additional installations. This means you don't have to order new hair every 3 months. Please note, the length of time you can reuse your conventional hair extensions will vary depending on how carefully you maintain your hair and follow the instructions provided. **Certain installation methods will prevent you from being able to reuse the hair. Speak to Niki about what method is best for you. Available in straight to light wavy styles. Offers additional custom blended color options. Hair cannot be returned once installed.",
  },
  {
    name: "PLATINUM Package",
    detail: "(You save $320 with pre-pay)",
    sub: "18″ length – (Priced at consultation)\n20″ length – (Priced at consultation)",
    intro: "These are the crème de la crème of hair extensions and they are worth every penny.",
    notes:
      "Hair is typically sourced naturally lighter so fewer chemical processes have been used to color the hair, leaving stronger, silkier, shinier hair. These extensions can usually be reused for up to 4 additional installations, sometimes more. With proper care, you may be able to use your hair extensions for 9 to 12 months. **Certain installation methods will prevent you from being able to reuse the hair. Available in straight, light wavy and full wavy styles. Most extensive selection of custom blended colors available. Manufacturer may offer some level of additional guarantee after hair has been installed. *Subject to manufacturer policies.",
  },
];

const includes = [
  "Up to 6 wefts of XYS Hair Extensions (20″ only)",
  "Up to 3 rows installed",
  "Hair detox service",
  "Blanket color & highlights & a haircut of natural hair",
  "Custom color of wefts",
  "Post-installation cut of new hair extensions",
  "2 up-lift services (at 4 weeks and at 8 weeks)",
  "2 blanket color services and extension color refresh (at 4 weeks and at 8 weeks)",
  "2 blowouts (at 4 weeks and at 8 weeks)",
  "Removal of extensions",
];

const galleryImages = [
  { src: "/images/AVCalla-Liz-2-400x516.jpg", alt: "XYS luxury hair extension result, side profile" },
  { src: "/images/AVCalla-Lisa-9-400x516.jpg", alt: "XYS luxury hair extension result, long wavy style" },
  { src: "/images/AVCalla-Mariah-1-400x516.jpg", alt: "XYS luxury hair extension result, blended color" },
  { src: "/images/AVCalla-Ashley-3-400x516.jpg", alt: "XYS luxury hair extension result, full-length style" },
];

export default function HairExtensionPricesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Salon Services", path: "/salon-services" },
          { name: "Hair Extension Prices", path: "/salon-services/hair-extension-prices" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SplitBanner image="/images/Ashley-4-Cropped.jpg" alt="XYS luxury hair extensions" bgColor="#d3006d" imagePosition="top" priority>
        <h1 className="text-3xl font-bold sm:text-4xl">XYS Luxury Hair Extensions</h1>
        <p className="mt-5 text-white/95">
          Xtend Yourself Hair Salon in Cave Creek, AZ offers XYS luxury human hair extensions with options to
          fit every budget. You can have the long, full and beautiful hair of your dreams. A typical
          installation lasts 2-3 months depending on how you care for your new hair. We will provide you with
          detailed maintenance instructions on how to maintain your new luscious locks.
        </p>
        <p className="mt-4 text-white/95">
          All installations include trim of your natural hair and cutting and blending of your new
          extensions. When you purchase the extension hair with your install, you will also receive a
          maintenance kit for your particular type of extensions &ndash; shampoo, conditioner, oil if needed,
          leave in conditioner, mask, gel, etc.
        </p>
      </SplitBanner>

      {packages.map((p, i) => (
        <section key={p.name} className={i % 2 === 0 ? "bg-zinc-100" : "bg-white"}>
          <div className="mx-auto max-w-4xl px-6 py-14 text-ink/80">
            <h2 className="text-2xl font-bold">
              {p.name} &ndash; {p.detail}
            </h2>
            {p.sub.split("\n").map((line) => (
              <p key={line} className="font-semibold text-ink/70">
                {line}
              </p>
            ))}

            <p className="mt-4">{p.intro}</p>

            <h3 className="mt-6 font-bold">Includes:</h3>
            <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
              {includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-sm text-ink/60">{p.notes}</p>
          </div>
        </section>
      ))}

      <section className="bg-white">
        <div className="mx-auto max-w-4xl space-y-3 px-6 pb-16 text-xs text-ink/50">
          <p>*Price for hair can vary depending upon quality, color, length and texture.</p>
          <p>
            **Disclaimer: Hair Extensions, Clip-in Hair and Track Hair Policy &ndash; All sales are final.
            Please be advised that prices quoted during consultation are subject to change during installation
            as some clients may need more hair when the application is complete. Xtend Yourself will let you
            know ahead of time if more hair is needed but does not take financial responsibility for clients
            that may need more hair. Each person is unique in thickness of hair and in size of head, but we do
            our absolute best to order what we believe is required.
          </p>

          <div className="pt-6">
            <PhotoGallery images={galleryImages} />
          </div>
        </div>
      </section>
    </>
  );
}
