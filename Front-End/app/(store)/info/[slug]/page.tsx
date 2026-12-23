import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonStyles } from "@/components/ui/button";
import { footerColumns, infoPages } from "@/data/content";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return infoPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = infoPages.find((p) => p.slug === slug);
  return page ? { title: page.title, description: page.intro, alternates: { canonical: `/info/${page.slug}` } } : { title: "Page not found" };
}

export default async function InfoPage({ params }: Props) {
  const { slug } = await params;
  const page = infoPages.find((p) => p.slug === slug);
  if (!page) notFound();
  const related: Array<{ label: string; href: string }> = footerColumns.flatMap((c) => [...c.links]).filter((l) => l.href.startsWith("/info/") && l.href !== `/info/${slug}`);

  return (
    <div className="container-page pb-14 pt-5 lg:pt-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.title }]} />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_280px]">
        <article>
          <h1 className="type-h1">{page.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-600">{page.intro}</p>
          <div className="mt-10 space-y-8">
            {page.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="type-h3 text-xl!">{s.heading}</h2>
                <p className="mt-2 max-w-2xl leading-relaxed text-ink-600">{s.body}</p>
              </section>
            ))}
          </div>
          <div className="mt-12 rounded-xl bg-brand-50 p-6">
            <p className="font-display text-lg font-semibold">Still need help?</p>
            <p className="mt-1 text-sm text-ink-600">Our team is available 24/7 at support@lumora.example.</p>
            <Link href="/info/contact-us" className={buttonStyles("primary", "md", "mt-4")}>Contact support</Link>
          </div>
        </article>
        <aside aria-label="Related pages" className="lg:pt-2">
          <p className="type-eyebrow mb-3 text-ink-400">More information</p>
          <ul className="space-y-1">
            {related.slice(0, 8).map((l) => (
              <li key={l.href}><Link href={l.href} className="block rounded-md px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-50 hover:text-brand-700">{l.label}</Link></li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
