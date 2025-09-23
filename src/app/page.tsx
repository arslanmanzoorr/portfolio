import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Portfolio } from '@/components/sections/portfolio';
import { Experience } from '@/components/sections/experience';
import { LogoCloud } from '@/components/sections/logo-cloud';
import { Testimonials } from '@/components/sections/testimonials';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Experience />
        <LogoCloud />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
