import { useEffect, type PropsWithChildren } from 'react';

let guards: { before: HTMLElement; after: HTMLElement } | null = null;
let count = 0;

export const FocusGuards = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    if (!guards) {
      guards = {
        before: createGuardElement(),
        after: createGuardElement(),
      };
    }

    const { before, after } = guards;
    document.body.insertAdjacentElement('afterbegin', before);
    document.body.insertAdjacentElement('beforeend', after);
    count++;
    return () => {
      if (count === 1) {
        guards?.before.remove();
        guards?.after.remove();
        guards = null;
      }
      count = Math.max(0, count - 1);
    };
  }, []);

  return children;
};

FocusGuards.displayName = 'FocusGuards';

function createGuardElement() {
  const element = document.createElement('span');
  element.setAttribute('data-focus-guard', '');
  element.tabIndex = 0;
  element.style.outline = 'none';
  element.style.opacity = '0';
  element.style.position = 'fixed';
  element.style.pointerEvents = 'none';
  return element;
}
