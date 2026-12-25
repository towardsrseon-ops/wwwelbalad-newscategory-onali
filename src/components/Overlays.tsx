import React, {useEffect, useMemo, useRef, useState} from 'react';
import {X, Search, ChevronLeft, CheckCircle2} from 'lucide-react';
import {
  ACHIEVEMENTS,
  ARCHIVE_TIMELINE,
  ARTICLE_META,
  BREAKING_TICKER,
  DRAWER_CATEGORIES,
  NewsBrief,
  PLAYSTYLE_PILLARS,
  READER_PREFERENCES,
  REFERENCES,
} from '../data/articleData';
import {SadaLogo} from './SadaLogo';

interface SearchOverlayProps {
  open: boolean;
  initialQuery: string;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onSelectNews: (item: NewsBrief) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  open,
  initialQuery,
  onClose,
  onNavigate,
  onSelectNews,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open, initialQuery]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const index: Array<{
      id: string;
      type: string;
      title: string;
      snippet: string;
      sectionId?: string;
      news?: NewsBrief;
    }> = [
      ...PLAYSTYLE_PILLARS.map((p) => ({
        id: `ps-${p.index}`,
        type: 'أسلوب اللعب',
        title: `${p.index} ${p.title}`,
        snippet: p.description,
        sectionId: 'playstyle',
      })),
      ...ACHIEVEMENTS.map((a) => ({
        id: a.id,
        type: a.categoryLabel,
        title: a.title,
        snippet: a.description,
        sectionId: 'achievements',
      })),
      ...REFERENCES.map((r) => ({
        id: `ref-${r.id}`,
        type: 'مرجع رسمي',
        title: r.title,
        snippet: `${r.source} · ${r.date}`,
        sectionId: `ref-${r.id}`,
      })),
      ...[...ARCHIVE_TIMELINE, ...READER_PREFERENCES, ...BREAKING_TICKER].map(
        (n) => ({
          id: `news-${n.id}`,
          type: n.section,
          title: n.title,
          snippet: n.summary,
          news: n,
        }),
      ),
    ];

    if (!q) return index.slice(0, 6);
    return index.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q),
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-start justify-center p-4 pt-12 sm:pt-20 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="البحث في أرشيف صدى البلد"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-[2px] border border-[#e1e4e8] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1b224f] text-white px-4 py-3 flex items-center justify-between border-b-2 border-[#c12b25]">
          <span className="font-display font-bold text-[15px]">
            البحث داخل ملف صدى البلد
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="w-8 h-8 inline-flex items-center justify-center hover:bg-white/10 rounded-[2px] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 border-b border-[#e1e4e8]">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#5a626d] absolute right-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن بطولة، إحصائية، مرجع أو خبر (مثال: القوة الجوية، أفضل لاعب شاب)..."
              className="w-full h-11 pr-10 pl-4 text-[14px] border border-[#d0d5dd] rounded-[2px] focus:outline-none focus:border-[#056fab]"
            />
          </div>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#eef0f2]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-[14px] text-[#5a626d]">
              لا توجد نتائج مطابقة لكلمة «{query}».
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  if (item.news) {
                    onSelectNews(item.news);
                  } else if (item.sectionId) {
                    onNavigate(item.sectionId);
                  }
                }}
                className="w-full text-right p-4 hover:bg-[#f8f9fb] flex items-start justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#c12b25] mb-1">
                    {item.type}
                  </div>
                  <div className="font-display font-bold text-[14px] text-[#1a1d21]">
                    {item.title}
                  </div>
                  <p className="text-[13px] text-[#475467] mt-0.5 line-clamp-2">
                    {item.snippet}
                  </p>
                </div>
                <ChevronLeft
                  className="w-4 h-4 text-[#98a2b3] shrink-0 mt-1"
                  aria-hidden="true"
                />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex justify-start"
      role="dialog"
      aria-modal="true"
      aria-label="قائمة الأقسام"
      onClick={onClose}
    >
      <div
        className="w-[300px] max-w-[85vw] h-full bg-[#1b224f] text-white flex flex-col shadow-2xl border-l-2 border-[#c12b25]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-4 flex items-center justify-between border-b border-white/15">
          <SadaLogo variant="light" size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="w-9 h-9 inline-flex items-center justify-center rounded-[2px] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto divide-y divide-white/10">
          {DRAWER_CATEGORIES.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                onClose();
                onNavigate(item.target);
              }}
              className="w-full text-right px-5 py-3.5 text-[14px] font-display font-bold text-white/95 hover:bg-[#c12b25] transition-colors flex items-center justify-between cursor-pointer"
            >
              <span>{item.label}</span>
              <ChevronLeft className="w-4 h-4 opacity-70" aria-hidden="true" />
            </button>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-white/15 text-xs text-white/75 leading-relaxed">
          <div>أرشيف صدى البلد الرياضي</div>
          <div className="tabular-nums mt-0.5">
            {ARTICLE_META.publishedDate} · خبر #{ARTICLE_META.id}
          </div>
        </div>
      </div>
    </div>
  );
};

interface LightboxModalProps {
  open: boolean;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  open,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="عرض الصورة بالحجم الكامل"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="إغلاق الصورة"
        className="absolute top-4 left-4 w-10 h-10 bg-white/10 hover:bg-[#c12b25] text-white rounded-[2px] inline-flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      <div
        className="max-w-3xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={ARTICLE_META.imagePath}
          alt={ARTICLE_META.imageCaption}
          className="max-h-[80vh] w-auto max-w-full object-contain rounded-[2px] border border-white/15"
        />
        <p className="mt-3 text-sm text-white/90 text-center">
          {ARTICLE_META.imageCaption} —{' '}
          <span className="text-white/70">{ARTICLE_META.imageCredit}</span>
        </p>
      </div>
    </div>
  );
};

interface NewsBriefModalProps {
  item: NewsBrief | null;
  onClose: () => void;
}

export const NewsBriefModal: React.FC<NewsBriefModalProps> = ({
  item,
  onClose,
}) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-[2px] border border-[#e1e4e8] shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1b224f] text-white px-4 py-3 flex items-center justify-between border-b-2 border-[#c12b25]">
          <div className="text-xs font-display font-bold flex items-center gap-2">
            <span>{item.section}</span>
            <span aria-hidden="true">·</span>
            <span className="text-white/80 tabular-nums">{item.date}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 inline-flex items-center justify-center hover:bg-white/10 rounded-[2px] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-3">
          <h3 className="font-display font-extrabold text-[19px] leading-snug text-[#111827]">
            {item.title}
          </h3>
          <p className="text-[14px] font-medium text-[#475467] leading-relaxed">
            {item.summary}
          </p>
          <p className="text-[15px] text-[#23272e] leading-[1.85] pt-2 border-t border-[#eef0f2]">
            {item.body}
          </p>
          <div className="pt-3 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-display font-bold bg-[#1b224f] hover:bg-[#c12b25] text-white rounded-[2px] transition-colors cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({message}) => {
  if (!message) return null;
  return (
    <div
      className="fixed bottom-5 left-5 z-50 bg-[#1b224f] text-white border border-white/15 px-4 py-2.5 rounded-[2px] shadow-lg flex items-center gap-2 text-[13px] font-display font-bold no-print"
      role="status"
      aria-live="polite"
    >
      <CheckCircle2 className="w-4 h-4 text-[#21abe2] shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
};
