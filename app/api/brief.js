// Vercel Serverless Function — recibe un brief y lo envía por mail con Amazon SES.
//
// Sin claves guardadas: la función asume un rol de AWS con el token OIDC de Vercel
// (https://vercel.com/docs/oidc/aws). El rol solo puede enviar desde marlocomunica.com.ar.
// Variables de entorno:
//   AWS_ROLE_ARN     ARN del rol que asume la función (obligatoria)
//   EMAIL_FROM       remitente con dominio verificado en SES,
//                    ej: "Marlo comunica <briefs@marlocomunica.com.ar>" (obligatoria)
//   BRIEF_SES_REGION región de SES; por defecto sa-east-1 (no se usa AWS_REGION
//                    porque Vercel la pisa con la región de la función)
//   BRIEF_TO_EMAIL   destino (opcional); por defecto comunicamarlo@gmail.com
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';
import { awsCredentialsProvider } from '@vercel/oidc-aws-credentials-provider';
import { BRIEFS, EMAIL_RE, briefFields, isVisible, missingFields, otherKey } from '../shared/briefs.js';
import { checkRateLimit } from './_lib/auth.js';

let ses = null;

function getSes() {
  if (!ses) {
    ses = new SESv2Client({
      region: process.env.BRIEF_SES_REGION || 'sa-east-1',
      credentials: awsCredentialsProvider({
        roleArn: process.env.AWS_ROLE_ARN,
        audience: 'sts.amazonaws.com',
      }),
    });
  }
  return ses;
}

const DEFAULT_TO = 'comunicamarlo@gmail.com';
const MAX_TEXT = 5000;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const clean = (value, max = MAX_TEXT) =>
  typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim().slice(0, max) : '';

/** Normaliza y valida las respuestas contra la definición del brief. */
export function collectAnswers(brief, body) {
  const answers = [];
  const errors = [];
  const raw = body && typeof body.answers === 'object' && body.answers ? body.answers : {};

  for (const field of briefFields(brief)) {
    if (field.type === 'info') continue;

    if (!isVisible(field, raw)) continue;

    let value = '';
    if (field.type === 'checkbox') {
      const allowed = new Set(field.options.map((o) => o.value));
      const picked = Array.isArray(raw[field.id])
        ? raw[field.id].filter((v) => allowed.has(v))
        : [];
      const other = clean(raw[otherKey(field.id)], 300);
      if (other) picked.push(`${field.otherLabel || 'Otra'}: ${other}`);
      value = picked.join(', ');
    } else if (field.type === 'radio') {
      const v = raw[field.id];
      value = field.options.some((o) => o.value === v) ? v : '';
    } else if (field.type === 'rating') {
      const n = Number(raw[field.id]);
      value = Number.isInteger(n) && n >= 1 && n <= 10 ? `${n} / 10` : '';
    } else {
      value = clean(raw[field.id], field.maxLength || MAX_TEXT);
    }

    if (field.type === 'email' && value && !EMAIL_RE.test(value)) {
      errors.push(`${field.label}: el email no es válido.`);
    }
    answers.push({ field, value });
  }

  // Todas las preguntas visibles son obligatorias (sin aceptar solo espacios).
  const missing = missingFields(brief, raw);
  if (missing.length) {
    errors.push(
      missing.length === 1
        ? 'Falta responder 1 pregunta.'
        : `Faltan responder ${missing.length} preguntas.`,
    );
  }
  return { answers, errors, missing: missing.map((f) => f.id) };
}

function buildEmail(brief, answers) {
  const byId = Object.fromEntries(answers.map((a) => [a.field.id, a.value]));
  const sectionsHtml = brief.sections
    .map((section) => {
      const rows = section.fields
        .filter((f) => f.type !== 'info' && f.id in byId)
        .map((f) => {
          const value = byId[f.id];
          const shown = value
            ? escapeHtml(value).replace(/\n/g, '<br>')
            : '<span style="color:#9a8f86">Sin respuesta</span>';
          return `<tr><td style="padding:10px 0;border-bottom:1px solid #f0e3d0">
            <div style="font-weight:700;color:#371a09">${escapeHtml(f.label)}</div>
            ${f.hint ? `<div style="font-size:12px;color:#7a6a5e">${escapeHtml(f.hint)}</div>` : ''}
            <div style="height:4px"></div>
            <div style="color:#1a1a1a;line-height:1.5">${shown}</div></td></tr>`;
        })
        .join('');
      if (!rows) return '';
      return `<h2 style="font-size:16px;color:#fa5c04;margin:28px 0 4px">${escapeHtml(section.title)}</h2>
        <table width="100%" cellpadding="0" cellspacing="0">${rows}</table>`;
    })
    .join('');

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#fdf4e7;padding:24px;border-radius:12px">
    <div style="background:#fa5c04;color:#fff;padding:16px 20px;border-radius:10px;font-size:20px;font-weight:700">${escapeHtml(brief.title)}</div>
    ${sectionsHtml}
  </div>`;

  const text = brief.sections
    .map((section) => {
      const lines = section.fields
        .filter((f) => f.type !== 'info' && f.id in byId)
        .map((f) => `${f.label}${f.hint ? ` ${f.hint}` : ''}\n${byId[f.id] || 'Sin respuesta'}`);
      return lines.length ? `== ${section.title} ==\n\n${lines.join('\n\n')}` : '';
    })
    .filter(Boolean)
    .join('\n\n');

  const marca = byId.rs_rubro || '';
  const nombre = byId.nombre || '';
  const subject = `${brief.title}: ${nombre}${marca ? ` (${marca})` : ''}`.slice(0, 180);

  return { html, text: `${brief.title}\n\n${text}`, subject };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (checkRateLimit(req, { maxRequests: 5, windowMs: 60 * 60 * 1000 })) {
    return res.status(429).json({ error: 'Demasiados envíos. Probá de nuevo más tarde.' });
  }

  const body = req.body || {};

  // Honeypot anti-spam: los humanos no ven este campo.
  if (typeof body.website === 'string' && body.website.trim()) {
    return res.status(200).json({ ok: true });
  }

  const brief = BRIEFS[body.brief];
  if (!brief) return res.status(400).json({ error: 'Formulario desconocido.' });

  const { answers, errors, missing } = collectAnswers(brief, body);
  if (errors.length) return res.status(400).json({ error: errors.join(' '), missing });

  if (!process.env.AWS_ROLE_ARN || !process.env.EMAIL_FROM) {
    console.error('[brief] Falta AWS_ROLE_ARN o EMAIL_FROM');
    return res.status(503).json({
      error: 'El envío todavía no está configurado. Escribinos por WhatsApp y lo resolvemos.',
    });
  }

  const { html, text, subject } = buildEmail(brief, answers);
  const replyTo = answers.find((a) => a.field.id === 'email')?.value;

  try {
    await getSes().send(
      new SendEmailCommand({
        FromEmailAddress: process.env.EMAIL_FROM,
        Destination: { ToAddresses: [process.env.BRIEF_TO_EMAIL || DEFAULT_TO] },
        ...(replyTo ? { ReplyToAddresses: [replyTo] } : {}),
        Content: {
          Simple: {
            Subject: { Data: subject, Charset: 'UTF-8' },
            Body: {
              Html: { Data: html, Charset: 'UTF-8' },
              Text: { Data: text, Charset: 'UTF-8' },
            },
          },
        },
      }),
    );
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[brief] SES error:', err?.name, err instanceof Error ? err.message : String(err));
    return res.status(502).json({ error: 'No pudimos enviar el formulario. Probá de nuevo en unos minutos.' });
  }
}
