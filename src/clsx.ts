import { cn } from './utils';

export const clsxPreset = {
  glass: [
    'gap-1',
    'p-1',
    'border',
    'shadow',
    'rounded-md',
    'backdrop-blur-sm',
    'bg-white/50',
    'border-border/25',
  ],
  input: [
    'opacity-80',
    'disabled:opacity-50',
    'not-disabled:hover:opacity-100',
  ],
  focus: [
    'outline-3',
    'outline-offset-1',
    'outline-transparent',
    'focus-visible:outline-purple-500/50',
  ],
  presence: [
    'data-[open=true]:animate-enter',
    'data-[open=false]:animate-exit',
  ],
};

export const clsx = {
  label: cn('text-sm', 'font-semibold'),
  input: cn(
    'w-auto',
    'min-w-0',
    'h-7',
    'px-2',
    'border',
    'rounded',
    'text-sm',
    'bg-white',
    'border-slate-400',
    ...clsxPreset.input,
    ...clsxPreset.focus
  ),
  menu: {
    bar: cn('flex', 'w-fit', 'my-2', ...clsxPreset.glass),
    item: cn(
      'inline-flex',
      'items-center',
      'gap-2',
      'px-2',
      'rounded',
      'text-sm/6',
      'whitespace-nowrap',
      'outline-0',
      'transition-colors',
      'focus:text-white',
      'focus:bg-purple-500',
      'aria-expanded:not-focus:bg-purple-200',
      'disabled:opacity-50',
      '[&_svg]:size-4',
      '[&_svg]:stroke-1'
    ),
    label: cn('px-1', 'text-xs/5', 'font-semibold', 'opacity-75'),
    separator: cn(
      'bg-black/25',
      'aria-[orientation=vertical]:w-px',
      'aria-[orientation=horizontal]:h-px'
    ),
  },
  trigger: cn(
    // Base appearance
    'inline-flex',
    'items-center',
    'px-1.5',
    'rounded-sm',
    'text-sm/6',
    'shadow',
    'cursor-pointer',
    'disabled:cursor-not-allowed',
    'transition-all',
    // Colors
    'text-white',
    'bg-purple-600',
    'not-disabled:hover:bg-purple-700',
    'shadow-purple-700/50',
    // State
    ...clsxPreset.input,
    // Focus outline
    ...clsxPreset.focus
  ),
  content: cn(
    'grid',
    'max-w-(--available-width)',
    ...clsxPreset.glass,
    ...clsxPreset.presence
  ),
};
