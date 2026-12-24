"use client";

import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { COMPARISON_ROWS, KOTA_SIGNUP_URL } from "@/lib/kotaData";

const COMPETITORS = [
  { key: "obat" as const, label: "Obat" },
  { key: "graneet" as const, label: "Graneet" },
  { key: "batigest" as const, label: "Batigest (Sage)" },
];

export default function CompetitorComparison() {
  const totalGridRows = COMPARISON_ROWS.length + 1;

  return (
    <section
      id="comparatif"
      className="relative z-10 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#F6EBD7]">
              Comparatif BTP
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.12]">
              Pourquoi choisir KOTA face aux autres logiciels BTP.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              Un positionnement clair entre les outils trop limités dès que
              l&apos;équipe grandit et les ERP lourds à paramétrer.
            </p>
          </div>

          <p className="lg:hidden text-xs font-mono text-slate-400">
            Faites glisser le tableau horizontalement →
          </p>
        </div>

        {/* Comparison Table Card */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#0B0F17] p-4 sm:p-6 lg:p-8 shadow-[0_28px_90px_rgba(0,0,0,0.65)]">
          <div className="overflow-x-auto pb-2 -mx-1 px-1">
            <div className="relative min-w-[900px] py-4">
              <div className="grid grid-cols-[175px_1.35fr_1fr_1fr_1fr]">
                {/* Elevated Highlighted Column Background for KOTA */}
                <div
                  aria-hidden="true"
                  style={{ gridRow: `1 / ${totalGridRows + 1}` }}
                  className="col-start-2 -my-3 rounded-2xl bg-[#101829] shadow-[0_24px_70px_rgba(0,0,0,0.78)] pointer-events-none z-0"
                />

                {/* Continuous Luminous Border Overlay on top of KOTA header + rows */}
                <div
                  aria-hidden="true"
                  style={{ gridRow: `1 / ${totalGridRows + 1}` }}
                  className="col-start-2 -my-3 rounded-2xl border-2 border-[#F6EBD7]/65 pointer-events-none z-20"
                />

                {/* Row 1: Column Headers */}
                <div className="col-start-1 row-start-1 flex items-end pb-6 pr-4" />

                <div className="relative z-10 col-start-2 row-start-1 -mt-3 rounded-t-2xl border-b border-[#F6EBD7]/20 bg-gradient-to-b from-[#1A2542] to-[#121B31] px-6 pt-5 pb-5">
                  <span className="inline-flex items-center rounded-full bg-[#F6EBD7] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#060A10]">
                    Recommandé
                  </span>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#F6EBD7]/25 bg-[#0B0F17] p-1">
                      <Image
                        src="/brand/kota-symbol.png"
                        alt=""
                        width={18}
                        height={18}
                        className="object-contain"
                      />
                    </div>
                    <span className="text-lg font-extrabold tracking-wide text-white">
                      KOTA
                    </span>
                  </div>
                </div>

                {COMPETITORS.map((comp, idx) => (
                  <div
                    key={comp.key}
                    style={{ gridColumnStart: idx + 3 }}
                    className="row-start-1 flex items-end px-6 pb-5 pt-5"
                  >
                    <span className="text-base font-bold text-white">
                      {comp.label}
                    </span>
                  </div>
                ))}

                {/* Data Rows */}
                {COMPARISON_ROWS.map((row, rowIdx) => {
                  const gridRow = rowIdx + 2;
                  const isFirst = rowIdx === 0;
                  const isLast = rowIdx === COMPARISON_ROWS.length - 1;
                  const rowDivider = isFirst
                    ? ""
                    : "border-t border-white/[0.07]";

                  return (
                    <div key={row.criterion} className="contents">
                      {/* Criterion label */}
                      <div
                        style={{ gridRowStart: gridRow }}
                        className={`col-start-1 flex items-center py-5 pr-5 text-sm font-semibold text-slate-200 ${rowDivider}`}
                      >
                        {row.criterion}
                      </div>

                      {/* KOTA highlighted cell */}
                      <div
                        style={{ gridRowStart: gridRow }}
                        className={`relative z-10 col-start-2 flex items-start gap-2.5 px-6 py-5 text-sm leading-relaxed font-semibold text-white ${
                          isFirst ? "pt-6" : "border-t border-[#F6EBD7]/[0.10]"
                        } ${isLast ? "pb-6" : ""}`}
                      >
                        {row.kota.check && (
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#F6EBD7]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{row.kota.text}</span>
                      </div>

                      {/* Competitor cells */}
                      {COMPETITORS.map((comp, compIdx) => {
                        const cell = row[comp.key];
                        return (
                          <div
                            key={`${row.criterion}-${comp.key}`}
                            style={{
                              gridColumnStart: compIdx + 3,
                              gridRowStart: gridRow,
                            }}
                            className={`flex items-start gap-2 px-6 py-5 text-sm leading-relaxed text-slate-300 ${rowDivider}`}
                          >
                            {cell.check && (
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400"
                                aria-hidden="true"
                              />
                            )}
                            <span>{cell.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
            <p className="text-xs text-slate-400">
              Comparatif établi à partir des informations publiques des éditeurs
              (décembre 2026), susceptible d&apos;évoluer selon les offres.
            </p>
            <a
              href={KOTA_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-indigo-500 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              <span>Tester KOTA gratuitement 14 jours</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
