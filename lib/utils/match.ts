/**
 * Attempts to match a key against a record, falling back to a 'default' property if available.
 *
 * @param key The key to look up.
 * @param values The record of values containing an optional 'default' fallback.
 * @returns The matched value, the default, or undefined.
 */
export function match<V>(
  key: string,
  values: Record<string, V>
): V | undefined {
  return values[key] ?? values.default;
}
