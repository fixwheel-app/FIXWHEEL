"use client";

import LocalityPageTemplate from "@/components/LocalityPageTemplate";
import { LOCALITY_DB } from "./localityData";

interface LocalityClientProps {
  slug: string;
}

export default function DelhiLocalityClientPage({ slug }: LocalityClientProps) {
  return (
    <LocalityPageTemplate
      slug={slug}
      citySlug="delhi"
      cityName="Delhi"
      localityDb={LOCALITY_DB}
    />
  );
}
