import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import BookNowButton from "./BookNowButton";
import SEOKeywords from "./SEOKeywords";
import TopRibbon from "./TopRibbon";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <TopRibbon />
      <Navbar />
      <main className="flex-1 pt-[96px] md:pt-[104px]">{children}</main>
      <SEOKeywords />
      <Footer />
      <WhatsAppButton />
      <BookNowButton />
    </div>
  );
};

export default Layout;
