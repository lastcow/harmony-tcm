import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageIntro, VisitInvitation } from '@/components/ClinicPage';

export const metadata = {
  title: 'Fees & Insurance | Atlas Integrative Clinic',
  description: 'Treatment fees, visit durations, prepayment plans and insurance information for Atlas Integrative Clinic in Frostburg, Maryland.',
};

const fees = [
  { id: 'alexander', name: 'Alexander Technique', initial: '$145', initialTime: '60 minutes', followUp: '$125', followUpTime: '45 minutes' },
  { id: 'craniosacral', name: 'Craniosacral Therapy', initial: '$145', initialTime: '90 minutes', followUp: '$125', followUpTime: '60 minutes' },
  { id: 'tcm', name: 'Traditional Chinese Medicine', initial: '$165', initialTime: '120 minutes', followUp: '$125', followUpTime: '90 minutes' },
  { id: 'sound', name: 'Sound Therapy', initial: '$145', initialTime: '60 minutes', followUp: '$125', followUpTime: '45 minutes' },
  { id: 'cosmetic', name: 'Cosmetic & Beauty', initial: '$175', initialTime: '90 minutes', followUp: '$150', followUpTime: '60 minutes' },
];

export default function FeePage() {
  return (
    <><Header /><main id="main-content" className="clinic-inner" tabIndex={-1}><div className="clinic-container">
      <PageIntro eyebrow="Plan your visit" title="Fees & Insurance" description="Review treatment fees and appointment lengths, explore prepayment plans and check your insurance benefits before you arrive." />
      <nav className="inner-jump-links" aria-label="Fee page sections"><a href="#treatment-fees">Treatment fees<span aria-hidden="true">↓</span></a><a href="#prepayment">Prepayment plans<span aria-hidden="true">↓</span></a><a href="#insurance">Insurance<span aria-hidden="true">↓</span></a></nav>
      <section id="treatment-fees" className="fee-section" aria-labelledby="fees-title"><div className="inner-section-heading"><div><p className="clinic-eyebrow">Treatment fees</p><h2 id="fees-title">Know What to Expect</h2></div><p>Initial appointments allow time to get to know you.<br />Follow-up care builds on your treatment plan.</p></div>
        <div className="fee-table" role="table" aria-label="Treatment fees and visit durations"><div className="fee-table-head" role="row"><div role="columnheader">Therapy</div><div role="columnheader">New patient visit</div><div role="columnheader">Follow-up session</div></div>{fees.map(fee => <div className="fee-table-row" role="row" key={fee.id} id={fee.id}><h3 role="rowheader">{fee.name}</h3><div role="cell"><span className="fee-mobile-label">New patient visit</span><span className="fee-price">{fee.initial}</span><span className="fee-time">{fee.initialTime}</span></div><div role="cell"><span className="fee-mobile-label">Follow-up session</span><span className="fee-price">{fee.followUp}</span><span className="fee-time">{fee.followUpTime}</span></div></div>)}</div>
        <details className="fee-visit-details"><summary>What happens at a Chinese medicine appointment?<span aria-hidden="true">+</span></summary><div className="fee-visit-grid"><article><h3>Your first visit</h3><p>During your initial visit, you will complete the required intake paperwork and an informed consent form. Following check-in, a comprehensive discussion of your health history and treatment goals will take place. Based on this information, an individualized treatment plan will be developed, and your personalized acupuncture session will begin. After the treatment, any questions you may have will be addressed, further recommendations will be provided as appropriate, and assistance with scheduling follow-up visits will be offered to support continuity of care and your ongoing wellness.</p></article><article><h3>Follow-up care</h3><p>Follow-up sessions are designed to monitor progress, adjust treatment plans, and support long-term results. By assessing changes in symptoms, function, and overall well-being, we ensure your care remains effective and personalized. These sessions also provide guidance on lifestyle, self-care, and preventive strategies to maintain optimal health.</p></article></div></details>
      </section>
      <div className="fee-support-grid"><section id="prepayment" className="fee-plans" aria-labelledby="plans-title"><p className="clinic-eyebrow">Prepayment discount plans</p><h2 id="plans-title">Plan for Ongoing Care</h2><div className="fee-plan-options"><div><span>5 visits</span><strong>$575</strong></div><div><span>10 visits</span><strong>$1,000</strong></div></div></section>
      <section id="insurance" className="fee-insurance" aria-labelledby="insurance-title">
        <p className="clinic-eyebrow">Insurance</p>
        <h2 id="insurance-title">Check Your Benefits</h2>
        <p>Our practice accepts insurance only for Traditional Chinese Medicine (TCM) treatments. To ensure you have accurate information about your benefits, we offer pre-visit insurance verification. Please contact us to confirm your coverage before your appointment.</p>
      </section></div>
      <VisitInvitation showContactLink={false} />
    </div></main><Footer /></>
  );
}
