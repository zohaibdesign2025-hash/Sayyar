import { useState, type ReactNode } from 'react';

interface FooterAccordionProps {
  title: string;
  children: ReactNode;
  theme?: 'light-black' | 'light-navy' | 'dark';
  defaultOpen?: boolean;
  className?: string;
  headingClassName?: string;
  hideDesktopHeading?: boolean;
}

export function FooterAccordion({
  title,
  children,
  theme = 'dark',
  defaultOpen = false,
  className = '',
  headingClassName = '',
  hideDesktopHeading = false,
}: FooterAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  const borderColor =
    theme === 'light-black'
      ? 'border-black/15'
      : theme === 'light-navy'
        ? 'border-[#002a5c]/15'
        : 'border-white/15';

  const textColor =
    theme === 'light-black'
      ? 'text-black'
      : theme === 'light-navy'
        ? 'text-[#002a5c]'
        : 'text-white';

  const barColor =
    theme === 'light-black'
      ? 'bg-black'
      : theme === 'light-navy'
        ? 'bg-[#002a5c]'
        : 'bg-white';

  const ringColor =
    theme === 'light-black'
      ? 'border-black/20'
      : theme === 'light-navy'
        ? 'border-[#002a5c]/20'
        : 'border-white/25';

  return (
    <div className={`border-b ${borderColor} md:border-b-0 ${className}`}>
      {/* Mobile accordion trigger with crisp animated + / − icon */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${open ? 'Collapse' : 'Expand'} ${title}`}
        className={`flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-opacity active:opacity-70 md:hidden ${textColor}`}
      >
        <span className={headingClassName}>{title}</span>
        <span
          className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${ringColor}`}
          aria-hidden="true"
        >
          {/* Horizontal bar (always visible → becomes − when open) */}
          <span className={`block h-[1.5px] w-3 ${barColor}`} />
          {/* Vertical bar (smoothly rotates & fades when open → + becomes −) */}
          <span
            className={`absolute block h-3 w-[1.5px] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${barColor} ${
              open ? 'rotate-90 scale-y-0 opacity-0' : 'rotate-0 scale-y-100 opacity-100'
            }`}
          />
        </span>
      </button>

      {/* Desktop static heading */}
      {!hideDesktopHeading && (
        <h3 className={`hidden md:block ${headingClassName}`}>{title}</h3>
      )}

      {/* Smooth grid-row collapsible body on mobile, always visible on desktop */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:!grid-rows-[1fr] md:!opacity-100 ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-5 pt-1 md:pb-0 md:pt-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
