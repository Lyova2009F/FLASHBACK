import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  GripVertical,
  ImagePlus,
  Link2,
  Lock,
  LogOut,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { User, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from './firebase';
import { FLAGSHIP_PROJECTS, getProjectImages } from './portfolioData';
import {
  PortfolioProject,
  PortfolioState,
  VisualFallbackTheme,
} from './types';
import { PlayableMiniGame, ProjectVisual } from './PortfolioUI';

interface ProjectModalProps {
  project: PortfolioProject | null;
  initialTab?: 'overview' | 'demo';
  isAdmin: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onEditProject: (projectId: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  initialTab = 'overview',
  isAdmin,
  onClose,
  onPrev,
  onNext,
  onEditProject,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'demo'>(initialTab);
  const [photoIndex, setPhotoIndex] = useState(0);

  const hasLiveDemo = Boolean(
    project &&
      (Boolean(project.demoUrl?.trim()) ||
        project.demoType === 'playable-canvas')
  );

  useEffect(() => {
    setActiveTab(initialTab === 'demo' && hasLiveDemo ? 'demo' : 'overview');
    setPhotoIndex(0);
  }, [project?.id, initialTab, hasLiveDemo]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const images = getProjectImages(project);
  const safePhotoIndex =
    images.length > 0 ? Math.min(photoIndex, images.length - 1) : 0;
  const currentImage = images[safePhotoIndex];
  const effectiveTab = activeTab === 'demo' && hasLiveDemo ? 'demo' : 'overview';

  const handleStepPhoto = (delta: -1 | 1) => {
    if (images.length <= 1) return;
    setPhotoIndex((prev) => (prev + delta + images.length) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#111114] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-800 bg-[#0D0D10]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Предыдущий проект"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/70 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Следующий проект"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/70 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-zinc-400 truncate">
                <span className="text-zinc-200 font-medium">
                  {project.categoryLabel}
                </span>
                {project.platformLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.platformLabel}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>
              <h2
                id="project-modal-title"
                className="text-lg sm:text-xl font-semibold text-white truncate"
              >
                {project.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasLiveDemo && (
              <div className="hidden sm:flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    effectiveTab === 'overview'
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Обзор проекта</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('demo')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    effectiveTab === 'demo'
                      ? 'bg-[#E11D48] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Живой запуск</span>
                </button>
              </div>
            )}

            {isAdmin && (
              <button
                type="button"
                onClick={() => onEditProject(project.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                title="Редактировать карточку"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Редактировать</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть окно"
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {hasLiveDemo && (
          <div className="flex sm:hidden items-center gap-2 px-6 py-3 border-b border-zinc-800 bg-[#0D0D10]">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-2 text-xs font-medium rounded-lg transition-colors ${
                effectiveTab === 'overview'
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-400 hover:text-white bg-zinc-900'
              }`}
            >
              Обзор проекта
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('demo')}
              className={`flex-1 py-2 text-xs font-medium rounded-lg transition-colors ${
                effectiveTab === 'demo'
                  ? 'bg-[#E11D48] text-white'
                  : 'text-zinc-400 hover:text-white bg-zinc-900'
              }`}
            >
              Живой запуск
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {effectiveTab === 'overview' ? (
            <>
              <div className="space-y-3">
                <div className="relative w-full aspect-[16/9] max-h-[400px] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
                  <ProjectVisual
                    imageUrl={currentImage}
                    title={project.title}
                    fallbackTheme={project.fallbackTheme}
                    className="w-full h-full"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStepPhoto(-1)}
                        aria-label="Предыдущее фото"
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-black/65 hover:bg-black/85 border border-zinc-700/80 text-white backdrop-blur-sm transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStepPhoto(1)}
                        aria-label="Следующее фото"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-black/65 hover:bg-black/85 border border-zinc-700/80 text-white backdrop-blur-sm transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-sm text-xs font-mono text-zinc-200 tabular-nums">
                        {safePhotoIndex + 1} / {images.length}
                      </div>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                    {images.map((imgUrl, idx) => (
                      <button
                        key={`${idx}-${imgUrl.slice(0, 32)}`}
                        type="button"
                        onClick={() => setPhotoIndex(idx)}
                        className={`relative shrink-0 w-20 h-14 rounded-lg overflow-hidden border transition-all ${
                          idx === safePhotoIndex
                            ? 'border-[#E11D48] ring-2 ring-[#E11D48]/50'
                            : 'border-zinc-800 opacity-65 hover:opacity-100'
                        }`}
                        aria-label={`Фото ${idx + 1}`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${project.title} — ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1 left-1 px-1 rounded bg-black/75 text-[10px] font-mono text-zinc-200">
                          {idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {project.metrics.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-zinc-800 py-5">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <div className="text-xs text-zinc-400">{metric.label}</div>
                      <div className="text-lg font-semibold text-white tabular-nums">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-zinc-200">
                      О проекте
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                      {project.fullDescription || project.shortDescription}
                    </p>
                  </div>

                  {project.highlights && (
                    <div className="space-y-2">
                      <h3 className="text-sm font-semibold text-zinc-200">
                        Особенности и детали
                      </h3>
                      <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
                        {project.highlights}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-6 border-t lg:border-t-0 lg:border-l border-zinc-800 pt-6 lg:pt-0 lg:pl-6">
                  {project.role && (
                    <div className="space-y-1.5">
                      <div className="text-xs text-zinc-500">Роль в проекте</div>
                      <div className="text-sm font-medium text-zinc-100">
                        {project.role}
                      </div>
                    </div>
                  )}

                  {project.tags.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-xs text-zinc-500">Направления</div>
                      <div className="text-sm text-zinc-300 leading-relaxed">
                        {project.tags.join(' · ')}
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col gap-2.5">
                    {hasLiveDemo && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('demo')}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Play className="w-4 h-4" />
                        <span>Запустить интерактивное демо</span>
                      </button>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-200 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Открыть в новой вкладке</span>
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-300 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Link2 className="w-4 h-4" />
                        <span>Дополнительная ссылка</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {project.demoUrl ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
                    <span>Встроенный предпросмотр проекта</span>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-white underline underline-offset-4"
                    >
                      <span>Открыть на весь экран</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="w-full h-[520px] rounded-xl overflow-hidden border border-zinc-800 bg-black">
                    <iframe
                      src={project.demoUrl}
                      title={project.title}
                      className="w-full h-full border-0"
                      allow="fullscreen; autoplay; gamepad"
                    />
                  </div>
                </div>
              ) : project.demoType === 'playable-canvas' ? (
                <PlayableMiniGame />
              ) : (
                <div className="w-full min-h-[340px] rounded-xl border border-zinc-800 bg-[#0D0D10] p-8 flex flex-col items-center justify-center text-center gap-5">
                  <div className="max-w-lg space-y-3">
                    <h3 className="text-lg font-semibold text-white">
                      Демо-версия «{project.title}» готовится к публикации
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Интерактивный предпросмотр появится здесь сразу после
                      подключения внешней ссылки в панели управления FLASHBAK.
                    </p>
                  </div>

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => onEditProject(project.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Pencil className="w-4 h-4" />
                      <span>Добавить ссылку на демо</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || '2278';

interface AdminAccessModalProps {
  isOpen: boolean;
  currentUser: User | null;
  isFirebaseAdmin: boolean;
  isCheckingAdmin: boolean;
  onVerified: () => void;
  onClose: () => void;
}

export const AdminAccessModal: React.FC<AdminAccessModalProps> = ({
  isOpen,
  currentUser,
  isFirebaseAdmin,
  isCheckingAdmin,
  onVerified,
  onClose,
}) => {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [pinVerified, setPinVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPin('');
      setShowPin(false);
      setPinVerified(false);
      setErrorMsg('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && pinVerified && isFirebaseAdmin) {
      onVerified();
    }
  }, [isOpen, pinVerified, isFirebaseAdmin, onVerified]);

  if (!isOpen) return null;

  const handlePinChange = (nextVal: string) => {
    setPin(nextVal);
    if (errorMsg) setErrorMsg('');
    if (nextVal.trim() === ADMIN_PIN) {
      setPinVerified(true);
      if (isFirebaseAdmin) {
        onVerified();
      }
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PIN) {
      setErrorMsg('');
      setPinVerified(true);
      if (isFirebaseAdmin) {
        onVerified();
      }
    } else {
      setErrorMsg('Неверный код доступа. Попробуйте ещё раз.');
      setPin('');
    }
  };

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setErrorMsg('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Не удалось выполнить вход';
      if (!msg.includes('popup-closed-by-user')) {
        setErrorMsg('Ошибка авторизации Google. Попробуйте ещё раз.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSwitchAccount = async () => {
    setSigningIn(true);
    setErrorMsg('');
    try {
      await signOut(auth);
      await signInWithPopup(auth, googleProvider);
    } catch {
      setErrorMsg('Не удалось сменить аккаунт.');
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Доступ администратора FLASHBAK"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[#111114] border border-zinc-800 rounded-2xl p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#FB7185]" />
            <h2 className="font-display text-lg font-semibold text-white">
              Вход в панель FLASHBAK
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно входа"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!pinVerified ? (
          <form onSubmit={handlePinSubmit} className="space-y-4">
            <p className="text-sm text-zinc-400 leading-relaxed">
              Введите код доступа — сразу после ввода откроется управление
              карточками и настройками.
            </p>

            <div className="space-y-1.5">
              <span className="block text-xs text-zinc-400">Код доступа</span>
              <div className="relative">
                <input
                  type={showPin ? 'text' : 'password'}
                  inputMode="numeric"
                  autoFocus
                  maxLength={12}
                  value={pin}
                  onChange={(e) => handlePinChange(e.target.value)}
                  placeholder="Введите код"
                  className="w-full px-4 py-3 pr-11 text-center text-lg tracking-[0.25em] font-mono bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder:tracking-normal placeholder:text-sm placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((v) => !v)}
                  aria-label={showPin ? 'Скрыть код' : 'Показать код'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-zinc-400 hover:text-white transition-colors"
                >
                  {showPin ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-400" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors"
              >
                Войти
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs text-zinc-300 leading-relaxed">
                <div className="font-medium text-white">Код подтверждён</div>
                <p className="text-zinc-400">
                  Войдите через Google-аккаунт владельца, чтобы изменения
                  сохранялись в Firebase и сразу отображались у всех посетителей.
                </p>
              </div>
            </div>

            {isCheckingAdmin ? (
              <p className="text-xs text-zinc-400 text-center py-2">
                Проверяем права администратора...
              </p>
            ) : currentUser && !isFirebaseAdmin ? (
              <div className="space-y-3">
                <p className="text-xs text-rose-400 leading-relaxed">
                  Аккаунт ({currentUser.email || 'без email'}) не имеет прав
                  администратора. Выберите аккаунт владельца.
                </p>
                <button
                  type="button"
                  onClick={handleSwitchAccount}
                  disabled={signingIn}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors disabled:opacity-60"
                >
                  <LogOut className="w-4 h-4" />
                  <span>
                    {signingIn
                      ? 'Входим...'
                      : 'Войти другим Google-аккаунтом'}
                  </span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={signingIn}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors disabled:opacity-60"
              >
                <span>
                  {signingIn
                    ? 'Выполняется вход...'
                    : 'Войти через Google (Админ)'}
                </span>
              </button>
            )}

            {errorMsg && (
              <p className="text-xs text-rose-400" role="alert">
                {errorMsg}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface PortfolioEditorModalProps {
  isOpen: boolean;
  initialProjectId?: string | null;
  state: PortfolioState;
  adminEmail?: string | null;
  isSaving: boolean;
  saveError: string;
  onSave: (nextState: PortfolioState) => Promise<void>;
  onResetDefaults: () => Promise<void>;
  onSignOutAdmin: () => Promise<void>;
  onClose: () => void;
}

const MAX_GALLERY_PHOTOS = 5;

const THEME_OPTIONS: { value: VisualFallbackTheme; label: string }[] = [
  { value: 'sci-fi', label: 'Геометрия (Sci-Fi)' },
  { value: 'web-game', label: 'Симметрия (Тактика)' },
  { value: 'ecommerce', label: 'Минимализм (Продукт)' },
  { value: 'tactical', label: 'Изометрия' },
  { value: 'dungeon', label: 'Модули' },
  { value: 'website', label: 'Редакция (Платформа)' },
  { value: 'racing', label: 'Траектория' },
  { value: 'survival', label: 'Ландшафт' },
  { value: 'puzzle', label: 'Сфера' },
];

function parseTagsText(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 10);
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Некорректный формат изображения'));
      img.onload = () => {
        const maxW = 840;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas недоступен'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);

        // Progressively step JPEG quality down so multiple photos easily fit Firestore document limits
        const qualities = [0.76, 0.64, 0.52, 0.42];
        let result = canvas.toDataURL('image/jpeg', qualities[0]);
        for (let i = 1; i < qualities.length && result.length > 155000; i++) {
          result = canvas.toDataURL('image/jpeg', qualities[i]);
        }
        resolve(result);
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  });
}

export const PortfolioEditorModal: React.FC<PortfolioEditorModalProps> = ({
  isOpen,
  initialProjectId,
  state,
  adminEmail,
  isSaving,
  saveError,
  onSave,
  onResetDefaults,
  onSignOutAdmin,
  onClose,
}) => {
  const [draft, setDraft] = useState<PortfolioState>(state);
  const [section, setSection] = useState<'projects' | 'profile'>('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialProjectId || state.projects[0]?.id || ''
  );
  const [tagsText, setTagsText] = useState('');
  const [photoUrlInput, setPhotoUrlInput] = useState('');
  const [uploadNotice, setUploadNotice] = useState('');
  const [isProcessingPhotos, setIsProcessingPhotos] = useState(false);
  const [draggedPhotoIdx, setDraggedPhotoIdx] = useState<number | null>(null);
  const [dragOverPhotoIdx, setDragOverPhotoIdx] = useState<number | null>(null);

  const wasOpenRef = useRef(false);
  const titleInputRef = useRef<HTMLInputElement | null>(null);

  // Initialize draft ONLY when transitioning from closed -> open so background snapshots never interrupt typing
  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      setDraft(state);
      setUploadNotice('');
      setPhotoUrlInput('');
      setDraggedPhotoIdx(null);
      setDragOverPhotoIdx(null);
      const targetId = initialProjectId || state.projects[0]?.id || '';
      setSection('projects');
      setSelectedProjectId(targetId);
      const targetProj =
        state.projects.find((p) => p.id === targetId) || state.projects[0];
      setTagsText(targetProj ? targetProj.tags.join(', ') : '');
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, initialProjectId, state]);

  if (!isOpen) return null;

  const activeIndex = draft.projects.findIndex(
    (p) => p.id === selectedProjectId
  );
  const activeProject =
    (activeIndex >= 0 ? draft.projects[activeIndex] : draft.projects[0]) ||
    null;

  const activeImages = activeProject ? getProjectImages(activeProject) : [];

  const selectProjectForEdit = (proj: PortfolioProject) => {
    setSelectedProjectId(proj.id);
    setTagsText(proj.tags.join(', '));
    setPhotoUrlInput('');
    setUploadNotice('');
  };

  const updateProfile = (
    field: keyof PortfolioState['profile'],
    val: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: val,
      },
    }));
  };

  const updateProject = (
    id: string,
    updater: (proj: PortfolioProject) => PortfolioProject
  ) => {
    setDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? updater(p) : p)),
    }));
  };

  const setProjectGallery = (id: string, nextImages: string[]) => {
    const cleaned = nextImages
      .map((u) => u.trim())
      .filter(Boolean)
      .slice(0, MAX_GALLERY_PHOTOS);
    updateProject(id, (p) => ({
      ...p,
      galleryImages: cleaned,
      imageUrl: cleaned[0] || '',
    }));
  };

  const handleTagsInputChange = (raw: string) => {
    setTagsText(raw);
    if (!activeProject) return;
    updateProject(activeProject.id, (p) => ({
      ...p,
      tags: parseTagsText(raw),
    }));
  };

  const handleMultiImageUpload = async (
    id: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (files.length === 0) return;

    const currentImages = activeProject ? getProjectImages(activeProject) : [];
    const availableSlots = MAX_GALLERY_PHOTOS - currentImages.length;

    if (availableSlots <= 0) {
      setUploadNotice(
        `Можно загрузить максимум ${MAX_GALLERY_PHOTOS} фото на карточку. Удалите одно из старых, чтобы добавить новое.`
      );
      return;
    }

    setUploadNotice('');
    setIsProcessingPhotos(true);

    try {
      const filesToProcess = files.slice(0, availableSlots);
      const added: string[] = [];
      let skippedTooLarge = 0;

      for (const file of filesToProcess) {
        try {
          const compressed = await compressImageToDataUrl(file);
          if (compressed.length > 175000) {
            skippedTooLarge += 1;
            continue;
          }
          added.push(compressed);
        } catch {
          skippedTooLarge += 1;
        }
      }

      if (added.length > 0) {
        setProjectGallery(id, [...currentImages, ...added]);
      }

      if (files.length > availableSlots) {
        setUploadNotice(
          `Добавлено ${added.length} фото (лимит ${MAX_GALLERY_PHOTOS} фото на проект).`
        );
      } else if (skippedTooLarge > 0) {
        setUploadNotice(
          'Некоторые файлы оказались слишком тяжёлыми — выберите фото меньшего размера или вставьте ссылку.'
        );
      }
    } finally {
      setIsProcessingPhotos(false);
    }
  };

  const handleAddPhotoByUrl = () => {
    if (!activeProject) return;
    const trimmed = photoUrlInput.trim();
    if (!trimmed) return;
    if (activeImages.length >= MAX_GALLERY_PHOTOS) {
      setUploadNotice(
        `Максимум ${MAX_GALLERY_PHOTOS} фото на карточку. Удалите одно, чтобы добавить новое.`
      );
      return;
    }
    setUploadNotice('');
    setProjectGallery(activeProject.id, [...activeImages, trimmed]);
    setPhotoUrlInput('');
  };

  const handleReorderPhoto = (fromIndex: number, toIndex: number) => {
    if (
      !activeProject ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= activeImages.length ||
      toIndex >= activeImages.length
    ) {
      return;
    }
    const next = [...activeImages];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    setProjectGallery(activeProject.id, next);
  };

  const handleMovePhoto = (index: number, delta: -1 | 1) => {
    handleReorderPhoto(index, index + delta);
  };

  const handleMakeCoverPhoto = (index: number) => {
    handleReorderPhoto(index, 0);
  };

  const handleDeletePhoto = (index: number) => {
    if (!activeProject) return;
    const next = activeImages.filter((_, i) => i !== index);
    setProjectGallery(activeProject.id, next);
  };

  const missingFlagships = FLAGSHIP_PROJECTS.filter(
    (fp) => !draft.projects.some((p) => p.id === fp.id)
  );

  const handleAddMissingFlagships = () => {
    if (missingFlagships.length === 0) return;
    const existingIds = new Set(draft.projects.map((p) => p.id));
    const toInsert = FLAGSHIP_PROJECTS.filter((fp) => !existingIds.has(fp.id));
    if (toInsert.length === 0) return;
    const nextProjects = [...toInsert, ...draft.projects].map((p, idx) => ({
      ...p,
      order: idx,
    }));
    setDraft((prev) => ({
      ...prev,
      projects: nextProjects,
    }));
    setSection('projects');
    setSelectedProjectId(toInsert[0].id);
    setTagsText(toInsert[0].tags.join(', '));
    setPhotoUrlInput('');
    setUploadNotice('');
  };

  const handleAddProject = () => {
    const newId = `project-${Date.now()}`;
    const newProject: PortfolioProject = {
      id: newId,
      title: 'Новый проект FLASHBAK',
      categoryLabel: 'Проект',
      platformLabel: 'Интерактив',
      year: String(new Date().getFullYear()),
      order: draft.projects.length,
      shortDescription: 'Краткое описание новой карточки проекта.',
      fullDescription: 'Подробное описание концепции и возможностей проекта.',
      highlights: 'Ключевые визуальные и функциональные особенности.',
      role: 'FLASHBAK',
      tags: ['Новинка', 'Дизайн'],
      metrics: [
        { label: 'Формат', value: 'Интерактив' },
        { label: 'Статус', value: 'Релиз' },
        { label: 'Доступ', value: 'Открыт' },
      ],
      imageUrl: '',
      galleryImages: [],
      fallbackTheme: 'sci-fi',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    };
    setDraft((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
    setSection('projects');
    setSelectedProjectId(newId);
    setTagsText(newProject.tags.join(', '));
    setPhotoUrlInput('');
    setUploadNotice('');
    window.setTimeout(() => {
      titleInputRef.current?.focus();
      titleInputRef.current?.select();
    }, 30);
  };

  const handleDeleteProject = (id: string) => {
    setDraft((prev) => {
      const next = prev.projects.filter((p) => p.id !== id);
      if (selectedProjectId === id) {
        const nextFirst = next[0];
        setSelectedProjectId(nextFirst?.id || '');
        setTagsText(nextFirst ? nextFirst.tags.join(', ') : '');
      }
      return {
        ...prev,
        projects: next,
      };
    });
  };

  const handleMoveProject = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= draft.projects.length) return;
    setDraft((prev) => {
      const next = [...prev.projects];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return {
        ...prev,
        projects: next.map((p, idx) => ({ ...p, order: idx })),
      };
    });
  };

  const handleSaveSubmit = async () => {
    const finalizedProjects = draft.projects.map((p) =>
      p.id === activeProject?.id ? { ...p, tags: parseTagsText(tagsText) } : p
    );
    await onSave({
      ...draft,
      projects: finalizedProjects,
    });
  };

  const parsedTagsPreview = parseTagsText(tagsText);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Панель администратора FLASHBAK"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !isSaving) onClose();
      }}
    >
      <div className="relative w-full max-w-6xl max-h-[92vh] flex flex-col bg-[#111114] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-zinc-800 bg-[#0D0D10]">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                Админ-панель FLASHBAK
              </h2>
              {adminEmail && (
                <p className="text-[11px] text-zinc-500">{adminEmail}</p>
              )}
            </div>

            <div className="flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
              <button
                type="button"
                onClick={() => setSection('projects')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  section === 'projects'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Карточки ({draft.projects.length})
              </button>
              <button
                type="button"
                onClick={() => setSection('profile')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  section === 'profile'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Профиль и Telegram
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddProject}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Новый проект</span>
            </button>

            <button
              type="button"
              onClick={onSignOutAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-lg transition-colors"
              title="Выйти из админ-панели"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Выйти</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть панель"
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {section === 'profile' ? (
            <div className="max-w-2xl space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs text-zinc-400">Подпись студии</span>
                  <input
                    type="text"
                    maxLength={100}
                    value={draft.profile.authorName}
                    onChange={(e) =>
                      updateProfile('authorName', e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-zinc-400">
                    Название компании в шапке
                  </span>
                  <input
                    type="text"
                    maxLength={60}
                    value={draft.profile.brandWordmark}
                    onChange={(e) =>
                      updateProfile('brandWordmark', e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs text-zinc-400">Главный заголовок</span>
                <input
                  type="text"
                  maxLength={160}
                  value={draft.profile.headline}
                  onChange={(e) => updateProfile('headline', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-zinc-400">
                  Вступительное описание
                </span>
                <textarea
                  rows={3}
                  maxLength={600}
                  value={draft.profile.subheadline}
                  onChange={(e) => updateProfile('subheadline', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs text-zinc-400">Почта для связи</span>
                  <input
                    type="email"
                    maxLength={120}
                    value={draft.profile.contactEmail}
                    onChange={(e) =>
                      updateProfile('contactEmail', e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-zinc-400">
                    Ваш Telegram (@юзернейм или ссылка https://t.me/...)
                  </span>
                  <input
                    type="text"
                    maxLength={200}
                    placeholder="@username или https://t.me/username"
                    value={draft.profile.telegram}
                    onChange={(e) => updateProfile('telegram', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                  />
                  {draft.profile.telegram.trim() && (
                    <span className="block text-[11px] font-mono text-zinc-500 truncate">
                      Ссылка:{' '}
                      {draft.profile.telegram.trim().startsWith('http')
                        ? draft.profile.telegram.trim()
                        : `https://t.me/${draft.profile.telegram.trim().replace(/^@+/, '').replace(/^t\.me\//i, '')}`}
                    </span>
                  )}
                </label>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-3 border-b lg:border-b-0 lg:border-r border-zinc-800 pb-4 lg:pb-0 lg:pr-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-400">
                    Карточки витрины
                  </span>
                  <button
                    type="button"
                    onClick={handleAddProject}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#FB7185] hover:text-white transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Добавить</span>
                  </button>
                </div>

                {missingFlagships.length > 0 && (
                  <button
                    type="button"
                    onClick={handleAddMissingFlagships}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-200 bg-[#E11D48]/15 hover:bg-[#E11D48]/25 border border-[#E11D48]/40 rounded-xl transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FB7185] shrink-0" />
                    <span>
                      Добавить новые карточки ({missingFlagships.length})
                    </span>
                  </button>
                )}

                {draft.projects.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-6 text-center">
                    Карточек пока нет. Нажмите «Добавить», чтобы создать первую.
                  </p>
                ) : (
                  <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
                    {draft.projects.map((proj, idx) => {
                      const count = getProjectImages(proj).length;
                      return (
                        <div
                          key={proj.id}
                          className={`flex items-center justify-between gap-1.5 px-3 py-2.5 rounded-xl border transition-colors ${
                            activeProject?.id === proj.id
                              ? 'bg-zinc-800/90 border-zinc-600 text-white'
                              : 'bg-zinc-900/40 border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => selectProjectForEdit(proj)}
                            className="flex-1 text-left min-w-0"
                          >
                            <div className="text-xs font-medium truncate">
                              {proj.title || 'Без названия'}
                            </div>
                            <div className="text-[11px] text-zinc-500 truncate">
                              {proj.categoryLabel} · {proj.year}
                              {count > 0 ? ` · ${count} фото` : ''}
                            </div>
                          </button>

                          <div className="flex items-center gap-0.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleMoveProject(idx, -1)}
                              disabled={idx === 0}
                              aria-label="Переместить вверх"
                              className="p-1 text-zinc-500 hover:text-white disabled:opacity-25"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveProject(idx, 1)}
                              disabled={idx === draft.projects.length - 1}
                              aria-label="Переместить вниз"
                              className="p-1 text-zinc-500 hover:text-white disabled:opacity-25"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {activeProject ? (
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                    <span className="text-xs font-mono text-zinc-500">
                      Карточка: {activeProject.title || 'Новый проект'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(activeProject.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-400 hover:text-rose-300 bg-rose-950/30 border border-rose-900/50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Удалить карточку</span>
                    </button>
                  </div>

                  {/* Basic Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5 sm:col-span-2">
                      <span className="text-xs text-zinc-400">
                        Название проекта
                      </span>
                      <input
                        ref={titleInputRef}
                        type="text"
                        maxLength={140}
                        value={activeProject.title}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            title: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Тип / рубрика
                      </span>
                      <input
                        type="text"
                        maxLength={60}
                        value={activeProject.categoryLabel}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            categoryLabel: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">Год</span>
                      <input
                        type="text"
                        maxLength={20}
                        value={activeProject.year}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            year: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Подпись формата
                      </span>
                      <input
                        type="text"
                        maxLength={100}
                        value={activeProject.platformLabel}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            platformLabel: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

                    <div className="space-y-1.5">
                      <label className="block space-y-1.5">
                        <span className="text-xs text-zinc-400">
                          Ключевые слова (через запятую)
                        </span>
                        <input
                          type="text"
                          value={tagsText}
                          onChange={(e) =>
                            handleTagsInputChange(e.target.value)
                          }
                          placeholder="Например: 3D-среда, Интерактив, Сюжет"
                          className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500"
                        />
                      </label>
                      {parsedTagsPreview.length > 0 && (
                        <div className="text-[11px] text-zinc-500 truncate">
                          Будет на карточке: {parsedTagsPreview.join(' · ')}
                        </div>
                      )}
                    </div>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Тема фона заглушки (если нет фото)
                      </span>
                      <select
                        value={activeProject.fallbackTheme}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            fallbackTheme: e.target
                              .value as VisualFallbackTheme,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      >
                        {THEME_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Режим окна «Живой запуск»
                      </span>
                      <select
                        value={activeProject.demoType}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            demoType: e.target.value as
                              | 'web-app'
                              | 'playable-canvas',
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      >
                        <option value="web-app">Внешняя ссылка (iframe)</option>
                        <option value="playable-canvas">
                          Встроенная мини-головоломка
                        </option>
                      </select>
                    </label>
                  </div>

                  {/* Multi-Photo Gallery Manager */}
                  <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-medium text-white">
                          Фотографии проекта ({activeImages.length} /{' '}
                          {MAX_GALLERY_PHOTOS})
                        </h3>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Первое фото (#1) показывается на обложке карточки,
                          остальные — в галерее внутри проекта.
                        </p>
                      </div>

                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {isProcessingPhotos
                            ? 'Загружаем...'
                            : 'Выбрать фото (можно несколько)'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={isProcessingPhotos}
                          onChange={(e) =>
                            handleMultiImageUpload(activeProject.id, e)
                          }
                          className="sr-only"
                        />
                      </label>
                    </div>

                    {activeImages.length > 0 ? (
                      <div className="space-y-2.5">
                        {activeImages.length > 1 && (
                          <p className="text-[11px] text-zinc-400">
                            Перетащите карточки фото мышкой, выберите номер в
                            списке (1-я, 2-я, 3-я…) или используйте стрелки,
                            чтобы поменять порядок.
                          </p>
                        )}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {activeImages.map((imgUrl, idx) => {
                            const isDragged = draggedPhotoIdx === idx;
                            const isDropTarget =
                              dragOverPhotoIdx === idx &&
                              draggedPhotoIdx !== null &&
                              draggedPhotoIdx !== idx;
                            return (
                              <div
                                key={`${idx}-${imgUrl.slice(0, 28)}`}
                                draggable={activeImages.length > 1}
                                onDragStart={() => {
                                  setDraggedPhotoIdx(idx);
                                  setDragOverPhotoIdx(idx);
                                }}
                                onDragOver={(e) => {
                                  if (draggedPhotoIdx === null) return;
                                  e.preventDefault();
                                  if (dragOverPhotoIdx !== idx) {
                                    setDragOverPhotoIdx(idx);
                                  }
                                }}
                                onDrop={(e) => {
                                  e.preventDefault();
                                  if (draggedPhotoIdx !== null) {
                                    handleReorderPhoto(draggedPhotoIdx, idx);
                                  }
                                  setDraggedPhotoIdx(null);
                                  setDragOverPhotoIdx(null);
                                }}
                                onDragEnd={() => {
                                  setDraggedPhotoIdx(null);
                                  setDragOverPhotoIdx(null);
                                }}
                                className={`rounded-xl overflow-hidden border bg-[#111114] transition-all ${
                                  activeImages.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                                } ${
                                  isDropTarget
                                    ? 'border-[#FB7185] ring-2 ring-[#E11D48]/50 scale-[1.01]'
                                    : idx === 0
                                      ? 'border-[#E11D48]/80'
                                      : 'border-zinc-800'
                                } ${isDragged ? 'opacity-50' : 'opacity-100'}`}
                              >
                                <div className="relative aspect-[16/10] bg-zinc-950">
                                  <img
                                    src={imgUrl}
                                    alt={`Фото ${idx + 1}`}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover pointer-events-none"
                                  />
                                  <div className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/80 text-[11px] font-mono text-white">
                                    {activeImages.length > 1 && (
                                      <GripVertical className="w-3 h-3 text-zinc-400" />
                                    )}
                                    <span>
                                      {idx === 0
                                        ? '#1 · Обложка'
                                        : `#${idx + 1}`}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-1.5 p-2 border-t border-zinc-800/80">
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => handleMovePhoto(idx, -1)}
                                      disabled={idx === 0}
                                      aria-label="Сдвинуть раньше"
                                      title="Поставить раньше"
                                      className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 disabled:opacity-25"
                                    >
                                      <ArrowLeft className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleMovePhoto(idx, 1)}
                                      disabled={idx === activeImages.length - 1}
                                      aria-label="Сдвинуть позже"
                                      title="Поставить позже"
                                      className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 disabled:opacity-25"
                                    >
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </button>

                                    {activeImages.length > 1 && (
                                      <select
                                        aria-label={`Порядок фото ${idx + 1}`}
                                        value={idx}
                                        onChange={(e) =>
                                          handleReorderPhoto(
                                            idx,
                                            Number(e.target.value)
                                          )
                                        }
                                        className="px-1.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-200 focus:outline-none focus:border-zinc-600"
                                      >
                                        {activeImages.map((_, posIdx) => (
                                          <option key={posIdx} value={posIdx}>
                                            {posIdx === 0
                                              ? '1-я (обл.)'
                                              : `${posIdx + 1}-я`}
                                          </option>
                                        ))}
                                      </select>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-1">
                                    {idx > 0 && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleMakeCoverPhoto(idx)
                                        }
                                        title="Сделать первым (обложкой)"
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-[11px] text-zinc-200 transition-colors"
                                      >
                                        <Star className="w-3 h-3 text-[#FB7185]" />
                                        <span>1-м</span>
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => handleDeletePhoto(idx)}
                                      aria-label="Удалить фото"
                                      title="Удалить фото"
                                      className="p-1.5 rounded bg-zinc-900 hover:bg-rose-950/60 text-zinc-400 hover:text-rose-300 transition-colors"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="py-5 text-center border border-dashed border-zinc-800 rounded-lg text-xs text-zinc-500">
                        Фотографии не добавлены — сейчас показывается выбранная
                        тема-заглушка.
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        value={photoUrlInput}
                        onChange={(e) => setPhotoUrlInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddPhotoByUrl();
                          }
                        }}
                        placeholder="Или вставьте ссылку на фото (https://...) и нажмите «Добавить»"
                        className="flex-1 px-3.5 py-2 text-xs bg-zinc-950 border border-zinc-800 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500"
                      />
                      <button
                        type="button"
                        onClick={handleAddPhotoByUrl}
                        disabled={
                          !photoUrlInput.trim() ||
                          activeImages.length >= MAX_GALLERY_PHOTOS
                        }
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-200 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors whitespace-nowrap disabled:opacity-40"
                      >
                        <ImagePlus className="w-3.5 h-3.5" />
                        <span>Добавить по ссылке</span>
                      </button>
                    </div>

                    {uploadNotice && (
                      <p className="text-xs text-amber-400">{uploadNotice}</p>
                    )}
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Краткое описание (для карточки)
                      </span>
                      <textarea
                        rows={2}
                        maxLength={500}
                        value={activeProject.shortDescription}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            shortDescription: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Подробное описание
                      </span>
                      <textarea
                        rows={3}
                        maxLength={4000}
                        value={activeProject.fullDescription}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            fullDescription: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Особенности и детали
                      </span>
                      <textarea
                        rows={2}
                        maxLength={2000}
                        value={activeProject.highlights}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            highlights: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>
                  </div>

                  {/* Demo Links */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Ссылка на живое демо (URL)
                      </span>
                      <input
                        type="url"
                        maxLength={500}
                        placeholder="https://..."
                        value={activeProject.demoUrl || ''}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            demoUrl: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Дополнительная ссылка (опционально)
                      </span>
                      <input
                        type="url"
                        maxLength={500}
                        placeholder="https://..."
                        value={activeProject.repoUrl || ''}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            repoUrl: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-zinc-800 bg-[#0D0D10]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onResetDefaults}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Восстановить исходные карточки</span>
            </button>
            {saveError && (
              <span className="text-xs text-rose-400">{saveError}</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap disabled:opacity-50"
            >
              Отмена
            </button>
            <button
              type="button"
              onClick={handleSaveSubmit}
              disabled={isSaving || isProcessingPhotos}
              className="px-5 py-2.5 text-xs font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap disabled:opacity-60"
            >
              {isSaving ? 'Сохраняем в Firebase...' : 'Сохранить для всех'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
