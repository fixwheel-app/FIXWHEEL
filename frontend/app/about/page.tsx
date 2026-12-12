import type { Metadata } from 'next';
import AboutClient from './page.client';
import { completePageMetadata } from '@/lib/seoMetadata';

export const metadata: Metadata = completePageMetadata({
  title: "About FixWheel | Our Story, Mission & Vision",
  description: "Discover how FixWheel grew from a family-run garage founded in 1998 into a technology-driven repair and maintenance platform serving Delhi NCR.",
  alternates: {
    canonical: "https://www.fixwheel.app/about",
  },
  openGraph: {
    title: "About FixWheel | Our Story, Mission & Vision",
    description: "Discover how FixWheel grew from a family-run garage founded in 1998 into a technology-driven repair and maintenance platform serving Delhi NCR.",
    url: "https://www.fixwheel.app/about",
    siteName: "FixWheel",
    type: "website",
    images: [
      {
        url: "https://www.fixwheel.app/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
});

export default function AboutPage() {
  return <AboutClient />;
}
