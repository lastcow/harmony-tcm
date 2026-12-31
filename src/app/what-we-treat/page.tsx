import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageIntro, VisitInvitation } from '@/components/ClinicPage';
import { treatments } from '@/data/treatments';

export const metadata = {
  title: 'What We Treat | Atlas Integrative Clinic',
  description: "Comprehensive Traditional Chinese Medicine treatments for chronic pain, mental health, women's health, sports injuries, and more. Evidence-based holistic care tailored to your needs.",
};

export default function WhatWeTreatPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="clinic-inner" tabIndex={-1}>
        <div className="clinic-container">
          <PageIntro eyebrow="Areas of care" title="What We Treat" description="Explore common reasons people visit Atlas, from chronic pain and sports injuries to stress and sleep concerns." />
          <section className="treatment-directory" aria-labelledby="directory-heading">
            <div className="inner-section-heading"><div><p className="clinic-eyebrow">Explore your care options</p><h2 id="directory-heading">Care for Different Needs and Stages of Life</h2></div></div>
            <div className="treatment-directory-grid">
              {treatments.map((treatment, index) => (
                <Link key={treatment.slug} className="treatment-directory-card" href={`/what-we-treat/${treatment.slug}`}>
                  <span className="clinic-eyebrow">0{index + 1} / Areas of care</span>
                  <h3>{treatment.title}</h3>
                  <p>{treatment.summary}</p>
                  <span className="treatment-directory-link">Explore this area<span aria-hidden="true">↗</span></span>
                </Link>
              ))}
            </div>
          </section>
          <section className="treatment-guidance" aria-labelledby="guidance-heading"><div><p className="clinic-eyebrow">You don’t have to choose alone</p><h2 id="guidance-heading">Not Sure Where to Begin</h2><p>Tell us what brings you here. We’ll discuss your concerns and help you understand the available care options.</p></div><Link href="/contact" className="clinic-button clinic-button-outline">Ask us a question<span aria-hidden="true">↗</span></Link></section>
          <VisitInvitation showContactLink={false} />
        </div>
      </main>
      <Footer />
    </>
  );
}
