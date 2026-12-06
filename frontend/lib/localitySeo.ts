import type { Metadata } from "next";
import { completePageMetadata } from "@/lib/seoMetadata";

export interface LocalitySeoData {
  name: string;
  eta: string;
}

interface LocalityMetadataInput {
  citySlug: string;
  cityName: string;
  localitySlug: string;
  data: LocalitySeoData;
}

export function generateLocalityMetadata({
  citySlug,
  cityName,
  localitySlug,
  data,
}: LocalityMetadataInput): Metadata {
  const title = `Bike Mechanic in ${data.name}, ${cityName} | Doorstep Repair`;
  const description = `Book a certified bike mechanic in ${data.name}, ${cityName}. Get doorstep bike and scooter servicing, brake repair, batteries and puncture support in ${data.eta}.`;
  const canonical = `https://www.fixwheel.app/${citySlug}/${localitySlug}`;

  return completePageMetadata({
    title,
    description,
    keywords: [
      `bike mechanic in ${data.name} ${cityName}`,
      `bike mechanic near me ${data.name}`,
      `doorstep bike repair ${data.name} ${cityName}`,
      `bike service at home ${data.name}`,
      `two wheeler mechanic ${data.name} ${cityName}`,
      `scooty repair at home ${data.name}`,
      `motorcycle repair ${data.name}`,
      `bike breakdown assistance ${data.name}`,
      `bike puncture repair ${data.name}`,
      `bike battery replacement ${data.name}`,
      `bike brake repair ${data.name}`,
      `engine oil change ${data.name}`,
      `doorstep scooter service ${data.name} ${cityName}`,
      `mobile bike mechanic ${cityName}`,
      `two wheeler service ${cityName}`,
    ],
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
    },
  });
}
