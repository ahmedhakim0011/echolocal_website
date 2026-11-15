import Link from 'next/link';
import { Fragment } from 'react';
import { Icon } from './Icons';
import { JsonLd, Stores } from './Chrome';
import { FeatureVisual } from './FeatureVisual';
import { Rich, plain } from './Rich';
import type { LandingPage } from '@/lib/pages-types';
import { SECTION_NAMES, pathOf, resolveLink } from '@/lib/pages';
import { formatDate } from '@/lib/posts';
import { site } from '@/lib/site';

export function LandingTemplate({ page }: { page: LandingPage }) {
  const url = `${site.url}${pathOf(page)}`;
  const sectionName = SECTION_NAMES[page.section];
  const related = page.related.map(resolveLink).filter((r) => r !== undefined);

  const graph: object[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#page`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      dateModified: page.updated,
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': `${site.url}/#app` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: sectionName, item: `${site.url}/${page.section}/` },
        { '@type': 'ListItem', position: 3, name: page.name, item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    },
  ];
  if (page.steps) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: page.steps.howToName,
      step: page.steps.items.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: plain(s.text) })),
    });
  }

  return (
    <div className="lp">
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': graph }} />

      <section className="lp-hero">
        <div className="wrap lp-hero-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href={`/${page.section}/`}>{sectionName}</Link></li>
                <li aria-current="page">{page.name}</li>
              </ol>
            </nav>
            <p className="badge badge-sage"><span className="pulse" />{page.eyebrow}</p>
            <h1 className="lp-title">{page.h1}</h1>
            <p className="lede">{page.lede}</p>
            <div className="cta-row">
              <a className="btn" href="#get">Get the app <span className="btn-ico"><Icon name="arrow" /></span></a>
              <Link className="btn btn-ghost" href="/features/">All features</Link>
            </div>
          </div>
          <div className="lp-visual">
            <FeatureVisual name={page.visual} alt={page.visualAlt} />
          </div>
        </div>
      </section>

      <section className="wrap lp-answer" aria-labelledby="answer-h">
        <div className="answer-card">
          <h2 id="answer-h">In short</h2>
          <p><Rich text={page.answer} /></p>
        </div>
        {page.facts && (
          <dl className="facts">
            {page.facts.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd><Rich text={v} /></dd></div>
            ))}
          </dl>
        )}
      </section>

      <div className="wrap lp-body">
        <div className="prose lp-prose">
          {page.blocks.map((b) => (
            <Fragment key={b.h2}>
              <h2>{b.h2}</h2>
              {b.paras?.map((p, i) => <p key={i}><Rich text={p} /></p>)}
              {b.bullets && <ul className="check">{b.bullets.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ul>}
            </Fragment>
          ))}

          {page.table && (
            <>
              <h2>{page.table.caption}</h2>
              <div className="table-wrap" tabIndex={0} role="region" aria-label={page.table.caption}>
                <table className="table">
                  <thead><tr>{page.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>
                    {page.table.rows.map((row) => (
                      <tr key={row[0]}>{row.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}><Rich text={c} /></td>))}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {page.table.note && <p className="table-note"><Rich text={page.table.note} /></p>}
            </>
          )}

          {page.steps && (
            <>
              <h2>{page.steps.howToName}</h2>
              <ol className="lp-steps">
                {page.steps.items.map((s, i) => (
                  <li key={s.title}>
                    <span className="phone-step-n">{i + 1}</span>
                    <div><h3>{s.title}</h3><p><Rich text={s.text} /></p></div>
                  </li>
                ))}
              </ol>
            </>
          )}

          <h2 id="questions">Questions</h2>
          <div className="faq-list">
            {page.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<Icon name="plus" /></summary>
                <p><Rich text={f.a} /></p>
              </details>
            ))}
          </div>
          <p className="post-meta">Facts on this page checked against the app on {formatDate(page.updated)}.</p>
        </div>
      </div>

      {related.length > 0 && (
        <nav className="wrap lp-related" aria-labelledby="related-h">
          <h2 id="related-h">Related</h2>
          <ul className="link-cards">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}><span className="post-tag">{r.tag}</span><b>{r.name}</b><span>{r.blurb}</span></Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <section className="get" id="get" aria-labelledby="get-h">
        <div className="wrap get-inner">
          <Icon name="mark" className="get-mark" />
          <h2 id="get-h">Your next recording can stay on your phone.</h2>
          <p className="sub">Free to download for iPhone and Android. No account, no upload, no subscription.</p>
          <Stores />
        </div>
      </section>
    </div>
  );
}

/** Index page for a section: a short intro and one card per page. */
export function SectionIndex({ title, intro, pages }: { title: string; intro: string; pages: LandingPage[] }) {
  return (
    <div className="page wrap">
      <header className="page-head">
        <h1 className="page-title">{title}</h1>
        <p className="sub">{intro}</p>
      </header>
      <ul className="link-cards link-cards-big">
        {pages.map((p) => (
          <li key={p.slug}>
            <Link href={pathOf(p)}><span className="post-tag">{p.eyebrow}</span><b>{p.name}</b><span>{p.description}</span></Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
