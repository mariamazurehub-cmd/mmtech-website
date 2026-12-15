
"use client";

import { useState } from "react";
import Image from "next/image";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Why MMTech", "/why-mmtech"],
  ["Contact", "/contact"],
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5">
          <a href="/">
            <Image
              src="/mmtech-logo.svg"
              alt="MMTech - A Unit of Muriyala Group"
              width={250}
              height={52}
              priority
              className="h-auto w-[210px]"
            />
          </a>
          <nav className="flex flex-wrap gap-5 text-sm font-semibold">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-slate-600 hover:text-blue-700">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-br from-slate-50 to-blue-50 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-widest text-blue-700">
            Contact MMTech
          </p>
          <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
            Let's Discuss Your IT Requirements
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Tell us about your business and IT requirements. Our team can help
            you explore the right support solution for your organisation.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold">How can we help?</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Whether you need day-to-day IT assistance, ongoing managed IT
            support or help with an infrastructure project, MMTech is ready
            to discuss your requirements.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <h3 className="font-bold text-blue-800">IT Support</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Discuss your existing IT environment and support needs.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-blue-800">Managed IT Services</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Explore ongoing support contracts for your organisation.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-blue-800">IT Projects</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Discuss infrastructure, cloud and technology projects.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-lg lg:col-span-3 md:p-9">
          <h2 className="text-2xl font-bold">Request a Quotation</h2>
          <p className="mt-2 text-sm text-slate-500">
            Please provide your details and requirements.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">Company Name *</label>
                <input required name="company" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" placeholder="Your company name" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Contact Person *</label>
                <input required name="contact" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" placeholder="Your full name" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Business Email *</label>
                <input required type="email" name="email" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" placeholder="name@company.com" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Phone Number *</label>
                <input required type="tel" name="phone" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" placeholder="+966 ..." />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Project Location *</label>
                <input required name="location" className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" placeholder="City and country" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Service Required *</label>
                <select required name="service" defaultValue="" className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600">
                  <option value="" disabled>Select a service</option>
                  <option>Managed IT Support</option>
                  <option>Desktop and Laptop Support</option>
                  <option>Microsoft 365 / Google Workspace</option>
                  <option>Network and Firewall</option>
                  <option>Server and Backup</option>
                  <option>Azure and Disaster Recovery</option>
                  <option>Endpoint Security</option>
                  <option>IT Project / Consultancy</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Describe Your Requirements *</label>
              <textarea required name="message" rows={5} className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600" placeholder="Tell us about your IT environment, number of users/devices and the support you need." />
            </div>

            <button type="submit" className="rounded-full bg-blue-700 px-8 py-4 font-bold text-white transition hover:bg-blue-800">
              Submit Enquiry →
            </button>

            {submitted && (
              <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
                The form layout is ready, but online submission has not been
                connected yet. We will configure secure submission and email
                notifications in the next step.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 MMTech. A Unit of Muriyala Group. All rights reserved.
      </footer>
    </main>
  );
}
