import Link from 'next/link';
import { socialLinks } from '@/lib/data';
import { Logo } from '@/components/ui/logo';

export function Footer() {
  return (
    <footer className="w-full border-t bg-card">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="font-bold text-lg">Arslan Manzoor</span>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 transition-colors hover:text-primary"
                aria-label={link.name}
              >
                <link.icon className="h-6 w-6" />
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-6 text-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Arslan Manzoor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
