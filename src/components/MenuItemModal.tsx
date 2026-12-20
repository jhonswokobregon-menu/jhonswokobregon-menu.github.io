import { useEffect } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import {
  MenuItem,
  RESTAURANT_INFO,
  buildWhatsAppUrl,
} from "../data/menuData";

interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function MenuItemModal({ item, onClose }: MenuItemModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const fullTitle = item.scriptTitle
    ? `${item.title} ${item.scriptTitle}`
    : item.title;

  const whatsappMessage = `Hola Jhon's Wok, me interesa ordenar: ${fullTitle} ($${item.price}).`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-item-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-seigaiha border-2 border-[#FFFAFA] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle"
          className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white hover:bg-black transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image preview */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#1a0507] flex items-center justify-center">
          <img
            src={item.image}
            alt={fullTitle}
            referrerPolicy="no-referrer"
            className={
              item.image.endsWith(".png")
                ? "h-full w-auto max-w-[90%] object-contain py-3 drop-shadow-plate"
                : "h-full w-full object-cover"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-4">
            <div className="min-w-0">
              {item.priceUnit && (
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FFD447]">
                  {item.priceUnit}
                </p>
              )}
              <h2
                id="modal-item-title"
                className="font-blades text-3xl sm:text-4xl text-white leading-tight text-shadow-menu"
              >
                {item.scriptTitle ? (
                  <span className="inline-flex flex-wrap items-baseline gap-x-2">
                    <span>{item.title}</span>
                    <span className="font-forte text-3xl sm:text-4xl text-white">
                      {item.scriptTitle}
                    </span>
                  </span>
                ) : (
                  item.title
                )}
              </h2>
            </div>
            <span className="font-blades tabular-nums text-4xl sm:text-5xl text-[#FFD447] leading-none shrink-0 text-shadow-menu">
              ${item.price}
            </span>
          </div>
        </div>

        {/* Details & direct contact actions */}
        <div className="p-5 sm:p-6 bg-[#0b0b0b]/95 text-[#FFFAFA] space-y-5">
          {item.subtitle && (
            <p className="font-blades text-lg sm:text-xl text-[#FFD447] tracking-wide">
              {item.subtitle}
            </p>
          )}

          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            {item.description}
          </p>

          {item.items && item.items.length > 0 && (
            <div className="border-t border-white/15 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/65 mb-2.5">
                Incluye
              </p>
              <ul className="space-y-1.5">
                {item.items.map((line) => (
                  <li
                    key={line}
                    className="flex items-center gap-2.5 font-blades text-lg text-white tracking-wide"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#ED2033] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#1FA855] hover:bg-[#178A44] px-4 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Pedir por WhatsApp
            </a>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#ED2033] hover:bg-[#C71627] px-4 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap"
            >
              <Phone className="h-4 w-4 shrink-0" />
              Llamar {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
