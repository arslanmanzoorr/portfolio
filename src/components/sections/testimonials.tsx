'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import { generateTestimonials, GenerateTestimonialsInput } from '@/ai/flows/generate-testimonials';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonialsData } from '@/lib/data';
import { Sparkles, Loader2, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const FormSchema = z.object({
  skills: z.string().min(10, { message: 'Please list some key skills.' }),
  experience: z.string().min(20, { message: 'Please describe your experience.' }),
});

export function Testimonials() {
  const [generatedTestimonials, setGeneratedTestimonials] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      skills: 'n8n, AI workflow automation, API integration, generative AI, Python',
      experience: '5+ years building custom automation solutions for SaaS companies, helping clients save thousands of hours and increase revenue through intelligent systems.',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsGenerating(true);
    setGeneratedTestimonials([]);
    try {
      const result = await generateTestimonials(data as GenerateTestimonialsInput);
      setGeneratedTestimonials(result.testimonials);
    } catch (error) {
      console.error('Error generating testimonials:', error);
      toast({
        title: "Generation Failed",
        description: "There was an error generating testimonials. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsGenerating(false);
    }
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
        title: "Copied to clipboard!",
    });
  };

  return (
    <section id="testimonials">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What My Clients Say</h2>
          <p className="mt-4 text-lg text-foreground/70">
            Real feedback from businesses I've helped.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="mx-auto mb-24 max-w-4xl"
        >
          <CarouselContent>
            {testimonialsData.map((testimonial, index) => (
              <CarouselItem key={index}>
                <Card className="border-none bg-transparent">
                  <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                    <Avatar className="mb-4 h-20 w-20">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <p className="mb-4 text-lg italic text-foreground/90">"{testimonial.quote}"</p>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-foreground/70">{testimonial.title}</p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        
        <div className="mx-auto max-w-4xl">
           <Card className="bg-card">
             <CardHeader className="text-center">
               <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                 <Sparkles className="h-6 w-6" />
               </div>
                <h3 className="text-2xl font-bold">AI Testimonial Generator</h3>
                <p className="text-foreground/70">Need inspiration? Generate sample testimonials based on your skills.</p>
             </CardHeader>
             <CardContent>
               <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Skills</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., n8n, AI workflow automation, Python" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="experience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Experience</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Describe your professional background and achievements" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isGenerating} className="w-full">
                    {isGenerating ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                    ) : (
                      'Generate Testimonials'
                    )}
                  </Button>
                </form>
              </Form>

              {(isGenerating || generatedTestimonials.length > 0) && (
                 <div className="mt-8 space-y-4">
                    <h4 className="font-semibold text-center">Generated Results:</h4>
                    {isGenerating && (
                        <div className="space-y-4">
                            <div className="animate-pulse bg-muted rounded-md p-4 h-16 w-full"></div>
                            <div className="animate-pulse bg-muted rounded-md p-4 h-16 w-full"></div>
                            <div className="animate-pulse bg-muted rounded-md p-4 h-16 w-full"></div>
                        </div>
                    )}
                    {generatedTestimonials.map((testimonial, index) => (
                      <div key={index} className="relative rounded-md border bg-background p-4 pr-12">
                        <p className="italic text-foreground/90">"{testimonial}"</p>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                          onClick={() => handleCopy(testimonial)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                 </div>
              )}
             </CardContent>
           </Card>
        </div>
      </div>
    </section>
  );
}
