import type { Metadata } from "next";
import { connection } from "next/server";
import { CircleAlert, FlaskConical } from "lucide-react";
import { SimulatedOrderSummary } from "@/components/checkout/order-result";
import { ButtonLink } from "@/components/ui/button";
import { toArray } from "@/lib/utils";

export const metadata: Metadata = { title: "Order confirmation", robots: { index: false } };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

function Shell({ icon, tone, title, children }: { icon: React.ReactNode; tone: string; title: string; children: React.ReactNode }) {
  return (
    <div className="container-page flex flex-col items-center py-14 text-center">
      <span className={`mb-6 flex size-20 items-center justify-center rounded-full ${tone}`}>{icon}</span>
      <h1 className="type-h1 max-w-xl">{title}</h1>
      <div className="mt-3 w-full max-w-xl">{children}</div>
    </div>
  );
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  await connection();

  const params = await searchParams;
  const demoId = toArray(params.demo)[0];
  if (demoId) {
    return (
      <Shell icon={<FlaskConical className="size-9" aria-hidden />} tone="bg-amber/20 text-amber-900" title="Simulated order complete">
        <p className="mb-8 text-ink-500">This is a preview of the confirmation experience.</p>
        <SimulatedOrderSummary orderId={demoId} />
      </Shell>
    );
  }

  return (
    <Shell icon={<CircleAlert className="size-10" aria-hidden />} tone="bg-amber/20 text-amber-900" title="No simulated order found">
      <p className="text-ink-500">There is no simulated order to show on this device.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/checkout" size="lg">Return to checkout</ButtonLink>
        <ButtonLink href="/info/contact-us" size="lg" variant="outline">Contact support</ButtonLink>
      </div>
    </Shell>
  );
}
