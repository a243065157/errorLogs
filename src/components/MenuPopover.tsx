import React, { useEffect, useRef } from 'react';

interface MenuPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLElement>;
  title?: string;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

const MenuPopover: React.FC<MenuPopoverProps> = ({
  isOpen,
  onClose,
  anchorRef,
  title,
  className = '',
  contentClassName = 'p-2',
  children
}) => {
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (anchorRef.current?.contains(target)) {
        return;
      }
      if (menuRef.current?.contains(target)) {
        return;
      }
      onClose();
    };

    document.addEventListener('mousedown', handleClick);
    return () => {
      document.removeEventListener('mousedown', handleClick);
    };
  }, [isOpen, onClose, anchorRef]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className={`absolute right-0 top-12 w-56 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface)] shadow-lg overflow-hidden z-20 ${className}`}
    >
      {title && (
        <div className='px-4 py-2 text-xs text-[var(--md-sys-color-on-surface-variant)] bg-[var(--md-sys-color-surface-container-low)] border-b border-[var(--md-sys-color-outline-variant)]'>
          {title}
        </div>
      )}
      <div className={contentClassName}>{children}</div>
    </div>
  );
};

export default MenuPopover;
