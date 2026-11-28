"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export default function Dialog({ id, title, open, onClose, children, className }: {
  id: string;
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;

    const trigger = document.activeElement;
    dialog.showModal();
    closeButton.current?.focus();
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <dialog
      id={id}
      ref={ref}
      className={className}
      aria-labelledby={id + "-title"}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="dialog-content">
        <div className="dialog-heading">
          <h2 id={id + "-title"}>{title}</h2>
          <button ref={closeButton} className="icon-button" type="button" onClick={onClose} aria-label={"Close " + title.toLowerCase()}>×</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
