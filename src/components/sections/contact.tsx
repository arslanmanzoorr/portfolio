'use client';

import Script from 'next/script';

export function Contact() {
  return (
    <section id="contact" className="bg-card">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let's Build Something Amazing</h2>
          <p className="mt-4 text-lg text-foreground/70">
            Schedule a free 30-minute discovery call to discuss your project.
          </p>
        </div>
        <div className="mx-auto max-w-4xl">
           <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/arslanmanzoorhere/30min?hide_event_type_details=1&hide_gdpr_banner=1&background_color=1a1a1a&text_color=ffffff&primary_color=8b5cf6"
              style={{ minWidth: '320px', height: '700px' }}
            ></div>
            <Script 
              type="text/javascript" 
              src="https://assets.calendly.com/assets/external/widget.js" 
              async 
            />
        </div>
      </div>
    </section>
  )
}
