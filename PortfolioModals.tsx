import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Link2,
  Lock,
  LogOut,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { User, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from './firebase';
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

  useEffect(() => {
    setActiveTab(initialTab);
  }, [project?.id, initialTab]);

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#111114] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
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
            <div className="hidden sm:flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'overview'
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
                  activeTab === 'demo'
                    ? 'bg-[#E11D48] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>Живой запуск</span>
              </button>
            </div>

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

        <div className="flex sm:hidden items-center gap-2 px-6 py-3 border-b border-zinc-800 bg-[#0D0D10]">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-2 text-xs font-medium rounded-lg transition-colors ${
              activeTab === 'overview'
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
              activeTab === 'demo'
                ? 'bg-[#E11D48] text-white'
                : 'text-zinc-400 hover:text-white bg-zinc-900'
            }`}
          >
            Живой запуск
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {activeTab === 'overview' ? (
            <>
              <div className="w-full aspect-[16/9] max-h-[380px] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
                <ProjectVisual
                  imageUrl={project.imageUrl}
                  title={project.title}
                  fallbackTheme={project.fallbackTheme}
                  className="w-full h-full"
                />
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
                    {(project.demoUrl ||
                      project.demoType === 'playable-canvas') && (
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
  const [pinVerified, setPinVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPin('');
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

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PIN) {
      setErrorMsg('');
      setPinVerified(true);
      if (isFirebaseAdmin) {
        onVerified();
      }
    } else {
      setErrorMsg('Неверный код доступа.');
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
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#111114] border border-zinc-800 rounded-2xl p-6 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#FB7185]" />
            <h2 className="font-display text-lg font-semibold text-white">
              Панель FLASHBAK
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
              Введите код доступа, чтобы открыть управление карточками и
              настройками витрины.
            </p>

            <label className="block space-y-1.5">
              <span className="text-xs text-zinc-400">Код доступа</span>
              <input
                type="password"
                inputMode="numeric"
                autoFocus
                maxLength={12}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full px-4 py-2.5 text-center text-lg tracking-[0.35em] font-mono bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-zinc-500"
              />
            </label>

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
                Продолжить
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
                  Чтобы изменения сохранялись в базе данных Firebase и
                  отображались для всех посетителей, подтвердите вход
                  администратора.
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
                  Текущий аккаунт ({currentUser.email || 'без email'}) не имеет
                  прав администратора. Войдите под аккаунтом владельца.
                </p>
                <button
                  type="button"
                  onClick={handleSwitchAccount}
                  disabled={signingIn}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors disabled:opacity-60"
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
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors disabled:opacity-60"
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

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Некорректный формат изображения'));
      img.onload = () => {
        const maxW = 960;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas недоступен'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const result = canvas.toDataURL('image/jpeg', 0.8);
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
  const [uploadNotice, setUploadNotice] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(state);
      setUploadNotice('');
      if (initialProjectId) {
        setSection('projects');
        setSelectedProjectId(initialProjectId);
      } else if (state.projects[0]) {
        setSelectedProjectId(state.projects[0].id);
      }
    }
  }, [isOpen, initialProjectId, state]);

  if (!isOpen) return null;

  const activeIndex = draft.projects.findIndex(
    (p) => p.id === selectedProjectId
  );
  const activeProject =
    (activeIndex >= 0 ? draft.projects[activeIndex] : draft.projects[0]) ||
    null;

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

  const handleImageUpload = async (
    id: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadNotice('');
    try {
      const compressed = await compressImageToDataUrl(file);
      if (compressed.length > 340000) {
        setUploadNotice(
          'Файл получился слишком большим. Выберите картинку поменьше или вставьте URL.'
        );
        return;
      }
      updateProject(id, (p) => ({ ...p, imageUrl: compressed }));
    } catch {
      setUploadNotice('Не удалось обработать изображение.');
    }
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
      fallbackTheme: 'sci-fi',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    };
    setDraft((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
    setSelectedProjectId(newId);
  };

  const handleDeleteProject = (id: string) => {
    setDraft((prev) => {
      const next = prev.projects.filter((p) => p.id !== id);
      if (selectedProjectId === id) {
        setSelectedProjectId(next[0]?.id || '');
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
    await onSave(draft);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Панель администратора FLASHBAK"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#111114] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-zinc-800 bg-[#0D0D10]">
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
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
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
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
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
              onClick={onSignOutAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-lg transition-colors"
              title="Заблокировать админ-панель"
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

        <div className="flex-1 overflow-y-auto p-6">
          {section === 'profile' ? (
            <div className="max-w-2xl space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs text-zinc-400">Имя владельца</span>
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
              <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-zinc-800 pb-4 lg:pb-0 lg:pr-4">
                <div className="flex items-center justify-between mb-3">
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

                {draft.projects.length === 0 ? (
                  <p className="text-xs text-zinc-500 py-6 text-center">
                    Карточек пока нет. Нажмите «Добавить», чтобы создать первую.
                  </p>
                ) : (
                  <div className="space-y-1 max-h-[440px] overflow-y-auto pr-1">
                    {draft.projects.map((proj, idx) => (
                      <div
                        key={proj.id}
                        className={`flex items-center justify-between gap-1 px-2.5 py-2 rounded-lg transition-colors ${
                          activeProject?.id === proj.id
                            ? 'bg-zinc-800 text-white'
                            : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(proj.id)}
                          className="flex-1 text-left min-w-0"
                        >
                          <div className="text-xs font-medium truncate">
                            {proj.title}
                          </div>
                          <div className="text-[11px] text-zinc-500 truncate">
                            {proj.categoryLabel} · {proj.year}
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
                    ))}
                  </div>
                )}
              </div>

              {activeProject ? (
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80">
                    <span className="text-xs font-mono text-zinc-500">
                      ID: {activeProject.id}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5 sm:col-span-2">
                      <span className="text-xs text-zinc-400">
                        Название проекта
                      </span>
                      <input
                        type="text"
                        maxLength={140}
                        value={activeProject.title}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            title: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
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
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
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
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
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
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-zinc-400">
                        Ключевые слова (через запятую)
                      </span>
                      <input
                        type="text"
                        value={activeProject.tags.join(', ')}
                        onChange={(e) =>
                          updateProject(activeProject.id, (p) => ({
                            ...p,
                            tags: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean)
                              .slice(0, 10),
                          }))
                        }
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>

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
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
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
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      >
                        <option value="web-app">Внешняя ссылка (iframe)</option>
                        <option value="playable-canvas">
                          Встроенная мини-головоломка
                        </option>
                      </select>
                    </label>
                  </div>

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
                      className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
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
                      className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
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
                      className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                    />
                  </label>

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
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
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
                        className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                      />
                    </label>
                  </div>

                  <div className="space-y-1.5">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                      <label className="block space-y-1.5 sm:col-span-8">
                        <span className="text-xs text-zinc-400">
                          URL изображения или загрузка файла
                        </span>
                        <input
                          type="text"
                          placeholder="https://... или загрузите файл справа"
                          value={activeProject.imageUrl || ''}
                          onChange={(e) =>
                            updateProject(activeProject.id, (p) => ({
                              ...p,
                              imageUrl: e.target.value,
                            }))
                          }
                          className="w-full px-3.5 py-2 text-sm bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-500"
                        />
                      </label>

                      <label className="sm:col-span-4 cursor-pointer inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-lg transition-colors whitespace-nowrap">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Загрузить фото</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleImageUpload(activeProject.id, e)
                          }
                          className="sr-only"
                        />
                      </label>
                    </div>
                    {uploadNotice && (
                      <p className="text-xs text-amber-400">{uploadNotice}</p>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-zinc-800 bg-[#0D0D10]">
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
              disabled={isSaving}
              className="px-5 py-2 text-xs font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors whitespace-nowrap disabled:opacity-60"
            >
              {isSaving ? 'Сохраняем в Firebase...' : 'Сохранить для всех'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
