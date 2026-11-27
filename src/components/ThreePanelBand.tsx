import Link from "next/link";
import Image from "next/image";

type Panel = {
  title: string;
  description: string;
  image: string;
  color: string;
  blend: "hard-light" | "multiply";
  href: string;
};

const panels: Panel[] = [
  {
    title: "XYS Luxury Hair Extension Packages",
    description: "An array of hair extension options to suit every need.",
    image: "/images/AVCalla-Amber-10.jpg",
    color: "#d3006d",
    blend: "hard-light",
    href: "/salon-packages",
  },
  {
    title: "Hair Color & Hair Cut Services",
    description:
      "Highlights, lowlights, color correction and even Unicorn hair color. Women's cuts, men's cuts and specialty curly hair cuts.",
    image: "/images/AVCalla-Crystal-6.jpg",
    color: "#ff8000",
    blend: "multiply",
    href: "/salon-services/hair-color-services",
  },
  {
    title: "Hair Restore System",
    description: "Great for after chemotherapy or illness related hair loss.",
    image: "/images/AVCalla-Lisa-6.jpg",
    color: "#009385",
    blend: "multiply",
    href: "/salon-services/hair-restore-system",
  },
];

export default function ThreePanelBand() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3">
      {panels.map((panel) => (
        <Link
          key={panel.title}
          href={panel.href}
          className="group relative flex h-[320px] flex-col justify-end overflow-hidden p-8 text-white"
        >
          <div
            className="absolute inset-0 scale-100 transition-transform duration-500 ease-out group-hover:scale-110"
            style={{ backgroundColor: panel.color }}
          >
            <Image
              src={panel.image}
              alt={panel.title}
              fill
              loading="lazy"
              className="object-cover"
              style={{ mixBlendMode: panel.blend }}
            />
          </div>
          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />

          <div className="relative z-10">
            <h3 className="text-lg font-bold">
              {panel.title}
              <span className="mt-2 block h-0.5 w-10 bg-white transition-all duration-500 group-hover:w-20" />
            </h3>
            <p className="mt-3 text-sm font-bold text-white/95">{panel.description}</p>
          </div>
        </Link>
      ))}
    </section>
  );
}
