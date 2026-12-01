import { Native, type NativeProps } from '@lib/components';
import { useMergedRef } from '@lib/hooks';
import { POPPER_NAME, usePopperContext, type Anchor } from './popper-scope';

const DISPLAY_NAME = `${POPPER_NAME}.Anchor`;

type PopperAnchorProps = NativeProps<'div'> & {
  virtualAnchor?: Anchor;
};

export const PopperAnchor = (inProps: PopperAnchorProps) => {
  const { ref, virtualAnchor, ...props } = inProps;

  const context = usePopperContext(DISPLAY_NAME);
  const mergedRef = useMergedRef(ref, (node: HTMLElement) => {
    context.onAnchorChange(virtualAnchor || node);
  });

  return <Native.div ref={mergedRef} {...props} />;
};

PopperAnchor.displayName = DISPLAY_NAME;
