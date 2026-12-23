"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ShoppingBag, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/ui/price";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { commerceConfig } from "@/config/site";
import { defaultSelection, isSelectionComplete, unitPriceFor } from "@/features/products/pricing";
import { useProductActions } from "@/hooks/use-product-actions";
import type { CartProductInput } from "@/store/cart-store";
import type { OptionSelection } from "@/types";
import { OptionSelector } from "./option-selector";
import { StockStatus } from "./stock-status";
import { WishlistButton } from "./wishlist-button";

interface PurchasePanelProps {
  product: CartProductInput;
  showBuyNow?: boolean;
  onAdded?: () => void;
  hidePrice?: boolean;
}

export function PurchasePanel({ product, showBuyNow = true, onAdded, hidePrice = false }: PurchasePanelProps) {
  const router = useRouter();
  const { addToCart } = useProductActions();
  // Size must be chosen deliberately; every other option starts on its first available value.
  const [selection, setSelection] = useState<OptionSelection>(() => {
    const initial = defaultSelection(product.options);
    delete initial.size;
    return initial;
  });
  const [quantity, setQuantity] = useState(1);
  const [attempted, setAttempted] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const max = Math.min(product.stock, commerceConfig.maxQuantityPerItem);
  const soldOut = max <= 0;
  const complete = isSelectionComplete(product.options, selection);
  const unitPrice = unitPriceFor(product.price, product.options, selection);
  const compareAt = product.compareAtPrice ? product.compareAtPrice + (unitPrice - product.price) : undefined;

  const submit = (): boolean => {
    setAttempted(true);
    if (!complete) return false;
    const ok = addToCart(product, selection, quantity);
    if (ok) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 1600);
      onAdded?.();
    }
    return ok;
  };

  return (
    <div className="space-y-5">
      {!hidePrice ? (
        <div className="flex flex-wrap items-center gap-3">
          <Price price={unitPrice} compareAtPrice={compareAt} size="lg" />
        </div>
      ) : null}

      {product.options.map((option) => (
        <OptionSelector
          key={option.id}
          option={option}
          selection={selection}
          invalid={attempted && !selection[option.id]}
          onSelect={(id, value) => setSelection((s) => ({ ...s, [id]: value }))}
        />
      ))}

      <div className="flex flex-wrap items-center gap-4">
        <QuantitySelector value={quantity} max={Math.max(1, max)} onChange={setQuantity} />
        <StockStatus stock={product.stock} />
      </div>

      {attempted && !complete ? (
        <p role="alert" className="text-sm font-medium text-coral">
          Please select all required options before adding to cart.
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" className="flex-1" disabled={soldOut} onClick={submit} aria-live="polite">
          {justAdded ? <Check className="size-5" aria-hidden /> : <ShoppingBag className="size-5" aria-hidden />}
          {soldOut ? "Out of stock" : justAdded ? "Added!" : "Add to cart"}
        </Button>
        {showBuyNow ? (
          <Button
            size="lg"
            variant="dark"
            className="flex-1"
            disabled={soldOut}
            onClick={() => {
              if (submit()) router.push("/checkout");
            }}
          >
            <Zap className="size-5" aria-hidden />
            Buy now
          </Button>
        ) : null}
        <WishlistButton product={product} variant="outline" className="h-13 sm:px-5" label />
      </div>
    </div>
  );
}
