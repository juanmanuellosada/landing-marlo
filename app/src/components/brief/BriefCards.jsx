import { Link } from 'react-router-dom';
import { BRIEF_LIST } from '../../../shared/briefs';

/**
 * Tarjetas para elegir un brief. `hrefFor` decide el destino: en la landing
 * apunta al subdominio; dentro de la app de briefs, a la ruta interna.
 */
const BriefCards = ({ hrefFor, internal = false }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {BRIEF_LIST.map((brief) => {
      const href = hrefFor(brief.slug);
      const className =
        'group bg-white text-charcoal p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300 flex flex-col gap-4';
      const inner = (
        <>
          <span className="text-4xl" aria-hidden="true">{brief.emoji}</span>
          <h3 className="text-2xl font-garet font-bold">{brief.title}</h3>
          <p className="text-base leading-relaxed text-charcoal/80 flex-1">{brief.cardText}</p>
          <span className="self-start bg-brand-orange text-white font-bold py-3 px-6 rounded-lg group-hover:bg-brand-dark transition-colors shadow-md tracking-wider">
            Completar brief →
          </span>
        </>
      );
      return internal || !href.startsWith('http') ? (
        <Link key={brief.slug} to={href} className={className}>{inner}</Link>
      ) : (
        <a key={brief.slug} href={href} className={className}>{inner}</a>
      );
    })}
  </div>
);

export default BriefCards;
