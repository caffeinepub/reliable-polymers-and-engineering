import { Toaster } from "@/components/ui/sonner";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Industries from "./components/Industries";
import Materials from "./components/Materials";
import Process from "./components/Process";
import QuoteForm from "./components/QuoteForm";
import Services from "./components/Services";
import StatsBar from "./components/StatsBar";
import Testimonials from "./components/Testimonials";

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Toaster />
      <Header />
      <main>
        <section id="home">
          <Hero />
        </section>
        <StatsBar />
        <section id="services">
          <Services />
        </section>
        <section id="materials">
          <Materials />
        </section>
        <section id="industries">
          <Industries />
        </section>
        <Process />
        <section id="contact">
          <QuoteForm />
        </section>
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
