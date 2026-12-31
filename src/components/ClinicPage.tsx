import Link from 'next/link';
import BookingEmbed from '@/components/BookingEmbed';

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="inner-intro" aria-labelledby="page-title">
      <div><p className="clinic-eyebrow">{eyebrow}</p><h1 id="page-title">{title}</h1></div>
      <p className="inner-intro-description">{description}</p>
    </section>
  );
}

export function VisitInvitation({
  title = 'Let’s find a path forward.',
  description = 'Start with your questions. We’ll explore your care options together.',
  showContactLink = true,
}: { title?: string; description?: string; showContactLink?: boolean } = {}) {
  return (
    <section className="inner-invitation" aria-labelledby="invitation-title">
      <div><p className="clinic-eyebrow">Your next step</p><h2 id="invitation-title">{title}</h2><p>{description}</p></div>
      <div className="clinic-actions">
        <BookingEmbed>Book your first visit</BookingEmbed>
        {showContactLink && <Link className="clinic-text-link" href="/contact">Get in touch<span aria-hidden="true">↗</span></Link>}
      </div>
    </section>
  );
}
