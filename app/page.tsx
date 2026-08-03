import type { Metadata } from "next";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Hero from "@/components/home/Hero";
import PortfolioHighlights from "@/components/home/PortfolioHighlights";
import AboutProcess from "@/components/home/AboutProcess";
import TestimonialsContact from "@/components/home/TestimonialsContact";

const siteDescription = "Legal professional portfolio showcasing litigation strategy, contract analysis, compliance programs, and client advocacy.";

export const metadata: Metadata = {
  title: "Micah Thorner | Legal Portfolio",
  description: siteDescription,
  openGraph: {
    title: "Micah Thorner",
    description: siteDescription,
    type: "website"
  }
};

const links = [
  { label: "Home", href: "/#home" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" }
];

export default function Home() {
  return (
    <>
      <Navbar logo="Micah Thorner" links={links} ctaText="View Legal Projects" ctaHref="/#portfolio" />
      <main>
        <Hero />
        <PortfolioHighlights />
        <AboutProcess />
        <TestimonialsContact />
      </main>
      <Footer />
    </>
  );
}
