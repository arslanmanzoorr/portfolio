import { experienceItems } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="bg-card">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">My Professional Journey</h2>
          <p className="mt-4 text-lg text-foreground/70">
            A timeline of my career growth and key roles.
          </p>
        </div>
        <div className="relative">
          <div
            className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"
            aria-hidden="true"
          ></div>
          {experienceItems.map((item, index) => (
            <div
              key={index}
              className="relative mb-8 flex w-full items-center"
            >
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Briefcase className="h-4 w-4" />
                </div>
              </div>

              <Card
                className={`w-[calc(50%-2rem)] bg-background shadow-md ${
                  index % 2 === 0 ? 'mr-auto' : 'ml-auto'
                }`}
              >
                <CardHeader>
                  <div className="text-sm text-primary">{item.date}</div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <p className="text-md text-foreground/80">{item.company}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70">{item.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
