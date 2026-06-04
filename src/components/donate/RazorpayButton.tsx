"use client";

import { initiateRazorpayDonation } from "@/lib/razorpay";
import { SacredButton } from "@/components/ui/SacredButton";

interface RazorpayButtonProps {
  amount: number;
  category: string;
  donorName?: string;
  donorEmail?: string;
  donorPhone?: string;
}

export function RazorpayButton({
  amount,
  category,
  donorName,
  donorEmail,
  donorPhone,
}: RazorpayButtonProps) {
  return (
    <SacredButton
      type="button"
      onClick={() =>
        initiateRazorpayDonation({
          amount,
          category,
          donorName,
          donorEmail,
          donorPhone,
        })
      }
      ariaLabel={`Donate ${amount / 100} rupees for ${category}`}
    >
      Pay with Razorpay
    </SacredButton>
  );
}
