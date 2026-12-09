import { Suspense } from "react";
import { QuoteRequestContent } from "@/components/QuoteRequestContent";
import { isHoldingSite } from "@/lib/siteMode";
import { redirect } from "next/navigation";

export default function QuotePage() {
  if (isHoldingSite()) {
    redirect("/");
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-12">
        <h1 className="mb-7 text-3xl font-semibold leading-tight text-slate-950 md:text-4xl">
          Request a quote
        </h1>
        <Suspense>
          <QuoteRequestContent />
        </Suspense>
      </div>
    </div>
  );
}
