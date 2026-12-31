'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useState } from 'react';
import BookingEmbed from '@/components/BookingEmbed';

const needs = [
  {
    id: 'pain', label: 'Pain & movement', title: 'Move through life with more ease.',
    description: 'Explore our chronic pain and sports injury information, then discuss your concerns and treatment options at your first visit.',
    links: [{ href: '/what-we-treat/chronic-pain', label: 'Chronic pain' }, { href: '/what-we-treat/sports-injuries', label: 'Sports injuries' }],
  },
  {
    id: 'stress', label: 'Stress & sleep', title: 'Make space for rest and balance.',
    description: 'Learn about our approach to mental well-being, and talk with Dr.Lau about stress, sleep and your personal care goals.',
    links: [{ href: '/what-we-treat/mental-health', label: 'Mental well-being' }, { href: '/services', label: 'Clinic Service' }],
  },
  {
    id: 'wellness', label: 'General wellness', title: 'Care that considers the whole picture.',
    description: 'Discover our general health services and complementary therapies, with a plan shaped around your needs and everyday life.',
    links: [{ href: '/what-we-treat/general-health', label: 'General health' }, { href: '/what-we-treat', label: 'What we treat' }],
  },
  {
    id: 'first', label: 'Not sure yet', title: 'You can start with a conversation.',
    description: 'You don’t need to choose a therapy before we meet. Your first visit is a chance to ask questions, share your concerns and understand your options.',
    links: [{ href: '/about', label: 'Meet Karen' }, { href: '/fee', label: 'Fees & your first visit' }],
  },
];

export default function CareFinder() {
  const [selected, setSelected] = useState(needs[0]);
  const resultId = useId();

  return (
    <section className="care-finder" aria-labelledby="care-result-heading">
      <div className="care-choices" role="group" aria-label="Choose a care concern">
        {needs.map(need => <button key={need.id} type="button" aria-pressed={selected.id === need.id} aria-controls={resultId} onClick={() => setSelected(need)}>{need.label}</button>)}
      </div>
      <div className="care-result" id={resultId}>
        <div className="care-result-copy">
          <div aria-live="polite" aria-atomic="true">
            <p className="clinic-eyebrow">Explore your options</p>
            <h2 id="care-result-heading">{selected.title}</h2>
            <p className="care-description">{selected.description}</p>
          </div>
          <div className="care-topic-links">
            {selected.links.map(link => <Link key={link.href} href={link.href}>{link.label}<span aria-hidden="true">↗</span></Link>)}
          </div>
          <div className="clinic-actions">
            <BookingEmbed>Discuss your needs</BookingEmbed>
          </div>
        </div>
        <figure className="care-photo">
          <Image src="/images/cupping.webp" unoptimized alt="Karen Lau providing cupping therapy at the clinic" width={1176} height={1707} sizes="(max-width: 600px) 90vw, (max-width: 900px) 32vw, 440px" />
        </figure>
      </div>
    </section>
  );
}
