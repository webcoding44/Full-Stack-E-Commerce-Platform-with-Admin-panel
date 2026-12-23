import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist/wishlist-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export const metadata: Metadata = { title: "Your wishlist", description: "Products you've saved for later.", robots: { index: false } };

export default function WishlistPage() {
  return (
    <div className="container-page pb-14 pt-5 lg:pt-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <h1 className="type-h1 mb-8 mt-5">My wishlist</h1>
      <WishlistView />
    </div>
  );
}
