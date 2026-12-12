import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { completePageMetadata } from "@/lib/seoMetadata";

export const metadata: Metadata = completePageMetadata({
  title: "Careers at FixWheel | Help Keep India Moving",
  description: "Explore careers at FixWheel across field operations, customer experience, growth, partnerships, product, and technology in Delhi NCR.",
  alternates: {
    canonical: "https://www.fixwheel.app/careers",
  },
  openGraph: {
    title: "Careers at FixWheel | Help Keep India Moving",
    description: "Bring mechanical expertise and modern technology together with FixWheel. Discover where you could contribute and introduce yourself to our team.",
    url: "https://www.fixwheel.app/careers",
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

const teams = [
  {
    name: "Field operations",
    description: "Help mechanics, customers, and service teams coordinate dependable doorstep work across the cities we serve.",
  },
  {
    name: "Customer experience",
    description: "Guide customers from their first question through booking, service updates, and thoughtful after-service support.",
  },
  {
    name: "Growth and partnerships",
    description: "Build trusted relationships with mechanics, garages, mobility businesses, and the communities around them.",
  },
  {
    name: "Product and technology",
    description: "Create the tools that make booking, dispatch, communication, service delivery, and accountability simpler.",
  },
];

const workingPrinciples = [
  ["Own the outcome", "Follow the work through, communicate clearly, and solve for the person depending on it."],
  ["Respect the craft", "Value practical knowledge, skilled workmanship, and the people who keep machines running."],
  ["Make complexity useful", "Turn complicated service operations into experiences customers and teams can understand."],
  ["Learn from the road", "Stay close to real service situations and let evidence shape the next improvement."],
];

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <section className="relative overflow-hidden bg-[#0d1117] text-white">
        <div className="absolute inset-y-0 right-0 hidden w-[42%] border-l border-white/10 lg:block" aria-hidden="true">
          <div className="absolute bottom-0 left-0 h-[72%] w-px bg-accent" />
          <div className="absolute left-0 top-[28%] h-px w-full bg-white/10" />
          <div className="absolute left-[42%] top-[28%] h-[72%] w-px bg-white/10" />
        </div>

        <div className="relative mx-auto grid min-h-[690px] max-w-7xl items-end gap-12 px-4 pb-16 pt-28 sm:px-6 md:pb-20 md:pt-36 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-[clamp(3.5rem,8vw,7rem)] font-black leading-[0.86] tracking-[-0.04em]">
              Build what keeps the world moving.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Join the people bringing mechanical expertise and modern technology together to make repair and maintenance easier to reach and easier to trust.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="mailto:support@fixwheel.app?subject=Careers%20at%20FixWheel"
                className="inline-flex min-h-12 items-center gap-3 bg-accent px-6 py-3 font-black text-slate-950 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Introduce yourself <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#where-you-could-contribute"
                className="inline-flex min-h-12 items-center border border-white/30 px-6 py-3 font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore the work
              </a>
            </div>
          </div>

          <p className="max-w-md border-t border-white/20 pt-6 text-base leading-7 text-slate-300 lg:mb-2">
            FixWheel began with the values of a family-run garage: honest service, skilled workmanship, and customer trust. Our work now carries those values into a growing technology-driven service ecosystem.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#f5f6f8] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20 lg:px-8">
          <h2 className="max-w-lg text-4xl font-black leading-[0.95] tracking-[-0.035em] md:text-6xl">Work close to the problem.</h2>
          <div className="max-w-3xl space-y-6 text-lg leading-8 text-slate-600">
            <p>Repair and maintenance are real-world services. A strong idea matters only when it helps a rider, supports a mechanic, or makes a difficult operational moment clearer.</p>
            <p>That means listening carefully, learning from the people doing the work, and building systems that hold up outside a presentation. Whether your craft is mechanical, operational, commercial, or technical, the standard is the same: make the experience more dependable.</p>
          </div>
        </div>
      </section>

      <section id="where-you-could-contribute" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-slate-300 pb-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <h2 className="text-4xl font-black tracking-[-0.035em] md:text-6xl">Where you could contribute</h2>
            <p className="max-w-2xl text-base leading-7 text-slate-600 md:justify-self-end md:text-lg">We build across the full service journey. These are the disciplines we want to hear from, even when a specific opening is not published.</p>
          </div>

          <div className="divide-y divide-slate-300">
            {teams.map((team, index) => (
              <article key={team.name} className="grid gap-4 py-8 md:grid-cols-[8rem_0.8fr_1.2fr] md:items-start md:gap-8 md:py-10">
                <span className="text-sm font-bold tabular-nums text-accent">0{index + 1}</span>
                <h3 className="text-2xl font-black tracking-[-0.025em] md:text-3xl">{team.name}</h3>
                <p className="max-w-2xl text-base leading-7 text-slate-600 md:text-lg">{team.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#151b24] py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <h2 className="text-4xl font-black tracking-[-0.035em] md:text-5xl">How we approach the work</h2>
              <p className="mt-6 max-w-md text-base leading-7 text-slate-300">The garage taught us that trust is built job by job. These principles carry that lesson into every team.</p>
            </div>
            <div className="divide-y divide-white/15 border-y border-white/15">
              {workingPrinciples.map(([title, description]) => (
                <div key={title} className="grid gap-3 py-7 md:grid-cols-[0.7fr_1.3fr] md:gap-8">
                  <h3 className="text-xl font-black text-white">{title}</h3>
                  <p className="leading-7 text-slate-300">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-accent py-16 text-slate-950 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:px-8">
          <div>
            <h2 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.035em] md:text-6xl">Your role may not be listed yet. Your work can still belong here.</h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-900">Send us a short introduction, the kind of work you do, and a CV or portfolio link. We will review it when a relevant opportunity is available.</p>
          </div>
          <div className="lg:justify-self-end">
            <a
              href="mailto:support@fixwheel.app?subject=Careers%20at%20FixWheel"
              className="inline-flex min-h-14 items-center gap-3 bg-white px-7 py-4 font-black text-slate-950 transition-colors hover:bg-[#151b24] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-950"
            >
              <Mail className="h-5 w-5" /> Email your introduction
            </a>
            <p className="mt-4 text-sm font-semibold text-slate-900">support@fixwheel.app</p>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-black tracking-[-0.025em]">Are you a mechanic or garage owner?</h2>
            <p className="mt-2 text-slate-600">The FixWheel service network has a dedicated partner path.</p>
          </div>
          <Link href="/partner" className="inline-flex items-center gap-2 font-black text-accent underline decoration-2 underline-offset-8 hover:text-slate-950">
            Become a service partner <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
