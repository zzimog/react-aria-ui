/**
 * Capitalizes the first letter of a given string.
 *
 * @param str The string to capitalize.
 * @returns The string with its first letter capitalized.
 */
export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
