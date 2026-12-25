'use client';

import React, { useState } from 'react';
import { Sparkles, Mail, MapPin, User, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { organization } from '@/content/organization';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organization: '',
    category: 'General Inquiry',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-secondaryBg border border-cardBorder mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-muted">Get in Touch</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Let&apos;s Connect
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            Whether you&apos;re interested in collaboration, partnership opportunities, technical projects, or learning more about our ventures, we&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            <Card glow className="p-8 space-y-6">
              <h3 className="font-heading font-bold text-xl">Contact Information</h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono text-muted block">Location</span>
                    <span className="font-medium text-foreground">{organization.founder.location}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <User className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono text-muted block">Founder</span>
                    <span className="font-medium text-foreground">{organization.founder.name}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-highlight shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono text-muted block">Email</span>
                    <a href={`mailto:${organization.founder.email}`} className="font-medium text-primary hover:underline">
                      {organization.founder.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-cardBorder">
                <p className="text-xs text-muted leading-relaxed">
                  We aim to respond to all inquiries within 24-48 business hours.
                </p>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card glow className="p-8 sm:p-10">
              {submitted ? (
                <div className="text-center py-16 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl">Message Sent Successfully!</h3>
                  <p className="text-muted text-sm max-w-md mx-auto">
                    Thank you for reaching out to LxOrg. We have received your message and will get back to you shortly.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="secondary">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="font-heading font-bold text-xl mb-4">Send a Message</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-muted">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        placeholder="Leonel Ngwa"
                        className="w-full px-4 py-3 rounded-lg bg-secondaryBg border border-cardBorder text-foreground placeholder-muted text-sm focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-muted">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="leonel@example.com"
                        className="w-full px-4 py-3 rounded-lg bg-secondaryBg border border-cardBorder text-foreground placeholder-muted text-sm focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-muted">Organization (Optional)</label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({...formData, organization: e.target.value})}
                        placeholder="LxOrg / University"
                        className="w-full px-4 py-3 rounded-lg bg-secondaryBg border border-cardBorder text-foreground placeholder-muted text-sm focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase tracking-wider text-muted">Reason for Contact</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg bg-secondaryBg border border-cardBorder text-foreground text-sm focus:outline-none focus:border-primary"
                      >
                        <option>General Inquiry</option>
                        <option>Partnership</option>
                        <option>Investment or Sponsorship</option>
                        <option>Technical Collaboration</option>
                        <option>Research Collaboration</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-muted">Subject *</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      placeholder="Collaboration opportunity on LxQuiz"
                      className="w-full px-4 py-3 rounded-lg bg-secondaryBg border border-cardBorder text-foreground placeholder-muted text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-muted">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us about your proposal, question, or idea..."
                      className="w-full px-4 py-3 rounded-lg bg-secondaryBg border border-cardBorder text-foreground placeholder-muted text-sm focus:outline-none focus:border-primary resize-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full py-3.5">
                    Send Message <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
