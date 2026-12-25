import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Clock, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { articles } from '@/content/insights';

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-secondaryBg border border-cardBorder mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium text-muted">Insights & Articles</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            Thoughts, Research, & Startup Journey
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            Reflections on building technology, educational innovation, and turning ambitious ideas into products from Cameroon.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {articles.map((article) => (
            <Card key={article.slug} glow className="p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20">
                    {article.category}
                  </span>
                  <div className="flex items-center space-x-2 text-xs text-muted font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="font-heading font-bold text-xl text-foreground hover:text-primary transition-colors">
                  {article.title}
                </h3>

                <p className="text-muted text-sm leading-relaxed">{article.summary}</p>
              </div>

              <div className="pt-6 border-t border-cardBorder flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-muted font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{article.date}</span>
                </div>
                <span className="text-xs font-medium text-primary inline-flex items-center">
                  Read Article <ArrowRight className="ml-1 w-3.5 h-3.5" />
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Newsletter / Updates */}
        <div className="bg-secondaryBg/25 border border-cardBorder rounded-2xl p-12 text-center max-w-3xl mx-auto space-y-4">
          <h3 className="font-heading text-2xl font-bold">Stay Updated</h3>
          <p className="text-muted text-sm max-w-md mx-auto">
            Get notified when we publish new articles or release updates on LxQuiz and LxOrg ventures.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-4 py-3 rounded-lg bg-secondaryBg border border-cardBorder text-foreground placeholder-muted text-sm focus:outline-none focus:border-primary w-full sm:w-80"
            />
            <Button variant="primary" className="w-full sm:w-auto">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
