const CB_PROPS = [
  'backdrop-filter',
  'filter',
  'perspective',
  'rotate',
  'scale',
  'transform',
  'translate',
];

function isContainingBlock(element: HTMLElement, isFixed: boolean) {
  const style = getComputedStyle(element);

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

  // In Firefox/Chromium, `container-type` (size / inline-size) creates
  // a layout containment.
  const containerType = style.getPropertyValue('container-type');
  if (containerType && containerType !== 'normal') {
    return true;
  }

  // For `position: absolute`, also `position !== 'static'` creates a
  // containing block.
  // For `position: fixed`, the ancestor's `position` is NOT enough.
  if (!isFixed && style.position !== 'static') {
    return true;
  }

  return false;
}

export function getContainingBlock(element: HTMLElement) {
  const position = getComputedStyle(element).position;
  const isFixed = position === 'fixed';

  let parent = element.parentElement;
  while (parent && parent !== document.documentElement) {
    if (isContainingBlock(parent, isFixed)) {
      return parent;
    }

    parent = parent.parentElement;
  }

  return null;
}
