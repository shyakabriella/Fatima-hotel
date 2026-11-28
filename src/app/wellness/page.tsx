import type { Metadata } from "next";
import Link from "next/link";
import WellnessSection from "@/components/home/WellnessSection";

export const metadata: Metadata = {
  title: "Wellness",
  description:
    "Discover relaxation and peaceful moments at Fatima Hotel.",
};

export default function WellnessPage() {
  return (
    <div className="min-h-[70vh] bg-brand-beige">

      <WellnessSection showDetails={false} />

      <div className="px-6 pb-16 text-center">

        <p className="text-lg">
          More wellness information will be available soon.
        </p>

        <Link
          href="/"
          className="hotel-button mt-6"
        >
          Back to Home
        </Link>

      </div>

    </div>
  );
}
