import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Search,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import {
  auth,
  checkIsUserAdmin,
  normalizeTelegramUrl,
  savePortfolioToFirestore,
  subscribePortfolioState,
} from './firebase';
import { DEFAULT_PORTFOLIO_STATE } from './portfolioData';
import {
  PortfolioProfile,
  PortfolioProject,
  PortfolioState,
} from './types';
import {
  AmbientCanvasBackground,
  BackgroundMode,
  pickRandomBackgroundMode,
  SplashLoader,
} from './BackgroundAndSplash';
import { ProjectCard } from './PortfolioUI';
import {
  AdminAccessModal,
  PortfolioEditorModal,
  ProjectModal,
} from './PortfolioModals';

const ENTRANCE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [profile, setProfile] = useState<PortfolioProfile>(
    DEFAULT_PORTFOLIO_STATE.profile
  );
  const [projects, setProjects] = useState<PortfolioProject[]>(
    DEFAULT_PORTFOLIO_STATE.projects
  );
  const [remoteProjectIds, setRemoteProjectIds] = useState<string[]>([]);
  const [showSplash, setShowSplash] = useState(true);

  // Automatic randomized background mode (no manual button)
  const [bgMode, setBgMode] = useState<BackgroundMode>(() =>
    pickRandomBackgroundMode()
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [modalInitialTab, setModalInitialTab] = useState<'overview' | 'demo'>(
    'overview'
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  // Secret 5-tap admin access state
  const tapCountRef = useRef(0);
  const tapResetTimerRef = useRef<number | null>(null);
  const [isAdminPinModalOpen, setIsAdminPinModalOpen] = useState(false);
  const [isPinUnlocked, setIsPinUnlocked] = useState(() => {
    try {
      return window.sessionStorage.getItem('flashbak_admin_pin_ok') === '1';
    } catch {
      return false;
    }
  });
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editorTargetProjectId, setEditorTargetProjectId] = useState<
    string | null
  >(null);

  // Firebase Auth & Admin verification state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isFirebaseAdmin, setIsFirebaseAdmin] = useState(false);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Subscribe to public Firestore state so all visitors see admin updates
  useEffect(() => {
    const unsubscribe = subscribePortfolioState(
      (nextProfile) => {
        setProfile(nextProfile);
      },
      (remoteProjects) => {
        if (remoteProjects && remoteProjects.length > 0) {
          setProjects(remoteProjects);
          setRemoteProjectIds(remoteProjects.map((p) => p.id));
        } else {
          setProjects(DEFAULT_PORTFOLIO_STATE.projects);
          setRemoteProjectIds([]);
        }
      }
    );
    return unsubscribe;
  }, []);

  // Track Firebase Auth user & admin privileges
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (!user) {
        setIsFirebaseAdmin(false);
        setIsCheckingAdmin(false);
        return;
      }
      setIsCheckingAdmin(true);
      try {
        const ok = await checkIsUserAdmin(user);
        setIsFirebaseAdmin(ok);
      } catch {
        setIsFirebaseAdmin(false);
      } finally {
        setIsCheckingAdmin(false);
      }
    });
    return unsubAuth;
  }, []);

  useEffect(() => {
    return () => {
      if (tapResetTimerRef.current) {
        window.clearTimeout(tapResetTimerRef.current);
      }
    };
  }, []);

  const isAdminSessionActive = isPinUnlocked && isFirebaseAdmin;

  const handleBrandTap = () => {
    if (tapResetTimerRef.current) {
      window.clearTimeout(tapResetTimerRef.current);
    }

    tapCountRef.current += 1;

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      setEditorTargetProjectId(null);
      if (isAdminSessionActive) {
        setIsEditorOpen(true);
      } else {
        setIsAdminPinModalOpen(true);
      }
      return;
    }

    tapResetTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 2400);
  };

  const handleAdminVerified = useCallback(() => {
    try {
      window.sessionStorage.setItem('flashbak_admin_pin_ok', '1');
    } catch {
      // Ignore storage error
    }
    setIsPinUnlocked(true);
    setIsAdminPinModalOpen(false);
    setIsEditorOpen(true);
  }, []);

  const handleSaveToFirebase = async (nextState: PortfolioState) => {
    if (!currentUser || !isFirebaseAdmin) {
      setSaveError('Требуется подтверждённый вход администратора.');
      return;
    }
    setIsSaving(true);
    setSaveError('');
    try {
      await savePortfolioToFirestore(
        nextState,
        remoteProjectIds,
        currentUser.uid
      );
      setIsEditorOpen(false);
    } catch {
      setSaveError('Не удалось сохранить изменения. Проверьте права доступа.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    if (!currentUser || !isFirebaseAdmin) return;
    setIsSaving(true);
    setSaveError('');
    try {
      await savePortfolioToFirestore(
        DEFAULT_PORTFOLIO_STATE,
        remoteProjectIds,
        currentUser.uid
      );
      setIsEditorOpen(false);
    } catch {
      setSaveError('Не удалось восстановить исходные карточки.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOutAdmin = async () => {
    try {
      window.sessionStorage.removeItem('flashbak_admin_pin_ok');
    } catch {
      // Ignore storage error
    }
    setIsPinUnlocked(false);
    setIsEditorOpen(false);
    try {
      await signOut(auth);
    } catch {
      // Ignore sign out error
    }
  };

  const editorState = useMemo<PortfolioState>(
    () => ({ profile, projects }),
    [profile, projects]
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((project) => {
      const haystack = [
        project.title,
        project.categoryLabel,
        project.shortDescription,
        project.platformLabel,
        ...project.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, searchQuery]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || null,
    [projects, selectedProjectId]
  );

  const handleOpenProject = (
    project: PortfolioProject,
    openDemo = false
  ) => {
    setSelectedProjectId(project.id);
    setModalInitialTab(openDemo ? 'demo' : 'overview');
  };

  const handleStepProject = (direction: -1 | 1) => {
    if (!selectedProjectId || filteredProjects.length === 0) return;
    const idx = filteredProjects.findIndex((p) => p.id === selectedProjectId);
    const baseIdx = idx === -1 ? 0 : idx;
    const nextIdx =
      (baseIdx + direction + filteredProjects.length) %
      filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIdx].id);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked in some frames
    }
  };

  const telegramHref = normalizeTelegramUrl(profile.telegram) || 'https://t.me/';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#09090B] text-[#F4F4F5]">
        {showSplash && (
          <SplashLoader
            brandWordmark={profile.brandWordmark}
            authorName="Зороглян Лёва"
            onComplete={() => setShowSplash(false)}
          />
        )}

        {/* Randomized dark ambient canvas background (majority constellation) */}
        <AmbientCanvasBackground
          mode={bgMode}
          onModeAutoChange={setBgMode}
          pulseSignal={0}
        />

        {/* Foreground content layer */}
        <div className="relative z-10">
          {/* Top Bar Contract: Zone 1 (Secret 5-Tap Wordmark) — Zone 2 (4 Nav Links) — Zone 3 (1 Primary CTA) */}
          <header className="sticky top-0 z-40 bg-[#09090B]/80 backdrop-blur-md border-b border-zinc-800/80">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
              <button
                type="button"
                onClick={handleBrandTap}
                className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded"
              >
                {profile.brandWordmark}
              </button>

              <nav
                aria-label="Основная навигация"
                className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
              >
                <a
                  href="#top"
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Главная
                </a>
                <a
                  href="#projects"
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Витрина
                </a>
                <a
                  href="#approach"
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Подход
                </a>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Контакты
                </a>
              </nav>

              <div className="shrink-0">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Связаться
                </a>
              </div>
            </div>
          </header>

          <main id="top">
            {/* Hero Split */}
            <section className="max-w-7xl mx-auto px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: ENTRANCE_EASE }}
                  className="lg:col-span-6 flex flex-col justify-between gap-8 py-2"
                >
                  <div className="space-y-5">
                    <p className="text-xs sm:text-sm font-medium text-zinc-400 tracking-wide">
                      {profile.authorName} · {profile.brandWordmark}
                    </p>

                    <h1
                      className="font-display font-bold tracking-tight text-white text-balance leading-[1.08]"
                      style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
                    >
                      {profile.headline}
                    </h1>

                    <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                      {profile.subheadline}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Смотреть проекты</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: ENTRANCE_EASE }}
                  className="lg:col-span-6"
                >
                  <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-zinc-800 bg-[#111114]/85">
                    {!heroImgError ? (
                      <img
                        src={profile.heroImageUrl}
                        alt="Рабочее пространство студии FLASHBAK"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="w-full h-full lg:h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8 text-zinc-400 text-sm">
                        {profile.brandWordmark}
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent" />
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Subtle Editorial Marquee Divider */}
            <div
              aria-hidden="true"
              className="border-y border-zinc-800/80 bg-[#0D0D10]/55 backdrop-blur-sm py-3.5 overflow-hidden select-none"
            >
              <div className="animate-marquee text-xs font-medium tracking-wider text-zinc-400 whitespace-nowrap">
                <span className="mx-6">
                  {profile.brandWordmark} · {profile.authorName} · Цифровые
                  продукты · Интерактивные проекты · Визуальный стиль · Живой
                  предпросмотр
                </span>
                <span className="mx-6">
                  {profile.brandWordmark} · {profile.authorName} · Цифровые
                  продукты · Интерактивные проекты · Визуальный стиль · Живой
                  предпросмотр
                </span>
              </div>
            </div>

            {/* Catalog Section */}
            <section
              id="projects"
              className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                    Витрина проектов
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    Выберите любую карточку, чтобы изучить детали, визуальную
                    подачу и протестировать интерактивный режим.
                  </p>
                </div>

                <div className="relative w-full lg:w-72 shrink-0">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Поиск по названию..."
                    aria-label="Поиск проектов"
                    className="w-full pl-10 pr-4 py-2 text-sm bg-[#111114]/85 backdrop-blur-md border border-zinc-800 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600"
                  />
                </div>
              </div>

              {/* 3-Column Balanced Grid with silky Framer Motion scroll reveal */}
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project, idx) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{
                        opacity: 0,
                        y: 28,
                        scale: 0.94,
                        filter: 'blur(6px)',
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        filter: 'blur(0px)',
                      }}
                      viewport={{
                        once: true,
                        amount: 0.06,
                        margin: '0px 0px -15px 0px',
                      }}
                      transition={{
                        duration: 0.95,
                        delay: (idx % 3) * 0.08,
                        ease: ENTRANCE_EASE,
                      }}
                    >
                      <ProjectCard
                        project={project}
                        onSelect={handleOpenProject}
                      />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center border border-zinc-800 rounded-2xl bg-[#111114]/85 backdrop-blur-md space-y-3">
                  <p className="text-sm text-zinc-300">
                    По вашему запросу проекты не найдены.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-2 text-xs font-medium text-white bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                  >
                    Сбросить поиск
                  </button>
                </div>
              )}
            </section>

            {/* Studio Philosophy Section (Replacing programming/Unity info) */}
            <section
              id="approach"
              className="border-t border-zinc-800/80 max-w-7xl mx-auto px-6 py-16 lg:py-20"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-4 space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                    Принципы студии {profile.brandWordmark}
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Каждый проект строится вокруг ясной идеи, эстетики и
                    комфортного взаимодействия с первой секунды.
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="p-6 rounded-2xl bg-[#111114]/82 backdrop-blur-md border border-zinc-800 space-y-4">
                    <h3 className="text-lg font-semibold text-white">
                      Визуальный характер и атмосфера
                    </h3>
                    <ul className="space-y-2.5 text-sm text-zinc-400">
                      <li>Выверенные композиции, глубина света и контраста</li>
                      <li>Чистая типографика без лишнего визуального шума</li>
                      <li>Плавная и деликатная динамика на всех экранах</li>
                      <li>Узнаваемый стиль и целостность каждой детали</li>
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#111114]/82 backdrop-blur-md border border-zinc-800 space-y-4">
                    <h3 className="text-lg font-semibold text-white">
                      Живой опыт и удобство
                    </h3>
                    <ul className="space-y-2.5 text-sm text-zinc-400">
                      <li>Мгновенный доступ к демонстрации и ключевым идеям</li>
                      <li>Продуманная навигация на смартфонах и десктопах</li>
                      <li>Отзывчивые сценарии, понятные без инструкций</li>
                      <li>Постоянное обновление коллекции и живой формат</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section (Email + Telegram) */}
            <section
              id="contact"
              className="border-t border-zinc-800/80 bg-[#0D0D10]/55 backdrop-blur-sm"
            >
              <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-xl">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                    Связаться с {profile.brandWordmark}
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {profile.brandWordmark} — на связи по вопросам
                    сотрудничества, новых проектов и совместных запусков.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Почта скопирована</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4" />
                        <span>{profile.contactEmail}</span>
                        <Copy className="w-3.5 h-3.5 opacity-80" />
                      </>
                    )}
                  </button>

                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-zinc-200 bg-zinc-900/90 border border-zinc-800 hover:border-zinc-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Telegram</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </section>
          </main>

          {/* Clean Minimal Footer */}
          <footer className="border-t border-zinc-800/80 bg-[#09090B]/75 backdrop-blur-sm py-6">
            <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
              <span>
                © {new Date().getFullYear()} {profile.brandWordmark} ·{' '}
                {profile.authorName}
              </span>
              <div className="flex items-center gap-5">
                <a
                  href="#projects"
                  className="hover:text-zinc-300 transition-colors"
                >
                  Витрина
                </a>
                <a
                  href="#contact"
                  className="hover:text-zinc-300 transition-colors"
                >
                  Контакты
                </a>
                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-300 transition-colors"
                >
                  Telegram
                </a>
              </div>
            </div>
          </footer>
        </div>

        {/* Project Detail & Live Runner Modal */}
        <ProjectModal
          project={selectedProject}
          initialTab={modalInitialTab}
          isAdmin={isAdminSessionActive}
          onClose={() => setSelectedProjectId(null)}
          onPrev={() => handleStepProject(-1)}
          onNext={() => handleStepProject(1)}
          onEditProject={(id) => {
            if (!isAdminSessionActive) return;
            setSelectedProjectId(null);
            setEditorTargetProjectId(id);
            setIsEditorOpen(true);
          }}
        />

        {/* Secret 5-Tap Admin Access Gate */}
        <AdminAccessModal
          isOpen={isAdminPinModalOpen}
          currentUser={currentUser}
          isFirebaseAdmin={isFirebaseAdmin}
          isCheckingAdmin={isCheckingAdmin}
          onVerified={handleAdminVerified}
          onClose={() => setIsAdminPinModalOpen(false)}
        />

        {/* Admin-Only Portfolio Editor synced with Firebase */}
        <PortfolioEditorModal
          isOpen={isEditorOpen && isAdminSessionActive}
          initialProjectId={editorTargetProjectId}
          state={editorState}
          adminEmail={currentUser?.email}
          isSaving={isSaving}
          saveError={saveError}
          onSave={handleSaveToFirebase}
          onResetDefaults={handleResetDefaults}
          onSignOutAdmin={handleSignOutAdmin}
          onClose={() => setIsEditorOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
