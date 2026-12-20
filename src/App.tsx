import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Eye,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  X,
} from "lucide-react";
import {
  ALL_MENU_ITEMS,
  ASSETS,
  BASES,
  FAMILIAR_COMBO,
  INDIVIDUAL_COMBOS,
  LITROS,
  MENU_CATEGORIES,
  MenuCategory,
  MenuItem,
  PHOTO_GALLERY,
  PLATILLOS,
  RESTAURANT_INFO,
  ROLLOS,
  WOK_COMBOS,
  buildWhatsAppUrl,
} from "./data/menuData";
import {
  CornerLattice,
  Lantern,
  MenuPlaque,
} from "./components/MenuOrnaments";
import { MenuItemModal } from "./components/MenuItemModal";
import { WokPreviewBuilder } from "./components/WokPreviewBuilder";
import { OriginalPosterModal } from "./components/OriginalPosterModal";

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function WokWordmark({
  variant = "dark",
  className = "h-7 sm:h-8 w-auto",
}: {
  variant?: "dark" | "white";
  className?: string;
}) {
  return (
    <img
      src={variant === "dark" ? RESTAURANT_INFO.wokMarkDark : RESTAURANT_INFO.wokMarkWhite}
      alt="Wok"
      referrerPolicy="no-referrer"
      className={`inline-block object-contain select-none ${className}`}
    />
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("todo");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [posterOpen, setPosterOpen] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);

  const normalizedQuery = normalizeText(searchQuery.trim());
  const isFilteredView =
    selectedCategory !== "todo" || normalizedQuery.length > 0;

  const filteredItems = useMemo(() => {
    return ALL_MENU_ITEMS.filter((item) => {
      const categoryMatch =
        selectedCategory === "todo" || item.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!normalizedQuery) return true;
      const haystack = normalizeText(
        [
          item.title,
          item.scriptTitle ?? "",
          item.subtitle ?? "",
          item.description,
          ...(item.items ?? []),
        ].join(" ")
      );
      return haystack.includes(normalizedQuery);
    });
  }, [selectedCategory, normalizedQuery]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.address);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      // Fallback: select text via temporary textarea
      const el = document.createElement("textarea");
      el.value = RESTAURANT_INFO.address;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2200);
    }
  };

  const openById = (id: string) => {
    const found = ALL_MENU_ITEMS.find((item) => item.id === id);
    if (found) setActiveItem(found);
  };

  return (
    <div className="min-h-screen bg-seigaiha text-[#FFFAFA] flex flex-col pb-16 md:pb-0">
      {/* Slim Top Navigation Bar (3-zone contract) */}
      <header className="sticky top-0 z-40 h-16 bg-[#0a0a0a]/95 backdrop-blur-xs border-b border-white/20">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            aria-label="Inicio — Jhon's Wok China Express"
            className="flex items-center shrink-0 hover:opacity-90 transition-opacity"
          >
            <img
              src={RESTAURANT_INFO.logoWhite}
              alt="Jhon's Wok China Express"
              referrerPolicy="no-referrer"
              className="h-12 sm:h-13 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90"
          >
            <a
              href="#menu-board"
              className="hover:text-[#FFD447] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Menú
            </a>
            <a
              href="#arma-tu-wok"
              className="hover:text-[#FFD447] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Combina tu Wok
            </a>
            <a
              href="#galeria"
              className="hover:text-[#FFD447] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Platillos
            </a>
            <a
              href="#ubicacion"
              className="hover:text-[#FFD447] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ubicación
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-[#ED2033] hover:bg-[#C71627] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span>Llamar</span>
            </a>
          </div>
        </div>
      </header>

      <main id="inicio" className="flex-1">
        {/* Hero Stage — Faithful Homage to the Printed Menu Poster */}
        <section className="relative overflow-hidden border-b-2 border-[#FFFAFA]/85">
          {/* Corner Lattice Motifs */}
          <div className="absolute top-3 left-3 sm:top-5 sm:left-5 opacity-95 z-10">
            <CornerLattice position="top-left" />
          </div>
          <div className="absolute top-3 right-3 sm:top-5 sm:right-5 opacity-95 z-10">
            <CornerLattice position="top-right" />
          </div>

          {/* Swaying Golden Lanterns (desktop & tablet accents) */}
          <div className="hidden sm:block absolute top-0 left-[22%] z-10 pointer-events-none animate-lantern">
            <Lantern size="sm" />
          </div>
          <div className="hidden sm:block absolute top-0 right-[12%] z-10 pointer-events-none animate-lantern-slow">
            <Lantern size="lg" />
          </div>
          <div className="hidden lg:block absolute top-0 left-[8%] z-10 pointer-events-none animate-lantern-slow">
            <Lantern size="md" />
          </div>

          <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-12 sm:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
              {/* Left Authentic Plate Cutout (from the menu image) */}
              <div className="hidden lg:flex lg:col-span-3 justify-center">
                <button
                  type="button"
                  onClick={() => openById("wok-2")}
                  aria-label="Ver detalle de Wok 2"
                  className="group relative cursor-pointer transition-transform duration-200 hover:scale-[1.03]"
                >
                  <img
                    src={ASSETS.comboPlate}
                    alt="Plato Jhon's Wok con arroz frito, res con brócoli y pollo a la naranja"
                    referrerPolicy="no-referrer"
                    className="w-64 xl:w-72 h-auto object-contain drop-shadow-plate"
                  />
                </button>
              </div>

              {/* Centerpiece: Torii + MENU Plaque + Official Actions */}
              <div className="lg:col-span-6 flex flex-col items-center text-center">
                <MenuPlaque title="MENU" />

                <p className="mt-4 max-w-xl text-sm sm:text-base font-medium text-[#FFFAFA] drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                  {RESTAURANT_INFO.address}
                </p>

                {/* Primary Contact & Location Buttons (No Shopping Cart) */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 w-full max-w-2xl">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#050505] hover:bg-[#1e1e1e] border border-[#FFFAFA] px-5 py-2.5 text-sm font-semibold text-[#FFFAFA] shadow-lg transition-colors whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 text-[#FFD447] shrink-0" />
                    <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1FA855] hover:bg-[#178A44] border border-white/80 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={RESTAURANT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FFD447] hover:bg-[#f2c42a] border border-[#050505]/30 px-5 py-2.5 text-sm font-bold text-[#050505] shadow-lg transition-colors whitespace-nowrap"
                  >
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>Cómo llegar</span>
                  </a>
                </div>

                {/* Quiet Action to view original poster */}
                <button
                  type="button"
                  onClick={() => setPosterOpen(true)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-[#FFD447] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="h-4 w-4 shrink-0" />
                  Ver carta original
                </button>
              </div>

              {/* Right Authentic Logo Lockup */}
              <div className="lg:col-span-3 flex flex-col items-center justify-center">
                <img
                  src={RESTAURANT_INFO.logoWhite}
                  alt="Logotipo oficial Jhon's Wok China Express"
                  referrerPolicy="no-referrer"
                  className="w-44 sm:w-52 lg:w-60 h-auto object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.28)]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Menu Controls (Category Filter Tabs + Quick Search) */}
        <section
          id="menu-board"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-white/60 pb-4">
            {/* Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Categorías del menú"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
            >
              {MENU_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      active
                        ? "bg-[#050505] border-[#FFD447] text-[#FFD447]"
                        : "bg-black/25 border-white/25 text-white hover:bg-black/45"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Live Dish Search */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar platillo o combo..."
                aria-label="Buscar platillo o combo"
                className="w-full min-h-[40px] rounded-lg bg-black/35 border border-white/40 pl-9 pr-9 py-2 text-sm text-white placeholder:text-white/65 focus:bg-black/55 focus:border-[#FFD447] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/75 hover:text-white cursor-pointer p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* BOARD VIEW: Faithful Recreation of the Printed Menu Layout */}
          {!isFilteredView ? (
            <div className="space-y-0 border-t-2 border-b-2 border-[#FFFAFA]/85">
              {/* Top 5-Column Menu Grid matching the poster */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 divide-y-2 md:divide-y-0 lg:divide-x-2 divide-[#FFFAFA]/75">
                {/* Column 1: Wok Individual & Wok Individual Especial */}
                <div className="lg:col-span-3 flex flex-col divide-y-2 divide-[#FFFAFA]/75">
                  {INDIVIDUAL_COMBOS.map((combo) => (
                    <button
                      key={combo.id}
                      type="button"
                      onClick={() => setActiveItem(combo)}
                      className="group flex-1 flex flex-col justify-between p-5 sm:p-6 text-left hover:bg-black/15 transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <WokWordmark variant="dark" className="h-8 sm:h-9" />
                          <span className="font-forte text-2xl sm:text-[28px] text-[#FFFAFA] leading-tight text-shadow-menu">
                            {combo.scriptTitle}
                          </span>
                        </div>
                        <p className="mt-2 font-blades text-2xl sm:text-[26px] text-[#050505] leading-snug">
                          {combo.subtitle}
                        </p>
                      </div>
                      <div className="mt-4 flex items-end justify-between gap-2">
                        <span className="text-xs font-semibold text-white/85 group-hover:text-[#FFD447] transition-colors">
                          Ver detalle →
                        </span>
                        <span className="font-blades tabular-nums text-5xl sm:text-[54px] text-[#FFFAFA] leading-none text-shadow-menu">
                          ${combo.price}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Columns 2, 3, 4: Wok 1, Wok 2, Wok 3 */}
                {WOK_COMBOS.map((combo, index) => (
                  <button
                    key={combo.id}
                    type="button"
                    onClick={() => setActiveItem(combo)}
                    className={`group lg:col-span-2 flex flex-col justify-between p-5 sm:p-6 text-left hover:bg-black/15 transition-colors cursor-pointer ${
                      index === 0 ? "md:border-l-2 md:border-[#FFFAFA]/75 lg:border-l-0" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <WokWordmark variant="dark" className="h-8 sm:h-9" />
                        <span className="font-blades text-4xl sm:text-[42px] text-[#050505] leading-none">
                          {combo.title.replace("Wok ", "")}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-1.5">
                        {combo.items?.map((line) => (
                          <li
                            key={line}
                            className="font-blades text-2xl sm:text-[25px] text-[#050505] leading-[1.12]"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 flex items-end justify-between gap-2">
                      <span className="text-xs font-semibold text-white/85 group-hover:text-[#FFD447] transition-colors">
                        Ver detalle →
                      </span>
                      <span className="font-blades tabular-nums text-5xl sm:text-[52px] text-[#FFFAFA] leading-none text-shadow-menu">
                        ${combo.price}
                      </span>
                    </div>
                  </button>
                ))}

                {/* Column 5: Platillos & Bases */}
                <div className="md:col-span-2 lg:col-span-3 flex flex-col divide-y-2 divide-[#FFFAFA]/75 border-t-2 md:border-t-2 lg:border-t-0 border-[#FFFAFA]/75">
                  {/* Platillos */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="font-blades text-3xl sm:text-4xl text-[#050505] leading-none">
                        Platillos
                      </h2>
                      <span className="font-blades tabular-nums text-4xl sm:text-5xl text-[#FFFAFA] leading-none text-shadow-menu">
                        $115
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1">
                      {PLATILLOS.map((dish) => (
                        <li key={dish.id}>
                          <button
                            type="button"
                            onClick={() => setActiveItem(dish)}
                            className="w-full text-left font-blades text-xl sm:text-[22px] text-[#050505] hover:text-[#FFFAFA] transition-colors leading-snug cursor-pointer"
                          >
                            {dish.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bases */}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="font-blades text-3xl sm:text-4xl text-[#050505] leading-none">
                        Bases
                      </h2>
                      <span className="font-blades tabular-nums text-4xl sm:text-5xl text-[#FFFAFA] leading-none text-shadow-menu">
                        $75
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1">
                      {BASES.map((base) => (
                        <li key={base.id}>
                          <button
                            type="button"
                            onClick={() => setActiveItem(base)}
                            className="w-full text-left font-blades text-xl sm:text-[22px] text-[#050505] hover:text-[#FFFAFA] transition-colors leading-snug cursor-pointer"
                          >
                            {base.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Horizontal Row: Wok Familiar */}
              <button
                type="button"
                onClick={() => setActiveItem(FAMILIAR_COMBO)}
                className="group w-full flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t-2 border-[#FFFAFA]/75 px-5 py-6 sm:px-8 hover:bg-black/15 transition-colors text-left cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <WokWordmark variant="dark" className="h-9 sm:h-11" />
                  <span className="font-forte text-3xl sm:text-4xl text-[#FFFAFA] leading-none text-shadow-menu">
                    {FAMILIAR_COMBO.scriptTitle}
                  </span>
                  <span className="font-blades text-2xl sm:text-3xl text-[#050505] leading-tight">
                    {FAMILIAR_COMBO.subtitle}
                  </span>
                </div>
                <div className="flex items-baseline gap-4 shrink-0">
                  <span className="text-xs sm:text-sm font-semibold text-white/90 group-hover:text-[#FFD447] transition-colors">
                    Ver detalle →
                  </span>
                  <span className="font-blades tabular-nums text-5xl sm:text-6xl text-[#FFFAFA] leading-none text-shadow-menu">
                    ${FAMILIAR_COMBO.price}
                  </span>
                </div>
              </button>

              {/* Horizontal Row: Litros */}
              <div className="border-t-2 border-[#FFFAFA]/75 px-5 py-5 sm:px-8">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2.5">
                  <h2 className="font-forte text-3xl sm:text-4xl text-[#FFFAFA] leading-none text-shadow-menu shrink-0">
                    Litros
                  </h2>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    {LITROS.map((litro, idx) => (
                      <span
                        key={litro.id}
                        className="inline-flex items-baseline gap-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveItem(litro)}
                          className="inline-flex items-baseline gap-1.5 hover:bg-black/20 rounded px-1.5 py-0.5 transition-colors cursor-pointer"
                        >
                          <span className="font-blades text-2xl sm:text-[26px] text-[#050505]">
                            {litro.title}
                          </span>
                          <span className="font-blades tabular-nums text-2xl sm:text-[28px] text-[#FFFAFA] text-shadow-menu">
                            ${litro.price}
                          </span>
                        </button>
                        {idx < LITROS.length - 1 && (
                          <span
                            className="text-[#FFFAFA]/80 font-bold select-none"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Horizontal Row: Rollos */}
              <div className="border-t-2 border-[#FFFAFA]/75 px-5 py-5 sm:px-8">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2.5">
                  <h2 className="font-forte text-3xl sm:text-4xl text-[#FFFAFA] leading-none text-shadow-menu shrink-0">
                    Rollos
                  </h2>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    {ROLLOS.map((rollo, idx) => (
                      <span
                        key={rollo.id}
                        className="inline-flex items-baseline gap-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveItem(rollo)}
                          className="inline-flex items-baseline gap-1.5 hover:bg-black/20 rounded px-1.5 py-0.5 transition-colors cursor-pointer"
                        >
                          <span className="font-blades text-2xl sm:text-[26px] text-[#050505]">
                            {rollo.title}
                          </span>
                          <span className="font-blades tabular-nums text-2xl sm:text-[28px] text-[#FFFAFA] text-shadow-menu">
                            ${rollo.price}
                          </span>
                        </button>
                        {idx < ROLLOS.length - 1 && (
                          <span
                            className="text-[#FFFAFA]/80 font-bold select-none"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* FILTERED / SEARCH RESULTS VIEW: Photo-backed Interactive Grid */
            <div>
              {filteredItems.length === 0 ? (
                <div className="rounded-xl border border-white/30 bg-black/25 p-10 text-center space-y-3">
                  <p className="font-blades text-3xl text-white">
                    No encontramos ese platillo
                  </p>
                  <p className="text-sm text-white/85">
                    Prueba con otra búsqueda como &ldquo;naranja&rdquo;, &ldquo;brócoli&rdquo;, &ldquo;chow mein&rdquo; o &ldquo;litro&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("todo");
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#050505] border border-[#FFD447] px-4 py-2 text-sm font-semibold text-[#FFD447] cursor-pointer"
                  >
                    Ver todo el menú
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="group flex flex-col overflow-hidden rounded-xl border-2 border-[#FFFAFA]/85 bg-[#0b0b0b]/95 text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#FFD447] shadow-xl cursor-pointer"
                    >
                      <div className="relative h-48 w-full overflow-hidden bg-[#1a0507] flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={
                            item.scriptTitle
                              ? `${item.title} ${item.scriptTitle}`
                              : item.title
                          }
                          referrerPolicy="no-referrer"
                          className={
                            item.image.endsWith(".png")
                              ? "h-full w-auto max-w-[85%] object-contain py-3 drop-shadow-plate group-hover:scale-105 transition-transform duration-200"
                              : "h-full w-full object-cover group-hover:scale-105 transition-transform duration-200"
                          }
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="absolute bottom-3 right-3 font-blades tabular-nums text-4xl text-[#FFD447] leading-none text-shadow-menu">
                          ${item.price}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                        <div>
                          {item.priceUnit && (
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#FFD447] mb-1">
                              {item.priceUnit}
                            </p>
                          )}
                          <h3 className="font-blades text-2xl sm:text-3xl text-white leading-tight">
                            {item.scriptTitle ? (
                              <span className="inline-flex flex-wrap items-baseline gap-x-2">
                                <span>{item.title}</span>
                                <span className="font-forte text-2xl sm:text-3xl text-white">
                                  {item.scriptTitle}
                                </span>
                              </span>
                            ) : (
                              item.title
                            )}
                          </h3>
                          {item.subtitle && (
                            <p className="mt-1 font-blades text-lg text-[#ED2033]">
                              {item.subtitle}
                            </p>
                          )}
                          <p className="mt-2 text-sm text-white/80 line-clamp-2">
                            {item.description}
                          </p>
                        </div>

                        <span className="text-xs font-semibold text-[#FFD447] group-hover:underline underline-offset-4">
                          Ver detalle y contactar →
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Interactive Wok Combination Preview (NO shopping cart) */}
        <div className="py-8 sm:py-10">
          <WokPreviewBuilder />
        </div>

        {/* Authentic Dish Photo Gallery (cropped directly from user's menu poster) */}
        <section
          id="galeria"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
          aria-labelledby="galeria-heading"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b-2 border-[#FFFAFA]/75 pb-4 mb-8">
            <h2
              id="galeria-heading"
              className="flex items-baseline gap-3 text-3xl sm:text-4xl leading-none"
            >
              <span className="font-blades text-[#050505]">Nuestros</span>
              <span className="font-forte text-[#FFFAFA] text-shadow-menu">
                Platillos
              </span>
            </h2>
            <p className="text-sm font-medium text-white/90">
              Toca cualquier foto para consultar ingredientes o pedir por WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {PHOTO_GALLERY.map((photo) => (
              <button
                key={photo.title}
                type="button"
                onClick={() => openById(photo.targetId)}
                className="group overflow-hidden rounded-xl border-2 border-[#FFFAFA]/85 bg-[#0b0b0b] text-left shadow-xl transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#FFD447] cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span className="absolute bottom-2.5 right-3 font-blades tabular-nums text-3xl text-[#FFD447] leading-none text-shadow-menu">
                    {photo.price}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-blades text-2xl text-white leading-tight">
                    {photo.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/75 line-clamp-2">
                    {photo.note}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Location, Contact & Brand Footer */}
      <footer
        id="ubicacion"
        className="relative overflow-hidden border-t-2 border-[#FFFAFA]/85 bg-seigaiha-dark"
      >
        <div className="hidden sm:block absolute bottom-3 left-3 opacity-85">
          <CornerLattice position="bottom-left" />
        </div>
        <div className="hidden sm:block absolute bottom-3 right-3 opacity-85">
          <CornerLattice position="bottom-right" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-10">
            {/* Official White Logo */}
            <div className="md:col-span-4 flex flex-col items-center">
              <img
                src={RESTAURANT_INFO.logoWhite}
                alt="Jhon's Wok China Express"
                referrerPolicy="no-referrer"
                className="w-48 sm:w-56 h-auto object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
              />
            </div>

            {/* Address & Direct Contact Buttons */}
            <div className="md:col-span-8 space-y-6 text-center md:text-left">
              <div>
                <h2 className="text-3xl sm:text-4xl flex flex-wrap items-baseline justify-center md:justify-start gap-x-2.5 leading-tight">
                  <span className="font-blades text-[#FFFAFA]">Visítanos en</span>
                  <span className="font-forte text-[#FFD447]">
                    Ciudad Obregón
                  </span>
                </h2>
                <p className="mt-3 text-base sm:text-lg font-medium text-white">
                  {RESTAURANT_INFO.address}
                </p>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FFD447] hover:underline underline-offset-4 cursor-pointer"
                >
                  {addressCopied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Dirección copiada
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar dirección
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#050505] hover:bg-[#1c1c1c] border border-white px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#FFD447] shrink-0" />
                  <span>Llamar {RESTAURANT_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1FA855] hover:bg-[#178A44] border border-white/80 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp {RESTAURANT_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#FFD447] hover:bg-[#f2c42a] px-5 py-3 text-sm font-bold text-[#050505] shadow-lg transition-colors whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>Abrir en Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/80">
            <p>© {new Date().getFullYear()} Jhon&apos;s Wok — China Express.</p>
            <button
              type="button"
              onClick={() => setPosterOpen(true)}
              className="hover:text-[#FFD447] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Ver menú original impreso
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Compact Quick-Contact Bar (<= 56px, zero shopping cart) */}
      <nav
        aria-label="Acciones rápidas de contacto"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#050505]/98 border-t border-white/25 grid grid-cols-3 divide-x divide-white/15"
      >
        <a
          href={RESTAURANT_INFO.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-white active:bg-white/10"
        >
          <Phone className="h-4 w-4 text-[#FFD447]" />
          <span>Llamar</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#4ADE80] active:bg-white/10"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href={RESTAURANT_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-[#FFD447] active:bg-white/10"
        >
          <MapPin className="h-4 w-4" />
          <span>Ubicación</span>
        </a>
      </nav>

      {/* Modals */}
      <MenuItemModal item={activeItem} onClose={() => setActiveItem(null)} />
      <OriginalPosterModal
        open={posterOpen}
        onClose={() => setPosterOpen(false)}
      />
    </div>
  );
}
