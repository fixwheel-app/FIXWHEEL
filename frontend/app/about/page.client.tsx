"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Compass, Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { DEFAULT_PUBLIC_STATS, getPublicStatsForCity, PublicStatRecord } from "@/lib/publicStats";
import { GooglePlayIcon } from "@/components/GooglePlayIcon";

const whyDifferent = [
  { num: "01", title: "Pay after service", desc: "Check the finished work, then pay. Nothing upfront." },
  { num: "02", title: "Price approved first", desc: "You agree the price before any repair begins." },
  { num: "03", title: "Verified mechanics", desc: "Identity, background and skills checks before anyone joins." },
  { num: "04", title: "Arrival in 45 minutes", desc: "The nearest mechanic is dispatched to you, aiming for 45 minutes." },
  { num: "05", title: "15-day service warranty", desc: "Every service is backed by a 15-day warranty." },
  { num: "06", title: "Genuine parts", desc: "Tools and genuine parts on board, for most repairs in one visit." },
];

const bookingSteps = [
  { title: "Book", desc: "Pick your vehicle, service, location and time, on the website, app or WhatsApp." },
  { title: "Mechanic assigned", desc: "We confirm and assign a verified mechanic near you." },
  { title: "Doorstep service", desc: "They inspect your vehicle and complete the work you approved." },
  { title: "Review and pay", desc: "Check the work, take a test ride, then pay." },
];

const services = [
  ["Running repair", "from ₹399"],
  ["Puncture repair", "from ₹399"],
  ["Jump start", "from ₹399"],
  ["Roadside assistance", "from ₹399"],
  ["Pick and drop", "from ₹199"],
  ["Electric scooter service", "from ₹799"],
];

const cities = [
  ["Delhi", "/delhi"], ["Gurugram", "/gurgaon"], ["Noida", "/noida"],
  ["Ghaziabad", "/ghaziabad"], ["Faridabad", "/faridabad"],
];

const team = [
  { initials: "ZK", name: "Zakir Khan", role: "CEO", desc: "Leads FixWheel and its mission to connect mechanical expertise with modern technology.", linkedin: "https://www.linkedin.com/in/zakir-khan-97964a245/" },
  { initials: "MB", name: "Md Bilal", role: "Lead marketing", desc: "Around six years in marketing, and also markets XUV Garage.", linkedin: "https://www.linkedin.com/in/md-bilal31/" },
  { initials: "AR", name: "Arzoo", role: "Lead sales", desc: "Previously with Ride n Repair." },
  { initials: "KR", name: "Krishna", role: "Web developer", desc: "Builds this website." },
  { initials: "JA", name: "Jauhar", role: "App developer", desc: "Builds the FixWheel app." },
];

const sectionHeading = "text-3xl md:text-5xl font-black uppercase tracking-tight text-black";

export default function AboutClient() {
  const [stats, setStats] = useState<PublicStatRecord>(DEFAULT_PUBLIC_STATS.global);

  useEffect(() => {
    getPublicStatsForCity("global").then(setStats);
  }, []);

  return (
    <main className="min-h-screen bg-white text-black">
      <section className="relative overflow-hidden bg-gray-50 pb-20 pt-20 md:pb-28 md:pt-32">
        <div className="absolute right-0 top-0 h-96 w-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-accent">
              <Compass className="h-3.5 w-3.5" /> About FixWheel
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 text-4xl font-black uppercase leading-none tracking-tighter text-black sm:text-5xl md:text-7xl">
              We bring the <span className="text-accent">garage</span> to you
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mx-auto max-w-3xl text-base font-medium leading-relaxed text-gray-600 md:text-xl">
              FixWheel sends verified mechanics to your home, office or roadside across Delhi NCR. We fix bikes, scooties and electric scooters on the spot, with the price approved before work starts and payment only after the job is done.
            </motion.p>
          </div>
        </div>
      </section>

      <section id="why-fixwheel" className="border-y border-gray-200/60 bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Why FixWheel</span>
            <h2 className={`${sectionHeading} mt-2`}>What makes FixWheel different</h2>
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
            {whyDifferent.map((item) => (
              <article key={item.num} className="group rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-sm transition hover:-translate-y-1 hover:border-accent/20 hover:bg-white hover:shadow-xl md:p-8">
                <span className="mb-4 block font-mono text-3xl font-black text-accent/25 transition-colors group-hover:text-accent">{item.num}</span>
                <h3 className="mb-2 text-lg font-black uppercase tracking-tight text-black">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="our-story" className="overflow-hidden bg-[#f5f6f8]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="grid border-y border-slate-300 lg:grid-cols-[0.72fr_1.28fr]">
            <header className="flex flex-col justify-between border-b border-slate-300 py-10 lg:min-h-[620px] lg:border-b-0 lg:border-r lg:py-14 lg:pr-12">
              <div>
                <p className="text-sm font-bold text-accent">Where it began</p>
                <h2 className="mt-4 max-w-md text-5xl font-black leading-[0.9] tracking-[-0.035em] text-slate-950 sm:text-6xl md:text-7xl">
                  Our story
                </h2>
              </div>
              <div className="mt-16 lg:mt-0">
                <strong className="block text-[clamp(5.5rem,13vw,10rem)] font-black leading-[0.72] tracking-[-0.04em] text-accent">1998</strong>
                <p className="mt-6 max-w-xs text-lg font-bold leading-snug text-slate-900">A family-run garage built on honest service, skilled workmanship, and customer trust.</p>
              </div>
            </header>

            <div className="py-10 lg:py-14 lg:pl-14">
              <div className="max-w-3xl space-y-6 text-base leading-8 text-slate-600 md:text-lg">
                <p>Our journey began in 1998 with a family-run garage built on three fundamental values: honest service, skilled workmanship, and customer trust. What started as a small local workshop laid the foundation for decades of hands-on experience in the automobile service industry.</p>
                <p>Over the years, we witnessed the challenges customers faced — unexpected breakdowns, long waiting hours, inconvenient garage visits, and uncertain repair costs. We believed that the traditional repair and maintenance industry needed to evolve.</p>
                <p>That&apos;s what inspired the creation of FixWheel — combining decades of mechanical expertise with modern technology to make professional repair and maintenance services more accessible, reliable, transparent, and convenient.</p>
                <p className="text-xl font-black leading-snug text-slate-950 md:text-2xl">Our journey starts with two-wheelers, but our ambition goes far beyond them.</p>
              </div>

              <div className="mt-14 border-t border-slate-300 pt-10">
                <h3 className="text-3xl font-black tracking-[-0.03em] text-slate-950 md:text-4xl">Our mission</h3>
                <div className="mt-6 max-w-3xl space-y-5 text-base leading-8 text-slate-600 md:text-lg">
                  <p>To revolutionize the repair and maintenance industry by building a technology-driven service ecosystem that connects customers with skilled professionals, wherever and whenever they need assistance.</p>
                  <p>We aim to simplify the servicing experience, empower local mechanics, promote transparent pricing, and establish higher standards of service quality across the automotive and emerging mobility industries.</p>
                  <p>From two-wheelers and four-wheelers to commercial vehicles, electric vehicles, automated machines, and robotics, our mission is to make expert repair and maintenance accessible to everyone.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid border-b border-slate-300 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="border-b border-slate-300 py-10 lg:border-b-0 lg:border-r lg:py-14 lg:pr-12">
              <h3 className="text-4xl font-black tracking-[-0.035em] text-slate-950 md:text-5xl">Our vision</h3>
            </div>
            <div className="py-10 lg:py-14 lg:pl-14">
              <div className="max-w-3xl space-y-6 text-base leading-8 text-slate-600 md:text-lg">
                <p>To become a globally trusted and comprehensive repair and maintenance platform that serves the entire mobility and mechanical ecosystem.</p>
                <p>We envision a future where every vehicle, every wheel, and every machine — from conventional automobiles to autonomous vehicles and advanced robotics — has access to seamless, intelligent, and reliable service solutions.</p>
                <p>As technology evolves, FixWheel will evolve with it, bridging the gap between traditional mechanical expertise and the future of mobility, automation, and robotics.</p>
              </div>
            </div>
          </div>

          <div className="bg-[#151b24] px-6 py-10 text-white md:px-10 md:py-14 lg:flex lg:items-end lg:justify-between lg:gap-12">
            <p className="max-w-4xl text-2xl font-black leading-tight tracking-[-0.025em] md:text-4xl">Our ambition is not limited to repairing vehicles. It is to keep an entire world of movement and technology running.</p>
            <p className="mt-8 shrink-0 text-lg font-black text-accent lg:mt-0">FixWheel — We Keep You Moving.</p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4"><div className="mx-auto max-w-6xl">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">Four simple steps</span>
          <h2 className={`${sectionHeading} mt-2`}>How it works</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((step, index) => (
              <article key={step.title} className="border-t-4 border-accent bg-gray-50 p-6">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">Step {index + 1}</span>
                <h3 className="mt-5 text-xl font-black uppercase tracking-tight text-black">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{step.desc}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-black uppercase tracking-wider text-white transition hover:bg-black">Book now <ArrowRight className="h-4 w-4" /></Link>
            <a href="https://play.google.com/store/apps/details?id=com.fixwheel.customer&hl=en_IN" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-black uppercase tracking-wider text-black transition hover:border-accent hover:text-accent"><GooglePlayIcon className="h-5 w-5" />10% OFF</a>
          </div>
        </div></div>
      </section>

      <section id="services" className="border-y border-gray-200/60 bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4"><div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Doorstep support</span>
            <h2 className={`${sectionHeading} mt-2`}>What we service</h2>
            <p className="mt-6 text-base leading-relaxed text-gray-600 md:text-lg">Bikes, scooties and electric scooters, from everyday commuters to sports, cruiser and premium motorcycles. We work on Royal Enfield, Honda, Yamaha, Suzuki, KTM, Bajaj, TVS, Hero and more.</p>
            <p className="mt-5 text-sm leading-relaxed text-gray-500">Everyday repairs start from ₹399, and pick and drop from ₹199. Starting rates are for bikes up to 249cc; your final price depends on the vehicle and work, and is always confirmed first. The app gets you 10% off.</p>
            <div className="mt-6 flex gap-6 text-sm font-black uppercase tracking-wider">
              <Link href="/services" className="border-b-2 border-accent pb-1 hover:text-accent">All services</Link>
              <Link href="/pricing" className="border-b-2 border-accent pb-1 hover:text-accent">Pricing</Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-6 shadow-sm md:px-8">
            {services.map(([name, price]) => (
              <div key={name} className="flex items-center justify-between gap-4 border-b border-gray-100 py-5 last:border-0">
                <span className="flex items-center gap-3 font-bold text-black"><CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />{name}</span>
                <span className="whitespace-nowrap font-mono text-sm font-black text-accent">{price}</span>
              </div>
            ))}
          </div>
        </div></div>
      </section>

      <section id="today" className="relative overflow-hidden bg-[#151b24] py-16 text-white md:py-24">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" />
        <div className="container relative z-10 mx-auto px-4"><div className="mx-auto max-w-6xl">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">Where we stand</span>
          <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-white md:text-5xl">FixWheel today</h2>
          <div className="mt-10 grid grid-cols-2 gap-6 border-b border-white/10 pb-10 lg:grid-cols-4">
            {[[`${stats.bikes_serviced}+`, "Vehicles serviced"], [`${stats.total_partners}+`, "Verified mechanics"], [`${stats.average_rating}★`, "Customer rating"], ["5", "Cities covered"]].map(([value, label]) => (
              <div key={label} className="border-t-2 border-accent pt-4">
                <strong className="block font-mono text-3xl font-black text-white md:text-5xl">{value}</strong>
                <span className="mt-2 block text-xs font-bold uppercase tracking-widest text-text-secondary">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-4xl text-sm leading-relaxed text-text-secondary md:text-base">
            We serve{" "}{cities.map(([name, href], index) => <span key={name}><Link href={href} className="font-bold text-white underline decoration-accent decoration-2 underline-offset-4 transition hover:text-accent">{name}</Link>{index < cities.length - 1 ? ", " : " "}</span>)}and are adding more localities and electric scooter servicing.
          </p>
        </div></div>
      </section>

      <section id="team" className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4"><div className="mx-auto max-w-6xl">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">The people behind the service</span>
          <h2 className={`${sectionHeading} mt-2`}>The team</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((person, index) => (
              <article key={person.name} className={`rounded-2xl bg-white p-6 shadow-sm ${index < 2 ? "border-2 border-[#151b24]" : "border border-gray-200"}`}>
                <div className="grid h-12 w-12 place-items-center rounded-full bg-accent font-mono text-sm font-black text-white">{person.initials}</div>
                <h3 className="mt-5 text-lg font-black uppercase tracking-tight text-black">{person.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-accent">{person.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">{person.desc}</p>
                {person.linkedin && <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block border-b-2 border-accent text-xs font-black uppercase tracking-wider text-black hover:text-accent">LinkedIn</a>}
              </article>
            ))}
          </div>
        </div></div>
      </section>

      <section id="contact" className="bg-[#151b24] py-16 text-white md:py-24">
        <div className="container mx-auto px-4"><div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Contact us</span>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-white md:text-5xl">Talk to the FixWheel team</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">Questions, suggestions, or a story about your last breakdown? We read every message.</p>
            <p className="mt-5 text-sm text-text-secondary">Are you a mechanic or garage owner? <Link href="/partner" className="font-bold text-accent underline underline-offset-4">Join our network</Link>, free of joining fees.</p>
          </div>
          <div className="grid gap-3">
            <a href="https://wa.me/918745945682?text=Hi!%20I%20want%20to%20book%20a%20bike%20service%20with%20FixWheel." target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-4 transition hover:border-accent hover:bg-white/10">
              <MessageCircle className="h-6 w-6 shrink-0 text-accent" /><span><strong className="block text-sm font-black uppercase tracking-wider text-white">WhatsApp</strong><small className="text-text-secondary">Get an estimate and book</small></span><ArrowRight className="ml-auto h-4 w-4 text-accent transition group-hover:translate-x-1" />
            </a>
            <a href="tel:+918745945682" className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-4 transition hover:border-accent hover:bg-white/10">
              <Phone className="h-6 w-6 shrink-0 text-accent" /><span><strong className="block text-sm font-black uppercase tracking-wider text-white">+91 87459 45682</strong><small className="text-text-secondary">Daily, 8 AM to 10 PM</small></span><ArrowRight className="ml-auto h-4 w-4 text-accent transition group-hover:translate-x-1" />
            </a>
            <a href="mailto:support@fixwheel.app" className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-4 transition hover:border-accent hover:bg-white/10">
              <Mail className="h-6 w-6 shrink-0 text-accent" /><span><strong className="block text-sm font-black uppercase tracking-wider text-white">support@fixwheel.app</strong><small className="text-text-secondary">We reply within 2 hours</small></span><ArrowRight className="ml-auto h-4 w-4 text-accent transition group-hover:translate-x-1" />
            </a>
          </div>
        </div></div>
      </section>
    </main>
  );
}
