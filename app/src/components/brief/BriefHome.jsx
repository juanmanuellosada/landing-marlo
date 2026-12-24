import BriefLayout from './BriefLayout';
import BriefCards from './BriefCards';
import { briefPath } from '../../lib/briefLinks';

const BriefHome = () => (
  <BriefLayout>
    <section className="py-16 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <h1 className="bg-white text-brand-orange py-2 px-10 rounded-full text-2xl md:text-3xl font-garet font-bold shadow-md text-center">
            Contanos sobre tu marca
          </h1>
        </div>
        <p className="text-center text-lg font-garet text-white/90 max-w-2xl mx-auto mb-12">
          Elegí el brief del servicio que querés hacer. Necesitamos que respondas todas las preguntas: si alguna no aplica a tu marca, poné «No tengo» o «No sé».
        </p>
        <BriefCards hrefFor={briefPath} internal />
      </div>
    </section>
  </BriefLayout>
);

export default BriefHome;
