"use client";

import LocalityPageTemplate from "@/components/LocalityPageTemplate";
import { LOCALITY_DB } from "./localityData";

interface LocalityClientProps {
  slug: string;
}

export default function FaridabadLocalityClientPage({ slug }: LocalityClientProps) {
  return (
    <LocalityPageTemplate
      slug={slug}
      citySlug="faridabad"
      cityName="Faridabad"
      localityDb={LOCALITY_DB}
    />
  );
}
