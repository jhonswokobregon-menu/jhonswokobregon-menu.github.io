import { useEffect } from "react";
import { X } from "lucide-react";
import { RESTAURANT_INFO } from "../data/menuData";

interface OriginalPosterModalProps {
  open: boolean;
  onClose: () => void;
}

export function OriginalPosterModal({
  open,
  onClose,
}: OriginalPosterModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Carta original de Jhon's Wok"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar carta original"
        className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#ED2033] text-white border border-white/60 hover:bg-[#C71627] transition-colors cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>
      <div
        className="relative max-w-6xl w-full max-h-[92vh] overflow-auto rounded-xl border border-white/25 bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={RESTAURANT_INFO.originalMenuImage}
          alt="Menú original de Jhon's Wok China Express"
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
}
