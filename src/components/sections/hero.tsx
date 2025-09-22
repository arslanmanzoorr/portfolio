import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="container text-center">
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">Arslan Manzoor</span>
            <span className="block bg-gradient-to-r from-primary to-ring bg-clip-text text-transparent">
              AI Automation Specialist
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
       <div 
        aria-hidden="true" 
        className="absolute -top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
       />
    </section>
  );
}
