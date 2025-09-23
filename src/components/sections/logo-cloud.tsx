import { AmazonLogo } from '@/components/ui/amazon-logo';
import { CiscoLogo } from '@/components/ui/cisco-logo';
import { GoogleLogo } from '@/components/ui/google-logo';
import { MetaLogo } from '@/components/ui/meta-logo';
import { MicrosoftLogo } from '@/components/ui/microsoft-logo';
import { NetflixLogo } from '@/components/ui/netflix-logo';

const logos = [
  { name: 'Microsoft', component: MicrosoftLogo },
  { name: 'Google', component: GoogleLogo },
  { name: 'Cisco', component: CiscoLogo },
  { name: 'Amazon', component: AmazonLogo },
  { name: 'Meta', component: MetaLogo },
  { name: 'Netflix', component: NetflixLogo },
];

export function LogoCloud() {
  return (
    <section className="bg-card">
      <div className="container mx-auto">
        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
          }}
        >
          <div className="flex w-max animate-marquee">
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="mx-8 flex items-center justify-center">
                <logo.component
                  className="h-10 w-auto text-foreground/60"
                  aria-label={logo.name}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
