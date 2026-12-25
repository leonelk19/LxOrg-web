import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Cpu, Globe, Rocket, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { organization } from '@/content/organization';
import { ventures } from '@/content/ventures';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden bg-gradient-to-b from-secondaryBg via-white to-white">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

          {/* Logo Badge */}
          <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white border border-gray-200 text-accent font-semibold mb-8 shadow-sm">
            <div className="relative w-6 h-6 rounded-full overflow-hidden border border-primary bg-white shrink-0">
              <Image
                src="/logo.jpg"
                alt="LxOrg Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs tracking-wide">
              LxOrg — Building Ideas. Creating Impact.
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-tight mb-6 text-accent">
            Turning Bold Ideas Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-700">Meaningful Innovation.</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            {organization.description.short} Founded in Cameroon, we are building solutions through research, software development, and entrepreneurship.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/ventures" variant="primary" className="w-full sm:w-auto px-8 py-3.5 text-base">
              Explore Our Ventures <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button href="/partnerships" variant="secondary" className="w-full sm:w-auto px-8 py-3.5 text-base">
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className="py-24 border-t border-gray-100 bg-secondaryBg/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold mb-3 block">About LxOrg</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-6 text-accent">
                Innovation With Purpose
              </h2>
              <p className="text-muted leading-relaxed mb-6">
                At LxOrg, we believe that meaningful innovation begins with understanding real problems. Our approach combines curiosity, research, technical expertise, and entrepreneurship to explore ideas that have the potential to create lasting impact.
              </p>
              <p className="text-muted leading-relaxed mb-8">
                From educational technology to future digital solutions, we aim to build ventures that address important challenges and create opportunities for communities.
              </p>
              <Button href="/about" variant="outline">
                Learn About LxOrg <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* Light Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card glow>
                <Cpu className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2 text-accent">Applied Research</h3>
                <p className="text-sm text-muted">Investigating problem spaces and prototyping software solutions.</p>
              </Card>
              <Card glow>
                <Globe className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2 text-accent">African Roots</h3>
                <p className="text-sm text-muted">Founded in Cameroon with a vision for global impact and opportunity.</p>
              </Card>
              <Card glow>
                <Rocket className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2 text-accent">Venture Studio</h3>
                <p className="text-sm text-muted">Incubating startup initiatives like LxQuiz and LX Olympiad.</p>
              </Card>
              <Card glow>
                <Users className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2 text-accent">Collaboration</h3>
                <p className="text-sm text-muted">Connecting with schools, developers, and partners to build together.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Ventures Section */}
      <section className="py-24 border-t border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold mb-3 block">Our Portfolio</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-accent">
                Ideas We&apos;re Bringing to Life
              </h2>
            </div>
            <p className="text-muted max-w-md mt-4 md:mt-0">
              Each venture is built to tackle specific real-world problems with robust engineering and user-focused design.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {ventures.map((venture) => (
              <Card key={venture.slug} glow className="flex flex-col justify-between p-8 bg-white border border-gray-200">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-secondaryBg text-primary border border-primary/30">
                      {venture.category}
                    </span>
                    <span className="text-xs font-mono text-muted">{venture.stage}</span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl mb-2 text-accent">{venture.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-4">&ldquo;{venture.tagline}&rdquo;</p>
                  <p className="text-sm leading-relaxed mb-6 text-muted">{venture.description}</p>
                </div>
                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-muted">Venture #{venture.slug === 'lxquiz' ? '01' : '02'}</span>
                  <div className="flex items-center space-x-3">
                    {venture.website && (
                      <a href={venture.website} target="_blank" rel="noreferrer" className="text-xs text-primary font-bold hover:underline">
                        Live App ↗
                      </a>
                    )}
                    <Button href={`/ventures/${venture.slug}`} variant="secondary" className="text-xs py-2 px-4">
                      Learn More <ArrowRight className="ml-1 w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Future Ventures Placeholder */}
          <div className="bg-secondaryBg border border-gray-200 rounded-xl p-8 text-center">
            <h3 className="font-heading font-bold text-xl mb-2 text-accent">More Ideas in Development</h3>
            <p className="text-muted text-sm max-w-xl mx-auto mb-6">
              We&apos;re exploring new opportunities to apply technology to meaningful challenges. Additional initiatives will be introduced as they develop.
            </p>
            <Button href="/contact" variant="outline" className="text-xs">
              Suggest an Idea or Collaborate
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 border-t border-gray-200/80 bg-gradient-to-b from-white to-secondaryBg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-accent">
            Ready to Build the Future With Us?
          </h2>
          <p className="text-muted text-lg mb-8">
            Whether you&apos;re a developer, educator, investor, or collaborator, we&apos;d love to connect.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contact" variant="primary" className="px-8 py-3.5">
              Get in Touch
            </Button>
            <Button href="/partnerships" variant="secondary" className="px-8 py-3.5">
              Explore Partnerships
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
