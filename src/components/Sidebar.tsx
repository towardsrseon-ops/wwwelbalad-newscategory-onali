import React from 'react';
import {Copy, ExternalLink, ChevronLeft} from 'lucide-react';
import {
  ARCHIVE_TIMELINE,
  CAREER_TIMELINE,
  DOSSIER_FIELDS,
  NewsBrief,
  READER_PREFERENCES,
  SOCIAL_ACCOUNTS,
} from '../data/articleData';

interface SidebarProps {
  onCopyText: (value: string, label: string) => void;
  onSelectNews: (item: NewsBrief) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({onCopyText, onSelectNews}) => {
  return (
    <aside className="space-y-6 print:mt-8">
      {/* Official Player Dossier Card */}
      <section
        id="dossier"
        className="bg-white border border-[#e1e4e8] rounded-[2px] overflow-hidden scroll-mt-20"
      >
        <div className="bg-[#1b224f] text-white px-4 py-3 flex items-center justify-between border-b-2 border-[#c12b25]">
          <h2 className="font-display font-bold text-[15px]">
            بطاقة البيانات الرسمية
          </h2>
          <span className="text-xs font-medium text-white/85 tabular-nums">
            رقم القميص 4
          </span>
        </div>

        <div className="p-4">
          <div className="pb-3 mb-3 border-b border-[#e1e4e8]">
            <h3 className="font-display font-extrabold text-xl text-[#1a1d21] leading-snug">
              علي مثنى حسن
            </h3>
            <p className="text-[13px] text-[#5a626d] mt-0.5 font-medium" dir="ltr" style={{textAlign: 'right'}}>
              Ali Muthanna Hassan
            </p>
          </div>

          <dl className="divide-y divide-[#eef0f2] text-[14px]">
            {DOSSIER_FIELDS.map((field) => (
              <div
                key={field.label}
                className="py-2.5 flex items-start justify-between gap-4"
              >
                <dt className="text-[#5a626d] font-medium shrink-0">
                  {field.label}
                </dt>
                <dd className="text-[#1a1d21] font-semibold text-left tabular-nums">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="bg-white border border-[#e1e4e8] rounded-[2px] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#e1e4e8] flex items-center justify-between">
          <h2 className="font-display font-bold text-[17px] text-[#1a1d21] border-b-2 border-[#c12b25] pb-1 -mb-[13px]">
            التسلسل الزمني للمسيرة
          </h2>
        </div>

        <div className="p-4">
          <ol className="divide-y divide-[#eef0f2]">
            {CAREER_TIMELINE.map((step) => (
              <li key={step.title} className="py-3 first:pt-1 last:pb-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold text-[15px] text-[#1b224f]">
                    {step.title}
                  </h3>
                  <span className="text-xs font-semibold text-[#990000] whitespace-nowrap shrink-0 tabular-nums">
                    {step.period}
                  </span>
                </div>
                <p className="text-[13px] text-[#475467] mt-0.5">{step.role}</p>
                <p className="text-[13px] font-medium text-[#056fab] mt-1 tabular-nums">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Official Social Accounts */}
      <section className="bg-white border border-[#e1e4e8] rounded-[2px] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#e1e4e8] flex items-center justify-between">
          <h2 className="font-display font-bold text-[17px] text-[#1a1d21] border-b-2 border-[#c12b25] pb-1 -mb-[13px]">
            الحسابات الرسمية
          </h2>
        </div>

        <div className="p-4 space-y-2.5">
          {SOCIAL_ACCOUNTS.map((account) => (
            <div
              key={account.platform}
              className="flex items-center justify-between gap-3 py-2.5 px-3 bg-[#f8f9fb] border border-[#e1e4e8] rounded-[2px]"
            >
              <div className="min-w-0">
                <div className="text-xs text-[#5a626d] font-medium">
                  {account.platform}
                </div>
                <a
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="text-[14px] font-semibold text-[#056fab] hover:underline inline-flex items-center gap-1"
                >
                  <span>{account.handle}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => onCopyText(account.handle, account.platform)}
                className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1b224f] bg-white hover:bg-[#eef2f6] border border-[#d0d5dd] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                aria-label={`نسخ حساب ${account.platform}`}
              >
                <Copy className="w-3 h-3" aria-hidden="true" />
                <span>نسخ</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Archive Reports (Sada Elbalad style news chronology) */}
      <section
        id="archive"
        className="bg-white border border-[#e1e4e8] rounded-[2px] overflow-hidden scroll-mt-20"
      >
        <div className="px-4 py-3 border-b border-[#e1e4e8]">
          <h2 className="font-display font-bold text-[17px] text-[#1a1d21] inline-block border-b-2 border-[#c12b25] pb-1 -mb-[13px]">
            أرشيف تقارير صدى البلد
          </h2>
          <p className="text-xs text-[#5a626d] mt-3">
            تسلسل التغطية الصحفية للاعب منذ عام 2020
          </p>
        </div>

        <div className="divide-y divide-[#eef0f2]">
          {ARCHIVE_TIMELINE.map((report) => (
            <article key={report.id} className="p-4 hover:bg-[#fafbfc] transition-colors">
              <div className="text-xs text-[#5a626d] flex items-center gap-1.5 mb-1.5">
                <span className="font-semibold text-[#c12b25]">{report.section}</span>
                <span aria-hidden="true">·</span>
                <time className="text-[#990000] tabular-nums">{report.date}</time>
              </div>
              <button
                type="button"
                onClick={() => onSelectNews(report)}
                className="text-right group w-full cursor-pointer"
              >
                <h3 className="font-display font-bold text-[15px] leading-snug text-[#1a1d21] group-hover:text-[#056fab] transition-colors">
                  {report.title}
                </h3>
                <p className="text-[13px] text-[#475467] mt-1.5 leading-relaxed">
                  {report.summary}
                </p>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Reader Preferences (authentic Sada Elbalad sidebar block) */}
      <section className="bg-white border border-[#e1e4e8] rounded-[2px] overflow-hidden no-print">
        <div className="px-4 py-3 border-b border-[#e1e4e8] flex items-center justify-between">
          <h2 className="font-display font-bold text-[17px] text-[#1a1d21] border-b-2 border-[#c12b25] pb-1 -mb-[13px]">
            تفضيلات القراء
          </h2>
        </div>

        <ol className="divide-y divide-[#eef0f2]">
          {READER_PREFERENCES.map((item, idx) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelectNews(item)}
                className="w-full text-right p-4 flex items-start gap-3 hover:bg-[#fafbfc] transition-colors group cursor-pointer"
              >
                <span className="font-display font-extrabold text-xl text-[#c12b25] tabular-nums leading-none pt-0.5 shrink-0 w-6">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-[#5a626d] mb-1">
                    {item.section} · <span className="tabular-nums">{item.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-[14px] leading-snug text-[#1a1d21] group-hover:text-[#056fab] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <ChevronLeft
                  className="w-4 h-4 text-[#98a2b3] group-hover:text-[#056fab] shrink-0 mt-1"
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
};
