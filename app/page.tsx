"use client";

import Header from "./_ui/Header/page";
import Footer from "./_ui/Footer/page";
import About from "./_ui/components/About/page";
import HomePage from "./_ui/components/Home/page";
import ServicePage from "./_ui/components/Service/page";
import Pricing from "./_ui/components/Pricing/page";
import FAQ from "./_ui/components/FAQ/page";
import Contact from "./_ui/components/Contacts/page";

import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import LiveHelpIcon from "@mui/icons-material/LiveHelp";
import CallIcon from "@mui/icons-material/Call";

export default function Home() {
  type NavItem = {
    title: string;
    path: string;
    icon: React.ReactNode;
    isActive: boolean;
  };

  const headerItems: NavItem[] = [
    { title: "Home", path: "#home", icon: <HomeIcon />, isActive: true },
    {
      title: "About",
      path: "#about",
      icon: <InfoIcon />,
      isActive: false,
    },
    {
      title: "Service",
      path: "#service",
      icon: <DesignServicesIcon />,
      isActive: false,
    },
    {
      title: "Pricing",
      path: "#pricing",
      icon: <CurrencyRupeeIcon />,
      isActive: false,
    },
    {
      title: "FAQ",
      path: "#faq",
      icon: <LiveHelpIcon />,
      isActive: false,
    },
    {
      title: "Contact",
      path: "#contact",
      icon: <CallIcon />,
      isActive: false,
    },
  ];

  return (
    <div>
      <Header items={headerItems} />
      <main className="flex flex-col">
        <section id="home">
          {" "}
          <HomePage />
        </section>
        <section id="about">
          {" "}
          <About />
        </section>
        <section id="service">
          {" "}
          <ServicePage />
        </section>
        <section id="pricing">
          {" "}
          <Pricing />
        </section>
        <section id="faq">
          {" "}
          <FAQ />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}
