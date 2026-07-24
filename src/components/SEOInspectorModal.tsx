import React, { useState } from 'react';
import { SEO_METADATA } from '../data/seoData';
import { X, Code, Search, Globe, Copy, Check, FileCode } from 'lucide-react';

interface SEOInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SEOInspectorModal: React.FC<SEOInspectorModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'schema' | 'meta' | 'keywords' | 'sitemap'>('schema');

  const handleCopySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(SEO_METADATA.schemaJsonLd, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-stone-900 text-stone-100 rounded-3xl max-w-3xl w-full my-auto overflow-hidden shadow-2xl border border-amber-500/30 relative flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="bg-stone-950 p-5 sm:p-6 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                SEO & Schema Inspector
              </h3>
              <p className="text-stone-400 text-xs">
                Google Search & Ads Landing Page Optimization Metrics
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-stone-950/60 p-2 border-b border-stone-800 flex space-x-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('schema')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeTab === 'schema' ? 'bg-amber-600 text-white' : 'bg-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            JSON-LD Schema
          </button>
          <button
            onClick={() => setActiveTab('meta')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeTab === 'meta' ? 'bg-amber-600 text-white' : 'bg-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            Meta Tags & OpenGraph
          </button>
          <button
            onClick={() => setActiveTab('keywords')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeTab === 'keywords' ? 'bg-amber-600 text-white' : 'bg-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            Target Keywords ({SEO_METADATA.targetKeywords.length})
          </button>
          <button
            onClick={() => setActiveTab('sitemap')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors ${
              activeTab === 'sitemap' ? 'bg-amber-600 text-white' : 'bg-stone-800 text-stone-400 hover:text-white'
            }`}
          >
            XML Sitemap
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm font-mono">
          
          {activeTab === 'schema' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-amber-400 font-bold font-sans text-xs">
                  Hotel & LocalBusiness Schema Markup (JSON-LD)
                </span>
                <button
                  onClick={handleCopySchema}
                  className="px-3 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 font-sans text-xs flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied JSON' : 'Copy Schema'}</span>
                </button>
              </div>

              <pre className="bg-stone-950 p-4 rounded-xl border border-stone-800 text-amber-200/90 overflow-x-auto text-xs leading-relaxed">
                {JSON.stringify(SEO_METADATA.schemaJsonLd, null, 2)}
              </pre>
            </div>
          )}

          {activeTab === 'meta' && (
            <div className="space-y-4 font-sans text-xs sm:text-sm">
              <div className="p-4 bg-stone-950 rounded-xl border border-stone-800 space-y-2">
                <div className="text-amber-400 font-bold">SEO Title Tag</div>
                <div className="text-white font-serif font-bold text-base">{SEO_METADATA.title}</div>
              </div>

              <div className="p-4 bg-stone-950 rounded-xl border border-stone-800 space-y-2">
                <div className="text-amber-400 font-bold">Meta Description</div>
                <div className="text-stone-300 leading-relaxed">{SEO_METADATA.description}</div>
              </div>

              <div className="p-4 bg-stone-950 rounded-xl border border-stone-800 space-y-2">
                <div className="text-amber-400 font-bold">OpenGraph & Social Tags</div>
                <div className="space-y-1 text-stone-400 font-mono text-xs">
                  <div>og:title = "Rajathadri Guest House | Dharmasthala Online Room Booking"</div>
                  <div>og:type = "website"</div>
                  <div>og:image = "hero_guest_house.jpg"</div>
                  <div>og:site_name = "Rajathadri Guest House"</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'keywords' && (
            <div className="space-y-3 font-sans">
              <span className="text-amber-400 font-bold text-xs">
                Target Google Search & Google Ads Keywords
              </span>
              <div className="flex flex-wrap gap-2 pt-2">
                {SEO_METADATA.targetKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-stone-800 text-amber-200 border border-amber-500/30 text-xs font-semibold"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sitemap' && (
            <div className="space-y-3">
              <span className="text-amber-400 font-bold font-sans text-xs">
                Generated XML Sitemap Preview
              </span>
              <pre className="bg-stone-950 p-4 rounded-xl border border-stone-800 text-emerald-400/90 overflow-x-auto text-xs leading-relaxed">
{`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://rajathadriguesthouse.com/</loc>
    <lastmod>2026-07-23</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://rajathadriguesthouse.com/#rooms</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://rajathadriguesthouse.com/#facilities</loc>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rajathadriguesthouse.com/#temple</loc>
    <priority>0.8</priority>
  </url>
</urlset>`}
              </pre>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
