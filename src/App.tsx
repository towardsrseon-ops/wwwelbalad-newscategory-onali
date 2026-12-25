import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ARTICLE_META,
  INITIAL_COMMENTS,
  NewsBrief,
  ReaderComment,
} from './data/articleData';
import {Header} from './components/Header';
import {ArticleBody} from './components/ArticleBody';
import {Sidebar} from './components/Sidebar';
import {Footer} from './components/Footer';
import {
  LightboxModal,
  NewsBriefModal,
  SearchOverlay,
  SideDrawer,
  Toast,
} from './components/Overlays';

const STORAGE_KEY = 'elbalad_comments_4458920';

function loadInitialComments(): ReaderComment[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as ReaderComment[];
      }
    }
  } catch {
    // Ignore storage read failures
  }
  return INITIAL_COMMENTS;
}

export default function App() {
  const [comments, setComments] = useState<ReaderComment[]>(loadInitialComments);
  const [readProgress, setReadProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('top');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState<NewsBrief | null>(null);
  const [highlightedRef, setHighlightedRef] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const refTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (refTimerRef.current) window.clearTimeout(refTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage write failures
    }
  }, [comments]);

  useEffect(() => {
    const sectionIds = [
      'comments',
      'references',
      'stats',
      'achievements',
      'playstyle',
      'career',
    ];

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setReadProgress(progress);

      if (scrollTop < 260) {
        setActiveSection('top');
        return;
      }

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(id);
            return;
          }
        }
      }
      setActiveSection('top');
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyText = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
        showToast(`تم نسخ ${label} بنجاح`);
      } catch {
        // Fallback for restricted clipboard environments
        try {
          const textarea = document.createElement('textarea');
          textarea.value = value;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
          showToast(`تم نسخ ${label} بنجاح`);
        } catch {
          showToast(`تعذر نسخ ${label} تلقائياً`);
        }
      }
    },
    [showToast],
  );

  const handleShareArticle = useCallback(async () => {
    const shareData = {
      title: ARTICLE_META.headline,
      text: ARTICLE_META.summaryText,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }
    await handleCopyText(window.location.href, 'رابط الخبر');
  }, [handleCopyText]);

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      setActiveSection('top');
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      if (sectionId.startsWith('ref-')) {
        const refNum = Number(sectionId.replace('ref-', ''));
        if (!Number.isNaN(refNum)) {
          setHighlightedRef(refNum);
          if (refTimerRef.current) window.clearTimeout(refTimerRef.current);
          refTimerRef.current = window.setTimeout(
            () => setHighlightedRef(null),
            3000,
          );
        }
      }
    }
  }, []);

  const handleJumpToRef = useCallback(
    (refId: number) => {
      handleNavigate(`ref-${refId}`);
    },
    [handleNavigate],
  );

  const handleAddComment = useCallback(
    (author: string, text: string) => {
      const today = new Intl.DateTimeFormat('ar-EG', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date());

      const newComment: ReaderComment = {
        id: `user-${Date.now()}`,
        author,
        date: today,
        text,
        isUserAdded: true,
      };
      setComments((prev) => [newComment, ...prev]);
      showToast('تم إضافة تعليقك بنجاح');
    },
    [showToast],
  );

  const handleDeleteComment = useCallback(
    (id: string) => {
      setComments((prev) => prev.filter((item) => item.id !== id));
      showToast('تم حذف التعليق');
    },
    [showToast],
  );

  const handleOpenSearch = useCallback((initialQuery = '') => {
    setSearchInitialQuery(initialQuery);
    setSearchOpen(true);
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f4f5f7] text-[#1a1d21]">
      <Header
        readProgress={readProgress}
        activeSection={activeSection}
        onOpenSearch={handleOpenSearch}
        onOpenDrawer={() => setDrawerOpen(true)}
        onSelectNews={setSelectedNews}
        onNavigate={handleNavigate}
      />

      {/* Main Content Grid (authentic Sada Elbalad 8/4 RTL layout) */}
      <main className="flex-1 max-w-[1220px] w-full mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start print-grid">
          <div className="lg:col-span-8 min-w-0">
            <ArticleBody
              comments={comments}
              onAddComment={handleAddComment}
              onDeleteComment={handleDeleteComment}
              onCopyText={handleCopyText}
              onShareArticle={handleShareArticle}
              onOpenLightbox={() => setLightboxOpen(true)}
              onJumpToRef={handleJumpToRef}
              highlightedRef={highlightedRef}
            />
          </div>

          <div className="lg:col-span-4 min-w-0">
            <Sidebar
              onCopyText={handleCopyText}
              onSelectNews={setSelectedNews}
            />
          </div>
        </div>
      </main>

      <Footer onNavigate={handleNavigate} />

      <SearchOverlay
        open={searchOpen}
        initialQuery={searchInitialQuery}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        onSelectNews={setSelectedNews}
      />

      <SideDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={handleNavigate}
      />

      <LightboxModal
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />

      <NewsBriefModal
        item={selectedNews}
        onClose={() => setSelectedNews(null)}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
