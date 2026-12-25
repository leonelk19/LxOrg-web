import React from 'react';
import { Sparkles, Cpu, Code, ShieldCheck, Microscope, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { organization } from '@/content/organization';

export default function InnovationLabPage() {
  const icons = [Cpu, Code, ShieldCheck, Microscope];

  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-secondaryBg border border-cardBorder mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-muted">Innovation & Experimentation</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            {organization.innovationLab.heading}
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            {organization.innovationLab.description}
          </p>
        </div>

        {/* Focus Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {organization.innovationLab.focusAreas.map((area, index) => {
            const IconComponent = icons[index % icons.length];
            return (
              <Card key={area.title} glow className="p-8 space-y-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-foreground">{area.title}</h3>
                <ul className="space-y-3">
                  {area.items.map((item, i) => (
                    <li key={i} className="flex items-center space-x-3 text-sm text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Note / Disclaimer */}
        <div className="bg-secondaryBg/40 border border-cardBorder rounded-2xl p-8 text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs text-muted">
            <strong className="text-foreground">Note:</strong> These focus areas represent our ongoing interests and intended experimentation scopes, rather than established formal departments.
          </p>
          <div className="pt-2">
            <Button href="/contact" variant="outline">
              Collaborate on Research
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
