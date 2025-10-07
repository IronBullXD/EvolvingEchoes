
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const landingImage = PlaceHolderImages.find((p) => p.id === 'landing-hero');

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-8 overflow-hidden">
      {landingImage && (
        <Image
          src={landingImage.imageUrl}
          alt={landingImage.description}
          fill
          className="object-cover z-0"
          data-ai-hint={landingImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm z-10" />
      <div className="z-20 text-center space-y-8 flex flex-col items-center">
        <header className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-bold font-headline tracking-tighter text-foreground drop-shadow-lg">
            Evolving Echoes
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto">
            A dynamic text-based RPG where your story is written in shadows and
            choices.
          </p>
        </header>

        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          <Link href="/character-creation">
            <Button
              size="lg"
              className="relative text-lg px-8 py-6 shadow-2xl transition-transform hover:scale-105 bg-background/80 hover:bg-background/90 text-foreground"
            >
              Begin Your Journey <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

      </div>
      <footer className="absolute bottom-4 text-center text-foreground/50 z-20 text-sm">
        <p>
          Press{' '}
          <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg">
            ctrl
          </kbd>{' '}
          +{' '}
          <kbd className="px-2 py-1.5 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg">
            B
          </kbd>{' '}
          to toggle the sidebar in-game.
        </p>
      </footer>
    </main>
  );
}
