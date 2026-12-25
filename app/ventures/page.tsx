import React from 'react';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ventures } from '@/content/ventures';

export default function VenturesPage() {
  return (
    <div className="min-h-screen bg-white text-foreground py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-secondaryBg border border-primary/20 text-accent font-semibold text-xs mb-6 shadow-sm">
            <div className="relative w-5 h-5 rounded-full overflow-hidden border border-primary bg-white shrink-0">
              <Image
                src="/logo.jpg"
                alt="LxOrg Logo"
                fill
                className="object-cover"
              />
            </div>
            <span>Venture Studio Portfolio</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-accent">
            Ideas We&apos;re Bringing to Life
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            LxOrg operates as an innovation umbrella supporting multiple startup initiatives and technical projects. Here is our current portfolio.
          </p>
        </div>

        {/* Ventures List */}
        <div className="space-y-12 mb-24">
          {ventures.map((venture, index) => (
            <Card key={venture.slug} glow className="p-8 sm:p-12 bg-white border border-gray-200">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-secondaryBg text-primary border border-primary/30">
                      {venture.category}
                    </span>
                    <span className="text-xs text-muted font-mono bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                      Stage: {venture.stage}
                    </span>
                  </div>

                  <h2 className="font-heading text-3xl font-bold text-accent">{venture.name}</h2>
                  <p className="text-primary font-semibold">&ldquo;{venture.tagline}&rdquo;</p>

                  <p className="text-muted leading-relaxed">{venture.description}</p>

                  {venture.features && (
                    <div className="pt-4">
                      <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-accent mb-3">Key Features</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted">
                        {venture.features.map((feature, i) => (
                          <li key={i} className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {venture.objectives && (
                    <div className="pt-4">
                      <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-accent mb-3">Objectives</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted">
                        {venture.objectives.map((obj, i) => (
                          <li key={i} className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {venture.note && (
                    <p className="text-xs text-muted italic pt-2">Note: {venture.note}</p>
                  )}
                </div>

                <div className="bg-secondaryBg border border-gray-200 rounded-xl p-6 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-xs font-mono text-muted block mb-1">Venture ID</span>
                    <span className="text-xl font-heading font-bold text-accent">0{index + 1} // {venture.slug}</span>
                  </div>

                  <div className="space-y-3">
                    {venture.website && (
                      <a
                        href={venture.website}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primaryHover transition-colors shadow-sm"
                      >
                        <span>Visit Live Website</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <Button href={`/ventures/${venture.slug}`} variant="secondary" className="w-full text-xs">
                      View Venture Details <ArrowRight className="ml-2 w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Future Ventures Banner */}
        <div className="bg-secondaryBg border border-gray-200 rounded-2xl p-12 text-center max-w-4xl mx-auto">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-primary mx-auto mb-3 bg-white">
            <Image
              src="/logo.jpg"
              alt="LxOrg Logo"
              fill
              className="object-cover"
            />
          </div>
          <h3 className="font-heading text-2xl font-bold mb-3 text-accent">More Ideas in Development</h3>
          <p className="text-muted max-w-xl mx-auto mb-6 text-sm">
            We&apos;re constantly exploring new opportunities to apply technology to meaningful challenges. Additional initiatives will be introduced as they mature.
          </p>
          <Button href="/contact" variant="outline">
            Pitch an Idea / Collaborate
          </Button>
        </div>
      </div>
    </div>
  );
}
