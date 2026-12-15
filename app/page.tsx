
"use client";

import Image from "next/image";
import { useState } from "react";

const services = [
  {
    icon: "⌘",
    title: "Desktop & Laptop Support",
    description:
      "Day-to-day technical assistance, Windows administration, troubleshooting and employee support.",
  },
  {
    icon: "✉",
    title: "Microsoft 365 & Google Workspace",
    description:
      "Business email, user accounts, collaboration tools, configuration and troubleshooting.",
  },
  {
    icon: "⌁",
    title: "Network & Firewall Management",
    description:
      "Office networks, Wi-Fi, firewall administration and reliable business connectivity.",
  },
  {
    icon: "▣",
    title: "Server Management & Backup",
    description:
      "Server administration, maintenance, backup monitoring and business data protection.",
  },
  {
    icon: "☁",
    title: "Azure Cloud & Disaster Recovery",
    description:
      "Azure infrastructure support, cloud operations and disaster recovery solutions.",
  },
  {
    icon: "◈",
    title: "Endpoint Security & IT Assets",
    description:
      "Endpoint protection, antivirus, software management and IT asset tracking.",
  },
];

const industries = [
  "General Contracting",
  "Manpower Supply",
  "Equipment Rental",
  "Facility Management",
  "Industrial Services",
  "Trading Companies",
];

const navLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Why MMTech", "/why-mmtech"],
  ["Contact", "/contact"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#" aria-label="MMTech home">
            <Image
              src="/mmtech-logo.svg"
              alt="MMTech - A Unit of Muriyala Group"
              width={270}
              height={55}
              priority
              className="h-auto w-[190px] md:w-[250px]"
            />
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm font-semibold text-slate-600 transition hover:text-blue-700"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-full bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 sm:inline-flex"
            >
              Get in Touch <span className="ml-2">→</span>
            </a>

            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xl text-slate-800 lg:hidden"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-100 bg-white px-6 py-4 lg:hidden">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-slate-100 py-3 font-semibold text-slate-700 hover:text-blue-700"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-block rounded-full bg-blue-700 px-6 py-3 font-bold text-white"
            >
              Get in Touch →
            </a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2">
          <div className="relative z-10">
            <div className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-extrabold tracking-wider text-blue-700">
              MANAGED IT SERVICES · GCC
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Your Business.
              <span className="mt-2 block text-blue-700">
                Our IT Responsibility.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Reliable IT support and managed technology services that keep
              your business connected, secure and productive. Your outsourced
              IT support partner across the GCC.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-blue-700 px-7 py-4 font-bold text-white shadow-xl shadow-blue-700/20 transition hover:-translate-y-1 hover:bg-blue-800"
              >
                Request a Consultation →
              </a>
              <a
                href="#services"
                className="rounded-full border border-slate-300 bg-white px-7 py-4 font-bold text-slate-800 transition hover:border-blue-600 hover:text-blue-700"
              >
                Explore Our Services
              </a>
            </div>

            <p className="mt-7 text-sm font-medium text-slate-500">
              Remote and onsite IT support for small and medium-sized businesses.
            </p>
          </div>

          {/* TECHNOLOGY VISUAL */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-blue-200/50 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-sky-200/60 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-br from-slate-950 via-blue-950 to-blue-700 p-7 shadow-2xl shadow-blue-900/20 sm:p-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-blue-200">
                    YOUR IT PARTNER
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold text-white">
                    Technology.
                    <span className="block text-blue-300">Made Reliable.</span>
                  </h2>
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-3xl text-white">
                  ☁
                </div>
              </div>

              <div className="relative my-10 flex items-center justify-center">
                <div className="absolute h-56 w-56 rounded-full border border-blue-300/30" />
                <div className="absolute h-40 w-40 rounded-full border border-blue-300/40" />
                <div className="absolute h-28 w-28 rounded-full bg-blue-400/20 blur-xl" />
                <div className="relative flex h-32 w-32 items-center justify-center rounded-3xl border border-blue-300/50 bg-blue-400/20 text-6xl text-white shadow-2xl shadow-blue-400/30">
                  ☁
                </div>
                <span className="absolute left-4 top-2 rounded-xl border border-white/20 bg-white/10 p-3 text-2xl text-white">⌘</span>
                <span className="absolute right-4 top-2 rounded-xl border border-white/20 bg-white/10 p-3 text-2xl text-white">◇</span>
                <span className="absolute bottom-0 left-10 rounded-xl border border-white/20 bg-white/10 p-3 text-2xl text-white">▣</span>
                <span className="absolute bottom-0 right-10 rounded-xl border border-white/20 bg-white/10 p-3 text-2xl text-white">◈</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  ["01", "IT Support"],
                  ["02", "Cyber Security"],
                  ["03", "Cloud Services"],
                  ["04", "Infrastructure"],
                ].map(([number, title]) => (
                  <div key={number} className="rounded-xl border border-white/15 bg-white/10 p-4">
                    <p className="text-xs font-bold text-blue-300">{number}</p>
                    <p className="mt-1 text-sm font-bold text-white">{title}</p>
                  </div>
                ))}
              </div>
              <p className="mt-7 text-center text-xs font-semibold tracking-[0.2em] text-blue-200">
                TECHNOLOGY SUPPORT · BUSINESS CONFIDENCE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="relative z-10 mx-auto -mt-5 max-w-7xl px-5 md:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["◉", "Expert Support", "Remote & Onsite"],
            ["✓", "Advanced Security", "Protect Your Business"],
            ["☁", "Cloud Solutions", "Scale with Confidence"],
            ["↗", "Long-Term Partnership", "Grow Together"],
          ].map(([icon, title, subtitle]) => (
            <div key={title} className="flex items-center gap-4 border-b border-slate-100 p-6 last:border-0 sm:border-r lg:border-b-0">
              <span className="text-3xl font-bold text-blue-700">{icon}</span>
              <div>
                <h3 className="font-extrabold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue-700">
            About MMTech
          </p>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">
            Technology support that lets you focus on your business.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            MMTech, a unit of Muriyala Group, provides practical IT support and
            managed technology services for businesses across the GCC. We help
            organisations manage their IT infrastructure, support employees,
            protect business systems and maintain reliable day-to-day operations.
          </p>
          <p className="mt-4 leading-8 text-slate-600">
            Whether you need ongoing IT support or assistance with a specific
            technology project, we aim to be a dependable extension of your
            business team.
          </p>
          <a href="#services" className="mt-8 inline-flex rounded-full border border-blue-700 px-6 py-3 font-bold text-blue-700 transition hover:bg-blue-700 hover:text-white">
            Discover Our Services →
          </a>
        </div>

        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-blue-100" />
          <div className="relative rounded-3xl bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-8 text-white shadow-2xl">
            <p className="text-sm font-bold tracking-widest text-blue-200">YOUR OUTSOURCED IT TEAM</p>
            <h3 className="mt-4 text-3xl font-extrabold">One partner.<br />Complete IT support.</h3>
            <div className="mt-8 space-y-4">
              {[
                "Support for employees and devices",
                "Reliable office infrastructure",
                "Cloud and business continuity",
                "Security and IT asset management",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-4">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-300 font-black text-blue-950">✓</span>
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-blue-200">A Unit of Muriyala Group</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue-700">
              Our IT Services
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-950 sm:text-4xl">
              Complete IT support for your business
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              From everyday employee support to business-critical infrastructure,
              we help keep your technology running.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl font-bold text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                  {service.icon}
                </div>
                <p className="mt-7 text-xs font-extrabold tracking-widest text-blue-600">
                  SERVICE 0{index + 1}
                </p>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {service.description}
                </p>
                <a href="#contact" className="mt-6 inline-block text-sm font-bold text-blue-700 hover:text-blue-900">
                  Discuss your requirements →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MANAGED SUPPORT */}
      <section className="bg-blue-800 px-5 py-24 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue-200">
              Managed IT Support
            </p>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              Your outsourced IT department.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-blue-100">
              Get ongoing IT assistance through a managed support arrangement.
              We can help with employee support, system maintenance,
              infrastructure monitoring and IT operations.
            </p>
            <a href="#contact" className="mt-8 inline-block rounded-full bg-white px-7 py-4 font-extrabold text-blue-800 transition hover:bg-blue-50">
              Discuss Your IT Requirements →
            </a>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur">
            <h3 className="text-2xl font-extrabold">Support that grows with you</h3>
            <div className="mt-7 space-y-5">
              {[
                "Remote and onsite support options",
                "Planned maintenance and troubleshooting",
                "Support for users and IT infrastructure",
                "Flexible support arrangements for businesses",
              ].map((item) => (
                <div key={item} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-300 font-black text-blue-950">✓</span>
                  <p className="font-medium text-blue-50">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section id="industries" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue-700">
            Industries We Serve
          </p>
          <h2 className="mt-4 text-3xl font-extrabold text-slate-950 sm:text-4xl">
            IT support for the industries that keep business moving.
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            We support businesses across different sectors with practical
            technology services suited to their day-to-day operations.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <div key={industry} className="flex items-center gap-4 rounded-xl border border-slate-200 p-6 transition hover:border-blue-300 hover:bg-blue-50">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 font-black text-blue-700">✓</span>
              <span className="font-bold text-slate-800">{industry}</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHY MMTECH */}
      <section id="why-mmtech" className="bg-slate-950 px-5 py-24 text-white md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue-400">
              Why Choose MMTech
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              A dependable technology partner for your business.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Business focused", "Practical IT solutions aligned with your business needs."],
              ["Flexible support", "Remote and onsite support options for your operations."],
              ["Broad IT coverage", "End-user, infrastructure, cloud and security support."],
              ["Long-term partnership", "Support designed to grow with your organisation."],
            ].map(([title, description]) => (
              <div key={title} className="border-l-2 border-blue-500 pl-5">
                <h3 className="text-lg font-extrabold text-blue-300">{title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-5 py-24 md:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-blue-50 to-slate-100 px-7 py-16 text-center md:px-16">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-blue-700">
            Let's Talk
          </p>
          <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-4xl">
            Looking for reliable IT support?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Tell us about your business and IT requirements. Let's explore how
            MMTech can support your organisation.
          </p>
          <p className="mt-7 text-sm text-slate-500">
            Our contact details and secure enquiry forms will be added in the
            next development stage.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 px-5 py-10 text-slate-400 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center">
          <div>
            <Image
              src="/mmtech-logo.svg"
              alt="MMTech - A Unit of Muriyala Group"
              width={250}
              height={52}
              className="rounded bg-white p-2"
            />
            <p className="mt-3 text-xs tracking-wider text-slate-500">
              YOUR BUSINESS. OUR IT RESPONSIBILITY.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} className="hover:text-white">
                {label}
              </a>
            ))}
          </div>
          <p className="text-sm">
            © {2026} MMTech. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
