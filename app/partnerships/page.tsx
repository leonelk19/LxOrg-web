import React from 'react';
import { Sparkles, ArrowRight, GraduationCap, Code2, Microscope, TrendingUp, HeartHandshake } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function PartnershipsPage() {
  const partners = [
    {
      icon: GraduationCap,
      title: "Educational Institutions",
      description: "Schools and universities interested in educational innovation, student engagement, and academic competitions like LX Olympiad."
    },
    {
      icon: Code2,
      title: "Technology Professionals",
      description: "Developers, designers, AI practitioners, and cybersecurity specialists interested in collaborating on emerging projects."
    },
    {
      icon: Microscope,
      title: "Research Institutions",
      description: "Researchers and educators interested in evaluating technology-supported learning approaches and AI diagnostics."
    },
    {
      icon: TrendingUp,
      title: "Investors and Sponsors",
      description: "Individuals and organizations interested in supporting early-stage innovation and educational initiatives."
    },
    {
      icon: HeartHandshake,
      title: "NGOs and Community Organizations",
      description: "Organizations working to expand access to education, technology, and opportunities for underserved communities."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-secondaryBg border border-cardBorder mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-muted">Collaboration & Partnerships</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Let&apos;s Build Something Meaningful Together
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            At LxOrg, we believe impactful innovation requires collaboration. We are interested in connecting with individuals and organizations that share our commitment to solving real-world problems through technology.
          </p>
        </div>

        {/* Who We Want to Collaborate With */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {partners.map((p) => {
            const IconComponent = p.icon;
            return (
              <Card key={p.title} glow className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground">{p.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{p.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="bg-secondaryBg/25 border border-cardBorder rounded-2xl p-12 text-center max-w-4xl mx-auto space-y-6">
          <h3 className="font-heading text-2xl font-bold">Have an idea, expertise, or resources that could make a difference?</h3>
          <p className="text-muted text-sm max-w-xl mx-auto">
            Let&apos;s connect and explore how we can collaborate to create positive impact.
          </p>
          <div className="pt-2">
            <Button href="/contact" variant="primary" className="px-8 py-3.5">
              Become a Partner <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
