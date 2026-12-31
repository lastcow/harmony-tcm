import Link from 'next/link';
import Wordmark from './Wordmark';
import BookingEmbed from '@/components/BookingEmbed';

export default function Footer() {
  return (
    <footer className="clinic-footer">
      <div className="clinic-container">
        <div className="clinic-footer-top">
          <div className="clinic-footer-intro"><Wordmark /><p>Experience ancient wisdom and modern healing through personalized holistic therapies designed to restore balance and support your wellness journey.</p></div>
          <div><h2>Explore our care</h2><ul><li><Link href="/what-we-treat">What we treat</Link></li><li><Link href="/services">Clinic Service</Link></li><li><Link href="/about">Meet Dr. Lau</Link></li></ul></div>
          <div><h2>Plan your visit</h2><ul><li><Link href="/fee">Fees & Insurance</Link></li><li><Link href="/contact">Contact & location</Link></li><li><Link href="/is-your-acupuncturist-board-certified">Board certification</Link></li></ul></div>
          <div className="clinic-footer-booking"><p>Take the next step, <br />at your pace.</p><BookingEmbed /></div>
        </div>
        <div className="clinic-footer-bottom"><p>© {new Date().getFullYear()} Atlas Integrative Clinic</p><p>24 S Broadway · Frostburg, MD 21532</p><a href="tel:+17174905991">(717) 490-5991</a></div>
      </div>
    </footer>
  );
}
