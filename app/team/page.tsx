import React from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { teamMembers } from '@/content/team';
import { organization } from '@/content/organization';

export default function TeamPage() {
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
            <span>Leadership & Contributors</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-accent">
            Meet the People Behind LxOrg
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            Passionate builders, engineers, and innovators turning ambitious ideas into reality.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
          {teamMembers.map((member) => (
            <Card key={member.name} glow className="p-8 flex flex-col justify-between space-y-6 bg-white border border-gray-200">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {/* Member Avatar / Logo */}
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary shadow-sm bg-white shrink-0">
                      <Image
                        src="/logo.jpg"
                        alt={`${member.name} - LxOrg Logo`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${member.isFounder ? 'bg-secondaryBg text-primary border border-primary/30' : 'bg-gray-100 text-gray-700 border border-gray-200'}`}>
                        {member.isFounder ? 'Founder' : 'Contributor'}
                      </span>
                      <span className="text-xs text-muted font-mono block mt-1">{organization.founder.location}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-2xl text-accent mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-semibold">{member.role}</p>
                </div>

                <p className="text-muted text-sm leading-relaxed">{member.bio}</p>

                {member.expertise && (
                  <div>
                    <h4 className="font-heading text-xs font-semibold uppercase tracking-wider text-accent mb-2">Focus Areas & Expertise</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {member.expertise.map((skill) => (
                        <span key={skill} className="px-2.5 py-1 rounded-md bg-secondaryBg border border-primary/20 text-xs font-medium text-accent">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {member.portfolio && (
                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-mono text-muted">Portfolio</span>
                  <a
                    href={member.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-primary hover:underline font-bold"
                  >
                    <span>View Portfolio</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Join Us Banner */}
        <div className="bg-secondaryBg border border-gray-200 rounded-2xl p-12 text-center max-w-3xl mx-auto">
          <div className="relative w-12 h-12 rounded-full overflow-hidden border border-primary mx-auto mb-4 bg-white">
            <Image
              src="/logo.jpg"
              alt="LxOrg Logo"
              fill
              className="object-cover"
            />
          </div>
          <h3 className="font-heading text-2xl font-bold mb-3 text-accent">Want to Join Our Mission?</h3>
          <p className="text-muted text-sm mb-6">
            We are always open to connecting with talented developers, researchers, and innovators who share our vision.
          </p>
          <Button href="/partnerships" variant="primary">
            Explore Collaboration Opportunities
          </Button>
        </div>
      </div>
    </div>
  );
}
