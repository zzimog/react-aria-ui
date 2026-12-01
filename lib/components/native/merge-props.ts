// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Props = Record<string, any>;

export function mergeProps(parentProps: Props, childProps: Props) {
  const overrideProps = { ...childProps };

  for (const prop in childProps) {
    const parentPropValue = parentProps[prop];
    const childPropValue = childProps[prop];

    switch (prop) {
      case 'data-slot':
        overrideProps[prop] = `${parentPropValue} ${childPropValue}`;
        break;
      case 'className':
        overrideProps[prop] = mergeStrings(parentPropValue, childPropValue);
        break;
      case 'style':
        overrideProps[prop] = { ...parentPropValue, ...childPropValue };
        break;
      case 'aria-describedby':
      case 'aria-controls':
        overrideProps[prop] = mergeStrings(childPropValue, parentPropValue);
        break;
    }

    if (/^on[A-Z]/.test(prop)) {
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

function mergeStrings(...values: unknown[]) {
  const strings = new Set<string>();
  for (const value of values) {
    if (typeof value !== 'string') continue;
    for (const str of String(value).trim().split(/\s+/)) {
      if (str) strings.add(str);
    }
  }
  return strings.size > 0 ? Array.from(strings).join(' ') : undefined;
}
