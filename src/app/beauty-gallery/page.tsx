import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PhotoGallery from "@/components/PhotoGallery";

export const metadata: Metadata = {
  title: "Beauty Gallery Cave Creek AZ Hair Salon | Affordable Hair Extensions Phoenix",
};

function imgs(names: string[], alt: string) {
  return names.map((n) => ({ src: `/images/AVCalla-${n}-400x516.jpg`, alt }));
}

const sections = [
  {
    heading: "Xtend Yourself Hair Salon is Unique – Just Like You!",
    photos: imgs(
      ["Mariah-5", "Mariah-4", "Mariah-3", "Mariah-2-1", "Mariah-1", "Brittany-3", "Brittany-2", "Brittany-1"],
      "Xtend Yourself client hair style"
    ),
  },
  {
    heading: "Get Pampered at Xtend Yourself Hair Salon",
    photos: imgs(
      ["Liz-5", "Liz-4", "Liz-3", "Liz-2", "Liz-1", "Lisa-9", "Lisa-8", "Lisa-7", "Lisa-6", "Lisa-5", "Lisa-3"],
      "Xtend Yourself client hair style"
    ),
  },
  {
    heading: "Have Fun at Xtend Yourself Hair Salon",
    photos: imgs(
      [
        "Jenn-6",
        "Jenn-5",
        "Jenn-4",
        "Jenn-3",
        "Jenn-2",
        "Jenn-1",
        "Crystal-6",
        "Crystal-5",
        "Crystal-4",
        "Crystal-3",
        "Crystal-2",
        "Crystal-1",
        "Ashley-7",
        "Ashley-5-1",
        "Ashley-4",
        "Ashley-3",
        "Ashley-2",
        "Ashley-1",
        "Amber-9",
        "Amber-8",
        "Amber-7",
        "Amber-6",
        "Amber-5",
        "Amber-4",
      ],
      "Xtend Yourself client hair style"
    ),
  },
];

export default function BeautyGalleryPage() {
  return (
    <>
      <PageHeader title="Beauty Gallery" />

      <div className="mx-auto max-w-6xl space-y-14 px-6 py-16">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-6 text-center text-2xl font-semibold text-teal-dark">{section.heading}</h2>
            <PhotoGallery images={section.photos} />
          </section>
        ))}
      </div>
    </>
  );
}
