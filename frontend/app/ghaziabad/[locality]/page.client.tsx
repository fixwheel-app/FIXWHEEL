"use client";

import LocalityPageTemplate from "@/components/LocalityPageTemplate";
import { LOCALITY_DB } from "./localityData";

interface LocalityClientProps {
  slug: string;
}

export default function GhaziabadLocalityClientPage({ slug }: LocalityClientProps) {
  return (
    <LocalityPageTemplate
      slug={slug}
      citySlug="ghaziabad"
      cityName="Ghaziabad"
      localityDb={LOCALITY_DB}
    />
  );
}
