"use client";

import LocalityPageTemplate from "@/components/LocalityPageTemplate";
import { LOCALITY_DB } from "./localityData";

interface LocalityClientProps {
  slug: string;
}

export default function NoidaLocalityClientPage({ slug }: LocalityClientProps) {
  return (
    <LocalityPageTemplate
      slug={slug}
      citySlug="noida"
      cityName="Noida"
      localityDb={LOCALITY_DB}
    />
  );
}
