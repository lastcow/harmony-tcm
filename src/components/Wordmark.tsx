import Link from 'next/link';
import Image from 'next/image';

export default function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="clinic-wordmark" aria-label="Atlas Integrative Clinic home" onClick={onClick}>
      <Image src="/images/logo.png" alt="" width={50} height={40} unoptimized />
      <span>Atlas Integrative Clinic</span>
    </Link>
  );
}
