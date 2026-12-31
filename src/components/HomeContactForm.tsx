'use client';

import type { FormEvent } from 'react';

export default function HomeContactForm() {
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Clinic inquiry — ${fields.get('service')}`);
    const body = encodeURIComponent([
      fields.get('message'), '', fields.get('name'), fields.get('email'), fields.get('phone'),
    ].join('\n'));
    window.location.href = `mailto:info@atlasintegrativeclinic.com?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={compose} className="inquiry">
      <label>Full name *
        <input required name="name" autoComplete="name" />
      </label>
      <label>Email *
        <input required name="email" type="email" autoComplete="email" />
      </label>
      <label>Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>Service
        <select name="service">
          {['General consultation', 'Acupuncture', 'Tui Na', 'Herbal medicine', 'Alexander Technique', 'Craniosacral therapy', 'Sound therapy', 'Other'].map(item => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label>Message *
        <textarea required name="message" rows={4} maxLength={1000} placeholder="What would you like to ask?" />
      </label>
      <button type="submit" className="clinic-button">Open email draft <span aria-hidden="true">↗</span></button>
      <p>Send from your email app or write directly to <a href="mailto:info@atlasintegrativeclinic.com">info@atlasintegrativeclinic.com</a>.</p>
    </form>
  );
}
