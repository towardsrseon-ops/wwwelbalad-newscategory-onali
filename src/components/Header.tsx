import React, {useState} from 'react';
import {Menu, Search, Radio} from 'lucide-react';
import {
  ARTICLE_META,
  BREAKING_TICKER,
  NewsBrief,
  PRIMARY_NAV_ITEMS,
} from '../data/articleData';
import {SadaLogo} from './SadaLogo';

interface HeaderProps {
  readProgress: number;
  activeSection: string;
  onOpenSearch: (initialQuery?: string) => void;
  onOpenDrawer: () => void;
  onSelectNews: (item: NewsBrief) => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  readProgress,
  activeSection,
  onOpenSearch,
  onOpenDrawer,
  onSelectNews,
  onNavigate,
}) => {
  const [inlineQuery, setInlineQuery] = useState('');

  const handleInlineSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(inlineQuery.trim());
  };

  const tickerItems = [...BREAKING_TICKER, ...BREAKING_TICKER];

  return (
    <>
      {/* Top Breaking Bar (Sada Elbalad authentic dark charcoal bar) */}
      <div className="bg-[#333333] text-white border-b border-black/20 no-print">
        <div className="max-w-[1220px] mx-auto px-4 flex items-center h-10 gap-3">
          <div className="inline-flex items-center gap-1.5 bg-[#c12b25] px-3 h-full text-xs font-display font-bold whitespace-nowrap shrink-0">
            <Radio className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>عاجل</span>
          </div>

          <div className="ticker-container flex-1 overflow-hidden relative h-full flex items-center">
            <div className="ticker-track">
              {tickerItems.map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectNews(item)}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-white/95 hover:text-[#ffdfdc] px-5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c12b25] shrink-0" aria-hidden="true" />
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleInlineSearch}
            className="hidden md:flex items-center shrink-0"
            role="search"
          >
            <label htmlFor="header-inline-search" className="sr-only">
              البحث في الموقع
            </label>
            <input
              id="header-inline-search"
              type="text"
              value={inlineQuery}
              onChange={(e) => setInlineQuery(e.target.value)}
              placeholder="البحث في صدى البلد..."
              className="w-44 lg:w-52 h-7 px-2.5 text-xs bg-white text-[#1a1d21] placeholder:text-[#667085] rounded-r-[2px] border-0 focus:outline-none focus:ring-1 focus:ring-[#21abe2]"
            />
            <button
              type="submit"
              aria-label="بحث"
              className="h-7 px-2.5 bg-[#056fab] hover:bg-[#04588a] text-white rounded-l-[2px] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      {/* Masthead Band */}
      <div className="bg-white border-b border-[#e1e4e8] no-print">
        <div className="max-w-[1220px] mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-10">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('top');
              }}
              aria-label="صدى البلد - الرئيسية"
              className="focus-visible:outline-[#056fab]"
            >
              <SadaLogo variant="dark" size="lg" />
            </a>

            <div className="hidden sm:flex items-center gap-6 pr-6 border-r border-[#e1e4e8]">
              <div className="leading-tight">
                <div className="text-[11px] font-medium text-[#5a626d]">الإشراف العام</div>
                <div className="text-[15px] font-display font-bold text-[#1b224f] mt-0.5">
                  إلهام أبو الفتح
                </div>
              </div>
              <div className="leading-tight pr-6 border-r border-[#e1e4e8]">
                <div className="text-[11px] font-medium text-[#5a626d]">رئيس التحرير</div>
                <div className="text-[15px] font-display font-bold text-[#1b224f] mt-0.5">
                  طه جبريل
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-end leading-tight text-left">
            <span className="text-xs font-semibold text-[#c12b25]">
              أرشيف صدى البلد · عدد أغسطس 2020
            </span>
            <span className="text-[13px] text-[#475467] mt-1 tabular-nums">
              {ARTICLE_META.publishedDate} · خبر #{ARTICLE_META.id}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Bar (Compact single-row, compliant with mobile sticky budget) */}
      <header className="sticky top-0 z-40 bg-[#1b224f] text-white shadow-sm no-print">
        <div className="max-w-[1220px] mx-auto px-4 h-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label="فتح القائمة"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[2px] text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('top');
              }}
              className="lg:hidden"
              aria-label="صدى البلد"
            >
              <SadaLogo variant="light" size="sm" />
            </a>

            <nav
              aria-label="أقسام المقال"
              className="hidden lg:flex items-center gap-1"
            >
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.sectionId);
                    }}
                    className={`relative px-3.5 h-12 inline-flex items-center text-[14px] font-display font-bold whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#c12b25] text-white'
                        : 'text-white/95 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenDrawer}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 h-8 text-xs font-display font-bold bg-white/10 hover:bg-white/20 text-white rounded-[2px] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Menu className="w-3.5 h-3.5" aria-hidden="true" />
              <span>القائمة</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenSearch('')}
              aria-label="بحث في الأرشيف"
              className="inline-flex items-center gap-1.5 px-3 h-8 text-xs font-display font-bold bg-[#c12b25] hover:bg-[#a3221d] text-white rounded-[2px] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">بحث</span>
            </button>
          </div>
        </div>

        {/* Reading progress hairline */}
        <div className="h-[3px] w-full bg-black/20" aria-hidden="true">
          <div
            className="h-full bg-[#c12b25] transition-[width] duration-150 ease-out"
            style={{width: `${readProgress}%`}}
          />
        </div>
      </header>

      {/* Mobile editorial credits strip (non-sticky) */}
      <div className="sm:hidden bg-white border-b border-[#e1e4e8] px-4 py-2 flex items-center justify-between text-xs no-print">
        <div>
          <span className="text-[#5a626d]">الإشراف العام: </span>
          <span className="font-display font-bold text-[#1b224f]">إلهام أبو الفتح</span>
        </div>
        <div>
          <span className="text-[#5a626d]">رئيس التحرير: </span>
          <span className="font-display font-bold text-[#1b224f]">طه جبريل</span>
        </div>
      </div>

      {/* Mobile horizontal quick-jump strip (non-sticky) */}
      <div className="lg:hidden bg-[#f8f9fb] border-b border-[#e1e4e8] overflow-x-auto no-scrollbar no-print">
        <div className="flex items-center px-3 py-2 gap-4 min-w-max">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.sectionId);
                }}
                className={`text-[13px] font-display font-bold whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-[#c12b25] border-[#c12b25]'
                    : 'text-[#344054] border-transparent hover:text-[#056fab]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};
