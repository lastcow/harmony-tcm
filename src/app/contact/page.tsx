import HomeContactForm from '@/components/HomeContactForm';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingEmbed from '@/components/BookingEmbed';
import { PageIntro } from '@/components/ClinicPage';

export default function ContactPage() {
  return (
    <><Header /><main id="main-content" className="clinic-inner" tabIndex={-1}><div className="clinic-container">
      <PageIntro eyebrow="Contact & location" title="Visit the Clinic" description="Have a question about care, or ready for your first appointment? We’d love to hear from you." />
      <section className="contact-booking-strip" aria-label="Book an Appointment"><div><h2>Ready to Plan Your Visit</h2><p>Choose an appointment through our online booking portal.</p></div><BookingEmbed /></section>
      <div className="contact-layout"><aside className="contact-information" aria-labelledby="contact-info-title"><p id="contact-info-title" className="clinic-eyebrow">Find us in Frostburg</p><dl><div><dt>Visit the Clinic</dt><dd><address>24 S Broadway<br />Frostburg, MD 21532</address><a className="clinic-text-link" href="https://www.google.com/maps/search/?api=1&query=24+S+Broadway+Frostburg+MD+21532" target="_blank" rel="noopener noreferrer">Get directions<span aria-hidden="true">↗</span><span className="sr-only"> (opens Google Maps in a new tab)</span></a></dd></div><div><dt>Call us</dt><dd><a href="tel:+17174905991">(717) 490-5991</a></dd></div><div><dt>Email us</dt><dd><a href="mailto:info@atlasintegrativeclinic.com">info@atlasintegrativeclinic.com</a></dd></div><div><dt>Office hours</dt><dd>Monday–Saturday<br />9:00 AM–6:00 PM</dd></div></dl><div className="contact-location-note"><span className="clinic-eyebrow">Your visit, made simpler</span><p>Review <a href="/fee">fees & insurance</a> before you arrive, or call with any questions.</p></div></aside>
      <section className="contact-form" aria-labelledby="message-title"><h2 id="message-title">Send us a message.</h2><p className="contact-form-intro">Prepare an email to the clinic. You can review it before sending.</p>
        <HomeContactForm />
      </section></div>
    </div></main><Footer /></>
  );
}
