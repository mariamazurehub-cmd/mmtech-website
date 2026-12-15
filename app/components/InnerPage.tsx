
import Image from "next/image";

type InnerPageProps = {
  title: string;
  subtitle: string;
  description: string;
  items: { title: string; description: string }[];
};

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Why MMTech", "/why-mmtech"],
  ["Contact", "/contact"],
];

export default function InnerPage({
  title,
  subtitle,
  description,
  items,
}: InnerPageProps) {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-100 bg-white">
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

      <section className="bg-gradient-to-br from-slate-50 to-blue-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-widest text-blue-700">
            {subtitle}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {description}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="rounded-2xl border border-slate-200 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl font-bold text-blue-700">
              ✓
            </div>
            <h2 className="text-xl font-bold">{item.title}</h2>
            <p className="mt-4 leading-7 text-slate-600">
              {item.description}
            </p>
          </article>
        ))}
      </section>

      <section className="bg-blue-800 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Let's discuss your IT requirements.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-blue-100">
          Talk to MMTech about reliable IT support and managed technology services.
        </p>
        <a href="/contact" className="mt-7 inline-block rounded-full bg-white px-7 py-4 font-bold text-blue-800">
          Contact MMTech →
        </a>
      </section>

      <footer className="bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
        © 2026 MMTech. A Unit of Muriyala Group. All rights reserved.
      </footer>
    </main>
  );
}
