// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Props = Record<string, any>;

export function mergeProps(parentProps: Props, childProps: Props) {
  const overrideProps = { ...childProps };

  for (const prop in childProps) {
    const parentPropValue = parentProps[prop];
    const childPropValue = childProps[prop];

    if (prop === 'data-slot') {
      overrideProps[prop] = `${parentPropValue} ${childPropValue}`;
    } else if (prop === 'className') {
      overrideProps[prop] = mergeStringsProps(parentPropValue, childPropValue);
    } else if (prop === 'style') {
      overrideProps[prop] = { ...parentPropValue, ...childPropValue };
    } else if (['aria-describedby', 'aria-controls'].includes(prop)) {
      overrideProps[prop] = mergeStringsProps(childPropValue, parentPropValue);
    } else if (/^on[A-Z]/.test(prop)) {
      // merge if exists on both
      if (parentPropValue && childPropValue) {
        overrideProps[prop] = (...args: unknown[]) => {
          const result = childPropValue(...args);
          parentPropValue(...args);

          return result;
        };
      } else if (parentPropValue) {
        overrideProps[prop] = parentPropValue;
      }
    }
  }

  return { ...parentProps, ...overrideProps };
}

function mergeStringsProps(...values: unknown[]) {
  const strings = new Set<string>();
  for (const value of values) {
    if (typeof value !== 'string') continue;
    for (const str of String(value).trim().split(/\s+/)) {
      if (str) strings.add(str);
    }
  }
  return strings.size > 0 ? Array.from(strings).join(' ') : undefined;
}
