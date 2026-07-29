"use client";

import { Button } from "./Button";
import { Modal } from "./Modal";

export function ConfirmationDialog({
  open,
  title,
  description,
  confirmLabel,
  onConfirm,
  onClose
}: {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Modal open={open} title={title} description={description} onClose={onClose}>
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose} aria-label="Cancel action">Cancel</Button>
        <Button onClick={onConfirm} aria-label={confirmLabel}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}

