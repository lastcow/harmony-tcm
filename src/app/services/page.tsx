import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageIntro, VisitInvitation } from '@/components/ClinicPage';
import { therapies, tcmTreatments } from '@/data/therapies';

export const metadata = {
  title: 'Clinic Service | Atlas Integrative Clinic',
  description: 'Explore Alexander Technique, Craniosacral Therapy, Traditional Chinese Medicine and Sound Therapy in Frostburg, Maryland.',
};

function Treatment({ name, description }: { name: string; description: string }) {
  return <article className="treatment-item" id={name.toLowerCase().replaceAll(" ", "-")}><h3>{name}</h3><p>{description}</p></article>;
}

export default function ServicesPage() {
  return (
    <><Header /><main id="main-content" className="clinic-inner" tabIndex={-1}><div className="clinic-container">
      <PageIntro eyebrow="Care at Atlas" title="Clinic Service" description="Explore four complementary therapies designed to support your body, movement and overall well-being." />
      <div className="therapy-layout">
        <aside className="therapy-sidebar"><div className="therapy-sidebar-content"><p className="clinic-eyebrow">Explore our care</p><nav aria-label="Therapy sections">{therapies.map((therapy, index) => <a key={therapy.id} href={`#${therapy.id}`}><span>0{index + 1}</span>{therapy.name}<span aria-hidden="true">↘</span></a>)}</nav><div className="therapy-guidance"><h2>Not sure where to start?</h2><p>Book a free 15-minute discovery call to discuss which therapy may be right for you.</p><Link className="clinic-text-link" href="/contact">Ask us a question<span aria-hidden="true">↗</span></Link></div></div></aside>
        <div className="therapy-content">{therapies.map((therapy, index) => (
          <section className="therapy-section" key={therapy.id} id={therapy.id} aria-labelledby={`${therapy.id}-title`}>
            <div className="therapy-feature"><div><p className="clinic-eyebrow">0{index + 1} / Clinic Service</p><h2 id={`${therapy.id}-title`}>{therapy.name}</h2><p>{therapy.description}</p><Link className="clinic-text-link" href={`/fee#${therapy.id}`}>View fees & visit details<span aria-hidden="true">↗</span></Link></div><Image src={therapy.image} unoptimized alt={therapy.name} width={therapy.width} height={therapy.height} sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 370px" priority={index === 0} /></div>
            {therapy.id === 'tcm' && <div className="treatment-collection"><div className="treatment-heading"><p className="clinic-eyebrow">Within Chinese medicine</p><p>A closer look at our treatments</p></div><div className="treatment-grid">{tcmTreatments.map(treatment => <Treatment key={treatment.name} {...treatment} />)}</div></div>}
          </section>
        ))}</div>
      </div><VisitInvitation showContactLink={false} />
    </div></main><Footer /></>
  );
}
