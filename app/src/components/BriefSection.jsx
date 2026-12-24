import Badge from './ui/Badge';
import Marquee from './Marquee';
import BriefCards from './brief/BriefCards';
import { briefHref } from '../lib/briefLinks';
import { CHOOSE_TEXT } from '../../shared/briefs';

const BriefSection = () => (
  <>
    <Marquee text="CONTANOS SOBRE TU MARCA ✵" textClassName="text-sm" />
    <section id="brief" className="py-20 px-8 md:px-20 bg-surface-cream text-charcoal">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-center mb-6">
          <Badge className="text-base px-5 py-2">📝 Empecemos tu proyecto</Badge>
        </div>
        <div className="text-center text-lg font-garet text-charcoal/80 max-w-2xl mx-auto mb-12 space-y-4">
          {CHOOSE_TEXT.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <BriefCards hrefFor={briefHref} />
      </div>
    </section>
  </>
);

export default BriefSection;
