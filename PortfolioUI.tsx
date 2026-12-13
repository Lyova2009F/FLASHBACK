import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, RotateCcw } from 'lucide-react';
import { getProjectImages } from './portfolioData';
import { PortfolioProject, VisualFallbackTheme } from './types';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Непредвиденная ошибка приложения',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#09090B] text-zinc-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#111114] border border-zinc-800 rounded-2xl p-6 space-y-4 text-center">
            <h1 className="font-display text-xl font-semibold text-white">
              FLASHBAK — сбой загрузки
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Произошла ошибка при работе с данными. Обновите страницу или
              повторите попытку чуть позже.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-lg transition-colors"
            >
              Обновить страницу
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface ProjectVisualProps {
  imageUrl?: string;
  title: string;
  fallbackTheme: VisualFallbackTheme;
  className?: string;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  imageUrl,
  title,
  fallbackTheme,
  className = 'w-full h-full',
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
      />
    );
  }

  return (
    <div
      className={`${className} relative overflow-hidden bg-[#111114] flex items-center justify-center select-none`}
      aria-label={title}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.18]"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="200"
          cy="150"
          r="55"
          fill="none"
          stroke="#52525B"
          strokeWidth="0.8"
        />
        <circle
          cx="200"
          cy="150"
          r="105"
          fill="none"
          stroke="#3F3F46"
          strokeWidth="0.8"
          strokeDasharray="4 6"
        />
        <circle
          cx="200"
          cy="150"
          r="160"
          fill="none"
          stroke="#27272A"
          strokeWidth="0.8"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center">
        {fallbackTheme === 'tactical' && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3 text-zinc-200"
            fill="none"
          >
            <polygon
              points="90,14 152,48 90,82 28,48"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="#18181B"
            />
            <polygon
              points="90,32 132,55 90,78 48,55"
              stroke="#E11D48"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M28 48 V70 L90 104 L152 70 V48"
              stroke="#52525B"
              strokeWidth="1.2"
            />
            <circle cx="90" cy="55" r="5" fill="#E11D48" />
          </svg>
        )}

        {fallbackTheme === 'dungeon' && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3 text-zinc-200"
            fill="none"
          >
            <circle
              cx="52"
              cy="46"
              r="20"
              stroke="currentColor"
              strokeWidth="1.4"
              fill="#18181B"
            />
            <circle
              cx="128"
              cy="44"
              r="22"
              stroke="currentColor"
              strokeWidth="1.4"
              fill="#18181B"
            />
            <circle
              cx="90"
              cy="84"
              r="18"
              stroke="#E11D48"
              strokeWidth="1.4"
              fill="#18181B"
            />
            <path
              d="M72 46 H106 M90 46 V66"
              stroke="#71717A"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          </svg>
        )}

        {fallbackTheme === 'website' && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3 text-zinc-200"
            fill="none"
          >
            <rect
              x="18"
              y="16"
              width="144"
              height="88"
              rx="8"
              stroke="currentColor"
              strokeWidth="1.4"
              fill="#18181B"
            />
            <line
              x1="18"
              y1="34"
              x2="162"
              y2="34"
              stroke="#3F3F46"
              strokeWidth="1.2"
            />
            <rect x="28" y="46" width="54" height="44" rx="4" fill="#27272A" />
            <line
              x1="92"
              y1="52"
              x2="148"
              y2="52"
              stroke="currentColor"
              strokeWidth="2"
            />
            <line
              x1="92"
              y1="64"
              x2="138"
              y2="64"
              stroke="#71717A"
              strokeWidth="1.5"
            />
            <rect x="92" y="76" width="32" height="10" rx="3" fill="#E11D48" />
          </svg>
        )}

        {fallbackTheme === 'racing' && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3 text-zinc-200"
            fill="none"
          >
            <path
              d="M24 92 C40 30, 110 26, 156 64 C166 72, 152 96, 118 96 C82 96, 70 64, 42 78"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M24 92 C40 30, 110 26, 156 64"
              stroke="#E11D48"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <circle cx="95" cy="36" r="4" fill="#E11D48" />
          </svg>
        )}

        {fallbackTheme === 'survival' && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3 text-zinc-200"
            fill="none"
          >
            <path
              d="M18 92 L58 38 L92 74 L122 30 L162 92 Z"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="#18181B"
            />
            <circle
              cx="132"
              cy="28"
              r="10"
              stroke="#E11D48"
              strokeWidth="1.4"
            />
          </svg>
        )}

        {(fallbackTheme === 'puzzle' ||
          fallbackTheme === 'sci-fi' ||
          fallbackTheme === 'web-game' ||
          fallbackTheme === 'ecommerce') && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3 text-zinc-200"
            fill="none"
          >
            <circle
              cx="66"
              cy="52"
              r="22"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="#18181B"
            />
            <circle
              cx="104"
              cy="52"
              r="22"
              stroke="#E11D48"
              strokeWidth="1.5"
              fill="#18181B"
            />
            <circle
              cx="85"
              cy="78"
              r="18"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="#18181B"
            />
          </svg>
        )}

        <span className="text-xs font-mono text-zinc-400 tracking-wide">
          {title}
        </span>
      </div>
    </div>
  );
};

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject, openDemo?: boolean) => void;
  featuredSpan?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  featuredSpan = false,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    mx: 50,
    my: 50,
    active: false,
  });

  const images = getProjectImages(project);
  const coverUrl = images[0];
  const hasInteractiveDemo =
    Boolean(project.demoUrl?.trim()) ||
    project.demoType === 'playable-canvas';

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 8;
    const rx = (0.5 - py) * 8;
    setTilt({
      rx,
      ry,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-3px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className={`group relative flex flex-col justify-between bg-[#111114]/82 backdrop-blur-md border border-zinc-800/90 hover:border-zinc-500/80 rounded-2xl overflow-hidden transition-[transform,border-color] duration-200 ease-out will-change-transform ${
        featuredSpan ? 'lg:col-span-2' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, rgba(225, 29, 72, 0.12), rgba(244, 244, 245, 0.05) 45%, transparent 75%)`,
        }}
      />

      <button
        type="button"
        onClick={() => onSelect(project, false)}
        className={`relative z-10 w-full overflow-hidden bg-zinc-950 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
          featuredSpan ? 'aspect-[16/9]' : 'aspect-[4/3]'
        }`}
      >
        <ProjectVisual
          imageUrl={coverUrl}
          title={project.title}
          fallbackTheme={project.fallbackTheme}
          className="w-full h-full"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-200" />
        {images.length > 1 && (
          <div className="pointer-events-none absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/65 backdrop-blur-sm text-[11px] font-mono text-zinc-200 tabular-nums">
            1 / {images.length}
          </div>
        )}
      </button>

      <div className="relative z-10 flex flex-col flex-1 justify-between p-6 gap-5">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 tabular-nums">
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
            <span>{project.year}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(project, false)}
            className="block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded"
          >
            <h3 className="text-xl font-semibold tracking-tight text-zinc-50 group-hover:text-white transition-colors">
              {project.title}
            </h3>
          </button>

          <p className="text-sm leading-relaxed text-zinc-400 line-clamp-2">
            {project.shortDescription}
          </p>
        </div>

        <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-4">
          <div className="text-xs text-zinc-500 truncate">
            {project.tags.slice(0, 3).join(' · ')}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {hasInteractiveDemo && (
              <button
                type="button"
                onClick={() => onSelect(project, true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FB7185] hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Запустить</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onSelect(project, false)}
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <span>Подробнее</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

const GRID_SIZE = 5;

function createBoard(): boolean[][] {
  const board = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => false)
  );
  const seeds = [
    [1, 1],
    [1, 3],
    [2, 2],
    [3, 1],
    [3, 3],
  ];
  const toggleCell = (b: boolean[][], r: number, c: number) => {
    const dirs = [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
        b[nr][nc] = !b[nr][nc];
      }
    }
  };
  for (const [r, c] of seeds) {
    toggleCell(board, r, c);
  }
  return board;
}

export const PlayableMiniGame: React.FC = () => {
  const [board, setBoard] = useState<boolean[][]>(() => createBoard());
  const [moves, setMoves] = useState(0);

  const activeCount = board.flat().filter(Boolean).length;
  const isSolved = activeCount === 0;

  const handleCellClick = useCallback(
    (r: number, c: number) => {
      if (isSolved) return;
      setBoard((prev) => {
        const next = prev.map((row) => [...row]);
        const dirs = [
          [0, 0],
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ];
        for (const [dr, dc] of dirs) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
            next[nr][nc] = !next[nr][nc];
          }
        }
        return next;
      });
      setMoves((m) => m + 1);
    },
    [isSolved]
  );

  const handleReset = () => {
    setBoard(createBoard());
    setMoves(0);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'r' || e.key === 'R') {
        handleReset();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="w-full h-full min-h-[380px] bg-[#0D0D10] border border-zinc-800 rounded-xl p-6 flex flex-col items-center justify-center gap-6">
      <div className="w-full max-w-sm flex items-center justify-between text-xs text-zinc-400">
        <div>
          <span className="text-zinc-100 font-medium">
            Встроенная головоломка
          </span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>Погасите все ячейки</span>
        </div>
        <div className="flex items-center gap-4 tabular-nums font-mono">
          <span>Ходы: {moves}</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
            title="Сбросить уровень (R)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Сброс</span>
          </button>
        </div>
      </div>

      <div
        className="grid grid-cols-5 gap-2 p-3 bg-[#141418] border border-zinc-800 rounded-xl"
        role="grid"
        aria-label="Игровое поле 5 на 5"
      >
        {board.map((row, r) =>
          row.map((isLit, c) => (
            <button
              key={`${r}-${c}`}
              type="button"
              onClick={() => handleCellClick(r, c)}
              aria-label={`Клетка ${r + 1}:${c + 1}, ${
                isLit ? 'активна' : 'выключена'
              }`}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                isLit
                  ? 'bg-[#E11D48] shadow-[0_0_16px_rgba(225,29,72,0.35)] scale-[0.98]'
                  : 'bg-zinc-900 border border-zinc-800 hover:border-zinc-600'
              }`}
            />
          ))
        )}
      </div>

      <div className="text-xs text-zinc-400 text-center max-w-md leading-relaxed">
        {isSolved ? (
          <span className="text-emerald-400 font-medium">
            Поле очищено за {moves} ходов! В этом же окне запускается любой
            интерактивный проект после добавления ссылки в панели FLASHBAK.
          </span>
        ) : (
          <span>
            Клик инвертирует выбранную клетку и её соседей. Вы можете указать
            внешнюю ссылку на проект в настройках карточки.
          </span>
        )}
      </div>
    </div>
  );
};
