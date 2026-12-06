"use client";

import LocalityPageTemplate from "@/components/LocalityPageTemplate";
import { LOCALITY_DB } from "./localityData";

interface LocalityClientProps {
  slug: string;
}

export default function GurgaonLocalityClientPage({ slug }: LocalityClientProps) {
  return (
    <LocalityPageTemplate
      slug={slug}
      citySlug="gurgaon"
      cityName="Gurgaon"
      localityDb={LOCALITY_DB}
    />
  );
}
