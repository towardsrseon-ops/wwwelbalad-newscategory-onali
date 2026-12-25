import React from 'react';
import {ArrowUp} from 'lucide-react';
import {ARTICLE_META, FOOTER_SECTIONS} from '../data/articleData';
import {SadaLogo} from './SadaLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#1b224f] text-white mt-12 border-t-4 border-[#c12b25] no-print">
      <div className="max-w-[1220px] mx-auto px-4 pt-8 pb-6">
        {/* Back to top bar matching Sada Elbalad footer */}
        <div className="flex justify-center -mt-13 mb-8">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 bg-[#c12b25] hover:bg-[#a3221d] text-white px-5 py-2.5 text-sm font-display font-bold rounded-[2px] shadow-sm transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>لأعلى الصفحة</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          <div className="md:col-span-4 space-y-3">
            <SadaLogo variant="light" size="lg" />
            <p className="text-[13px] text-white/80 leading-relaxed max-w-xs">
              أرشيف القسم الرياضي بموقع صدى البلد — تغطية موثقة لنجوم الكرة العربية
              والعراقية، ملف رقم #{ARTICLE_META.id}.
            </p>
          </div>

          <div className="md:col-span-8">
            <h3 className="font-display font-bold text-sm text-white/75 mb-4">
              أقسام الملف الرياضي
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5">
              {FOOTER_SECTIONS.map((sec) => (
                <a
                  key={sec.label}
                  href={`#${sec.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(sec.target);
                  }}
                  className="text-[14px] text-white/90 hover:text-[#ffdfdc] transition-colors inline-flex items-center gap-1.5"
                >
                  <span className="w-1 h-1 bg-[#c12b25] shrink-0" aria-hidden="true" />
                  <span>{sec.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>
            جميع الحقوق محفوظة لموقع صدى البلد 2020 © — أرشيف كرة القدم العراقية · خبر رقم{' '}
            <span className="tabular-nums">{ARTICLE_META.id}</span>
          </p>
          <p>نُشر بتاريخ {ARTICLE_META.publishedDate}</p>
        </div>
      </div>
    </footer>
  );
};
