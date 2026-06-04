export interface DonationOptions {
  amount: number;
  category: string;
  donorName?: string;
  donorEmail?: string;
  donorPhone?: string;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(true), { once: true });
      existing.addEventListener("error", () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function initiateRazorpayDonation(options: DonationOptions) {
  const loaded = await loadRazorpayScript();
  if (!loaded) throw new Error("Razorpay SDK failed to load");

  const RazorpayCtor = window.Razorpay;
  if (!RazorpayCtor) throw new Error("Razorpay SDK unavailable");

  const rzp = new RazorpayCtor({
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: options.amount,
    currency: "INR",
    name: "Kankol Shiva Temple",
    description: `Donation - ${options.category}`,
    image: "/icons/om.svg",
    prefill: {
      name: options.donorName || "",
      email: options.donorEmail || "",
      contact: options.donorPhone || "",
    },
    notes: { category: options.category },
    theme: { color: "#C9922A" },
    handler(response: { razorpay_payment_id?: string }) {
      console.log("Payment successful:", response.razorpay_payment_id);
    },
  });

  rzp.open();
}
