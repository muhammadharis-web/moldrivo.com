import { Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { BookingProvider } from "./context/BookingContext";
import { useGlobalFX } from "./hooks/useGlobalFX";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Preloader } from "./components/Preloader";
import { PageTransition } from "./components/PageTransition";
import { ProgressBar } from "./components/ProgressBar";
import { BackToTop } from "./components/BackToTop";
import { ChatWidget } from "./components/ChatWidget";
import { BookingModal } from "./components/BookingModal";
import { HomePage } from "./pages/Home";
import { ServicesPage } from "./pages/Services";
import { PortfolioPage } from "./pages/Portfolio";
import { TeamPage } from "./pages/Team";
import { AboutPage } from "./pages/About";
import { ContactPage } from "./pages/Contact";

function Layout() {
  const location = useLocation();
  useGlobalFX(location.pathname);

  return (
    <>
      <Navbar />
      <ProgressBar />
      <main>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget />
      <BookingModal />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BookingProvider>
        <Preloader />
        <PageTransition />
        <Layout />
      </BookingProvider>
    </ThemeProvider>
  );
}