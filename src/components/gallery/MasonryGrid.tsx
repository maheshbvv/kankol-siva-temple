 "use client";

import { useState } from "react";

const placeholders = [
  "Temple exterior",
  "Sanctum glow",
  "Festival lamps",
  "Decorated gopuram",
  "Prasad offering",
  "Abhishekam ritual",
];

export function MasonryGrid() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Gallery</p>
        <h1 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Moments of ritual and radiance
        </h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {placeholders.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => setSelected(label)}
              className={[
                "card-sacred min-h-56 rounded-sm p-5 text-left",
                index % 3 === 0 ? "lg:col-span-2" : "",
              ].join(" ")}
            >
              <div className="flex h-full min-h-56 items-end">
                <div>
                  <p className="font-ui text-[0.62rem] text-[var(--color-gold-light)]">
                    Placeholder
                  </p>
                  <p className="mt-2 font-display text-2xl text-[var(--color-bhasma)]">
                    {label}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {selected ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(5,5,8,0.92)] p-6">
            <button
              type="button"
              className="absolute inset-0"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
            />
            <div className="card-sacred relative z-10 max-w-xl rounded-sm p-8 text-center">
              <p className="font-ui text-xs text-[var(--color-gold-light)]">Preview</p>
              <h2 className="mt-3 font-display text-3xl text-[var(--color-gold-light)]">
                {selected}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--color-bhasma-dim)]">
                Replace with temple photograph or video asset when available.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
