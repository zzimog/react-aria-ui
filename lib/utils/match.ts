type Value = string | number | symbol;

type Options<K extends Value, V> = Record<K, V> & {
  default?: V;
};

type Result<T extends Value, K extends Value, V> = [T] extends [K]
  ? V
  : V | undefined;

/**
 * Attempts to match a key against a record, falling back to a 'default' property if available.
 *
 * @param value The value to look up.
 * @param options The options, containing an optional 'default' fallback.
 * @returns The matched value, the default, or undefined.
 */
export function match<
  T extends Value,
  V,
  K extends Value = T extends Value ? T : never,
>(value: T, options: Options<K, V>): Result<T, K, V> {
  return (options[value as unknown as K] ?? options.default) as Result<T, K, V>;
}
