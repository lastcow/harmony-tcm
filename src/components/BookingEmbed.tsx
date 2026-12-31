import type { ReactNode } from 'react';

interface BookingProps {
  children?: ReactNode;
  className?: string;
}

export default function BookingEmbed({ children = 'Book an Appointment', className = '' }: BookingProps) {
  return (
    <a
      href="https://atlasintegrativeclinic.janeapp.com/"
      target="_blank"
      rel="noopener noreferrer"
      className={`clinic-button clinic-booking ${className}`}
    >
      {children}<span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens JaneApp in a new tab)</span>
    </a>
  );
}
