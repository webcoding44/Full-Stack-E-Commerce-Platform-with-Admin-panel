import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NotFoundView } from "@/components/shared/not-found-view";

export default function RootNotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <NotFoundView />
      </main>
      <Footer />
    </>
  );
}
