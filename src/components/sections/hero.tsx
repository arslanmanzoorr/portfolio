'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const rotatingWords = [
  'Everything',
  'Meetings',
  'Outreach',
  'Accounting',
  'Reporting',
  'Scraping',
  'More',
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % rotatingWords.length);
        setIsFading(false);
      }, 500); // fade out duration
    }, 2000); // Time each word is displayed

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent"></div>
        <div className="absolute left-1/4 top-[-20%] h-[400px] w-[400px] rounded-full bg-primary/20 blur-3xl animate-pulse opacity-50"></div>
        <div className="absolute right-1/4 bottom-[-20%] h-[400px] w-[400px] rounded-full bg-ring/20 blur-3xl animate-pulse opacity-50 delay-1000"></div>
      </div>
      <div className="container mx-auto flex h-[calc(100vh-4rem)] min-h-[500px] items-center justify-center text-center">
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">I Automate</span>
            <span
              className={`block bg-gradient-to-r from-primary to-ring bg-clip-text text-transparent transition-opacity duration-500 ${
                isFading ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {rotatingWords[currentIndex]}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/80 md:text-xl">
            I help businesses reclaim their time and scale efficiently by building intelligent automation systems and custom AI solutions, with a special focus on{' '}
            <span className="font-semibold text-primary">n8n</span>.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="group">
              <Link href="#portfolio">
                View My Work
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="https://calendly.com/your-username" target="_blank" rel="noopener noreferrer">
                Schedule a Call
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}