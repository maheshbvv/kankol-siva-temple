"use client";

import { useMemo, useState } from "react";
import { donationCategories } from "@/data/donations";
import { RazorpayButton } from "@/components/donate/RazorpayButton";
import { SectionDivider } from "@/components/ui/SectionDivider";

export function DonationForm() {
  const [categoryId, setCategoryId] = useState(donationCategories[0]?.id ?? "");
  const [amount, setAmount] = useState(String(donationCategories[0]?.amounts[0] ?? 501));
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");

  const selectedCategory = useMemo(
    () => donationCategories.find((category) => category.id === categoryId) ?? donationCategories[0],
    [categoryId],
  );

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <p className="font-ui text-xs text-[var(--color-gold-light)]">Donate</p>
        <h1 className="mt-4 font-display text-4xl text-[var(--color-gold-light)] md:text-5xl">
          Offer your devotion
        </h1>
        <SectionDivider className="my-8" />

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            {donationCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setCategoryId(category.id);
                  setAmount(String(category.amounts[0]));
                }}
                className={[
                  "card-sacred w-full rounded-sm p-5 text-left transition",
                  categoryId === category.id
                    ? "border-[var(--color-gold)] shadow-[0_0_36px_rgba(201,146,42,0.18)]"
                    : "",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-2xl text-[var(--color-gold-light)]">
                      {category.label}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--color-bhasma-dim)]">
                      {category.description}
                    </p>
                  </div>
                  <span className="font-ui text-[0.64rem] text-[var(--color-gold-light)]">
                    {category.id}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="card-sacred rounded-sm p-6">
            <p className="font-ui text-xs text-[var(--color-gold-light)]">
              Step 2 - Amount
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {selectedCategory?.amounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(String(value))}
                  className="rounded-sm border border-[rgba(122,85,24,0.8)] px-4 py-2 font-ui text-xs text-[var(--color-bhasma-dim)]"
                >
                  ₹{value}
                </button>
              ))}
            </div>

            <label className="mt-5 block font-ui text-[0.65rem] text-[var(--color-bhasma-dim)]">
              Custom amount
              <input
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                className="mt-2 w-full rounded-sm border border-[rgba(122,85,24,0.8)] bg-[rgba(5,5,8,0.6)] px-4 py-3 text-[var(--color-bhasma)] outline-none"
                inputMode="numeric"
              />
            </label>

            <div className="mt-5 grid gap-4">
              <input
                value={donorName}
                onChange={(event) => setDonorName(event.target.value)}
                className="rounded-sm border border-[rgba(122,85,24,0.8)] bg-[rgba(5,5,8,0.6)] px-4 py-3 text-[var(--color-bhasma)] outline-none"
                placeholder="Name"
              />
              <input
                value={donorEmail}
                onChange={(event) => setDonorEmail(event.target.value)}
                className="rounded-sm border border-[rgba(122,85,24,0.8)] bg-[rgba(5,5,8,0.6)] px-4 py-3 text-[var(--color-bhasma)] outline-none"
                placeholder="Email"
                type="email"
              />
              <input
                value={donorPhone}
                onChange={(event) => setDonorPhone(event.target.value)}
                className="rounded-sm border border-[rgba(122,85,24,0.8)] bg-[rgba(5,5,8,0.6)] px-4 py-3 text-[var(--color-bhasma)] outline-none"
                placeholder="Phone"
                type="tel"
              />
            </div>

            <div className="mt-6">
              <RazorpayButton
                amount={Number(amount) * 100}
                category={selectedCategory?.label ?? "Donation"}
                donorName={donorName}
                donorEmail={donorEmail}
                donorPhone={donorPhone}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
