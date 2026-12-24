/**
 * Definición de los formularios de brief.
 * Se usa en el front (render del formulario) y en la función /api/brief
 * (validación y armado del mail), así que es la única fuente de verdad.
 *
 * Tipos de campo:
 *   text | textarea | email | url  — texto libre
 *   radio     — una opción (options: [{ value, label }])
 *   checkbox  — varias opciones; `otherLabel` agrega un campo "Otra"
 *   rating    — número del 1 al 10
 *   info      — solo texto informativo (no se envía)
 * `showIf: { field, equals }` muestra el campo solo si otro campo tiene ese valor.
 *
 * Todas las preguntas son obligatorias (salvo `info`); una pregunta con `showIf`
 * se exige solo cuando está visible. `allowNone` muestra la ayuda para responder
 * "No aplica" en preguntas que no todas las marcas pueden contestar.
 */

export const NONE_HINT = 'Si no aplica o no tenés esta información, poné «No aplica» o «No lo sé».';

/** Texto de los lugares donde se elige el brief (sección de la web y portada). */
export const CHOOSE_TEXT = [
  'Elegí el servicio que te interesa y completá el brief respondiendo todas las preguntas con atención y compromiso. 📝',
  'Cada respuesta nos ayuda a conocer mejor tu marca y entender qué necesitás. ¡No te preocupes si tenés dudas! Vamos a acompañarte y guiarte durante el proceso para construir juntxs el mejor camino. ✨',
];

/** Texto del recuadro de arriba de cada formulario. */
export const FORM_INTRO = [
  '¿Tenés dudas sobre alguna respuesta? ¡No te preocupes! Vamos a acompañarte y orientarte durante todo el proceso.',
  'Recordá que todas las preguntas son obligatorias. Si alguna no aplica a tu marca o no tenés esa información, podés responder «No aplica» o «No lo sé».',
];

/** Cartel aparte, debajo del recuadro de cada formulario. */
export const FORM_NOTE =
  'Tené en cuenta que, a medida que avancemos, podemos hacerte algunas preguntas adicionales para profundizar en ciertos puntos y conocer mejor tu proyecto. Cuanto más detalladas y claras sean tus respuestas, mejor vamos a poder entender tu marca y trabajar en una propuesta que se ajuste a lo que necesitás. ✨';

const contactSection = {
  title: 'Tus datos',
  fields: [
    { id: 'nombre', type: 'text', label: 'Tu nombre', maxLength: 120 },
    { id: 'email', type: 'email', label: 'Tu email', maxLength: 200 },
  ],
};

export const BRIEFS = {
  'identidad-visual': {
    slug: 'identidad-visual',
    title: 'Brief de identidad visual',
    emoji: '🎨',
    cardText: 'Para crear o renovar el logo y la identidad de tu marca.',
    sections: [
      contactSection,
      {
        title: 'Sobre tu marca',
        fields: [
          { id: 'iv_01', type: 'textarea', label: '1. ¿Cuál es el nombre de la marca? ¿Tiene un significado? ¿Hay alguna historia importante detrás?' },
          { id: 'iv_02', allowNone: true, type: 'textarea', label: '2. ¿La marca tiene Instagram, Facebook u otras redes sociales? ¿Cuál es el usuario?' },
          { id: 'iv_03', type: 'textarea', label: '3. Describí en una oración de qué trata la marca. ¿Qué servicios o productos ofrece?' },
          { id: 'iv_04', type: 'textarea', label: '4. ¿Cuáles son los valores más importantes de la marca? (Confianza, compromiso, calidad, etc.).' },
          { id: 'iv_05', type: 'textarea', label: '5. ¿Cómo y quién es tu cliente ideal? ¿Qué edad tiene? ¿De qué género es? ¿A qué clase social pertenece?' },
          { id: 'iv_06', type: 'textarea', label: '6. ¿Quiénes son tus competidores directos? ¿Qué te gusta y qué no te gusta de sus marcas?' },
          { id: 'iv_07', type: 'textarea', label: '7. ¿Qué querés lograr con esta marca? (Más ventas, más profesionalismo, llegar a un público nuevo, etc.).' },
        ],
      },
      {
        title: 'Estilo e imagen',
        fields: [
          { id: 'iv_08', allowNone: true, type: 'textarea', label: '8. Dejame links de referencias visuales que te gusten (Instagram, logos, paletas de colores, ilustraciones, etc.). Si querés, podés armar un tablero de Pinterest y compartirme el link.' },
          { id: 'iv_09', type: 'textarea', label: '9. Usá adjetivos para describir el aspecto y la imagen deseada para tu marca.' },
          { id: 'iv_10', type: 'textarea', label: '10. ¿Hay algún isotipo (ícono, dibujo o monograma) que quieras que aparezca en el logo?' },
          { id: 'iv_11', allowNone: true, type: 'textarea', label: '11. ¿Tenés un logotipo actual? Si la respuesta es afirmativa, ¿qué elementos de ese logotipo te gustaría conservar?' },
          { id: 'iv_12', type: 'textarea', label: '12. ¿Tenés alguna preferencia de color o paleta de colores?' },
          { id: 'iv_13', type: 'textarea', label: '13. ¿Hay colores, estilos o referencias que definitivamente NO te gusten?' },
          { id: 'iv_14', type: 'textarea', label: '14. Si tu marca hablara, ¿cómo hablaría? (Formal, cercana, divertida, seria, etc.).' },
        ],
      },
    ],
  },

  redes: {
    slug: 'redes',
    title: 'Brief redes',
    emoji: '📲',
    cardText: 'Para que gestionemos el contenido y las redes de tu marca.',
    sections: [
      contactSection,
      {
        title: 'Sobre tu marca',
        fields: [
          { id: 'rs_rubro', type: 'text', label: '¿A qué rubro pertenece tu marca?' },
          { id: 'rs_productos', type: 'textarea', label: '¿Qué productos o servicios ofrecés? ¿Cuál es tu producto o servicio más fuerte?' },
          { id: 'rs_propios', type: 'textarea', label: '¿Tus productos son propios o revendés?', hint: '¿Hay algo importante que deba saber sobre cómo se producen o entregan?' },
          { id: 'rs_historia', type: 'textarea', label: 'Breve historia de tu marca:', hint: '¿Cómo nació? ¿Qué significa su nombre?' },
          { id: 'rs_antiguedad', type: 'text', label: '¿Hace cuánto tiempo está activa la marca?' },
        ],
      },
      {
        title: 'Redes sociales y página web',
        hint: 'Dejá los links o @',
        fields: [
          { id: 'rs_instagram', allowNone: true, type: 'text', placeholder: '@usuario, link o «No aplica»', label: 'Instagram', compact: true },
          { id: 'rs_facebook', allowNone: true, type: 'text', placeholder: '@usuario, link o «No aplica»', label: 'Facebook', compact: true },
          { id: 'rs_tiktok', allowNone: true, type: 'text', placeholder: '@usuario, link o «No aplica»', label: 'TikTok', compact: true },
          { id: 'rs_x', allowNone: true, type: 'text', placeholder: '@usuario, link o «No aplica»', label: 'X / Twitter', compact: true },
          { id: 'rs_web', allowNone: true, type: 'text', placeholder: '@usuario, link o «No aplica»', label: 'Web u otras', compact: true },
          {
            id: 'rs_identidad',
            type: 'radio',
            label: '¿Ya tenés una identidad visual?',
            options: [
              { value: 'Sí', label: 'Sí (adjuntala si podés)' },
              { value: 'No', label: 'No' },
            ],
          },
          {
            id: 'rs_identidad_link',
            allowNone: true,
            type: 'url',
            label: 'Link a tu identidad visual',
            hint: 'Por ejemplo, una carpeta de Google Drive o un PDF compartido.',
            showIf: { field: 'rs_identidad', equals: 'Sí' },
          },
        ],
      },
      {
        title: '🎯 Objetivos y estrategia',
        fields: [
          { id: 'rs_objetivos', type: 'textarea', label: '¿Qué querés lograr en el corto, mediano y largo plazo?', hint: '(Ventas, comunidad, posicionamiento, etc.)' },
          { id: 'rs_valoracion', type: 'rating', label: '¿Cómo estás hoy con tu marca?', hint: 'Valorala del 1 al 10 y contá brevemente por qué.' },
          { id: 'rs_valoracion_porque', type: 'textarea', label: '¿Por qué?', rows: 2 },
          { id: 'rs_clientes', type: 'textarea', label: '¿Cómo conseguís hoy tus clientes?', hint: '¿Tenés alguna estrategia comercial activa?' },
          { id: 'rs_vender_mas', type: 'textarea', label: '¿Qué productos o servicios te interesa vender más?', hint: '¿Por qué esos?' },
        ],
      },
      {
        title: '👥 Público y competencia',
        fields: [
          { id: 'rs_cliente_ideal', type: 'textarea', label: '¿Quién es tu cliente ideal?', hint: '(Edad, estilo de vida, intereses, etc.)' },
          { id: 'rs_publico_actual', type: 'textarea', label: '¿Qué público atraés actualmente?' },
          { id: 'rs_competencia', type: 'textarea', label: '¿Conocés a tu competencia?', hint: '¿Qué te diferencia de ellos?' },
        ],
      },
      {
        title: '🌈 Estilo e inspiración',
        fields: [
          { id: 'rs_marcas_gustan', allowNone: true, type: 'textarea', label: 'Marcas que te gustan por su identidad o redes (mínimo 2):', hint: '(Adjuntá links o @)' },
          { id: 'rs_no_gustan', type: 'textarea', label: '¿Qué estilos o redes NO te gustan?', hint: '¿Por qué?' },
          { id: 'rs_colores', type: 'textarea', label: '¿Qué colores y tipografías preferís?', hint: 'Adjuntá referencias si tenés.' },
          { id: 'rs_diseno', type: 'textarea', label: '¿Te imaginás algo puntual para tu diseño de contenido?', hint: '(Colores, formas, estilo visual…)' },
          { id: 'rs_palabras', type: 'text', label: '4 palabras que describan la imagen que querés para tu marca:', hint: 'Ej: profesional, alegre, minimalista, cálida...' },
        ],
      },
      {
        title: '🗣️ Comunicación',
        fields: [
          {
            id: 'rs_tono',
            type: 'checkbox',
            label: '¿Cómo hablás con tu audiencia?',
            options: [
              { value: 'Formal', label: 'Formal' },
              { value: 'Informal', label: 'Informal' },
              { value: 'Uso “vos”', label: 'Uso “vos”' },
              { value: 'Uso “tú”', label: 'Uso “tú”' },
            ],
            otherLabel: 'Otra',
          },
          { id: 'rs_temas', type: 'textarea', label: '¿Hay algún tema que sí o sí querés comunicar?', hint: '(Valores, causas, enfoque…)' },
          { id: 'rs_algo_mas', type: 'textarea', label: '¿Algo más que deba saber para representar bien tu marca?' },
        ],
      },
      {
        title: '✅ Para comenzar, necesito:',
        fields: [
          {
            id: 'rs_info_accesos',
            type: 'info',
            label: 'Acceso a Instagram y Facebook (usuario y contraseña, o acceso como administrador).',
            hint: 'Por seguridad, no escribas contraseñas en este formulario. Lo más simple es darme acceso de administración desde Meta Business Suite; si preferís otra forma, lo coordinamos por mensaje.',
          },
          {
            id: 'rs_drive',
            allowNone: true,
            type: 'url',
            label: 'Carpeta de Google Drive con:',
            hint: 'Mínimo 6 fotos y 2 videos de la marca (local, foto del local, entrada, etc.). En caso de no tener, se usarán imágenes de banco de imágenes sin copyright. En caso de que haya un dueño que vaya a aparecer en la marca, solicitamos al menos 2 fotos de esa persona. Idealmente organizados en carpetas (productos, equipo, local, etc.).',
            placeholder: 'https://drive.google.com/... o «No aplica»',
          },
        ],
      },
    ],
  },
};

export const BRIEF_LIST = Object.values(BRIEFS);

/** Todos los campos de un brief, en orden. */
export const briefFields = (brief) => brief.sections.flatMap((s) => s.fields);

/** Valor "Otra" de un checkbox se guarda en `${id}__otra`. */
export const otherKey = (id) => `${id}__otra`;

/** Si el campo se muestra con las respuestas actuales. */
export const isVisible = (field, raw) =>
  !field.showIf || (raw || {})[field.showIf.field] === field.showIf.equals;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Si el campo tiene una respuesta válida (sin contar espacios). */
export function isAnswered(field, raw) {
  const v = (raw || {})[field.id];
  if (field.type === 'checkbox') {
    const allowed = new Set(field.options.map((o) => o.value));
    const picked = Array.isArray(v) && v.some((x) => allowed.has(x));
    const other = (raw || {})[otherKey(field.id)];
    return picked || (typeof other === 'string' && other.trim() !== '');
  }
  if (field.type === 'radio') return field.options.some((o) => o.value === v);
  if (field.type === 'rating') {
    const n = Number(v);
    return v !== '' && v != null && Number.isInteger(n) && n >= 1 && n <= 10;
  }
  if (typeof v !== 'string' || v.trim() === '') return false;
  return field.type === 'email' ? EMAIL_RE.test(v.trim()) : true;
}

/** Campos visibles que faltan responder, en orden. */
export const missingFields = (brief, raw) =>
  briefFields(brief).filter(
    (f) => f.type !== 'info' && isVisible(f, raw) && !isAnswered(f, raw),
  );
