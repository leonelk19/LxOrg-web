import React from 'react';
import Image from 'next/image';
import { Sparkles, Eye, Target } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { organization } from '@/content/organization';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-foreground py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-secondaryBg border border-primary/20 text-accent font-semibold text-xs mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>About LxOrg</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-accent">
            Innovating Today, Transforming Tomorrow.
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            LxOrg was established around a simple belief: innovative ideas deserve the opportunity to become real solutions.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24 items-start">
          <div className="lg:col-span-2 space-y-6 text-muted leading-relaxed">
            <h2 className="font-heading text-2xl font-bold text-accent mb-4">From Curiosity to Creation</h2>
            <p>
              LxOrg grew from a desire to move beyond learning technology solely for academic or professional advancement and begin applying technical skills to real problems.
            </p>
            <p>
              Founded by Leonel Ngwa, a computer engineering student and software developer from Cameroon, LxOrg brings together technology, creativity, and entrepreneurship to explore challenges and develop practical solutions.
            </p>
            <p>
              Our work begins with identifying problems, understanding the people affected, and developing technology that could improve existing approaches.
            </p>
            <p>
              We recognize that building successful ventures requires more than technical expertise. It also demands collaboration, continuous learning, sustainable business models, and a willingness to test assumptions. LxOrg aims to provide a common identity and direction for multiple innovation initiatives, beginning with LxQuiz.
            </p>
          </div>

          <Card glow className="space-y-6 text-center sm:text-left bg-white border border-gray-200">
            <div className="flex items-center space-x-4 pb-4 border-b border-gray-100">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary shadow-sm bg-white shrink-0">
                <Image
                  src="/logo.jpg"
                  alt="LxOrg Official Emblem"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-accent">{organization.name}</h3>
                <span className="text-xs font-mono font-bold text-primary">Official Brand</span>
              </div>
            </div>

            <div className="space-y-4 text-sm text-muted">
              <div>
                <span className="text-xs font-mono text-gray-500 block">Founder</span>
                <span className="font-bold text-accent">{organization.founder.name}</span>
              </div>
              <div>
                <span className="text-xs font-mono text-gray-500 block">Location</span>
                <span className="font-bold text-accent">{organization.founder.location}</span>
              </div>
              <div>
                <span className="text-xs font-mono text-gray-500 block">Main Initiative</span>
                <span className="font-bold text-accent">LxQuiz</span>
              </div>
              <div>
                <span className="text-xs font-mono text-gray-500 block">Contact Email</span>
                <span className="font-bold text-primary">{organization.founder.email}</span>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <Button href="/contact" variant="primary" className="w-full text-xs">
                Get in Touch
              </Button>
            </div>
          </Card>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <Card glow className="p-8 bg-white border border-gray-200">
            <div className="w-12 h-12 rounded-xl bg-secondaryBg text-primary flex items-center justify-center font-bold mb-6 shadow-sm border border-primary/20">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl mb-4 text-accent">Our Vision</h3>
            <p className="text-muted leading-relaxed">{organization.vision}</p>
          </Card>

          <Card glow className="p-8 bg-white border border-gray-200">
            <div className="w-12 h-12 rounded-xl bg-secondaryBg text-primary flex items-center justify-center font-bold mb-6 shadow-sm border border-primary/20">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-2xl mb-4 text-accent">Our Mission</h3>
            <p className="text-muted leading-relaxed">{organization.mission}</p>
          </Card>
        </div>

        {/* Core Values */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold mb-3 block">Principles</span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-accent">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {organization.values.map((val) => (
              <Card key={val.title} className="p-6 bg-white border border-gray-200">
                <h3 className="font-heading font-bold text-lg mb-2 text-accent">{val.title}</h3>
                <p className="text-sm text-muted">{val.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
