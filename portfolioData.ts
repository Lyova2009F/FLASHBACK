import heroStudioImg from './assets/images/hero_dev_studio_1795018404277.jpg';
import orbitalImg from './assets/images/unity_sci_fi_game_1795018404884.jpg';
import hexaImg from './assets/images/web_game_arcade_1795018407468.jpg';
import flashbakAiChatImg from './assets/images/flashbak_ai_chat.png';
import flashbakAiLiveImg from './assets/images/flashbak_ai_live.png';
import flashbakAiVoiceImg from './assets/images/flashbak_ai_voice.png';
import dispatcherMenuImg from './assets/images/dispatcher_menu.png';
import dispatcherAirportImg from './assets/images/dispatcher_airport.png';
import dispatcherGateImg from './assets/images/dispatcher_gate.png';
import formicaHeroImg from './assets/images/formica_hero.png';
import formicaCatalogImg from './assets/images/formica_catalog.png';
import jumpBoomMenuImg from './assets/images/jump_boom_menu.png';
import jumpBoomPlayRuImg from './assets/images/jump_boom_play_ru.png';
import jumpBoomPlayEnImg from './assets/images/jump_boom_play_en.png';
import jumpBoomShopImg from './assets/images/jump_boom_shop.png';
import flashbakCrmLoginImg from './assets/images/flashbak_crm_login.png';
import arkadiaHeroImg from './assets/images/arkadia_hero.png';
import arkadiaCatalogImg from './assets/images/arkadia_catalog.png';
import lumindentHeroImg from './assets/images/lumindent_hero.png';
import lumindentToothMapImg from './assets/images/lumindent_tooth_map.png';
import lumindentDoctorsImg from './assets/images/lumindent_doctors.png';
import lumindentAdminImg from './assets/images/lumindent_admin.png';
import tgManagerImg from './assets/images/tg_manager.png';
import univerMainImg from './assets/images/univer_main.jpg';
import univerStudentsImg from './assets/images/univer_students.jpg';
import univerAdminImg from './assets/images/univer_admin.jpg';
import univerDeaneryImg from './assets/images/univer_deanery.jpg';
import auraQrImg from './assets/images/aura_qr.jpg';
import auraTableImg from './assets/images/aura_table.jpg';
import auraMoodImg from './assets/images/aura_mood.jpg';
import tgSenderAccountImg from './assets/images/tg_sender_account.jpg';
import tgSenderTargetsImg from './assets/images/tg_sender_targets.jpg';
import tgSenderSendImg from './assets/images/tg_sender_send.jpg';
import presEmpireImg from './assets/images/pres_empire.png';
import presTechImg from './assets/images/pres_tech.png';
import presMapImg from './assets/images/pres_map.png';
import presBridgeImg from './assets/images/pres_bridge.png';
import presWarImg from './assets/images/pres_war.png';
import guessNumbersImg from './assets/images/guess_numbers.jpg';
import guessBonusImg from './assets/images/guess_bonus.jpg';
import guessPromoImg from './assets/images/guess_promo.jpg';
import classBattleHeroImg from './assets/images/class_battle_hero.jpg';
import classBattleTopImg from './assets/images/class_battle_top.jpg';
import classBattleGamesImg from './assets/images/class_battle_games.jpg';
import zovCashierImg from './assets/images/zov_cashier.jpg';
import zovOwnerImg from './assets/images/zov_owner.jpg';
import araratMenuImg from './assets/images/ararat_menu.jpg';
import araratCardImg from './assets/images/ararat_card.jpg';
import araratDetailsImg from './assets/images/ararat_details.jpg';
import { PortfolioProject, PortfolioState } from './types';

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/hero_dev_studio_1795018404277.jpg': heroStudioImg,
  '/src/assets/images/unity_sci_fi_game_1795018404884.jpg': orbitalImg,
  '/src/assets/images/web_game_arcade_1795018407468.jpg': hexaImg,
  '/src/assets/images/flashbak_ai_chat.png': flashbakAiChatImg,
  '/src/assets/images/flashbak_ai_live.png': flashbakAiLiveImg,
  '/src/assets/images/flashbak_ai_voice.png': flashbakAiVoiceImg,
  '/src/assets/images/dispatcher_menu.png': dispatcherMenuImg,
  '/src/assets/images/dispatcher_airport.png': dispatcherAirportImg,
  '/src/assets/images/dispatcher_gate.png': dispatcherGateImg,
  '/src/assets/images/formica_hero.png': formicaHeroImg,
  '/src/assets/images/formica_catalog.png': formicaCatalogImg,
  '/src/assets/images/jump_boom_menu.png': jumpBoomMenuImg,
  '/src/assets/images/jump_boom_play_ru.png': jumpBoomPlayRuImg,
  '/src/assets/images/jump_boom_play_en.png': jumpBoomPlayEnImg,
  '/src/assets/images/jump_boom_shop.png': jumpBoomShopImg,
  '/src/assets/images/flashbak_crm_login.png': flashbakCrmLoginImg,
  '/src/assets/images/arkadia_hero.png': arkadiaHeroImg,
  '/src/assets/images/arkadia_catalog.png': arkadiaCatalogImg,
  '/src/assets/images/lumindent_hero.png': lumindentHeroImg,
  '/src/assets/images/lumindent_tooth_map.png': lumindentToothMapImg,
  '/src/assets/images/lumindent_doctors.png': lumindentDoctorsImg,
  '/src/assets/images/lumindent_admin.png': lumindentAdminImg,
  '/src/assets/images/tg_manager.png': tgManagerImg,
  '/src/assets/images/univer_main.jpg': univerMainImg,
  '/src/assets/images/univer_students.jpg': univerStudentsImg,
  '/src/assets/images/univer_admin.jpg': univerAdminImg,
  '/src/assets/images/univer_deanery.jpg': univerDeaneryImg,
  '/src/assets/images/aura_qr.jpg': auraQrImg,
  '/src/assets/images/aura_table.jpg': auraTableImg,
  '/src/assets/images/aura_mood.jpg': auraMoodImg,
  '/src/assets/images/tg_sender_account.jpg': tgSenderAccountImg,
  '/src/assets/images/tg_sender_targets.jpg': tgSenderTargetsImg,
  '/src/assets/images/tg_sender_send.jpg': tgSenderSendImg,
  '/src/assets/images/pres_empire.png': presEmpireImg,
  '/src/assets/images/pres_tech.png': presTechImg,
  '/src/assets/images/pres_map.png': presMapImg,
  '/src/assets/images/pres_bridge.png': presBridgeImg,
  '/src/assets/images/pres_war.png': presWarImg,
  '/src/assets/images/guess_numbers.jpg': guessNumbersImg,
  '/src/assets/images/guess_bonus.jpg': guessBonusImg,
  '/src/assets/images/guess_promo.jpg': guessPromoImg,
  '/src/assets/images/class_battle_hero.jpg': classBattleHeroImg,
  '/src/assets/images/class_battle_top.jpg': classBattleTopImg,
  '/src/assets/images/class_battle_games.jpg': classBattleGamesImg,
  '/src/assets/images/zov_cashier.jpg': zovCashierImg,
  '/src/assets/images/zov_owner.jpg': zovOwnerImg,
  '/src/assets/images/ararat_menu.jpg': araratMenuImg,
  '/src/assets/images/ararat_card.jpg': araratCardImg,
  '/src/assets/images/ararat_details.jpg': araratDetailsImg,
};

export function resolveBundledAssetUrl(url: string | undefined): string {
  if (!url) return '';
  return LEGACY_IMAGE_MAP[url] || url;
}

export function getProjectImages(
  project: Pick<PortfolioProject, 'imageUrl' | 'galleryImages'>
): string[] {
  const gallery = (project.galleryImages || [])
    .map((u) => resolveBundledAssetUrl(u.trim()))
    .filter(Boolean);
  if (gallery.length > 0) {
    return gallery;
  }
  const single = resolveBundledAssetUrl(project.imageUrl?.trim());
  return single ? [single] : [];
}

export const FLAGSHIP_PROJECTS: PortfolioProject[] = [
  {
    id: 'lumindent',
    title: 'Люмен Дент',
    categoryLabel: 'Веб-сайт',
    platformLabel: 'Стоматологическая клиника',
    year: '2026',
    order: 0,
    shortDescription:
      'Сайт стоматологической клиники: услуги, карта зубов, выбор врача, расписание приёма, маршрут до клиники и быстрая онлайн-заявка.',
    fullDescription:
      'Современный сайт стоматологической клиники «Люмен Дент». Посетители могут изучить перечень услуг, отметить нужные зубы на интерактивной схеме, выбрать врача, узнать точное расположение клиники, задать интересующие вопросы и записаться на приём на подходящий день и время.',
    highlights:
      'Интерактивная карта верхней и нижней челюсти (16 зон), удобный календарь свободных окон на 14 дней, мгновенная отправка заявок в клинику и встроенный кабинет руководителя для настройки графика.',
    role: 'FLASHBAK · Веб-сервис',
    tags: ['Стоматология', 'Онлайн-запись', 'Карта зубов'],
    metrics: [
      { label: 'Формат', value: 'Сайт клиники' },
      { label: 'Запись', value: 'Выбор дня и врача' },
      { label: 'Сервис', value: 'Карта + CRM' },
    ],
    imageUrl: lumindentHeroImg,
    galleryImages: [
      lumindentHeroImg,
      lumindentToothMapImg,
      lumindentDoctorsImg,
      lumindentAdminImg,
    ],
    fallbackTheme: 'website',
    demoUrl: 'https://lyova2009f.github.io/Dentist1/',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'president-25',
    title: 'Президент 2.5',
    categoryLabel: 'Стратегия',
    platformLabel: 'Цивилизация и геополитика',
    year: '2026',
    order: 1,
    shortDescription:
      'Глобальная стратегия: создавайте цивилизацию, переходите между эпохами, развивайте экономику и побеждайте в тактических сражениях.',
    fullDescription:
      'Масштабная стратегия о становлении собственного государства. Вы развиваете острова и города от раннего поселения до Технологической эпохи, заботитесь о населении, образовании и ресурсах, строите экономику и ведёте дипломатию или военные кампании на 3D-карте мира среди 80 государств.',
    highlights:
      'Смена исторических эпох с подсказками советника, 3D-карта мира из 80 стран, тактические бои в реальном времени (пехота, танки, «Катюши», авиация и штурм мостов) и тренировка стратегического мышления.',
    role: 'FLASHBAK · Стратегическая игра',
    tags: ['Стратегия', 'Цивилизация', 'Тактика'],
    metrics: [
      { label: 'Масштаб', value: '80 государств' },
      { label: 'Развитие', value: 'Смена эпох' },
      { label: 'Бои', value: 'Тактика в реальном времени' },
    ],
    imageUrl: presEmpireImg,
    galleryImages: [
      presEmpireImg,
      presTechImg,
      presMapImg,
      presBridgeImg,
      presWarImg,
    ],
    fallbackTheme: 'tactical',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'flashbak-ai',
    title: 'FLASHBAK AI',
    categoryLabel: 'ИИ-ассистент',
    platformLabel: 'Android',
    year: '2026',
    order: 2,
    shortDescription:
      'Голосовой искусственный интеллект для Android с живой анимацией, изучением собеседника и естественной эмоциональной речью.',
    fullDescription:
      'Фирменный голосовой искусственный интеллект FLASHBAK для Android. Система глубоко изучает манеру общения собеседника, запоминает важные детали по команде /запомни и отвечает живо и эмоционально, как настоящий человек — без шаблонных фраз.',
    highlights:
      '6 выразительных голосов (3 женских и 3 мужских) с точной настройкой скорости и тембра, режим свободного голосового диалога без нажатия кнопок, реактивное анимированное ядро и расширенные речевые возможности.',
    role: 'FLASHBAK · Android-приложение',
    tags: ['ИИ-ассистент', 'Android', 'Живой голос'],
    metrics: [
      { label: 'Платформа', value: 'Android' },
      { label: 'Голоса', value: '6 тембров' },
      { label: 'Диалог', value: 'Живой и свободный' },
    ],
    imageUrl: flashbakAiChatImg,
    galleryImages: [flashbakAiChatImg, flashbakAiLiveImg, flashbakAiVoiceImg],
    fallbackTheme: 'sci-fi',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'dispatcher-3d',
    title: 'Диспетчер 3D',
    categoryLabel: '3D-игра',
    platformLabel: 'Браузерная 3D-игра',
    year: '2026',
    order: 3,
    shortDescription:
      'Трёхмерная игра об управлении воздушным движением: сажайте и выпускайте самолёты, зарабатывайте очки и открывайте новые аэропорты.',
    fullDescription:
      'Интерактивный 3D-симулятор авиадиспетчера «Диспетчер — небо в твоих руках». В начале доступно несколько стартовых аэропортов, а за точную посадку и отправку рейсов вы получаете очки, которые можно тратить на покупку новых аэропортов и их улучшение.',
    highlights:
      'Ежедневные задания и разные игровые режимы, покупка и прокачка аэропортов («Остров Лазурный», «Центральный», «Мегахаб», «Мега-Сити Интернешнл»), живой 3D-радар, ангар и управление рулением прямо с гейтов.',
    role: 'FLASHBAK · 3D-игра',
    tags: ['3D-игра', 'Авиация', 'Симулятор'],
    metrics: [
      { label: 'Формат', value: '3D в браузере' },
      { label: 'Аэропорты', value: 'Покупка и апгрейд' },
      { label: 'Активности', value: 'Задания и режимы' },
    ],
    imageUrl: dispatcherMenuImg,
    galleryImages: [
      dispatcherMenuImg,
      dispatcherAirportImg,
      dispatcherGateImg,
    ],
    fallbackTheme: 'tactical',
    demoUrl: 'https://lyova2009f.github.io/Air1/',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'jump-boom',
    title: 'Jump Boom',
    categoryLabel: '2D-аркада',
    platformLabel: 'BOING-BOOM! · Браузер',
    year: '2026',
    order: 4,
    shortDescription:
      'Затягивающая аркада на реакцию: прыгайте как можно выше по ступеням, которые сужаются с высотой, и открывайте героев в магазине.',
    fullDescription:
      'Динамичная 2D-аркада на реакцию и точность. Управляйте прыгучим героем и поднимайтесь всё выше к новым рекордам: чем выше подъём, тем меньше становятся ступени и тем аккуратнее приходится рассчитывать каждый прыжок и рывок.',
    highlights:
      'Выразительные сочные анимации, комбо-прыжки, рывок в воздухе (Dash), смена тем оформления и встроенный магазин предметов и уникальных персонажей за собранные монеты.',
    role: 'FLASHBAK · Аркадная игра',
    tags: ['2D-аркада', 'Реакция', 'Магазин'],
    metrics: [
      { label: 'Жанр', value: 'Аркада на реакцию' },
      { label: 'Механика', value: 'Сужение ступеней' },
      { label: 'Контент', value: 'Магазин и герои' },
    ],
    imageUrl: jumpBoomMenuImg,
    galleryImages: [
      jumpBoomMenuImg,
      jumpBoomPlayRuImg,
      jumpBoomPlayEnImg,
      jumpBoomShopImg,
    ],
    fallbackTheme: 'racing',
    demoUrl: 'https://lyova2009f.github.io/JUMP-BOOM/',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'formica-shop',
    title: 'Фармика',
    categoryLabel: 'Мини-магазин',
    platformLabel: 'Веб-витрина',
    year: '2026',
    order: 5,
    shortDescription:
      'Мини-магазин живых колоний муравьёв с детальными карточками товаров и выразительной фоновой анимацией в стиле живых муравьёв.',
    fullDescription:
      'Тематический онлайн-магазин для покупки муравьёв и редких колоний. В каждой карточке товара собраны фото вида, размеры матки и рабочих, условия температуры и влажности, особенности зимовки и кнопка быстрого заказа.',
    highlights:
      'Эффектная живая анимация ползающих муравьёв на заднем плане, аккуратный каталог с карточками видов (Messor muticus, Temnothorax unifasciatus, Camponotus fedtschenkoi и др.) и фотогалереями.',
    role: 'FLASHBAK · Веб-витрина',
    tags: ['Мини-магазин', 'Витрина', 'Живой фон'],
    metrics: [
      { label: 'Формат', value: 'Мини-магазин' },
      { label: 'Каталог', value: 'Карточки видов' },
      { label: 'Анимация', value: 'Живые муравьи' },
    ],
    imageUrl: formicaHeroImg,
    galleryImages: [formicaHeroImg, formicaCatalogImg],
    fallbackTheme: 'ecommerce',
    demoUrl:
      'https://6afc859425e520fd9e5967cb--gentle-peony-6333f3.netlify.app/',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'arkadia',
    title: 'Аркадия',
    categoryLabel: 'Игровая платформа',
    platformLabel: '2D и 3D · Релиз в 2027',
    year: '2027',
    order: 6,
    shortDescription:
      'Будущая игровая платформа с десятками приложений от 2D до 3D и загрузкой своих игр. Официальный релиз — в 2027 году, открыт предпоказ.',
    fullDescription:
      'Аркадия — масштабный игровой хаб, который планируется официально опубликовать в 2027 году. Платформа объединит десятки игр самых разных жанров — от 2D-аркад и стратегий до 3D-проектов — и позволит авторам загружать собственные игры. Официальный релиз ещё не состоялся, но рабочая версия уже открыта по ссылке для раннего ознакомления.',
    highlights:
      'Единый каталог для десятков 2D- и 3D-игр, инструмент загрузки собственных проектов от пользователей, запуск прямо на экране и доступный предпоказ до официального старта в 2027 году.',
    role: 'FLASHBAK · Игровая экосистема',
    tags: ['Платформа игр', '2D и 3D', 'Релиз 2027'],
    metrics: [
      { label: 'Релиз', value: 'План — 2027 год' },
      { label: 'Статус', value: 'Предпоказ (доступен)' },
      { label: 'Форматы', value: 'От 2D до 3D' },
    ],
    imageUrl: arkadiaHeroImg,
    galleryImages: [arkadiaHeroImg, arkadiaCatalogImg],
    fallbackTheme: 'puzzle',
    demoUrl: 'https://playworld-hub.ai.studio',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'class-battle',
    title: 'Битва Классов',
    categoryLabel: 'EdTech-игра',
    platformLabel: 'Android · Школа',
    year: '2026',
    order: 7,
    shortDescription:
      'Школьное приложение с рейтингом классов по оценкам и обучающими мини-играми, доступными строго на переменах. Итоги — каждую четверть.',
    fullDescription:
      'Мотивирующее школьное приложение для Android, превращающее учёбу в командное соревнование. Учителя выставляют положительные оценки, пополняя копилку класса в таблице лидеров, а школьники соревнуются в мини-играх исключительно во время перемен — чтобы не отвлекаться от уроков.',
    highlights:
      'Рейтинг 1–4 и 5–11 классов со сбросом в конце каждой четверти, блокировка игр во время уроков, начисление очков от преподавателей за пятёрки и 3 режима («Лесенка», «Космо-Патруль», «Умный Спринт» по эрудиции, математике и русскому языку).',
    role: 'FLASHBAK · Школьная платформа',
    tags: ['Школа', 'Android', 'Обучение и игры'],
    metrics: [
      { label: 'Платформа', value: 'Android' },
      { label: 'Доступ игр', value: 'Только на переменах' },
      { label: 'Цикл', value: 'Сброс раз в четверть' },
    ],
    imageUrl: classBattleHeroImg,
    galleryImages: [classBattleHeroImg, classBattleTopImg, classBattleGamesImg],
    fallbackTheme: 'puzzle',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'guess-number',
    title: 'Угадай число',
    categoryLabel: 'Игра',
    platformLabel: 'Android',
    year: '2026',
    order: 8,
    shortDescription:
      'Android-игра на интуицию и удачу: угадывайте загаданные числа, проходите бонусные мини-игры и обменивайте валюту на призы (Standoff 2 и др.).',
    fullDescription:
      'Увлекательная Android-игра, в которой игроки угадывают загаданные компьютером числа и приумножают свой игровой баланс. Помимо основного режима, доступны бонусные мини-игры и промокоды, а накопленную внутреннюю валюту можно обменивать на игровые валюты популярных игр — например, Standoff 2.',
    highlights:
      'Несколько игровых режимов, бонусные мини-игры и ежедневные награды, система промокодов и вывод накопленной валюты в популярные игры вроде Standoff 2.',
    role: 'FLASHBAK · Android-игра',
    tags: ['Android', 'Бонусные игры', 'Обмен валюты'],
    metrics: [
      { label: 'Платформа', value: 'Android' },
      { label: 'Режимы', value: 'Числа + бонус-игры' },
      { label: 'Обмен', value: 'Standoff 2 и др.' },
    ],
    imageUrl: guessNumbersImg,
    galleryImages: [guessNumbersImg, guessBonusImg, guessPromoImg],
    fallbackTheme: 'racing',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'zov-store',
    title: 'ЗОВ · Касса и склад',
    categoryLabel: 'Бизнес-сервис',
    platformLabel: 'Android · Для магазинов',
    year: '2026',
    order: 9,
    shortDescription:
      'Удобное приложение для владельцев магазинов: учёт товаров, быстрая касса, контроль проданных и неликвидных позиций и статистика прибыли.',
    fullDescription:
      'Практичный Android-инструмент для автоматизации торговли и комфортной работы с покупателями. Владелец магазина легко добавляет и структурирует товары на складе, отслеживает, какие позиции продались, а какие залежались, контролирует выручку и чистую прибыль прямо со смартфона.',
    highlights:
      'Быстрая касса с поиском по коду и названию, раздел «Что продалось / Что НЕ продалось» в кабинете хозяина, учёт остатков на складе и наглядная статистика выручки за день, месяц и всё время.',
    role: 'FLASHBAK · Автоматизация торговли',
    tags: ['Магазин', 'Склад и касса', 'Android'],
    metrics: [
      { label: 'Платформа', value: 'Android' },
      { label: 'Аналитика', value: 'Выручка и неликвид' },
      { label: 'Работа', value: 'Касса + склад' },
    ],
    imageUrl: zovCashierImg,
    galleryImages: [zovCashierImg, zovOwnerImg],
    fallbackTheme: 'ecommerce',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'ararat-residence',
    title: 'Ararat Residence · Telegram-бот',
    categoryLabel: 'Telegram-бот',
    platformLabel: 'Недвижимость · Для застройщиков',
    year: '2026',
    order: 10,
    shortDescription:
      'Индивидуальный Telegram-бот для застройщика: детальный каталог объектов, планировки, цены, карта и связь с менеджером без перехода на сайты.',
    fullDescription:
      'Цифровая витрина недвижимости в формате персонального Telegram-бота (отдельный бот для каждого застройщика). Клиенты с гораздо большей охотой открывают Telegram-бота, чем внешние сайты — внутри мгновенно доступны подробные характеристики зданий, метраж, участок, цены, адрес и контакты компании, а обновлять или распространять такой каталог в разы проще.',
    highlights:
      'Детальные карточки объектов (площадь, сотки, комнаты, парковка, цена), кнопки планировок, галереи и маршрута на карте, мгновенная связь с менеджером и удобное редактирование каталога застройщиком.',
    role: 'FLASHBAK · Telegram-решение',
    tags: ['Telegram-бот', 'Застройщики', 'Недвижимость'],
    metrics: [
      { label: 'Формат', value: 'Персональный бот' },
      { label: 'Контент', value: 'Объекты, цены, карта' },
      { label: 'Плюс', value: 'Быстрое распространение' },
    ],
    imageUrl: araratMenuImg,
    galleryImages: [araratMenuImg, araratCardImg, araratDetailsImg],
    fallbackTheme: 'website',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'flashbak-crm',
    title: 'FLASHBAK CRM · Обзвон и заявки',
    categoryLabel: 'Корпоративная система',
    platformLabel: 'Внутренний портал FLASHBAK',
    year: '2026',
    order: 11,
    shortDescription:
      'Единая корпоративная система FLASHBAK, связывающая сотрудников компании для создания заявок, координации обзвона и слаженной командной работы.',
    fullDescription:
      'Персональный рабочий контур компании FLASHBAK, объединяющий всю команду в одном защищённом пространстве. Сотрудники мгновенно оформляют заявки, распределяют задачи между коллегами, ведут обзвон клиентов и поддерживают оперативную связь между подразделениями — вся компания работает как единый слаженный механизм.',
    highlights:
      'Персональная авторизация сотрудников и руководителей, быстрая передача заявок внутри команды, контроль статусов обзвона и прозрачная внутренняя коммуникация.',
    role: 'FLASHBAK · Внутренняя система',
    tags: ['CRM-система', 'Заявки и обзвон', 'Команда'],
    metrics: [
      { label: 'Контур', value: 'Корпоративный' },
      { label: 'Процессы', value: 'Заявки и обзвон' },
      { label: 'Связь', value: 'Единая команда' },
    ],
    imageUrl: flashbakCrmLoginImg,
    galleryImages: [flashbakCrmLoginImg],
    fallbackTheme: 'website',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'telegram-manager',
    title: 'Telegram Manager',
    categoryLabel: 'Веб-сервис',
    platformLabel: 'Telegram-бот · Приватный доступ',
    year: '2026',
    order: 12,
    shortDescription:
      'Веб-платформа для массовых и отложенных публикаций через Telegram-бота в подключённые каналы и чаты по точному расписанию.',
    fullDescription:
      'Специализированный инструмент управления публикациями через Telegram-бота. Подключайте нужные каналы и группы, формируйте независимые рассылки на выбранные даты и время и запускайте мгновенную или заранее запланированную отправку сообщений без ручной рутины.',
    highlights:
      'Подключение Telegram-бота к каналам и чатам, гибкий планировщик отложенных постов на точное время, массовая рассылка по выбранным получателям и приватный закрытый контур управления.',
    role: 'FLASHBAK · Автоматизация Telegram',
    tags: ['Telegram-бот', 'Автопостинг', 'Рассылки'],
    metrics: [
      { label: 'Канал', value: 'Telegram Bot API' },
      { label: 'Режим', value: 'Массово и по графику' },
      { label: 'Доступ', value: 'Приватный' },
    ],
    imageUrl: tgManagerImg,
    galleryImages: [tgManagerImg],
    fallbackTheme: 'sci-fi',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'univer-uchet',
    title: 'УниверУчёт',
    categoryLabel: 'EdTech',
    platformLabel: 'Android',
    year: '2026',
    order: 13,
    shortDescription:
      'Android-приложение для учёта посещаемости занятий в университете: причины отсутствия и автоматическая отправка отчётов в деканат.',
    fullDescription:
      'Практичная современная система контроля посещаемости и активности студентов на парах. Преподаватель в один тап или через голосовую перекличку отмечает, кто присутствует, кто отсутствует и по какой причине, а сводка автоматически уходит администрации и деканату для своевременного реагирования.',
    highlights:
      'Предельно простой интерфейс для преподавателей, быстрые отметки («Есть», «Уваж.», «Неуваж.», «Мешал»), ежечасная автоматическая отправка отчётов в деканат и панель управления группами и расписанием.',
    role: 'FLASHBAK · Android для вузов',
    tags: ['Университет', 'Android', 'Посещаемость'],
    metrics: [
      { label: 'Платформа', value: 'Android' },
      { label: 'Отчётность', value: 'Автоматическая' },
      { label: 'Контроль', value: 'Деканат и группы' },
    ],
    imageUrl: univerMainImg,
    galleryImages: [
      univerMainImg,
      univerStudentsImg,
      univerDeaneryImg,
      univerAdminImg,
    ],
    fallbackTheme: 'tactical',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'aura-stola',
    title: 'Аура Стола',
    categoryLabel: 'Android-сервис',
    platformLabel: 'Android · Для кофеен',
    year: '2026',
    order: 14,
    shortDescription:
      'Атмосферное Android-приложение для кофеен: уникальный QR-код для каждого столика, где гости делятся мыслями и цветом своего настроения.',
    fullDescription:
      'Камерный интерактивный сервис для уютных кофеен. Заведение генерирует отдельный QR-код для каждого столика: гость сканирует его, читает тёплое послание предыдущего посетителя и оставляет собственную заметку, выбирая настроение из множества цветовых палитр.',
    highlights:
      'Индивидуальные QR-коды на каждый столик, живая лента эмоций и записок между гостями, богатый выбор цветовых палитр («ауры» момента) и встроенный сканер QR-кодов.',
    role: 'FLASHBAK · Android-приложение',
    tags: ['Кофейни', 'QR-коды', 'Android'],
    metrics: [
      { label: 'Платформа', value: 'Android' },
      { label: 'Механика', value: 'QR на каждый столик' },
      { label: 'Фишка', value: 'Палитры настроения' },
    ],
    imageUrl: auraQrImg,
    galleryImages: [auraQrImg, auraTableImg, auraMoodImg],
    fallbackTheme: 'ecommerce',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
  {
    id: 'telegram-sender',
    title: 'Telegram Авторассылка',
    categoryLabel: 'Автоматизация',
    platformLabel: 'Android',
    year: '2026',
    order: 15,
    shortDescription:
      'Умное Android-приложение для рекламных и информационных рассылок в Telegram от лица личного аккаунта с защитной задержкой.',
    fullDescription:
      'Мощный Android-инструмент, подключающийся напрямую к личному аккаунту Telegram и выполняющий отправку сообщений от имени владельца. Пользователь задаёт список чатов, каналов или групп, загружает шаблоны с медиа и запускает рассылку даже по тысячам диалогов с настраиваемой паузой для защиты от ограничений.',
    highlights:
      'Автоматическая работа от имени личного аккаунта, поддержка тысяч чатов и каналов, гибкий регулятор задержки (от 1 до 30+ секунд) для защиты от спам-фильтров Telegram и удобные шаблоны сообщений.',
    role: 'FLASHBAK · Android-автоматизация',
    tags: ['Telegram', 'Рассылка', 'Android'],
    metrics: [
      { label: 'Платформа', value: 'Android' },
      { label: 'Масштаб', value: 'Тысячи чатов' },
      { label: 'Защита', value: 'Умная задержка' },
    ],
    imageUrl: tgSenderAccountImg,
    galleryImages: [tgSenderAccountImg, tgSenderTargetsImg, tgSenderSendImg],
    fallbackTheme: 'dungeon',
    demoUrl: '',
    repoUrl: '',
    demoType: 'web-app',
  },
];

export const DEFAULT_PORTFOLIO_STATE: PortfolioState = {
  profile: {
    authorName: 'Цифровая студия',
    brandWordmark: 'FLASHBAK',
    headline: 'Цифровые продукты и интерактивные миры FLASHBAK',
    subheadline:
      'Коллекция авторских проектов, созданных с фокусом на визуальную атмосферу, плавную динамику и живой пользовательский опыт.',
    heroImageUrl: heroStudioImg,
    contactEmail: 'l.zoroglyan@com',
    telegram: 'https://t.me/l_zoroglyan',
  },
  projects: [
    ...FLAGSHIP_PROJECTS,
    {
      id: 'project-1',
      title: 'Orbital Sector 7',
      categoryLabel: '3D-проект',
      platformLabel: 'Интерактивная сцена',
      year: '2026',
      order: 16,
      shortDescription:
        'Атмосферный научно-фантастический проект с объемным освещением, модульным снаряжением и продуманным ритмом сцен.',
      fullDescription:
        'Визуально выверенный проект с акцентом на глубину пространства, световую драматургию и плавное управление. Каждый отсек станции работает как отдельная интерактивная локация.',
      highlights:
        'Единый визуальный язык, настроенный баланс света и тени, отзывчивый интерфейс без перегруза экрана.',
      role: 'FLASHBAK · Дизайн и атмосфера',
      tags: ['3D-среда', 'Интерактив', 'Сюжет'],
      metrics: [
        { label: 'Формат', value: '3D-мир' },
        { label: 'Темп', value: 'Плавный 60 FPS' },
        { label: 'Доступ', value: 'Обзор' },
      ],
      imageUrl: orbitalImg,
      galleryImages: [orbitalImg],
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
      order: 17,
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
      galleryImages: [hexaImg],
      fallbackTheme: 'web-game',
      demoUrl: '',
      repoUrl: '',
      demoType: 'playable-canvas',
    },
  ],
};
