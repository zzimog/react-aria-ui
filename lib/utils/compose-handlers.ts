/**
 * Combines a user-provided handler (`propHandler`) with a component's internal
 * handler (`customHandler`) into a single function.
 *
 * `propHandler` always runs first. `customHandler` runs afterwards, unless
 * `propHandler` called `event.preventDefault()` and `checkPrevented` is `true`.
 * This lets consumers of the component opt out of its default behavior.
 *
 * @param propHandler - Handler supplied by the component's consumer.
 * @param customHandler - Internal handler, skipped if the event was default-prevented.
 * @param checkPrevented - If `true` (default), respects `event.defaultPrevented`.
 * If `false`, `customHandler` always runs.
 *
 * @returns A function that takes the event and runs both handlers in sequence.
 *
 * @example
 * <button onClick={composeHandlers(props.onClick, () => setOpen(true))} />
 */
export function composeHandlers<E extends { defaultPrevented: boolean }>(
  propHandler?: (event: E) => void,
  customHandler?: (event: E) => void,
  checkPrevented = true
) {
  return (event: E) => {
    propHandler?.(event);

    if (!checkPrevented || !event.defaultPrevented) {
      customHandler?.(event);
    }
  };
}
