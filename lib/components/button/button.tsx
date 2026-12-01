import { Native, type NativeProps } from '@lib/components';
import { composeHandlers, focus } from '@lib/utils';

type ButtonProps = NativeProps<'button'>;

export const Button = (inProps: ButtonProps) => {
  const { onPointerDown, ...props } = inProps;
  const role = inProps.role !== 'button' ? 'button' : undefined;

  return (
    <Native.button
      role={role}
      {...props}
      onPointerDown={composeHandlers(onPointerDown, (event) => {
        focus(event.currentTarget);
      })}
    />
  );
};

Button.displayName = 'Button';
