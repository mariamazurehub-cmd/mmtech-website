
const services = [
  {
    number: "01",
    title: "Desktop & Laptop Support",
    description:
      "Reliable troubleshooting, hardware and software support, Windows administration and user assistance.-Khalandar",
  },
  {
    number: "02",
    title: "Microsoft 365 & Google Workspace",
    description:
      "Business email, account management, collaboration tools, configuration and troubleshooting.",
  },
  {
    number: "03",
    title: "Network & Firewall Management",
    description:
      "Office networking, Wi-Fi, firewall configuration, connectivity troubleshooting and network maintenance.",
  },
  {
    number: "04",
    title: "Server Management & Backup",
    description:
      "Server administration, backup monitoring, maintenance and business data protection.",
  },
  {
    number: "05",
    title: "Azure Cloud & Disaster Recovery",
    description:
      "Azure infrastructure support, cloud operations, disaster recovery planning and readiness.",
  },
  {
    number: "06",
    title: "Endpoint Security & IT Assets",
    description:
      "Antivirus, endpoint protection, software management and IT asset tracking.",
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

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-2xl font-black tracking-tight">
            <span className="text-blue-700">MM</span>TECH
            <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.2em] text-slate-500">
              A UNIT OF MURIYALA GROUP
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#services" className="hover:text-blue-700">Services</a>
            <a href="#industries" className="hover:text-blue-700">Industries</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Get in Touch
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(37,99,235,0.35),transparent_35%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-300">
              MANAGED IT SERVICES · GCC
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Your Business.
              <span className="block text-blue-400">Our IT Responsibility.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Reliable IT support and managed technology services that keep
              your business connected, secure and productive. Your outsourced
              IT support partner across the GCC.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-lg bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
              >
                Request a Consultation →
              </a>
              <a
                href="#services"
                className="rounded-lg border border-slate-600 px-7 py-4 font-semibold text-white transition hover:border-white"
              >
                Explore Our Services
              </a>
            </div>

            <p className="mt-8 text-sm text-slate-400">
              Remote and onsite IT support for small and medium-sized businesses.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Your IT partner</p>
                <h2 className="mt-1 text-2xl font-bold text-white">MMTech</h2>
              </div>
              <div className="rounded-xl bg-blue-500/20 p-4 text-2xl text-blue-300">
                IT
              </div>
            </div>

            <div className="space-y-4">
              {[
                ["01", "End-user support", "Helping your employees work smoothly"],
                ["02", "Infrastructure management", "Keeping your IT systems reliable"],
                ["03", "Cloud & security", "Supporting your business continuity"],
                ["04", "Managed IT services", "A dependable outsourced IT team"],
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-4 rounded-xl border border-white/10 bg-slate-900/70 p-4">
                  <span className="font-bold text-blue-400">{number}</span>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-xs tracking-widest text-slate-500">
              TECHNOLOGY SUPPORT. BUSINESS CONFIDENCE.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              About MMTech
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Technology support that lets you focus on your business.
            </h2>
          </div>
          <div>
            <p className="leading-8 text-slate-600">
              MMTech, a unit of Muriyala Group, provides practical IT support
              and managed technology services for businesses across the GCC.
              We help organisations manage their IT infrastructure, support
              employees, protect business systems and maintain reliable
              day-to-day operations.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              Whether you need ongoing IT support or assistance with a specific
              technology project, we aim to be a dependable extension of your
              business team.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              What We Do
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Complete IT support for your business
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              From everyday employee support to business-critical
              infrastructure, we help keep your technology running.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-sm font-bold text-blue-700">
                  {service.number}
                </span>
                <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-700 px-6 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-200">
              Managed IT Support
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Your outsourced IT department.
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-blue-100">
              Get ongoing IT assistance through a managed support arrangement.
              We can help with employee support, system maintenance,
              infrastructure monitoring and IT operations.
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-8">
            <h3 className="text-xl font-bold">Support that grows with you</h3>
            <ul className="mt-5 space-y-4 text-blue-50">
              <li>✓ Remote and onsite support options</li>
              <li>✓ Planned maintenance and troubleshooting</li>
              <li>✓ Support for your users and IT infrastructure</li>
              <li>✓ Flexible support arrangements for businesses</li>
            </ul>
            <a href="#contact" className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-800 hover:bg-blue-50">
              Discuss Your IT Requirements →
            </a>
          </div>
        </div>
      </section>

      <section id="industries" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Industries We Serve
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            IT support for the industries that keep business moving.
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            We support the technology needs of businesses operating across
            different sectors, with solutions suited to their day-to-day work.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <div key={industry} className="rounded-xl border border-slate-200 p-6 font-semibold transition hover:border-blue-500 hover:bg-blue-50">
              <span className="mr-3 text-blue-700">◆</span>
              {industry}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
            Why MMTech
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            A dependable technology partner for your business.
          </h2>
          <div className="mt-12 grid gap-8 text-left sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Business focused", "Practical IT solutions aligned with business needs."],
              ["Flexible support", "Remote and onsite support options."],
              ["Broad IT coverage", "End-user, infrastructure, cloud and security support."],
              ["Long-term partnership", "Support designed to grow with your organisation."],
            ].map(([title, description]) => (
              <div key={title}>
                <h3 className="font-bold text-blue-300">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-3xl bg-slate-50 p-8 text-center md:p-14">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Let's Talk
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Looking for reliable IT support?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            Tell us about your business and IT requirements. Let's explore how
            MMTech can support your organisation.
          </p>
          <p className="mt-8 text-sm text-slate-500">
            Contact details and enquiry forms will be added during the next
            website development stage.
          </p>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-xl font-black text-white">
              <span className="text-blue-400">MM</span>TECH
            </p>
            <p className="mt-1 text-xs tracking-widest">
              A UNIT OF MURIYALA GROUP
            </p>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} MMTech. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
