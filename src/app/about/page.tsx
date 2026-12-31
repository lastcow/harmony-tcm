import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingEmbed from '@/components/BookingEmbed';
import { VisitInvitation } from '@/components/ClinicPage';

export const metadata = {
  title: 'Meet Karen Lau | Atlas Integrative Clinic',
  description: 'Meet Dr. Karen Lau, DAc, DMA, Dipl.Ac., L.Ac., and learn about her approach to integrative care in Frostburg, Maryland.',
};

const pillars = [
  { name: 'Alexander Technique', href: '/services#alexander', description: 'Addresses posture and movement habits, reducing unnecessary tension and improving coordination in daily life.' },
  { name: 'Craniosacral Therapy', href: '/services#craniosacral', description: 'Gently calms the nervous system, releases deep-held restrictions, and supports stress recovery.' },
  { name: 'Traditional Chinese Medicine', href: '/services#tcm', description: 'Restores internal balance, supports pain relief, and promotes healthy organ and nervous system function.' },
  { name: 'Sound Therapy', href: '/services#sound', description: 'Enhances relaxation and emotional regulation through soothing vibration and frequency.' },
];

function PractitionerName({ id }: { id?: string }) {
  return (
    <>
      <h2 id={id} className="practitioner-name">Dr. Karen Lau</h2>
      <p className="practitioner-degrees">DAc, DMA, Dipl.Ac., L.Ac.</p>
    </>
  );
}

export default function AboutPage() {
  return (
    <><Header /><main id="main-content" className="clinic-inner" tabIndex={-1}><div className="clinic-container">
      <section className="about-intro" aria-labelledby="page-title"><div><p className="clinic-eyebrow">Meet your practitioner</p><h1 id="page-title">Restoring Balance<br />Through<br />Integrative Care</h1><p className="about-intro-description">Supporting the body as a connected, self-regulating system through a fusion of ancient wisdom and modern somatic practice.</p><div className="about-name"><PractitionerName /><span>Licensed Acupuncturist · NCBAHM Board Certified</span></div><div className="clinic-actions"><BookingEmbed /><a href="#karen-background" className="clinic-text-link">Meet the Practitioner<span aria-hidden="true">↓</span></a></div></div><figure><Image src="/images/karen-lau-airedale-v2.png" unoptimized alt="Dr. Karen Lau with her arms around an Airedale Terrier" width={1023} height={1538} priority sizes="(max-width: 700px) 90vw, 40vw" /></figure></section>
      <section className="about-approach inner-editorial" aria-labelledby="approach-title"><div><p id="approach-title" className="clinic-eyebrow" role="heading" aria-level={2}>Our integrative approach</p></div><div className="inner-prose">
              <p className="text-gray-600 leading-relaxed">
                Our integrative care approach combines the Alexander Technique, Craniosacral Therapy, Traditional Chinese Medicine and Sound Therapy to support the body as a connected, self-regulating system. Rather than treating isolated symptoms, this approach focuses on improving nervous system balance, movement efficiency, circulation, and overall physiological regulation.
              </p>
              <p className="text-gray-600 leading-relaxed">
                The Alexander Technique addresses posture and movement habits, reducing unnecessary tension and improving coordination in daily life. Craniosacral Therapy gently calms the nervous system, releases deep-held restrictions, and supports stress recovery. Traditional Chinese Medicine helps restore internal balance, support pain relief, and promote healthy organ and nervous system function. Sound Therapy further enhances relaxation and emotional regulation through soothing vibration and frequency.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Together, these therapies work synergistically to reduce stress, improve physical comfort, enhance body awareness, and support long-term well-being. Treatments are individualized and designed to help the body shift out of chronic tension or stress and into a state where healing, resilience, and optimal function can occur naturally.
              </p>
            </div></section>
      <section className="about-pillars" aria-labelledby="pillars-title"><div className="inner-section-heading"><div><h2 id="pillars-title" className="clinic-eyebrow">The four pillars of care</h2><p className="pillars-subtitle">An interdisciplinary blend of therapies designed for total well-being.</p></div><Link className="clinic-text-link" href="/services">Clinic Service<span aria-hidden="true">↗</span></Link></div><div className="about-pillar-grid">{pillars.map((pillar, index) => <article key={pillar.name}><span className="clinic-eyebrow">0{index + 1}</span><h3>{pillar.name}</h3><p>{pillar.description}</p><Link href={pillar.href} className="clinic-text-link">Learn more<span aria-hidden="true">↗</span></Link></article>)}</div></section>
      <section id="karen-background" className="about-background inner-editorial" aria-labelledby="background-title"><div><p className="clinic-eyebrow">MEET THE PRACTITIONER</p><PractitionerName id="background-title" /><div className="about-credentials"><Image src="/images/ncbahm-acupuncture-badge.png" alt="NCBAHM Certified Diplomate in Acupuncture" width={1200} height={1200} sizes="120px" /><Link className="clinic-text-link" href="/is-your-acupuncturist-board-certified">About board certification<span aria-hidden="true">↗</span></Link></div></div><div className="inner-prose">
              <p className="mb-6">
                Dr. Karen Lau is a distinguished clinician, scholar, educator, and performing artist specializing in cello, Traditional Chinese Medicine (TCM), integrative health care, and somatic education. She is board certified by the National Certification Board for Acupuncture and Herbal Medicine (NCBAHM) and is a state-licensed acupuncturist with advanced clinical and academic training in both China and the United States.
              </p>

              <p className="mb-6">
                Dr. Lau holds a Doctoral degree in Acupuncture, with a clinical focus encompassing integrative cancer care, nervous system regulation, reproductive health, pain management, and comprehensive wellness. Her advanced training in Chinese herbal medicine was conducted under the mentorship of Professor Yi Pan, a distinguished educator and practitioner of Traditional Chinese Medicine and a professor at Guangzhou University of Chinese Medicine. This specialized training has contributed to her sophisticated understanding of classical herbal theory, clinical formulation, and the integration of traditional therapeutic principles with contemporary health-care approaches.
              </p>

              <p className="mb-6">
                In addition to her expertise in acupuncture and Chinese medicine, Dr. Lau is an internationally certified instructor of the Alexander Technique, a discipline emphasizing functional movement, postural coordination, body awareness, and neuromuscular re-education. She integrates these principles into her clinical and educational practice, developing a multidisciplinary approach that bridges traditional medicine, movement science, somatic awareness, and functional rehabilitation.
              </p>

              <p className="mb-6">
                Dr. Lau also holds a Doctoral degree in Cello Performance, reflecting her extensive scholarly and artistic training, as well as her longstanding commitment to precision, embodied awareness, and excellence in performance. Since 2013, she has taught string-related courses at Frostburg State University, contributing to the university&apos;s music education. Her teaching encompasses her extensive expertise in string performance, pedagogy, musicianship, and the relationship between musical performance and embodied awareness.
              </p>

              <p className="mb-6">
                Her unique interdisciplinary background in medicine, movement education, and music informs a highly integrative clinical and pedagogical philosophy—one that recognizes the dynamic relationships among the nervous system, movement, perception, emotional well-being, and overall health. Her experience as both a clinician and university educator enables her to bring together scientific inquiry, traditional healing systems, somatic awareness, and artistic practice in innovative ways.
              </p>

              <p className="mb-6">
                Through the synthesis of music, TCM, somatic education, and neuromuscular re-education, Dr. Lau brings a distinctive interdisciplinary perspective to contemporary integrative health care and higher education. Her work is grounded in rigorous professional training, scholarly inquiry, artistic excellence, and a commitment to individualized, whole-person care.
              </p>
            <ul className="about-qualification-list"><li>NCBAHM Board Certified</li><li>Licensed Acupuncturist</li><li>Alexander Technique Instructor</li><li>DMA Cello Performance</li></ul></div></section>
      <VisitInvitation showContactLink={false} />
    </div></main><Footer /></>
  );
}
