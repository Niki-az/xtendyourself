import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PriceTable from "@/components/PriceTable";
import PhotoGallery from "@/components/PhotoGallery";

const galleryImages = [
  { src: "/images/AVCalla-Liz-2-400x516.jpg", alt: "XYS luxury hair extensions result" },
  { src: "/images/AVCalla-Lisa-9-400x516.jpg", alt: "XYS luxury hair extensions result" },
  { src: "/images/AVCalla-Mariah-1-400x516.jpg", alt: "XYS luxury hair extensions result" },
  { src: "/images/AVCalla-Ashley-3-400x516.jpg", alt: "XYS luxury hair extensions result" },
];

export const metadata: Metadata = {
  title: "Salon Packages xTend Yourself Salon Cave Creek AZ | LGBTQ Friendly Salon",
};

export default function SalonPackagesPage() {
  return (
    <>
      <PageHeader
        title="Salon Packages"
        subtitle="An at-a-glance view of the variety of packages we offer. Please visit the individual service pages for more detail."
      />

      <section className="mx-auto max-w-4xl space-y-12 px-6 py-16">
        <div>
          <h2 className="mb-4 text-xl font-semibold text-teal-dark">Hair Cut &amp; Color</h2>
          <PriceTable
            rows={[
              { service: "Color | Highlight | Toner | Haircut", price: "$400" },
              { service: "Highlight | Toner | Haircut", price: "$300" },
              { service: "Blanket Color | Haircut", price: "$150" },
              { service: "Double Process or Unicorn Color or Color Correction w/ Haircut", price: "Starting at $400" },
            ]}
          />
        </div>

        <div>
          <h2 className="mb-4 text-xl font-semibold text-teal-dark">XYS Luxury Hair Extensions</h2>
          <PriceTable
            rows={[
              { service: "GOLD Package | 20″ length", price: "Prices vary" },
              { service: "DIAMOND Package | 18″ length", price: "Prices vary" },
              { service: "DIAMOND Package | 20″ length", price: "Prices vary" },
              { service: "PLATINUM Package | 18″ length", price: "Prices vary" },
              { service: "PLATINUM Package | 20″ length", price: "Prices vary" },
            ]}
          />
        </div>

        <div>
          <h2 className="mb-4 text-xl font-semibold text-teal-dark">Mesh Row Hair Extensions</h2>
          <PriceTable
            rows={[
              { service: "DIAMOND Package | 18″ length", price: "$1,100" },
              { service: "PLATINUM Package | 18″ length", price: "$1,220" },
            ]}
          />
        </div>

        <PhotoGallery images={galleryImages} />
      </section>
    </>
  );
}
