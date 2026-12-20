import { useState } from "react";
import { Check, MessageCircle, Phone, RotateCcw } from "lucide-react";
import {
  BASES,
  PLATILLOS,
  RESTAURANT_INFO,
  buildWhatsAppUrl,
} from "../data/menuData";

type ComboPresetId =
  | "individual"
  | "especial"
  | "wok-1"
  | "wok-2"
  | "wok-3"
  | "familiar";

type BaseMode = "single" | "combinado";

interface WokSlotConfig {
  baseMode: BaseMode;
  singleBase: string;
  halfBaseA: string;
  halfBaseB: string;
  platillos: string[];
}

interface ComboPreset {
  id: ComboPresetId;
  label: string;
  script?: string;
  price: number;
  summary: string;
  isFamiliar?: boolean;
  maxPlatillosPerWok: number;
  extraNote?: string;
  defaultWok1: WokSlotConfig;
  defaultWok2?: WokSlotConfig;
}

const BASE_NAMES = BASES.map((b) => b.title);

const PRESETS: ComboPreset[] = [
  {
    id: "individual",
    label: "Wok",
    script: "Individual",
    price: 120,
    summary: "1 base (o combinada) · 1 platillo",
    maxPlatillosPerWok: 1,
    defaultWok1: {
      baseMode: "single",
      singleBase: "ARROZ",
      halfBaseA: "ARROZ",
      halfBaseB: "CHOW MEIN",
      platillos: ["POLLO A LA NARANJA"],
    },
  },
  {
    id: "especial",
    label: "Wok",
    script: "Especial",
    price: 160,
    summary: "1 base (o combinada) · 2 platillos",
    maxPlatillosPerWok: 2,
    defaultWok1: {
      baseMode: "single",
      singleBase: "ARROZ",
      halfBaseA: "ARROZ",
      halfBaseB: "CHOW MEIN",
      platillos: ["POLLO A LA NARANJA", "RES C/ BRÓCOLI"],
    },
  },
  {
    id: "wok-1",
    label: "Wok 1",
    price: 205,
    summary: "Arroz y Chow Mein · 2 platillos",
    maxPlatillosPerWok: 2,
    defaultWok1: {
      baseMode: "combinado",
      singleBase: "ARROZ",
      halfBaseA: "ARROZ",
      halfBaseB: "CHOW MEIN",
      platillos: ["RES C/ BRÓCOLI", "COMBINACIÓN CHINA"],
    },
  },
  {
    id: "wok-2",
    label: "Wok 2",
    price: 210,
    summary: "Arroz y Chop Suey · 2 platillos",
    maxPlatillosPerWok: 2,
    defaultWok1: {
      baseMode: "combinado",
      singleBase: "ARROZ",
      halfBaseA: "ARROZ",
      halfBaseB: "CHOP SUEY",
      platillos: ["RES C/ BRÓCOLI", "POLLO A LA NARANJA"],
    },
  },
  {
    id: "wok-3",
    label: "Wok 3",
    price: 215,
    summary: "Arroz y Chow Mein · 2 platillos",
    maxPlatillosPerWok: 2,
    defaultWok1: {
      baseMode: "combinado",
      singleBase: "ARROZ",
      halfBaseA: "ARROZ",
      halfBaseB: "CHOW MEIN",
      platillos: ["POLLO A LA NARANJA", "POLLO BORRACHO"],
    },
  },
  {
    id: "familiar",
    label: "Wok",
    script: "Familiar",
    price: 390,
    summary: "2 woks por separado + rollito",
    isFamiliar: true,
    maxPlatillosPerWok: 1,
    extraNote: "Incluye rollito primavera (dos platos)",
    defaultWok1: {
      baseMode: "single",
      singleBase: "ARROZ",
      halfBaseA: "ARROZ",
      halfBaseB: "CHOW MEIN",
      platillos: ["POLLO A LA NARANJA"],
    },
    defaultWok2: {
      baseMode: "single",
      singleBase: "CHOW MEIN",
      halfBaseA: "ARROZ",
      halfBaseB: "CHOP SUEY",
      platillos: ["RES C/ BRÓCOLI"],
    },
  },
];

function cloneSlot(slot: WokSlotConfig): WokSlotConfig {
  return {
    ...slot,
    platillos: [...slot.platillos],
  };
}

function formatBase(slot: WokSlotConfig): string {
  if (slot.baseMode === "combinado") {
    return `Combinado (½ ${slot.halfBaseA} + ½ ${slot.halfBaseB})`;
  }
  return slot.singleBase;
}

interface WokSlotEditorProps {
  title?: string;
  slot: WokSlotConfig;
  maxPlatillos: number;
  onChange: (next: WokSlotConfig) => void;
  compact?: boolean;
}

function WokSlotEditor({
  title,
  slot,
  maxPlatillos,
  onChange,
  compact = false,
}: WokSlotEditorProps) {
  const handleSelectSingleBase = (base: string) => {
    onChange({
      ...slot,
      baseMode: "single",
      singleBase: base,
    });
  };

  const handleSelectCombinado = () => {
    const safeB =
      slot.halfBaseB !== slot.halfBaseA
        ? slot.halfBaseB
        : BASE_NAMES.find((b) => b !== slot.halfBaseA) ?? BASE_NAMES[1];
    onChange({
      ...slot,
      baseMode: "combinado",
      halfBaseB: safeB,
    });
  };

  const handleHalfAChange = (nextA: string) => {
    const nextB =
      nextA === slot.halfBaseB
        ? BASE_NAMES.find((b) => b !== nextA) ?? slot.halfBaseB
        : slot.halfBaseB;
    onChange({
      ...slot,
      baseMode: "combinado",
      halfBaseA: nextA,
      halfBaseB: nextB,
    });
  };

  const handleHalfBChange = (nextB: string) => {
    const nextA =
      nextB === slot.halfBaseA
        ? BASE_NAMES.find((b) => b !== nextB) ?? slot.halfBaseA
        : slot.halfBaseA;
    onChange({
      ...slot,
      baseMode: "combinado",
      halfBaseA: nextA,
      halfBaseB: nextB,
    });
  };

  const togglePlatillo = (dishTitle: string) => {
    const current = slot.platillos;
    if (current.includes(dishTitle)) {
      if (current.length > 1) {
        onChange({ ...slot, platillos: current.filter((d) => d !== dishTitle) });
      }
      return;
    }
    if (maxPlatillos === 1) {
      onChange({ ...slot, platillos: [dishTitle] });
      return;
    }
    if (current.length >= maxPlatillos) {
      onChange({ ...slot, platillos: [...current.slice(1), dishTitle] });
      return;
    }
    onChange({ ...slot, platillos: [...current, dishTitle] });
  };

  return (
    <div
      className={`space-y-5 ${
        title
          ? "rounded-xl bg-white/[0.04] border border-white/15 p-4 sm:p-5"
          : ""
      }`}
    >
      {title && (
        <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
          <h3 className="font-blades text-2xl text-[#FFD447] tracking-wide">
            {title}
          </h3>
          <span className="text-xs text-white/70">
            1 base (o combinada) · {maxPlatillos}{" "}
            {maxPlatillos === 1 ? "platillo" : "platillos"}
          </span>
        </div>
      )}

      <div
        className={
          compact
            ? "space-y-5"
            : "grid grid-cols-1 lg:grid-cols-12 gap-6"
        }
      >
        {/* Base selection + Combinado option */}
        <div className={compact ? "space-y-3" : "lg:col-span-5 space-y-3"}>
          <div className="flex items-baseline justify-between gap-2 border-b border-white/15 pb-2">
            <h4 className="font-blades text-xl sm:text-2xl text-white">
              1. Elige <span className="text-[#FFD447]">1 base</span>
            </h4>
            <span className="text-xs text-white/70 whitespace-nowrap">
              {slot.baseMode === "combinado" ? "Mitad y mitad" : "Base completa"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {BASES.map((base) => {
              const selected =
                slot.baseMode === "single" && slot.singleBase === base.title;
              return (
                <button
                  key={base.id}
                  type="button"
                  onClick={() => handleSelectSingleBase(base.title)}
                  className={`w-full flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors cursor-pointer border ${
                    selected
                      ? "bg-[#ED2033]/90 border-[#FFFAFA] text-white"
                      : "bg-white/5 border-white/10 text-white/85 hover:bg-white/10"
                  }`}
                >
                  <span className="font-blades text-lg sm:text-xl tracking-wide">
                    {base.title}
                  </span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full shrink-0 ${
                      selected
                        ? "bg-[#FFD447] text-black"
                        : "border border-white/30"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                </button>
              );
            })}

            {/* Combinado (mitad y mitad) option */}
            <button
              type="button"
              onClick={handleSelectCombinado}
              className={`w-full flex items-center justify-between gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors cursor-pointer border ${
                slot.baseMode === "combinado"
                  ? "bg-[#ED2033]/90 border-[#FFD447] text-white"
                  : "bg-white/5 border-white/15 text-white/90 hover:bg-white/10"
              }`}
            >
              <div>
                <span className="font-blades text-lg sm:text-xl tracking-wide block leading-tight">
                  COMBINADO
                </span>
                <span className="text-[11px] text-white/80 block leading-tight">
                  Mitad y mitad de dos bases
                </span>
              </div>
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full shrink-0 ${
                  slot.baseMode === "combinado"
                    ? "bg-[#FFD447] text-black"
                    : "border border-white/30"
                }`}
              >
                {slot.baseMode === "combinado" && (
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                )}
              </span>
            </button>
          </div>

          {/* Sub-selectors for half-and-half base */}
          {slot.baseMode === "combinado" && (
            <div className="rounded-lg bg-black/50 border border-[#FFD447]/45 p-3 space-y-3">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFD447]">
                  Mitad 1 (Primera base)
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {BASE_NAMES.map((baseName) => {
                    const active = slot.halfBaseA === baseName;
                    return (
                      <button
                        key={`a-${baseName}`}
                        type="button"
                        onClick={() => handleHalfAChange(baseName)}
                        className={`rounded-md px-2 py-2 text-xs font-blades tracking-wide transition-colors cursor-pointer border ${
                          active
                            ? "bg-[#FFD447] border-[#FFD447] text-[#050505]"
                            : "bg-white/5 border-white/15 text-white/85 hover:bg-white/15"
                        }`}
                      >
                        {baseName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFD447]">
                  Mitad 2 (Segunda base)
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {BASE_NAMES.map((baseName) => {
                    const active = slot.halfBaseB === baseName;
                    return (
                      <button
                        key={`b-${baseName}`}
                        type="button"
                        onClick={() => handleHalfBChange(baseName)}
                        className={`rounded-md px-2 py-2 text-xs font-blades tracking-wide transition-colors cursor-pointer border ${
                          active
                            ? "bg-[#FFD447] border-[#FFD447] text-[#050505]"
                            : "bg-white/5 border-white/15 text-white/85 hover:bg-white/15"
                        }`}
                      >
                        {baseName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Platillos selection */}
        <div className={compact ? "space-y-3" : "lg:col-span-7 space-y-3"}>
          <div className="flex items-baseline justify-between gap-2 border-b border-white/15 pb-2">
            <h4 className="font-blades text-xl sm:text-2xl text-white">
              2. Elige{" "}
              <span className="text-[#FFD447]">
                {maxPlatillos} {maxPlatillos === 1 ? "platillo" : "platillos"}
              </span>
            </h4>
            <span className="text-xs text-white/70 tabular-nums whitespace-nowrap">
              {slot.platillos.length}/{maxPlatillos}
            </span>
          </div>

          <div
            className={
              compact
                ? "grid grid-cols-1 sm:grid-cols-2 gap-2"
                : "grid grid-cols-1 sm:grid-cols-2 gap-2"
            }
          >
            {PLATILLOS.map((dish) => {
              const selected = slot.platillos.includes(dish.title);
              return (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => togglePlatillo(dish.title)}
                  className={`w-full flex items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left transition-colors cursor-pointer border ${
                    selected
                      ? "bg-[#ED2033]/90 border-[#FFFAFA] text-white"
                      : "bg-white/5 border-white/10 text-white/85 hover:bg-white/10"
                  }`}
                >
                  <span className="font-blades text-base sm:text-lg leading-tight tracking-wide">
                    {dish.title}
                  </span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full shrink-0 ${
                      selected
                        ? "bg-[#FFD447] text-black"
                        : "border border-white/30"
                    }`}
                  >
                    {selected && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WokPreviewBuilder() {
  const [presetId, setPresetId] = useState<ComboPresetId>("individual");
  const [wok1, setWok1] = useState<WokSlotConfig>(() =>
    cloneSlot(PRESETS[0].defaultWok1)
  );
  const [wok2, setWok2] = useState<WokSlotConfig>(() =>
    cloneSlot(PRESETS.find((p) => p.id === "familiar")!.defaultWok2!)
  );

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const handlePresetChange = (id: ComboPresetId) => {
    const next = PRESETS.find((p) => p.id === id) ?? PRESETS[0];
    setPresetId(id);
    setWok1(cloneSlot(next.defaultWok1));
    if (next.defaultWok2) {
      setWok2(cloneSlot(next.defaultWok2));
    }
  };

  const resetSelections = () => {
    setWok1(cloneSlot(preset.defaultWok1));
    if (preset.defaultWok2) {
      setWok2(cloneSlot(preset.defaultWok2));
    }
  };

  const displayPresetTitle = preset.script
    ? `${preset.label} ${preset.script}`
    : preset.label;

  const wok1BaseText = formatBase(wok1);
  const wok2BaseText = formatBase(wok2);

  const isSelectionComplete = preset.isFamiliar
    ? wok1.platillos.length === preset.maxPlatillosPerWok &&
      wok2.platillos.length === preset.maxPlatillosPerWok
    : wok1.platillos.length === preset.maxPlatillosPerWok;

  const summaryMessage = preset.isFamiliar
    ? `Hola Jhon's Wok, me gustaría pedir un ${displayPresetTitle} ($${preset.price}) con:\n- Wok 1 (Plato 1): Base ${wok1BaseText} | Platillo: ${wok1.platillos.join(", ")}\n- Wok 2 (Plato 2): Base ${wok2BaseText} | Platillo: ${wok2.platillos.join(", ")}\n- ${preset.extraNote}`
    : `Hola Jhon's Wok, me gustaría pedir un ${displayPresetTitle} ($${preset.price}) con:\n- Base: ${wok1BaseText}\n- Platillo(s): ${wok1.platillos.join(", ")}`;

  return (
    <section
      id="arma-tu-wok"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      aria-labelledby="builder-heading"
    >
      <div className="overflow-hidden rounded-2xl border-2 border-[#FFFAFA] bg-[#0a0a0a]/95 shadow-2xl">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/15 bg-seigaiha-dark px-5 py-5 sm:px-8">
          <div>
            <h2
              id="builder-heading"
              className="text-2xl sm:text-3xl text-white flex flex-wrap items-baseline gap-x-2.5 leading-tight"
            >
              <span className="font-blades tracking-wide">Combina tu</span>
              <span className="font-forte text-3xl sm:text-4xl text-[#FFD447]">
                Wok
              </span>
            </h2>
            <p className="mt-1 text-sm text-white/85">
              Elige tu paquete (incluyendo Wok 1, Wok 2, Wok 3 y Wok Familiar), selecciona base completa o combinada mitad y mitad, y personaliza tus platillos para enviar por WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={resetSelections}
            className="inline-flex items-center gap-1.5 self-start sm:self-center text-xs font-semibold text-white/85 hover:text-[#FFD447] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restablecer
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          {/* Step 1: Select combo size / preset */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PRESETS.map((option) => {
              const active = option.id === presetId;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handlePresetChange(option.id)}
                  className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left transition-all cursor-pointer border ${
                    active
                      ? "bg-[#ED2033] border-[#FFD447] text-white shadow-md"
                      : "bg-white/5 border-white/15 text-white/85 hover:bg-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-baseline gap-x-1.5 leading-none">
                      <span className="font-blades text-xl sm:text-2xl">
                        {option.label}
                      </span>
                      {option.script && (
                        <span className="font-forte text-xl text-white">
                          {option.script}
                        </span>
                      )}
                    </p>
                    <p className="mt-1.5 text-xs text-white/85 leading-snug">
                      {option.summary}
                    </p>
                  </div>
                  <span className="font-blades tabular-nums text-3xl text-[#FFD447] leading-none shrink-0">
                    ${option.price}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Preset note for Wok 1, 2, 3 */}
          {(presetId === "wok-1" ||
            presetId === "wok-2" ||
            presetId === "wok-3") && (
            <p className="text-xs sm:text-sm text-[#FFD447] bg-white/[0.05] border border-white/15 rounded-lg px-4 py-2.5">
              Los ingredientes de{" "}
              <span className="font-semibold text-white">
                {displayPresetTitle}
              </span>{" "}
              ya vienen preseleccionados según el menú; puedes cambiar libremente las bases o elegir otros 2 platillos a tu gusto.
            </p>
          )}

          {/* Editors + Live Summary */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-9">
              {preset.isFamiliar ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <WokSlotEditor
                    title="Wok 1 (Plato 1)"
                    slot={wok1}
                    maxPlatillos={preset.maxPlatillosPerWok}
                    onChange={setWok1}
                    compact
                  />
                  <WokSlotEditor
                    title="Wok 2 (Plato 2)"
                    slot={wok2}
                    maxPlatillos={preset.maxPlatillosPerWok}
                    onChange={setWok2}
                    compact
                  />
                </div>
              ) : (
                <WokSlotEditor
                  slot={wok1}
                  maxPlatillos={preset.maxPlatillosPerWok}
                  onChange={setWok1}
                />
              )}
            </div>

            {/* Summary & direct contact */}
            <div className="xl:col-span-3 flex flex-col justify-between rounded-xl bg-white/[0.06] border border-white/15 p-4 sm:p-5 space-y-5">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-2 border-b border-white/15 pb-2.5">
                  <p className="font-forte text-2xl text-[#FFD447] leading-none">
                    Tu selección
                  </p>
                  <p className="font-blades tabular-nums text-3xl text-white leading-none">
                    ${preset.price}
                  </p>
                </div>

                <p className="font-blades text-xl text-white/95">
                  {displayPresetTitle}
                </p>

                {preset.isFamiliar ? (
                  <div className="space-y-3.5">
                    <div className="space-y-1 border-t border-white/10 pt-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFD447]">
                        Wok 1 (Plato 1)
                      </p>
                      <p className="text-xs text-white/70">Base</p>
                      <p className="font-blades text-base text-white leading-snug">
                        {wok1BaseText}
                      </p>
                      <p className="text-xs text-white/70 pt-1">Platillo</p>
                      <p className="font-blades text-base text-white leading-snug">
                        {wok1.platillos.join(" · ")}
                      </p>
                    </div>

                    <div className="space-y-1 border-t border-white/10 pt-2.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FFD447]">
                        Wok 2 (Plato 2)
                      </p>
                      <p className="text-xs text-white/70">Base</p>
                      <p className="font-blades text-base text-white leading-snug">
                        {wok2BaseText}
                      </p>
                      <p className="text-xs text-white/70 pt-1">Platillo</p>
                      <p className="font-blades text-base text-white leading-snug">
                        {wok2.platillos.join(" · ")}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                        Base
                      </p>
                      <p className="font-blades text-lg text-white leading-snug">
                        {wok1BaseText}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                        Platillos ({wok1.platillos.length}/
                        {preset.maxPlatillosPerWok})
                      </p>
                      <p className="font-blades text-lg text-white leading-snug">
                        {wok1.platillos.join(" · ")}
                      </p>
                    </div>
                  </div>
                )}

                {preset.extraNote && (
                  <p className="text-xs text-[#FFD447] font-medium pt-1">
                    + {preset.extraNote}
                  </p>
                )}

                {!isSelectionComplete && (
                  <p className="text-xs text-[#FFD447]">
                    Completa la selección de platillos para cada wok.
                  </p>
                )}
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href={buildWhatsAppUrl(summaryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1FA855] hover:bg-[#178A44] px-3 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  Enviar por WhatsApp
                </a>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  Llamar ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
