
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, HandMetal, Mountain, Palette } from 'lucide-react';
import { Logo } from '@/components/logo';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
    {
        icon: HandMetal,
        title: 'Ancient Wonders',
        description: 'Explore majestic temples and monuments that have stood for centuries.',
        image: 'https://images.unsplash.com/photo-1639980290886-6bdd61c7582b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        hint: 'jagannath temple'
    },
    {
        icon: Mountain,
        title: 'Pristine Nature',
        description: 'Discover tranquil beaches, breathtaking waterfalls, and diverse wildlife sanctuaries.',
        image: 'https://images.unsplash.com/photo-1597637246092-35e17af351cf?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        hint: 'lake boat'
    },
    {
        icon: Palette,
        title: 'Vibrant Culture',
        description: 'Immerse yourself in unique art forms, lively festivals, and rich culinary traditions.',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Odissi_dance_at_Nishagandi_Dance_Festival_2024_%28207%29.jpg/250px-Odissi_dance_at_Nishagandi_Dance_Festival_2024_%28207%29.jpg',
        hint: 'odissi dance'
    }
];

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0 brightness-[0.6]">
           <video
                src="https://videos.pexels.com/video-files/30444328/13046778_2560_1440_60fps.mp4"
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster="https://images.unsplash.com/photo-1503197979108-c824168d51a8?q=80&w=1633&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/20 to-transparent"></div>
        </div>
        <div className="relative z-10 p-4">
          <Logo className="text-5xl md:text-7xl text-white shadow-text" />
          <h1 className="mt-4 text-3xl md:text-5xl font-bold font-headline max-w-4xl shadow-text">
            Discover India&apos;s Best Kept Secret.
          </h1>
          <p className="mt-4 text-md md:text-xl text-white/90 max-w-3xl px-2 shadow-text">
            Ancient temples, pristine waterfalls, vibrant wildlife, and rich culinary traditions await. Your journey into the heart of Odisha begins here.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
            <Link href="/explore">
              Start Exploring
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Odisha?</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">From the spiritual to the wild, Odisha offers an unparalleled tapestry of experiences.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 border-border/50 group overflow-hidden hover:border-primary transition-colors duration-300 hover:shadow-2xl hover:shadow-primary/10">
                {feature.image && (
                    <CardHeader className="p-0">
                       <div className="relative h-56 w-full">
                            <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                style={{ objectFit: 'cover' }}
                                className="bg-muted transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={feature.hint}
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        </div>
                    </CardHeader>
                )}
                <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-primary/10 rounded-md">
                           <feature.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                    </div>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* AI Itinerary Section */}
       <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 grid md:grid-cols-2 items-center gap-12">
            <div className="space-y-4 text-center md:text-left">
                <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                    Powered by AI
                </div>
                 <h2 className="text-3xl md:text-4xl font-bold font-headline">Your Smart Travel Companion</h2>
                 <p className="text-muted-foreground text-lg max-w-xl mx-auto md:mx-0">
                    Stop planning, start exploring. Our intelligent itinerary builder crafts a personalized journey just for you. Simply share your interests, budget, and trip duration, and let our AI handle the rest.
                 </p>
                 <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
                    <Link href="/itinerary">
                        <Bot className="mr-2 h-5 w-5" />
                        Build Your Trip
                    </Link>
                </Button>
            </div>
             <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
                 <Image 
                    src="https://images.unsplash.com/photo-1655352710727-6c89536454b3?q=80&w=1760&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Puri Beach" 
                    fill
                    style={{ objectFit: 'cover' }}
                    className="bg-muted"
                    data-ai-hint="beach sunset"
                />
                <div className="absolute inset-0 bg-black/20"></div>
             </div>
        </div>
       </section>

      {/* Final CTA Section */}
      <footer className="relative py-16 md:py-24 bg-background text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
             <Image
                src="https://images.unsplash.com/photo-1588137769937-382684e3d7a8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Final CTA background image of a temple at night"
                fill
                style={{ objectFit: 'cover' }}
                className="brightness-[0.4]"
                data-ai-hint="temple night"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/20 to-transparent"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4">
            <Logo className="text-4xl" />
          <h2 className="mt-6 text-2xl md:text-3xl font-bold font-headline max-w-3xl mx-auto shadow-text">
            Your Unforgettable Odisha Adventure Awaits
          </h2>
          <p className="mt-2 text-white/90 max-w-xl mx-auto shadow-text">
            Ready to explore ancient temples, relax on pristine beaches, and discover a culture rich with history?
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
            <Link href="/explore">
              Enter a World of Wonder
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </footer>
    </div>
  );
}
