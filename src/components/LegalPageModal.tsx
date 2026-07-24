import React from 'react';
import { LegalPageKey } from '../types';
import { LEGAL_PAGES_DATA } from '../data/legalData';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalPageModalProps {
  pageKey: LegalPageKey | null;
  onClose: () => void;
  onSelectPage: (key: LegalPageKey) => void;
}

export const LegalPageModal: React.FC<LegalPageModalProps> = ({ pageKey, onClose, onSelectPage }) => {
  if (!pageKey) return null;

  const content = LEGAL_PAGES_DATA[pageKey] || LEGAL_PAGES_DATA.privacy;

  const allLegalKeys: { key: LegalPageKey; label: string }[] = [
    { key: 'privacy', label: 'Privacy Policy' },
    { key: 'terms', label: 'Terms & Conditions' },
    { key: 'refund', label: 'Refund & Cancellation' },
    { key: 'booking', label: 'Booking Policy' },
    { key: 'payment', label: 'Payment Policy' },
    { key: 'rules', label: 'Guest House Rules' },
    { key: 'children', label: 'Children Policy' },
    { key: 'group', label: 'Group Booking Policy' },
    { key: 'disclaimer', label: 'Disclaimer' },
    { key: 'cookies', label: 'Cookies Policy' },
    { key: 'accessibility', label: 'Accessibility Statement' },
    { key: 'sitemap', label: 'Website Sitemap' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full my-auto overflow-hidden shadow-2xl border border-amber-200 relative animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-stone-900 to-amber-950 text-white p-5 sm:p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                {content.title}
              </h3>
              <p className="text-amber-200 text-xs">
                Rajathadri Guest House • Last Updated: {content.lastUpdated}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Legal Selector Tabs */}
        <div className="bg-amber-50/80 border-b border-amber-200 p-2 sm:p-3 overflow-x-auto flex gap-1.5 shrink-0">
          {allLegalKeys.map((item) => (
            <button
              key={item.key}
              onClick={() => onSelectPage(item.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                pageKey === item.key
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-amber-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-stone-700 text-xs sm:text-sm leading-relaxed">
          {content.sections.map((sec, idx) => (
            <div key={idx} className="space-y-2 border-b border-stone-100 pb-4 last:border-0">
              <h4 className="font-serif font-bold text-stone-900 text-base sm:text-lg flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{sec.heading}</span>
              </h4>
              <p className="text-stone-600 leading-relaxed pl-6">{sec.body}</p>
            </div>
          ))}
        </div>

        {/* Footer Close */}
        <div className="bg-stone-50 border-t border-stone-200 p-4 text-right shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl bg-amber-700 text-white font-bold text-xs hover:bg-amber-800 transition-colors"
          >
            Close Policy
          </button>
        </div>

      </div>
    </div>
  );
};
