import { Footer, Header, TopBar } from "@/components/layout/SiteChrome";
import { FichasLocales } from "@/components/seo/FichasLocales";

export default function WebLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#contenido" className="sr-only-focusable">
        Saltar al contenido
      </a>
      <TopBar />
      <Header />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <Footer />
      <FichasLocales />
    </>
  );
}
