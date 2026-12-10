/**
 * @todo Typize and refactor all of this AI generated mess.
 */

const CB_PROPS = new Set([
  'transform',
  'translate',
  'scale',
  'rotate',
  'perspective',
  'filter',
  'backdrop-filter',
]);

function createsContainingBlock(style, isFixed) {
  for (const prop of CB_PROPS) {
    const val = style.getPropertyValue(prop);
    if (val && val !== 'none') return true;
  }

  const contain = style.getPropertyValue('contain');
  if (
    contain &&
    (contain.includes('layout') ||
      contain.includes('paint') ||
      contain.includes('strict') ||
      contain.includes('content'))
  ) {
    return true;
  }

  const willChange = style.getPropertyValue('will-change');
  if (willChange) {
    const tokens = willChange.split(',').map((s) => s.trim());
    for (const prop of CB_PROPS) {
      if (tokens.includes(prop)) return true;
    }
    if (
      tokens.includes('contain') ||
      tokens.includes('layout') ||
      tokens.includes('paint')
    ) {
      return true;
    }
  }

  // In Firefox/Chromium, `container-type` (size / inline-size) crea un layout containment
  const containerType = style.getPropertyValue('container-type');
  if (containerType && containerType !== 'normal') {
    return true;
  }

  // Per `position: absolute`, anche `position !== 'static'` crea un containing block.
  // Per `position: fixed`, il `position` dell'antenato da solo NON basta.
  if (!isFixed && style.position !== 'static') {
    return true;
  }

  return false;
}

/**
 * Restituisce l'elemento che fa da containing block effettivo per `el`
 * (quando `el` ha `position: fixed` o `position: absolute`),
 * oppure `null` se il containing block è il viewport / initial containing block.
 */
export function getContainingBlock(el) {
  const elPosition = getComputedStyle(el).position;
  const isFixed = elPosition === 'fixed';

  let parent = el.parentElement;

  while (parent && parent !== document.documentElement) {
    const style = getComputedStyle(parent);

    // Nota: un antenato con `position: fixed` NON crea un containing block per
    // un discendente `position: fixed` a meno che non abbia una proprietà tra
    // quelle controllate sopra (transform, filter, contain, ecc.).
    if (createsContainingBlock(style, isFixed)) {
      return parent;
    }

    parent = parent.parentElement;
  }

  return null;
}
