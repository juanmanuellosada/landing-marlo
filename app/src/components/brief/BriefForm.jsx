import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import BriefLayout from './BriefLayout';
import Badge from '../ui/Badge';
import { BRIEFS, FORM_INTRO, FORM_NOTE, NONE_HINT, isVisible, missingFields, otherKey } from '../../../shared/briefs';
import { briefPath } from '../../lib/briefLinks';

const INPUT_BASE =
  'w-full rounded-lg border bg-white px-4 py-3 text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-brand-orange transition';
const INPUT = `${INPUT_BASE} border-charcoal/15`;
const INPUT_INVALID = `${INPUT_BASE} border-red-600 border-2`;
const LABEL = 'block font-garet font-bold text-charcoal leading-snug';
const HINT = 'mt-1 text-sm text-charcoal/60 leading-snug';

const storageKey = (slug) => `marlo-brief-${slug}`;

const loadDraft = (slug) => {
  try {
    return JSON.parse(localStorage.getItem(storageKey(slug))) || {};
  } catch {
    return {};
  }
};

const Field = ({ field, answers, setAnswer, invalid }) => {
  const value = answers[field.id];
  const labelId = `${field.id}-label`;

  if (field.type === 'info') {
    return (
      <div className="rounded-xl bg-brand-orange/10 border border-brand-orange/30 p-5">
        <p className={LABEL}>{field.label}</p>
        {field.hint && <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">{field.hint}</p>}
      </div>
    );
  }

  const header = (
    <>
      <label id={labelId} htmlFor={field.id} className={LABEL}>
        {field.label}
      </label>
      {field.hint && <p className={HINT}>{field.hint}</p>}
      {field.allowNone && !field.compact && <p className={HINT}>{NONE_HINT}</p>}
    </>
  );

  if (field.type === 'radio') {
    return (
      <fieldset aria-labelledby={labelId}>
        <p id={labelId} className={LABEL}>{field.label}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {field.options.map((opt) => (
            <label
              key={opt.value}
              className={`cursor-pointer rounded-full border-2 px-5 py-2 text-sm font-bold transition-colors ${
                value === opt.value
                  ? 'bg-brand-orange border-brand-orange text-white'
                  : 'border-charcoal/20 text-charcoal hover:border-brand-orange'
              }`}
            >
              <input
                type="radio"
                name={field.id}
                value={opt.value}
                checked={value === opt.value}
                onChange={() => setAnswer(field.id, opt.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === 'checkbox') {
    const picked = Array.isArray(value) ? value : [];
    const toggle = (v) =>
      setAnswer(field.id, picked.includes(v) ? picked.filter((p) => p !== v) : [...picked, v]);
    const otherId = otherKey(field.id);
    return (
      <fieldset aria-labelledby={labelId}>
        <p id={labelId} className={LABEL}>{field.label}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          {field.options.map((opt) => (
            <label
              key={opt.value}
              className={`cursor-pointer rounded-full border-2 px-5 py-2 text-sm font-bold transition-colors ${
                picked.includes(opt.value)
                  ? 'bg-brand-orange border-brand-orange text-white'
                  : 'border-charcoal/20 text-charcoal hover:border-brand-orange'
              }`}
            >
              <input
                type="checkbox"
                checked={picked.includes(opt.value)}
                onChange={() => toggle(opt.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
        {field.otherLabel && (
          <div className="mt-3">
            <label htmlFor={otherId} className="text-sm font-bold text-charcoal/70">
              {field.otherLabel}:
            </label>
            <input
              id={otherId}
              type="text"
              maxLength={300}
              value={answers[otherId] || ''}
              onChange={(e) => setAnswer(otherId, e.target.value)}
              className={`${INPUT} mt-1`}
            />
          </div>
        )}
      </fieldset>
    );
  }

  if (field.type === 'rating') {
    return (
      <fieldset aria-labelledby={labelId}>
        <p id={labelId} className={LABEL}>{field.label}</p>
        {field.hint && <p className={HINT}>{field.hint}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <label
              key={n}
              className={`cursor-pointer w-11 h-11 flex items-center justify-center rounded-full border-2 font-bold transition-colors ${
                Number(value) === n
                  ? 'bg-brand-orange border-brand-orange text-white'
                  : 'border-charcoal/20 text-charcoal hover:border-brand-orange'
              }`}
            >
              <input
                type="radio"
                name={field.id}
                value={n}
                checked={Number(value) === n}
                onChange={() => setAnswer(field.id, n)}
                className="sr-only"
              />
              {n}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  const common = {
    id: field.id,
    name: field.id,
    value: value || '',
    'aria-invalid': invalid || undefined,
    'aria-describedby': invalid ? `${field.id}-error` : undefined,
    maxLength: field.maxLength || 5000,
    placeholder: field.placeholder,
    onChange: (e) => setAnswer(field.id, e.target.value),
    className: `${invalid ? INPUT_INVALID : INPUT} mt-2`,
  };

  return (
    <div>
      {header}
      {field.type === 'textarea' ? (
        <textarea rows={field.rows || 3} {...common} />
      ) : (
        <input
          type={field.type === 'email' ? 'email' : 'text'}
          inputMode={field.type === 'url' ? 'url' : undefined}
          {...common}
        />
      )}
    </div>
  );
};

const BriefForm = () => {
  const { slug } = useParams();
  const brief = BRIEFS[slug];
  const [answers, setAnswers] = useState(() => (brief ? loadDraft(slug) : {}));
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [attempted, setAttempted] = useState(false); // ya intentó enviar

  useEffect(() => {
    if (!brief || status === 'sent') return;
    try {
      localStorage.setItem(storageKey(slug), JSON.stringify(answers));
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  }, [answers, brief, slug, status]);

  const visible = useMemo(() => (field) => isVisible(field, answers), [answers]);

  // Después del primer intento de envío, las faltantes se recalculan al responder.
  const missingIds = useMemo(
    () => (brief && attempted ? new Set(missingFields(brief, answers).map((f) => f.id)) : new Set()),
    [brief, attempted, answers],
  );

  if (!brief) return <Navigate to={briefPath()} replace />;

  const setAnswer = (id, v) => setAnswers((prev) => ({ ...prev, [id]: v }));

  const goToField = (id) => {
    const el = document.getElementById(`field-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.querySelector('input:not([type="hidden"]), textarea')?.focus({ preventScroll: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const missing = missingFields(brief, answers);
    if (missing.length) {
      setAttempted(true);
      setStatus('idle');
      setError('');
      goToField(missing[0].id);
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brief: slug, answers, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok && Array.isArray(data.missing) && data.missing.length) {
        setAttempted(true);
        goToField(data.missing[0]);
      }
      if (!res.ok) throw new Error(data.error || 'No pudimos enviar el formulario.');
      setStatus('sent');
      try {
        localStorage.removeItem(storageKey(slug));
      } catch {
        /* nada */
      }
      document.querySelector('main')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    } catch (err) {
      setStatus('error');
      setError(err.message);
    }
  };

  if (status === 'sent') {
    return (
      <BriefLayout>
        <section className="py-24 px-6">
          <div className="max-w-2xl mx-auto bg-surface-cream text-charcoal rounded-2xl shadow-xl p-10 text-center space-y-4">
            <p className="text-5xl" aria-hidden="true">🧡</p>
            <h1 className="text-3xl font-garet font-bold">¡Gracias! Recibimos tu brief</h1>
            <p className="text-lg text-charcoal/80">
              Lo vamos a leer con atención y te escribimos pronto para seguir juntxs.
            </p>
          </div>
        </section>
      </BriefLayout>
    );
  }

  return (
    <BriefLayout>
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            to={briefPath()}
            className="inline-flex items-center gap-1 text-white/80 hover:text-white text-sm font-bold uppercase tracking-wide transition-colors"
          >
            ← Ver los briefs
          </Link>

          <div className="mt-6 bg-brand-dark p-6 md:p-8 text-center rounded-2xl shadow-xl">
            <h1 className="text-2xl md:text-4xl font-bold font-garet">
              <span aria-hidden="true">{brief.emoji} </span>
              {brief.title}
            </h1>
            <div className="mt-3 space-y-3 text-base md:text-lg font-garet text-white/85">
              {FORM_INTRO.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <p className="mt-4 bg-surface-cream text-charcoal/85 rounded-2xl shadow-xl border-l-8 border-brand-orange px-5 py-4 md:px-6 text-sm md:text-base leading-relaxed">
            {FORM_NOTE}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
            {brief.sections.map((section) => (
              <div
                key={section.title}
                className="bg-surface-cream text-charcoal rounded-2xl shadow-xl p-6 md:p-10 space-y-7"
              >
                <div>
                  <Badge className="text-base px-5 py-2">{section.title}</Badge>
                  {section.hint && <p className="mt-3 text-sm text-charcoal/60">{section.hint}</p>}
                </div>
                <div
                  className={
                    section.fields.some((f) => f.compact)
                      ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-7'
                      : 'space-y-7'
                  }
                >
                  {section.fields.filter(visible).map((field) => {
                    const invalid = missingIds.has(field.id);
                    const hasText = typeof answers[field.id] === 'string' && answers[field.id].trim();
                    return (
                      <div
                        key={field.id}
                        id={`field-${field.id}`}
                        className={`scroll-mt-24 ${field.compact ? '' : 'sm:col-span-2'}`}
                      >
                        <Field field={field} answers={answers} setAnswer={setAnswer} invalid={invalid} />
                        {invalid && (
                          <p id={`${field.id}-error`} className="mt-2 text-sm font-bold text-red-700">
                            {field.type === 'email' && hasText
                              ? 'Escribí un email válido.'
                              : 'Falta responder esta pregunta.'}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Honeypot: oculto para personas */}
            <div aria-hidden="true" className="hidden">
              <label>
                Sitio web
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </label>
            </div>

            {missingIds.size > 0 && (
              <p role="alert" className="bg-white text-brand-dark rounded-xl p-4 font-bold shadow-md">
                {missingIds.size === 1
                  ? 'Te falta responder 1 pregunta. La marcamos en rojo.'
                  : `Te faltan responder ${missingIds.size} preguntas. Las marcamos en rojo.`}
              </p>
            )}

            {status === 'error' && missingIds.size === 0 && (
              <p role="alert" className="bg-white text-brand-dark rounded-xl p-4 font-bold shadow-md">
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4">
              <p className="text-sm text-white/80">Tus respuestas se guardan en este dispositivo hasta que lo envíes.</p>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="bg-brand-dark text-white font-bold py-4 px-10 rounded-lg hover:brightness-110 transition-all shadow-lg tracking-wider disabled:opacity-60 disabled:cursor-wait"
              >
                {status === 'sending' ? 'Enviando…' : 'Enviar brief'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </BriefLayout>
  );
};

export default BriefForm;
