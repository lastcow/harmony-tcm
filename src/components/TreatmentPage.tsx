import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageIntro, VisitInvitation } from '@/components/ClinicPage';
import { treatments, type Treatment } from '@/data/treatments';

export default function TreatmentPage({ treatment }: { treatment: Treatment }) {
  const index = treatments.findIndex(item => item.slug === treatment.slug);
  const related = [treatments[(index + 1) % treatments.length], treatments[(index + 2) % treatments.length]];

  return (
    <>
      <Header />
      <main id="main-content" className="clinic-inner" tabIndex={-1}>
        <div className="clinic-container">
          <nav className="treatment-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/what-we-treat">What we treat</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{treatment.title}</span>
          </nav>
          <PageIntro eyebrow="What we treat" title={treatment.title} description={treatment.intro} />
          <nav className="inner-jump-links" aria-label="On this page">
            <a href="#overview">Overview<span aria-hidden="true">↓</span></a>
            <a href="#conditions">Areas of care<span aria-hidden="true">↓</span></a>
            <a href="#approach">Our approach<span aria-hidden="true">↓</span></a>
            <a href="#benefits">Treatment benefits<span aria-hidden="true">↓</span></a>
          </nav>
          <section id="overview" className="topic-overview" aria-labelledby="overview-heading">
            <div>
              <p className="clinic-eyebrow">Understanding your care</p>
              <h2 id="overview-heading">{treatment.overviewTitle}</h2>
              <div className="inner-prose">{treatment.overview.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </div>
            <figure>
              <Image
                src={treatment.image}
                alt={treatment.imageAlt}
                width={1254}
                height={1254}
                sizes="(max-width: 510px) 92vw, (max-width: 700px) 470px, (max-width: 1300px) 40vw, 468px"
                priority
              />
              <figcaption>Individualized care at Atlas Integrative Clinic</figcaption>
            </figure>
          </section>
          <section id="conditions" className="topic-conditions" aria-labelledby="conditions-heading">
            <div className="inner-section-heading"><div><p className="clinic-eyebrow">Areas of care</p><h2 id="conditions-heading">{treatment.conditionsTitle}</h2></div><p>{treatment.conditionsIntro}</p></div>
            <ul>{treatment.conditions.map(condition => <li key={condition}><span aria-hidden="true">·</span>{condition}</li>)}</ul>
          </section>
          <section id="approach" className="topic-approach" aria-labelledby="approach-heading">
            <div className="inner-section-heading"><div><p className="clinic-eyebrow">Personalized to you</p><h2 id="approach-heading">{treatment.approachTitle}</h2></div><p>{treatment.approachIntro}</p></div>
            <div className="topic-steps">{treatment.approaches.map((approach, i) => <article key={approach.title}><p className="clinic-eyebrow">0{i + 1} / Your care</p><h3>{approach.title}</h3><p>{approach.description}</p></article>)}</div>
          </section>
          <section id="benefits" className="topic-benefits" aria-labelledby="benefits-heading">
            <div><p className="clinic-eyebrow">Treatment goals</p><h2 id="benefits-heading">{treatment.benefitsTitle}</h2></div>
            <div className="topic-benefit-grid">{treatment.benefits.map(benefit => <article key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.description}</p></article>)}</div>
          </section>
          <VisitInvitation title={treatment.invitationTitle} description={treatment.invitationDescription} showContactLink={false} />
          <section className="topic-related" aria-labelledby="related-heading"><div className="inner-section-heading"><h2 id="related-heading">Explore other areas of care.</h2><Link className="clinic-text-link" href="/what-we-treat">All areas of care<span aria-hidden="true">↗</span></Link></div><div>{related.map(item => <Link key={item.slug} href={`/what-we-treat/${item.slug}`}><span>{item.title}</span><span aria-hidden="true">↗</span></Link>)}</div></section>
        </div>
      </main>
      <Footer />
    </>
  );
}
