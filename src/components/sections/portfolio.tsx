'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { portfolioItems } from '@/lib/data';
import { ExternalLink, Code } from 'lucide-react';

type PortfolioItem = (typeof portfolioItems)[0];

export function Portfolio() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <section id="portfolio">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Work</h2>
          <p className="mt-4 text-lg text-foreground/70">
            A selection of projects that showcase my skills in AI and automation.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {portfolioItems.map((item) => (
            <Card
              key={item.id}
              className="group cursor-pointer overflow-hidden"
              onClick={() => setSelectedItem(item)}
            >
              <CardContent className="relative h-64 p-0">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={item.dataAiHint}
                />
                <div className="absolute inset-0 bg-black/50 transition-colors group-hover:bg-black/70"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedItem} onOpenChange={(isOpen) => !isOpen && setSelectedItem(null)}>
        <DialogContent className="max-w-3xl border-border bg-background/80 p-0 backdrop-blur-2xl">
          {selectedItem && (
            <div>
              <div className="relative h-64 overflow-hidden md:h-80">
                <Image
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                  data-ai-hint={selectedItem.dataAiHint}
                />
              </div>
              <DialogHeader className="p-6 text-left">
                <DialogTitle className="text-2xl font-bold">{selectedItem.title}</DialogTitle>
              </DialogHeader>
              <div className="px-6 pb-6">
                <div className="mb-4 flex flex-wrap gap-2">
                  {selectedItem.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <DialogDescription className="text-base text-foreground/80">
                  {selectedItem.description}
                </DialogDescription>
                <div className="mt-6 flex gap-4">
                  <Button asChild>
                    <Link href={selectedItem.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2" />
                      Live Project
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="#" target="_blank" rel="noopener noreferrer">
                      <Code className="mr-2" />
                      View Code
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
