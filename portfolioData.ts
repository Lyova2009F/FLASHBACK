import heroStudioImg from './assets/images/hero_dev_studio_1795018404277.jpg';
import orbitalImg from './assets/images/unity_sci_fi_game_1795018404884.jpg';
import auralImg from './assets/images/web_ecommerce_store_1795018406269.jpg';
import hexaImg from './assets/images/web_game_arcade_1795018407468.jpg';
import { PortfolioState } from './types';

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/hero_dev_studio_1795018404277.jpg': heroStudioImg,
  '/src/assets/images/unity_sci_fi_game_1795018404884.jpg': orbitalImg,
  '/src/assets/images/web_ecommerce_store_1795018406269.jpg': auralImg,
  '/src/assets/images/web_game_arcade_1795018407468.jpg': hexaImg,
};

export function resolveBundledAssetUrl(url: string | undefined): string {
  if (!url) return '';
  return LEGACY_IMAGE_MAP[url] || url;
}

export const DEFAULT_PORTFOLIO_STATE: PortfolioState = {
  profile: {
    authorName: 'Зороглян Лёва',
    brandWordmark: 'FLASHBAK',
    headline: 'Цифровые продукты и интерактивные миры FLASHBAK',
    subheadline:
      'Коллекция авторских проектов, созданных с фокусом на визуальную атмосферу, плавную динамику и живой пользовательский опыт.',
    heroImageUrl: heroStudioImg,
    contactEmail: 'l.zoroglyan@com',
    telegram: 'https://t.me/l_zoroglyan',
  },
  projects: [
    {
      id: 'project-1',
      title: 'Orbital Sector 7',
      categoryLabel: '3D-проект',
      platformLabel: 'Интерактивная сцена',
      year: '2026',
      order: 0,
      shortDescription:
        'Атмосферный научно-фантастический проект с объемным освещением, модульным снаряжением и продуманным ритмом сцен.',
      fullDescription:
        'Визуально выверенный проект с акцентом на глубину пространства, световую драматургию и плавное управление. Каждый отсек станции работает как отдельная интерактивная локация.',
      highlights:
        'Единый визуальный язык, настроенный баланс света и тени, отзывчивый интерфейс без перегруза экрана.',
      role: 'FLASHBAK · Основной автор',
      tags: ['3D-среда', 'Интерактив', 'Сюжет'],
      metrics: [
        { label: 'Формат', value: '3D-мир' },
        { label: 'Темп', value: 'Плавный 60 FPS' },
        { label: 'Доступ', value: 'Демо-окно' },
      ],
      imageUrl: orbitalImg,
      fallbackTheme: 'sci-fi',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    },
    {
      id: 'project-2',
      title: 'Hexa-Tact',
      categoryLabel: 'Головоломка',
      platformLabel: 'Интерактивный режим',
      year: '2026',
      order: 1,
      shortDescription:
        'Пошаговая тактическая доска в минималистичной эстетике с мгновенным запуском прямо внутри окна предпросмотра.',
      fullDescription:
        'Лаконичный интерактивный проект, построенный вокруг чистой геометрии и продуманных ходов. Посетитель может опробовать встроенный режим сразу на странице.',
      highlights:
        'Чистая тактильная подача фигур, контрастная палитра и моментальный отклик на каждое действие.',
      role: 'FLASHBAK · Геймдизайн и визуал',
      tags: ['Тактика', 'Минимализм', 'Интерактив'],
      metrics: [
        { label: 'Формат', value: 'Браузер' },
        { label: 'Старт', value: 'Мгновенно' },
        { label: 'Режим', value: 'Интерактив' },
      ],
      imageUrl: hexaImg,
      fallbackTheme: 'web-game',
      demoUrl: '',
      repoUrl: '',
      demoType: 'playable-canvas',
    },
    {
      id: 'project-3',
      title: 'Aural Hardware',
      categoryLabel: 'Продукт',
      platformLabel: 'Витрина бренда',
      year: '2026',
      order: 2,
      shortDescription:
        'Минималистичная цифровая витрина аудиотехники и настольных аксессуаров с чистой типографикой и быстрым выбором моделей.',
      fullDescription:
        'Эстетичный коммерческий концепт с акцентом на предметную подачу, аккуратные карточки товаров и понятный сценарий оформления.',
      highlights:
        'Спокойная палитра, удобная навигация по линейкам устройств и акцент на деталях продукта.',
      role: 'FLASHBAK · Продуктовый дизайн',
      tags: ['Витрина', 'Аудио', 'UX'],
      metrics: [
        { label: 'Фокус', value: 'Витрина' },
        { label: 'Экраны', value: 'Desktop + Mobile' },
        { label: 'Стиль', value: 'Editorial' },
      ],
      imageUrl: auralImg,
      fallbackTheme: 'ecommerce',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    },
    {
      id: 'project-4',
      title: 'Citadel Horizon',
      categoryLabel: 'Тактика',
      platformLabel: 'Изометрия',
      year: '2025',
      order: 3,
      shortDescription:
        'Изометрический тактический проект с многоуровневыми локациями, разрушаемыми укрытиями и динамическим обзором.',
      fullDescription:
        'Продуманная тактическая концепция, где рельеф и высота позиции напрямую влияют на ход каждого раунда.',
      highlights:
        'Многоуровневая геометрия карт, выразительный силуэт объектов и чёткая читаемость сцены.',
      role: 'FLASHBAK · Концепт и локации',
      tags: ['Изометрия', 'Тактика', 'Сцены'],
      metrics: [
        { label: 'Перспектива', value: 'Изометрия' },
        { label: 'Локации', value: '18 карт' },
        { label: 'Жанр', value: 'Тактика' },
      ],
      fallbackTheme: 'tactical',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    },
    {
      id: 'project-5',
      title: 'Depths Protocol',
      categoryLabel: 'Приключение',
      platformLabel: 'Динамические уровни',
      year: '2025',
      order: 4,
      shortDescription:
        'Исследовательский проект с меняющейся конфигурацией локаций, мягким атмосферным светом и комбинациями предметов.',
      fullDescription:
        'Каждое прохождение формирует новую связку маршрутов и находок, сохраняя баланс темпа и напряжения.',
      highlights:
        'Живая генерация маршрутов, плотный саунд-дизайн и десятки сочетаний способностей.',
      role: 'FLASHBAK · Дизайн систем',
      tags: ['Приключение', 'Атмосфера', 'Маршруты'],
      metrics: [
        { label: 'Структура', value: 'Динамическая' },
        { label: 'Связки', value: '45+ опций' },
        { label: 'Звук', value: 'Пространственный' },
      ],
      fallbackTheme: 'dungeon',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    },
    {
      id: 'project-6',
      title: 'Monolith Studio',
      categoryLabel: 'Концепт',
      platformLabel: 'Цифровая платформа',
      year: '2026',
      order: 5,
      shortDescription:
        'Журнальная веб-платформа с крупной типографикой, плавными переходами между разделами и быстрым откликом.',
      fullDescription:
        'Чистый редакционный формат, созданный для презентации визуальных историй, кейсов и медиаматериалов.',
      highlights:
        'Сдержанная сетка, высокая читаемость текстов и выверенные паузы между блоками.',
      role: 'FLASHBAK · Арт-дирекшн',
      tags: ['Типографика', 'Медиа', 'Платформа'],
      metrics: [
        { label: 'Скорость', value: 'Мгновенная' },
        { label: 'Формат', value: 'Editorial' },
        { label: 'Фокус', value: 'Контент' },
      ],
      fallbackTheme: 'website',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    },
    {
      id: 'project-7',
      title: 'Apex Drift Lab',
      categoryLabel: 'Симуляция',
      platformLabel: 'Динамика движения',
      year: '2024',
      order: 6,
      shortDescription:
        'Скоростной аркадный заезд с точной настройкой сцепления, плавной камерой и режимом повтора лучшего круга.',
      fullDescription:
        'Проект сфокусирован на ощущении скорости, отзывчивом управлении и чистой траектории на каждом повороте.',
      highlights:
        'Плавное слежение камеры, запись лучшей попытки и высокая частота отклика.',
      role: 'FLASHBAK · Геймплей и камера',
      tags: ['Движение', 'Трассы', 'Повторы'],
      metrics: [
        { label: 'Отклик', value: '120 Hz' },
        { label: 'Трассы', value: '6 треков' },
        { label: 'Камера', value: 'Динамичная' },
      ],
      fallbackTheme: 'racing',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    },
    {
      id: 'project-8',
      title: 'Terra Outpost',
      categoryLabel: 'Песочница',
      platformLabel: 'Открытый мир',
      year: '2024',
      order: 7,
      shortDescription:
        'Мир с возведением базы, сменой времени суток, сбором ресурсов и сохранением прогресса исследования.',
      fullDescription:
        'Продукт о постепенном развитии собственного аванпоста и взаимодействии с живой меняющейся средой.',
      highlights:
        'Плавный цикл дня и ночи, модульное строительство и надёжное сохранение мира.',
      role: 'FLASHBAK · Мир и механики',
      tags: ['Мир', 'Строительство', 'Ресурсы'],
      metrics: [
        { label: 'Локация', value: 'Открытая' },
        { label: 'Предметы', value: '60+ схем' },
        { label: 'Цикл', value: 'День / Ночь' },
      ],
      fallbackTheme: 'survival',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    },
    {
      id: 'project-9',
      title: 'Pulse Shift',
      categoryLabel: 'Минимализм',
      platformLabel: 'Мобильный формат',
      year: '2024',
      order: 8,
      shortDescription:
        'Компактная головоломка с полусотней авторских этапов, тактильной реакцией и аккуратной адаптацией под смартфоны.',
      fullDescription:
        'Проект для коротких игровых сессий: понятные правила с первой секунды и постепенно нарастающая глубина задач.',
      highlights:
        'Идеальная читаемость на мобильных экранах, мягкая анимация ходов и 50 продуманных уровней.',
      role: 'FLASHBAK · Мобильный опыт',
      tags: ['Смартфон', 'Этапы', 'Дизайн'],
      metrics: [
        { label: 'Этапы', value: '50 уровней' },
        { label: 'Экран', value: 'Адаптивный' },
        { label: 'Сессия', value: '2–5 мин' },
      ],
      fallbackTheme: 'puzzle',
      demoUrl: '',
      repoUrl: '',
      demoType: 'web-app',
    },
  ],
};
