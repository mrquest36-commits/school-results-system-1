"use client";

// ============================================================================
// Modal
//
// Reusable modal component.
// ============================================================================

import { ReactNode } from "react";
import { X } from "lucide-react";

type ModalProps = {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({
  title,
  open,
  onClose,
  children,
}: ModalProps) {

  if (!open) return null;

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">

        {/* ---------------------------------------------------------- */}
        {/* Header */}
        {/* ---------------------------------------------------------- */}

        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

          <h2 className="text-xl font-semibold text-slate-900">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        {/* ---------------------------------------------------------- */}
        {/* Content */}
        {/* ---------------------------------------------------------- */}

        <div className="max-h-[70vh] overflow-y-auto p-6">

          {children}

        </div>

      </div>

    </div>

  );
}