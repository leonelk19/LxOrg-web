import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ventures } from '@/content/ventures';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ventures.map((v) => ({
    slug: v.slug,
  }));
}

export default async function VentureDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const venture = ventures.find((v) => v.slug === slug);

  if (!venture) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link href="/ventures" className="inline-flex items-center text-sm text-muted hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Ventures
        </Link>

        {/* Venture Header */}
        <div className="space-y-6 mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20">
              {venture.category}
            </span>
            <span className="text-xs text-muted font-mono bg-secondaryBg px-3 py-1 rounded-full border border-cardBorder">
              Stage: {venture.stage}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight">{venture.name}</h1>
          <p className="text-xl text-accent font-medium">&ldquo;{venture.tagline}&rdquo;</p>
        </div>

        {/* Description Card */}
        <Card glow className="p-8 mb-12 space-y-6">
          <h3 className="font-heading text-xl font-bold">Overview</h3>
          <p className="text-muted leading-relaxed text-base">{venture.description}</p>

          {venture.website && (
            <div className="pt-4 border-t border-cardBorder flex items-center justify-between">
              <span className="text-sm text-muted">Project Website URL</span>
              <a
                href={venture.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 text-primary hover:underline font-medium text-sm"
              >
                <span>{venture.website}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </Card>

        {/* Features / Objectives */}
        {venture.features && (
          <div className="space-y-6 mb-12">
            <h3 className="font-heading text-2xl font-bold">Key Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {venture.features.map((feature, i) => (
                <Card key={i} className="p-5 flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{feature}</span>
                </Card>
              ))}
            </div>
          </div>
        )}

        {venture.objectives && (
          <div className="space-y-6 mb-12">
            <h3 className="font-heading text-2xl font-bold">Objectives</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {venture.objectives.map((obj, i) => (
                <Card key={i} className="p-5 flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{obj}</span>
                </Card>
              ))}
            </div>
          </div>
        )}

        {venture.note && (
          <div className="bg-secondaryBg/40 border border-cardBorder rounded-xl p-6 mb-12">
            <p className="text-xs text-muted"><strong className="text-foreground">Important Note:</strong> {venture.note}</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="border-t border-cardBorder pt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">Interested in collaborating or partnering on {venture.name}?</p>
          <Button href="/contact" variant="primary">
            Connect With Us
          </Button>
        </div>
      </div>
    </div>
  );
}
