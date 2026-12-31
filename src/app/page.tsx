import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CareFinder from '@/components/CareFinder';
import BookingEmbed from '@/components/BookingEmbed';

export const metadata = {
  description: 'Explore acupuncture, moxibustion, herbal medicine and integrative therapies with Dr. Karen Lau in Frostburg, Maryland.',
};

const featured = [
  { id: 'acupuncture', name: 'Acupuncture', chinese: '针灸', art: 'acupuncture', description: 'Fine needles placed at carefully selected points.' },
  { id: 'moxibustion', name: 'Moxibustion', chinese: '艾灸', art: 'moxibustion', description: 'Gentle warmth from mugwort near acupuncture points.' },
  { id: 'herbal-medicine', name: 'Herbal Medicine', chinese: '中药', art: 'herbs', description: 'Traditional herbal formulas tailored to your needs.' },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="clinic-home" tabIndex={-1}>
        <section className="landscape" aria-labelledby="welcome-heading">
          <Image className="landscape-art" src="/images/mist-ink.webp" alt="" fill priority unoptimized />
          <div className="clinic-container">
            <p className="clinic-eyebrow">Frostburg, Maryland</p>
            <h1 id="welcome-heading">Ancient Wisdom<br /><em>with Modern Healing</em></h1>
            <p className="landscape-copy">Experience the transformative power of Traditional Chinese Medicine. Personalized acupuncture and holistic therapies designed for your unique path to wellness.</p>
            <div className="clinic-actions">
              <BookingEmbed />
              <Link className="clinic-text-link" href="/services">Clinic Service <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>

        <div className="clinic-container">
          <nav className="featured" aria-label="Featured therapies">
            {featured.map(item => (
              <Link key={item.id} href={`/services#${item.id}`}>
                <Image src={`/images/${item.art}.webp`} alt="" width={112} height={112} unoptimized />
                <div>
                  <span className="therapy-script" lang="zh-Hans">{item.chinese}</span>
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>
                </div>
                <span aria-hidden="true" className="feature-arrow">↗</span>
              </Link>
            ))}
          </nav>

          <CareFinder />

          <section className="home-location" aria-label="Clinic location and contact information">
            <div><p className="clinic-eyebrow">Visit us</p><address>24 S Broadway<br />Frostburg, MD 21532</address></div>
            <div><p className="clinic-eyebrow">Clinic hours</p><p>Monday–Saturday<br />9:00 AM–6:00 PM</p></div>
            <div><p className="clinic-eyebrow">Have a question?</p><a className="home-phone" href="tel:+17174905991">(717) 490-5991</a><a className="home-email" href="mailto:info@atlasintegrativeclinic.com">info@atlasintegrativeclinic.com</a></div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
