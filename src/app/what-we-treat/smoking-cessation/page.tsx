import TreatmentPage from '@/components/TreatmentPage';
import { getTreatment } from '@/data/treatments';

const treatment = getTreatment('smoking-cessation');

export const metadata = treatment.metadata;

export default function Page() {
  return <TreatmentPage treatment={treatment} />;
}
