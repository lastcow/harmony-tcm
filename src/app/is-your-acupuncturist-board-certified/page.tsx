import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function BoardCertifiedPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="clinic-inner certification" tabIndex={-1}>
        <div className="clinic-container">
          <section className="inner-intro">
            <div>
              <Link className="clinic-eyebrow" href="/services#acupuncture">← Acupuncture</Link>
              <h1>Is your acupuncturist board certified?</h1>
            </div>
            <time className="inner-intro-description" dateTime="2024-12-23">December 23, 2024</time>
          </section>
          <article className="inner-prose">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Dr. Karen Lau, DAc, DMA, Dipl.Ac., L.Ac., is board certified by the National Certification Board for Acupuncture and Herbal Medicine (NCBAHM), the national certifying organization responsible for assessing and validating professional competence in the practice of acupuncture and herbal medicine.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                Why board certification matters
              </h2>
              <p className="text-gray-700 mb-6">
                Board certification signifies advanced training and a sustained commitment to professional development within a given discipline. It assures that practitioners have met rigorous national standards of knowledge, skill, and clinical competence, exceeding minimum state licensure requirements and promoting higher quality and consistency of care.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                What NCBAHM certification means
              </h2>
              <p className="text-gray-700 mb-4">
                The NCBAHM offers several designations:
              </p>
              <ul className="list-none space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-sage-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700"><strong>Diplomate of Acupuncture (Dipl.Ac.)</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-sage-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700"><strong>Diplomate of Chinese Herbology (Dipl.C.H.)</strong></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-sage-500 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700"><strong>Diplomate of Oriental Medicine (Dipl.O.M.)</strong>, which combines both tracks</span>
                </li>
              </ul>

              <div className="article-quote">
                <p className="text-gray-700 italic">
                  &ldquo;Maryland is home to over one thousand practicing acupuncturists,&rdquo; Dr. Lau explains. &ldquo;However, a review of the NCBAHM database indicates that only approximately 300 hold national board certification, a distinction that warrants careful consideration.&rdquo;
                </p>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">
                Certification versus safety
              </h2>
              <p className="text-gray-700 mb-6">
                &ldquo;Acupuncture is generally regarded as a low-risk therapeutic intervention,&rdquo; Dr. Lau notes. &ldquo;One of its strengths lies in its limited contraindications and relatively minimal risk profile. Nonetheless, patients should seek practitioners who have demonstrated the highest standards of education and clinical training. The Dipl.Ac. credential indicates attainment of advanced national certification beyond state licensure alone.&rdquo;
              </p>

              <p className="text-gray-700 mb-8">
                She further explains that academic credentials within the field are also evolving. &ldquo;Doctoral degrees in acupuncture or Oriental medicine are now available,&rdquo; Dr. Lau states. &ldquo;However, possession of a doctorate does not necessarily indicate completion of national board examinations.&rdquo; Accordingly, she recommends prioritizing NCBAHM certification. &ldquo;While patients may be unfamiliar with the specifics of a practitioner&apos;s educational background or doctoral specialization, selection of an NCBAHM-certified acupuncturist ensures that the practitioner meets the highest nationally standardized measures of competence.&rdquo;
              </p>

            <Link href="/contact" className="clinic-button">Contact the clinic <span aria-hidden="true">↗</span></Link>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
