"use client";

import { useState } from "react";
import Image from "next/image";
import { workshopConfig } from "@/config/workshop";
import { trackEvent } from "@/lib/analytics";

export function Materials() {
  const materials = workshopConfig.materials;
  const [activeId, setActiveId] = useState(materials[0].id);
  const activeMaterial =
    materials.find((m) => m.id === activeId) ?? materials[0];

  const handleSelect = (id: (typeof materials)[number]["id"]) => {
    setActiveId(id);
    trackEvent("material_tab_select", {
      label: id,
      section: "materials",
    });
  };

  const detailRows = [
    { label: "APPLICATIONS", value: activeMaterial.applications },
    { label: "FILAMENT SELECTION", value: activeMaterial.selectionNotes },
    { label: "STORAGE", value: activeMaterial.storageGuidance },
    { label: "PRINT SETTINGS", value: activeMaterial.printSettingsFocus },
    { label: "SURFACE FINISH", value: activeMaterial.surfaceFinish },
    { label: "PRODUCT COSTING", value: activeMaterial.costingNotes },
    { label: "LIMITATIONS", value: activeMaterial.limitations },
  ];

  return (
    <section
      id="materials"
      aria-label="Materials guide"
      className="bg-background py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
              MATERIALS EXPERIENCE
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.8vw,66px)] text-foreground">
              CHOOSE YOUR FILAMENT.
              <br />
              <span className="text-primary">SHAPE THE RESULT.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-muted">
              Material choice changes finish, reliability, storage overhead, and unit cost. Compare the three core filaments covered in the workshop.
            </p>
          </div>
        </div>

        {/* Interactive Material Tabs */}
        <div
          role="tablist"
          aria-label="Filament materials"
          className="grid grid-cols-3 gap-2 sm:gap-3 mb-8 max-w-[600px]"
        >
          {materials.map((mat, idx) => {
            const selected = mat.id === activeMaterial.id;
            return (
              <button
                key={mat.id}
                type="button"
                role="tab"
                id={`tab-${mat.id}`}
                aria-selected={selected}
                aria-controls={`panel-${mat.id}`}
                onClick={() => handleSelect(mat.id)}
                className={`min-h-[52px] px-4 py-3 text-left rounded-[4px] border transition-colors ${
                  selected
                    ? "bg-primary text-dark-text border-primary"
                    : "bg-surface-secondary text-foreground border-border hover:border-foreground/45"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] tracking-[0.14em] ${
                    selected ? "text-dark-text/75" : "text-primary"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="block font-display text-[18px] sm:text-[22px] font-bold tracking-[-0.02em]">
                  {mat.code}
                </span>
              </button>
            );
          })}
        </div>

        {/* Material Showcase Panel */}
        <div
          id={`panel-${activeMaterial.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeMaterial.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Spool Macro Visual */}
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px] rounded-[6px] overflow-hidden border border-border bg-surface-secondary">
            {materials.map((mat) => (
              <div
                key={mat.id}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  mat.id === activeMaterial.id
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={mat.imageSrc}
                  alt={mat.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-background/20"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 bg-background/85 backdrop-blur-sm border border-border px-4 py-3.5 rounded-[4px]">
              <div>
                <span className="font-display text-[30px] font-bold tracking-[-0.04em] text-primary leading-none block">
                  {activeMaterial.code}
                </span>
                <span className="text-[13px] text-foreground/90 mt-1 block">
                  {activeMaterial.tagline}
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted shrink-0">
                1.75MM SPOOL
              </span>
            </div>
          </div>

          {/* 7-Point Material Breakdown */}
          <div className="lg:col-span-7 border border-border rounded-[6px] bg-surface-secondary divide-y divide-border">
            {detailRows.map((row) => (
              <div
                key={row.label}
                className="p-5 sm:px-7 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
              >
                <span className="sm:col-span-4 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-primary">
                  {row.label}
                </span>
                <p className="sm:col-span-8 text-[14px] sm:text-[15px] leading-[1.65] text-foreground/90">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-5 font-mono text-[11px] leading-[1.6] text-muted">
          Note: Actual filament performance depends on manufacturer formulation, moisture state, print settings, and part geometry.
        </p>
      </div>
    </section>
  );
}
