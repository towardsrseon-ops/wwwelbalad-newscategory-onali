import React, {useMemo, useState} from 'react';
import {
  Copy,
  Printer,
  Share2,
  Link2,
  ZoomIn,
  Trash2,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  ARTICLE_META,
  PLAYSTYLE_PILLARS,
  ReaderComment,
  REFERENCES,
  SOCIAL_ACCOUNTS,
  STATS_ROWS,
} from '../data/articleData';

interface ArticleBodyProps {
  comments: ReaderComment[];
  onAddComment: (author: string, text: string) => void;
  onDeleteComment: (id: string) => void;
  onCopyText: (value: string, label: string) => void;
  onShareArticle: () => void;
  onOpenLightbox: () => void;
  onJumpToRef: (refId: number) => void;
  highlightedRef: number | null;
}

type AchievementFilter = 'all' | 'team' | 'individual';
type StatsFilter = 'all' | 'club' | 'national';

export const ArticleBody: React.FC<ArticleBodyProps> = ({
  comments,
  onAddComment,
  onDeleteComment,
  onCopyText,
  onShareArticle,
  onOpenLightbox,
  onJumpToRef,
  highlightedRef,
}) => {
  const [achievementFilter, setAchievementFilter] =
    useState<AchievementFilter>('all');
  const [statsFilter, setStatsFilter] = useState<StatsFilter>('all');
  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>(
    'normal',
  );
  const [imageError, setImageError] = useState(false);

  // Comment form state
  const [author, setAuthor] = useState('');
  const [commentText, setCommentText] = useState('');
  const [formError, setFormError] = useState('');

  const filteredAchievements = useMemo(() => {
    if (achievementFilter === 'all') return ACHIEVEMENTS;
    return ACHIEVEMENTS.filter((item) => item.category === achievementFilter);
  }, [achievementFilter]);

  const filteredStats = useMemo(() => {
    if (statsFilter === 'all') return STATS_ROWS;
    return STATS_ROWS.filter((row) => row.scope === statsFilter);
  }, [statsFilter]);

  const totals = useMemo(() => {
    return filteredStats.reduce(
      (acc, row) => ({
        matches: acc.matches + row.matches,
        goals: acc.goals + row.goals,
        assists: acc.assists + row.assists,
      }),
      {matches: 0, goals: 0, assists: 0},
    );
  }, [filteredStats]);

  const proseSizeClass =
    fontScale === 'xlarge'
      ? 'text-[19px] leading-[2]'
      : fontScale === 'large'
        ? 'text-[17.5px] leading-[1.95]'
        : 'text-[16px] leading-[1.9]';

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanText = commentText.trim();
    if (cleanAuthor.length < 2) {
      setFormError('يرجى إدخال اسمك (حرفين على الأقل).');
      return;
    }
    if (cleanText.length < 6) {
      setFormError('يرجى كتابة تعليق لا يقل عن 6 أحرف.');
      return;
    }
    setFormError('');
    onAddComment(cleanAuthor, cleanText);
    setAuthor('');
    setCommentText('');
  };

  const handleFontIncrease = () => {
    setFontScale((prev) =>
      prev === 'normal' ? 'large' : prev === 'large' ? 'xlarge' : 'xlarge',
    );
  };

  const handleFontDecrease = () => {
    setFontScale((prev) =>
      prev === 'xlarge' ? 'large' : prev === 'large' ? 'normal' : 'normal',
    );
  };

  const RefLink: React.FC<{id: number}> = ({id}) => (
    <button
      type="button"
      onClick={() => onJumpToRef(id)}
      aria-label={`الانتقال إلى المرجع رقم ${id}`}
      className="text-[11px] font-bold text-[#056fab] hover:text-[#c12b25] hover:underline align-super mx-0.5 tabular-nums cursor-pointer"
    >
      [{id}]
    </button>
  );

  return (
    <article className="bg-white border border-[#e1e4e8] rounded-[2px] overflow-hidden print-full">
      {/* Article Header */}
      <div className="p-5 sm:p-7 pb-5 border-b border-[#e1e4e8]">
        {/* Breadcrumb (unboxed clean typography) */}
        <nav
          aria-label="مسار الخبر"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#5a626d] mb-4"
        >
          <span className="font-semibold text-[#1b224f]">
            {ARTICLE_META.siteName}
          </span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#c12b25]">
            {ARTICLE_META.section}
          </span>
          <span aria-hidden="true">/</span>
          <span>{ARTICLE_META.subSection}</span>
          <span aria-hidden="true">/</span>
          <span>{ARTICLE_META.club}</span>
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">خبر #{ARTICLE_META.id}</span>
        </nav>

        {/* Quiet Editorial Kicker */}
        <div className="flex flex-wrap items-center gap-2 text-[13px] mb-3">
          <span className="font-display font-bold text-[#c12b25]">
            {ARTICLE_META.publishedShort}
          </span>
          <span className="text-[#98a2b3]" aria-hidden="true">
            ·
          </span>
          <time
            dateTime="2020-08-15T14:18:00+02:00"
            className="font-semibold text-[#990000] tabular-nums"
          >
            {ARTICLE_META.publishedDate} — {ARTICLE_META.publishedTime}
          </time>
        </div>

        {/* Main Headline */}
        <h1
          className="font-display font-extrabold text-[24px] sm:text-[30px] lg:text-[34px] leading-[1.35] text-[#111827] max-w-4xl"
          style={{textWrap: 'balance'}}
        >
          {ARTICLE_META.headline}
        </h1>

        {/* Subheading / Deck */}
        <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.75] text-[#475467] max-w-3xl">
          {ARTICLE_META.deck}
        </p>

        {/* Byline & Metadata Row (zero pills) */}
        <div className="mt-5 pt-4 border-t border-[#eef0f2] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#475467]">
            <span className="font-display font-bold text-[#056fab]">
              {ARTICLE_META.byline}
            </span>
            <span aria-hidden="true">·</span>
            <span>{ARTICLE_META.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>ملف موثق بالمراجع الرسمية</span>
          </div>

          {/* Font size controls */}
          <div
            className="flex items-center gap-1 no-print"
            aria-label="التحكم في حجم الخط"
          >
            <button
              type="button"
              onClick={handleFontDecrease}
              disabled={fontScale === 'normal'}
              className="px-2.5 py-1 text-xs font-display font-bold border border-[#d0d5dd] rounded-[2px] text-[#344054] hover:bg-[#f2f4f7] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              aria-label="تصغير حجم الخط"
            >
              أ-
            </button>
            <button
              type="button"
              onClick={handleFontIncrease}
              disabled={fontScale === 'xlarge'}
              className="px-2.5 py-1 text-xs font-display font-bold border border-[#d0d5dd] rounded-[2px] text-[#344054] hover:bg-[#f2f4f7] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              aria-label="تكبير حجم الخط"
            >
              أ+
            </button>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="mt-4 flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={onShareArticle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-display font-bold bg-[#c12b25] hover:bg-[#a3221d] text-white rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>مشاركة الخبر</span>
          </button>
          <button
            type="button"
            onClick={() => onCopyText(ARTICLE_META.summaryText, 'ملخص الخبر')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-display font-bold bg-[#f8f9fb] hover:bg-[#eef2f6] text-[#1b224f] border border-[#d0d5dd] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>نسخ ملخص الخبر</span>
          </button>
          <button
            type="button"
            onClick={() => onCopyText(window.location.href, 'رابط الخبر')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-display font-bold bg-[#f8f9fb] hover:bg-[#eef2f6] text-[#1b224f] border border-[#d0d5dd] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>نسخ الرابط</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-display font-bold bg-[#f8f9fb] hover:bg-[#eef2f6] text-[#1b224f] border border-[#d0d5dd] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>طباعة</span>
          </button>
        </div>
      </div>

      {/* Main Article Photo */}
      <figure className="px-5 sm:px-7 pt-6">
        <div className="relative bg-[#eef0f2] border border-[#e1e4e8] rounded-[2px] overflow-hidden group">
          {!imageError ? (
            <button
              type="button"
              onClick={onOpenLightbox}
              className="block w-full text-right cursor-zoom-in relative"
              aria-label="تكبير صورة علي مثنى حسن"
            >
              <img
                src={ARTICLE_META.imagePath}
                alt={ARTICLE_META.imageCaption}
                onError={() => setImageError(true)}
                className="w-full h-[380px] sm:h-[460px] object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              />
              <span className="no-print absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-black/70 text-white text-xs font-medium px-2.5 py-1.5 rounded-[2px]">
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>تكبير الصورة</span>
              </span>
            </button>
          ) : (
            <div className="w-full h-[360px] flex flex-col items-center justify-center bg-[#f1f3f5] text-[#475467] p-6 text-center">
              <span className="font-display font-extrabold text-5xl text-[#1b224f] mb-2">
                #4
              </span>
              <p className="font-display font-bold text-lg text-[#1a1d21]">
                {ARTICLE_META.imageCaption}
              </p>
              <p className="text-xs text-[#5a626d] mt-1">
                {ARTICLE_META.imageCredit}
              </p>
            </div>
          )}
        </div>
        <figcaption className="mt-2.5 pb-3 border-b border-[#eef0f2] flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#5a626d]">
          <span>{ARTICLE_META.imageCaption}</span>
          <span className="text-xs text-[#667085] tabular-nums">
            {ARTICLE_META.imageCredit}
          </span>
        </figcaption>
      </figure>

      {/* Main Editorial Prose */}
      <div className={`px-5 sm:px-7 py-6 space-y-6 text-[#23272e] ${proseSizeClass}`}>
        <p className="max-w-[72ch]">
          <strong className="font-display font-bold text-[#111827]">
            علي مثنى حسن
          </strong>{' '}
          (بالإنجليزية: <span dir="ltr">Ali Muthanna Hassan</span>)؛ وُلد في 2
          أبريل 2005، هو لاعب كرة قدم عراقي محترف يلعب في مركز الهجوم لنادي
          القوة الجوية والمنتخب العراقي. ومنذ بروز اسمه في تقارير المتابعة
          المحلية المنشورة منذ عام 2020، يُعد أحد أبرز المواهب الشابة في الكرة
          العراقية، ويتميّز بمرونة تكتيكية عالية تسمح له باللعب كرأس حربة صريح
          أو كمهاجم متأخر، ويرتدي القميص رقم 4.
          <RefLink id={1} />
          <RefLink id={2} />
        </p>

        {/* Career Section */}
        <section id="career" className="pt-4 scroll-mt-20">
          <div className="border-b border-[#e1e4e8] mb-5">
            <h2 className="font-display font-extrabold text-[22px] text-[#111827] inline-block border-b-[3px] border-[#c12b25] pb-2 -mb-[1px]">
              السيرة المهنية
            </h2>
          </div>

          <div className="space-y-5 max-w-[72ch]">
            <div>
              <h3 className="font-display font-bold text-[18px] text-[#1b224f] mb-2">
                البدايات ونادي القوة الجوية (منذ 2020)
              </h3>
              <p>
                بدأ علي مثنى مسيرته في صفوف نادي القوة الجوية خلال الفترة بين
                عامي 2020 و2023، حيث تدرّج في الفئات العمرية ولفت الأنظار
                مبكراً منذ عام 2020 قبل أن يصل إلى الفريق الأول في عام 2023.
                وبفضل رؤيته الثاقبة للملعب وتحركاته الذكية، استطاع حجز مكانة
                أساسية في تشكيلة «الصقور»، وخاض 40 مباراة سجل خلالها 19 هدفاً،
                مساهماً في قيادة الفريق لتحقيق عدة ألقاب محلية، ومتميزاً بقدرته
                على تحويل مجرى المباريات بلمسة واحدة.
                <RefLink id={1} />
              </p>
            </div>

            <div>
              <h3 className="font-display font-bold text-[18px] text-[#1b224f] mb-2">
                المسيرة الدولية مع أسود الرافدين
              </h3>
              <p>
                استُدعي علي لتمثيل المنتخب العراقي في عدة فئات عمرية، وصولاً إلى
                المنتخب الوطني الأول بدءاً من عام 2024، حيث شارك في 10 مباريات
                دولية أحرز خلالها 4 أهداف. وتميزت مشاركاته الدولية بالقدرة على
                التكيف مع مختلف أساليب اللعب، مما جعله خياراً استراتيجياً
                للمدربين بفضل سرعته في التحول من الحالة الدفاعية إلى الهجومية.
                <RefLink id={3} />
                <RefLink id={6} />
              </p>
            </div>
          </div>
        </section>

        {/* Playing Style Section */}
        <section id="playstyle" className="pt-4 scroll-mt-20">
          <div className="border-b border-[#e1e4e8] mb-5">
            <h2 className="font-display font-extrabold text-[22px] text-[#111827] inline-block border-b-[3px] border-[#c12b25] pb-2 -mb-[1px]">
              أسلوب اللعب والتحليل الفني
            </h2>
          </div>

          <p className="max-w-[72ch] mb-5">
            يُصنف علي مثنى حسن كمهاجم «شامل»؛ فهو لا يعتمد فقط على تسجيل
            الأهداف، بل يجمع بين ثلاث ركائز فنية رئيسية داخل الملعب:
            <RefLink id={4} />
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLAYSTYLE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-[#f8f9fb] border border-[#e1e4e8] rounded-[2px] p-4"
              >
                <div className="font-display font-extrabold text-[22px] text-[#c12b25] tabular-nums leading-none mb-2">
                  {pillar.index}
                </div>
                <h3 className="font-display font-bold text-[17px] text-[#1b224f] mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#344054]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements Section with Interactive Filter */}
        <section id="achievements" className="pt-4 scroll-mt-20">
          <div className="border-b border-[#e1e4e8] mb-4 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display font-extrabold text-[22px] text-[#111827] inline-block border-b-[3px] border-[#c12b25] pb-2 -mb-[1px]">
              الإنجازات والبطولات
            </h2>

            {/* Interactive filter segmented buttons */}
            <div
              className="flex items-center gap-1 pb-2 no-print"
              role="tablist"
              aria-label="تصفية الإنجازات والبطولات"
            >
              {(
                [
                  {id: 'all', label: 'الكل (7)'},
                  {id: 'team', label: 'جماعية (4)'},
                  {id: 'individual', label: 'فردية (3)'},
                ] as const
              ).map((tab) => {
                const active = achievementFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setAchievementFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-display font-bold rounded-[2px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1b224f] text-white border-[#1b224f]'
                        : 'bg-white text-[#344054] border-[#d0d5dd] hover:bg-[#f2f4f7]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[14px] text-[#5a626d] mb-4">
            الألقاب الجماعية مع نادي القوة الجوية والمنتخب الوطني والجوائز
            الفردية
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredAchievements.map((ach) => (
              <div
                key={ach.id}
                className="border border-[#e1e4e8] bg-white rounded-[2px] p-4 hover:border-[#056fab]/50 transition-colors"
              >
                <div className="text-xs font-semibold mb-1.5">
                  <span
                    className={
                      ach.category === 'team'
                        ? 'text-[#056fab]'
                        : 'text-[#c12b25]'
                    }
                  >
                    {ach.categoryLabel}
                  </span>
                </div>
                <h3 className="font-display font-bold text-[16px] text-[#111827]">
                  {ach.title}
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#475467] mt-1">
                  {ach.description}
                  {ach.refId && <RefLink id={ach.refId} />}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Career Stats Table with Interactive Filter */}
        <section id="stats" className="pt-4 scroll-mt-20">
          <div className="border-b border-[#e1e4e8] mb-4 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display font-extrabold text-[22px] text-[#111827] inline-block border-b-[3px] border-[#c12b25] pb-2 -mb-[1px]">
              إحصائيات اللاعب (تقديرية)
            </h2>

            <div
              className="flex items-center gap-1 pb-2 no-print"
              role="tablist"
              aria-label="تصفية الإحصائيات"
            >
              {(
                [
                  {id: 'all', label: 'المسيرة الكاملة'},
                  {id: 'club', label: 'القوة الجوية'},
                  {id: 'national', label: 'المنتخب الوطني'},
                ] as const
              ).map((tab) => {
                const active = statsFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatsFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-display font-bold rounded-[2px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#c12b25] text-white border-[#c12b25]'
                        : 'bg-white text-[#344054] border-[#d0d5dd] hover:bg-[#f2f4f7]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[14px] text-[#5a626d] mb-4">
            سجل المشاركات والأهداف والتمريرات الحاسمة في البطولات الرسمية
          </p>

          <div className="overflow-x-auto border border-[#e1e4e8] rounded-[2px]">
            <table className="w-full text-right border-collapse min-w-[480px]">
              <thead>
                <tr className="bg-[#1b224f] text-white text-[13px] font-display font-bold">
                  <th className="py-3 px-4">الموسم</th>
                  <th className="py-3 px-4">النادي / المنتخب</th>
                  <th className="py-3 px-4 text-center">المباريات</th>
                  <th className="py-3 px-4 text-center">الأهداف</th>
                  <th className="py-3 px-4 text-center">التمريرات الحاسمة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e1e4e8] text-[14px]">
                {filteredStats.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-[#f8f9fb] transition-colors"
                  >
                    <td className="py-3 px-4 font-semibold text-[#1a1d21] tabular-nums whitespace-nowrap">
                      {row.season}
                    </td>
                    <td className="py-3 px-4 text-[#344054] font-medium">
                      {row.team}
                    </td>
                    <td className="py-3 px-4 text-center tabular-nums font-semibold">
                      {row.matches}
                    </td>
                    <td className="py-3 px-4 text-center tabular-nums font-bold text-[#c12b25]">
                      {row.goals}
                    </td>
                    <td className="py-3 px-4 text-center tabular-nums font-semibold text-[#056fab]">
                      {row.assists}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-[#f4f5f7] border-t-2 border-[#1b224f] text-[14px] font-display font-extrabold text-[#111827]">
                  <td colSpan={2} className="py-3 px-4">
                    المجموع الإجمالي
                  </td>
                  <td className="py-3 px-4 text-center tabular-nums">
                    {totals.matches}
                  </td>
                  <td className="py-3 px-4 text-center tabular-nums text-[#c12b25]">
                    {totals.goals}
                  </td>
                  <td className="py-3 px-4 text-center tabular-nums text-[#056fab]">
                    {totals.assists}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        {/* Personal Life & Social */}
        <section id="social" className="pt-4 scroll-mt-20">
          <div className="border-b border-[#e1e4e8] mb-4">
            <h2 className="font-display font-extrabold text-[22px] text-[#111827] inline-block border-b-[3px] border-[#c12b25] pb-2 -mb-[1px]">
              الحياة الشخصية والتواصل
            </h2>
          </div>

          <p className="max-w-[72ch]">
            يُعرف علي مثنى حسن بانضباطه العالي داخل الملعب وخارجه، ويحظى
            بمتابعة جماهيرية واسعة عبر حساباته الرسمية الموثقة في منصتي إنستغرام{' '}
            <a
              href={SOCIAL_ACCOUNTS[0].url}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-semibold text-[#056fab] hover:underline inline-flex items-center gap-0.5"
            >
              ({SOCIAL_ACCOUNTS[0].handle}
              <ExternalLink className="w-3 h-3 inline shrink-0" aria-hidden="true" />)
            </a>{' '}
            وتيك توك{' '}
            <a
              href={SOCIAL_ACCOUNTS[1].url}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-semibold text-[#056fab] hover:underline inline-flex items-center gap-0.5"
            >
              ({SOCIAL_ACCOUNTS[1].handle}
              <ExternalLink className="w-3 h-3 inline shrink-0" aria-hidden="true" />)
            </a>
            .
          </p>
        </section>

        {/* References Section */}
        <section id="references" className="pt-4 scroll-mt-20">
          <div className="border-b border-[#e1e4e8] mb-4">
            <h2 className="font-display font-extrabold text-[22px] text-[#111827] inline-block border-b-[3px] border-[#c12b25] pb-2 -mb-[1px]">
              المراجع والمصادر
            </h2>
          </div>

          <ol className="divide-y divide-[#eef0f2] border border-[#e1e4e8] rounded-[2px] bg-[#fafbfc]">
            {REFERENCES.map((ref) => {
              const isHighlighted = highlightedRef === ref.id;
              return (
                <li
                  key={ref.id}
                  id={`ref-${ref.id}`}
                  className={`p-3.5 sm:p-4 flex items-start gap-3 transition-colors scroll-mt-24 ${
                    isHighlighted ? 'bg-[#fff5f5]' : ''
                  }`}
                >
                  <span className="font-display font-bold text-[13px] text-[#c12b25] tabular-nums shrink-0 pt-0.5">
                    [{ref.id}]
                  </span>
                  <div className="min-w-0 flex-1 text-[14px] leading-relaxed">
                    <p
                      className="font-semibold text-[#1a1d21]"
                      dir={ref.isEnglish ? 'ltr' : 'rtl'}
                      style={{textAlign: 'right'}}
                    >
                      {ref.title}
                    </p>
                    <p className="text-[12px] text-[#5a626d] mt-1 tabular-nums">
                      {ref.source} · {ref.date} · تاريخ الاطلاع:{' '}
                      {ref.accessedAt}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Reader Comments Section */}
        <section id="comments" className="pt-4 scroll-mt-20 no-print">
          <div className="border-b border-[#e1e4e8] mb-5 flex items-end justify-between gap-3">
            <h2 className="font-display font-extrabold text-[22px] text-[#111827] inline-flex items-center gap-2 border-b-[3px] border-[#c12b25] pb-2 -mb-[1px]">
              <MessageSquare className="w-5 h-5 text-[#c12b25]" aria-hidden="true" />
              <span>آراء القراء</span>
            </h2>
            <span className="text-xs font-semibold text-[#5a626d] pb-2 tabular-nums">
              {comments.length} {comments.length === 1 ? 'تعليق' : 'تعليقات'}
            </span>
          </div>

          <form
            onSubmit={handleSubmitComment}
            className="bg-[#f8f9fb] border border-[#e1e4e8] rounded-[2px] p-4 sm:p-5 space-y-4 mb-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="comment-author"
                  className="block text-[13px] font-display font-bold text-[#1b224f] mb-1.5"
                >
                  الاسم
                </label>
                <input
                  id="comment-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="مثال: مصطفى البغدادي"
                  maxLength={60}
                  className="w-full h-10 px-3 text-[14px] bg-white border border-[#d0d5dd] rounded-[2px] focus:outline-none focus:border-[#056fab]"
                />
              </div>
              <div className="flex items-end">
                <p className="text-[12px] text-[#5a626d] leading-relaxed">
                  يُحفظ تعليقك محلياً في صفحة الخبر لعرضه ضمن أرشيف القراء.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="comment-body"
                className="block text-[13px] font-display font-bold text-[#1b224f] mb-1.5"
              >
                التعليق
              </label>
              <textarea
                id="comment-body"
                rows={3}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="أضف رأيك حول مسيرة علي مثنى حسن مع القوة الجوية والمنتخب..."
                maxLength={500}
                className="w-full p-3 text-[14px] bg-white border border-[#d0d5dd] rounded-[2px] focus:outline-none focus:border-[#056fab] resize-y"
              />
            </div>

            {formError && (
              <p className="text-[13px] font-semibold text-[#c12b25]" role="alert">
                {formError}
              </p>
            )}

            <div className="flex items-center justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 text-[13px] font-display font-bold bg-[#1b224f] hover:bg-[#c12b25] text-white rounded-[2px] transition-colors cursor-pointer"
              >
                إضافة التعليق
              </button>
            </div>
          </form>

          <div className="divide-y divide-[#e1e4e8] border border-[#e1e4e8] rounded-[2px]">
            {comments.map((c) => (
              <div key={c.id} className="p-4 bg-white">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2 text-[13px]">
                    <span className="font-display font-bold text-[#1b224f]">
                      {c.author}
                    </span>
                    <span className="text-[#98a2b3]" aria-hidden="true">
                      ·
                    </span>
                    <time className="text-xs text-[#990000] tabular-nums">
                      {c.date}
                    </time>
                  </div>
                  {c.isUserAdded && (
                    <button
                      type="button"
                      onClick={() => onDeleteComment(c.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#5a626d] hover:text-[#c12b25] transition-colors cursor-pointer"
                      aria-label="حذف التعليق"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>حذف</span>
                    </button>
                  )}
                </div>
                <p className="text-[14px] leading-[1.8] text-[#344054]">
                  {c.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
};
