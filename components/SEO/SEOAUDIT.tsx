// ============================================
// FILE: components/SEO/SEOAUDIT.tsx
// SEO Audit and Monitoring Component
// ============================================

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

interface SEOIssue {
  type: 'error' | 'warning' | 'success';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  fix?: string;
}

interface SEOMetrics {
  titleLength: number;
  descriptionLength: number;
  h1Count: number;
  h2Count: number;
  imageCount: number;
  imagesWithoutAlt: number;
  linksWithoutTitle: number;
  structuredDataCount: number;
  mobileFriendly: boolean;
  pageLoadSpeed: number;
}

export function SEOAUDIT() {
  const [issues, setIssues] = useState<SEOIssue[]>([]);
  const [metrics, setMetrics] = useState<SEOMetrics | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);

  const runSEOAudit = async () => {
    setIsAuditing(true);

    try {
      const newIssues: SEOIssue[] = [];
      const newMetrics: SEOMetrics = {
        titleLength: 0,
        descriptionLength: 0,
        h1Count: 0,
        h2Count: 0,
        imageCount: 0,
        imagesWithoutAlt: 0,
        linksWithoutTitle: 0,
        structuredDataCount: 0,
        mobileFriendly: true,
        pageLoadSpeed: 0
      };

      // Check title
      const title = document.title;
      newMetrics.titleLength = title.length;
      if (title.length < 30) {
        newIssues.push({
          type: 'warning',
          title: 'Title too short',
          description: `Title is ${title.length} characters. Recommended: 50-60 characters.`,
          impact: 'medium',
          fix: 'Expand the title to include more descriptive keywords.'
        });
      } else if (title.length > 60) {
        newIssues.push({
          type: 'warning',
          title: 'Title too long',
          description: `Title is ${title.length} characters. Recommended: 50-60 characters.`,
          impact: 'low',
          fix: 'Shorten the title while keeping important keywords.'
        });
      }

      // Check meta description
      const metaDescription = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
      newMetrics.descriptionLength = metaDescription.length;
      if (metaDescription.length < 120) {
        newIssues.push({
          type: 'warning',
          title: 'Meta description too short',
          description: `Description is ${metaDescription.length} characters. Recommended: 150-160 characters.`,
          impact: 'medium',
          fix: 'Expand the meta description to better describe the page content.'
        });
      } else if (metaDescription.length > 160) {
        newIssues.push({
          type: 'warning',
          title: 'Meta description too long',
          description: `Description is ${metaDescription.length} characters. Recommended: 150-160 characters.`,
          impact: 'low',
          fix: 'Shorten the meta description to fit within limits.'
        });
      }

      // Check headings
      const h1Tags = document.querySelectorAll('h1');
      const h2Tags = document.querySelectorAll('h2');
      newMetrics.h1Count = h1Tags.length;
      newMetrics.h2Count = h2Tags.length;

      if (h1Tags.length === 0) {
        newIssues.push({
          type: 'error',
          title: 'Missing H1 tag',
          description: 'No H1 tag found on the page.',
          impact: 'high',
          fix: 'Add exactly one H1 tag with the main page title.'
        });
      } else if (h1Tags.length > 1) {
        newIssues.push({
          type: 'warning',
          title: 'Multiple H1 tags',
          description: `Found ${h1Tags.length} H1 tags. Recommended: 1 H1 tag.`,
          impact: 'medium',
          fix: 'Use only one H1 tag per page.'
        });
      }

      // Check images
      const images = document.querySelectorAll('img');
      newMetrics.imageCount = images.length;
      let imagesWithoutAlt = 0;

      images.forEach(img => {
        if (!img.getAttribute('alt') || img.getAttribute('alt')?.trim() === '') {
          imagesWithoutAlt++;
        }
      });

      newMetrics.imagesWithoutAlt = imagesWithoutAlt;

      if (imagesWithoutAlt > 0) {
        newIssues.push({
          type: 'error',
          title: 'Images missing alt text',
          description: `${imagesWithoutAlt} images found without alt text.`,
          impact: 'high',
          fix: 'Add descriptive alt text to all images for accessibility and SEO.'
        });
      }

      // Check links
      const links = document.querySelectorAll('a[href]');
      let linksWithoutTitle = 0;

      links.forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('javascript:') && !link.getAttribute('title')) {
          linksWithoutTitle++;
        }
      });

      newMetrics.linksWithoutTitle = linksWithoutTitle;

      if (linksWithoutTitle > 0) {
        newIssues.push({
          type: 'warning',
          title: 'Links missing title attribute',
          description: `${linksWithoutTitle} links found without title attribute.`,
          impact: 'low',
          fix: 'Add descriptive title attributes to important links.'
        });
      }

      // Check structured data
      const structuredData = document.querySelectorAll('script[type="application/ld+json"]');
      newMetrics.structuredDataCount = structuredData.length;

      if (structuredData.length === 0) {
        newIssues.push({
          type: 'warning',
          title: 'Missing structured data',
          description: 'No structured data (JSON-LD) found.',
          impact: 'medium',
          fix: 'Add appropriate structured data for better search engine understanding.'
        });
      }

      // Check mobile-friendliness
      const viewport = document.querySelector('meta[name="viewport"]');
      if (!viewport) {
        newIssues.push({
          type: 'error',
          title: 'Missing viewport meta tag',
          description: 'Viewport meta tag not found.',
          impact: 'high',
          fix: 'Add viewport meta tag for mobile responsiveness.'
        });
        newMetrics.mobileFriendly = false;
      }

      // Performance check (basic)
      if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        newMetrics.pageLoadSpeed = perfData.loadEventEnd - perfData.fetchStart;

        if (newMetrics.pageLoadSpeed > 3000) {
          newIssues.push({
            type: 'warning',
            title: 'Slow page load',
            description: `Page load time: ${(newMetrics.pageLoadSpeed / 1000).toFixed(1)}s. Recommended: <3s.`,
            impact: 'medium',
            fix: 'Optimize images, minify CSS/JS, and improve server response time.'
          });
        }
      }

      setIssues(newIssues);
      setMetrics(newMetrics);

    } catch (error) {
      console.error('SEO Audit failed:', error);
    } finally {
      setIsAuditing(false);
    }
  };

  useEffect(() => {
    runSEOAudit();
  }, []);

  const getIssueIcon = (type: SEOIssue['type']) => {
    switch (type) {
      case 'error':
        return <XCircle className="w-5 h-5 text-destructive" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
  };

  const getImpactColor = (impact: SEOIssue['impact']) => {
    switch (impact) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'secondary';
      case 'low':
        return 'outline';
    }
  };

  return (
    <div className="seo-audit space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className={`w-5 h-5 ${isAuditing ? 'animate-spin' : ''}`} />
              SEO Audit Results
            </CardTitle>
            <Button onClick={runSEOAudit} disabled={isAuditing} size="sm">
              {isAuditing ? 'Auditing...' : 'Run Audit'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {metrics && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{metrics.titleLength}</div>
                <div className="text-sm text-muted-foreground">Title Length</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{metrics.descriptionLength}</div>
                <div className="text-sm text-muted-foreground">Meta Desc</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{metrics.h1Count}</div>
                <div className="text-sm text-muted-foreground">H1 Tags</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{metrics.imageCount}</div>
                <div className="text-sm text-muted-foreground">Images</div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {issues.length === 0 ? (
              <div className="text-center py-8 text-green-600">
                <CheckCircle className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold">SEO Audit Passed!</h3>
                <p className="text-muted-foreground">No major SEO issues found.</p>
              </div>
            ) : (
              issues.map((issue, index) => (
                <Card key={index} className="border-l-4" style={{
                  borderLeftColor: issue.type === 'error' ? '#ef4444' :
                                   issue.type === 'warning' ? '#f59e0b' : '#10b981'
                }}>
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      {getIssueIcon(issue.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{issue.title}</h4>
                          <Badge variant={getImpactColor(issue.impact)}>
                            {issue.impact} impact
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                        {issue.fix && (
                          <p className="text-sm font-medium text-primary">
                            💡 {issue.fix}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* SEO Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>SEO Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">On-Page SEO</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Title tag (50-60 chars)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Meta description (150-160 chars)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>H1 tag (exactly 1)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Image alt texts</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Technical SEO</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Structured data (JSON-LD)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Mobile-friendly design</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Page speed optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>SSL certificate</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Export for use in admin panel
export default SEOAUDIT;
