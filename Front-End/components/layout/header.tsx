import { Suspense } from "react";
import { collections as collectionData } from "@/data/categories";
import { pexels, imagePools } from "@/data/media";
import { categoryRepository } from "@/services/products";
import { AnnouncementBar } from "./announcement-bar";
import { HeaderActions } from "./header-actions";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { SearchBar } from "./search-bar";
import { SiteLogo } from "./site-logo";

const promo = {
  image: pexels(imagePools.laptops[1], 700),
  title: "Up to 30% off laptops",
  text: "Work-ready ultrabooks and creator machines.",
  href: "/categories/laptops",
};

export async function Header() {
  const categories = await categoryRepository.list();

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/90 backdrop-blur-xl">
        <div className="container-page flex h-[68px] items-center gap-3 lg:gap-6">
          <MobileNav categories={categories} collections={collectionData} />
          <SiteLogo />
          <Suspense fallback={null}>
            <MainNav categories={categories} collections={collectionData} promo={promo} />
          </Suspense>
          <SearchBar className="ml-auto hidden max-w-xl flex-1 md:block" />
          <div className="ml-auto md:ml-0">
            <HeaderActions />
          </div>
        </div>
        <div className="container-page pb-3 md:hidden">
          <SearchBar />
        </div>
      </header>
    </>
  );
}
