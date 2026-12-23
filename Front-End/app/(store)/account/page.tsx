import type { Metadata } from "next";
import { AccountView } from "@/components/account/account-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

export default function AccountPage() {
  return (
    <div className="container-page pb-14 pt-5 lg:pt-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account" }]} />
      <h1 className="type-h1 mb-8 mt-5">My account</h1>
      <AccountView />
    </div>
  );
}
