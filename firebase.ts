import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { DEFAULT_PORTFOLIO_STATE, resolveBundledAssetUrl } from './portfolioData';
import {
  PortfolioProfile,
  PortfolioProject,
  PortfolioState,
  VisualFallbackTheme,
} from './types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const BOOTSTRAPPED_ADMIN_EMAILS = [
  'testpochta2278@gmail.com',
  'l.zoroglyan@gmail.com',
];

const SITE_CONFIG_PATH = 'siteConfig';
const SITE_CONFIG_DOC_ID = 'main';
const PROJECTS_PATH = 'projects';
const ADMINS_PATH = 'admins';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export function normalizeTelegramUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed.slice(0, 200);
  }
  const cleanHandle = trimmed.replace(/^@+/, '').replace(/^t\.me\//i, '');
  if (!cleanHandle) return '';
  return `https://t.me/${cleanHandle}`.slice(0, 200);
}

export function sanitizeProjectId(rawId: string): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  return cleaned || `project-${Date.now()}`;
}

export function sanitizeSiteConfigPayload(
  profile: PortfolioProfile,
  uid: string
) {
  return {
    authorName: (profile.authorName || 'Цифровая студия').trim().slice(0, 100),
    brandWordmark: (profile.brandWordmark || 'FLASHBAK').trim().slice(0, 60),
    headline: (profile.headline || 'Цифровые продукты FLASHBAK')
      .trim()
      .slice(0, 160),
    subheadline: (profile.subheadline || 'Авторские проекты студии FLASHBAK.')
      .trim()
      .slice(0, 600),
    heroImageUrl: (profile.heroImageUrl || '').trim().slice(0, 300000),
    contactEmail: (profile.contactEmail || 'l.zoroglyan@com')
      .trim()
      .slice(0, 120),
    telegram: normalizeTelegramUrl(profile.telegram || ''),
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };
}

export function sanitizeProjectPayload(
  project: PortfolioProject,
  index: number,
  uid: string
) {
  const safeId = sanitizeProjectId(project.id);
  const safeTags = (project.tags || [])
    .map((t) => t.trim().slice(0, 60))
    .filter(Boolean)
    .slice(0, 10);
  const safeMetrics = (project.metrics || [])
    .filter((m) => m.label?.trim() || m.value?.trim())
    .map((m) => ({
      label: (m.label || 'Параметр').trim().slice(0, 60),
      value: (m.value || '—').trim().slice(0, 60),
    }))
    .slice(0, 6);

  const rawGallery = Array.isArray(project.galleryImages)
    ? project.galleryImages
    : project.imageUrl
      ? [project.imageUrl]
      : [];
  const safeGallery = rawGallery
    .map((u) => (typeof u === 'string' ? u.trim().slice(0, 180000) : ''))
    .filter(Boolean)
    .slice(0, 5);
  const coverImage =
    safeGallery[0] || (project.imageUrl || '').trim().slice(0, 350000);

  return {
    id: safeId,
    title: (project.title || 'Без названия').trim().slice(0, 140),
    categoryLabel: (project.categoryLabel || 'Проект').trim().slice(0, 60),
    platformLabel: (project.platformLabel || '').trim().slice(0, 100),
    year: (project.year || String(new Date().getFullYear()))
      .trim()
      .slice(0, 20),
    order: Math.max(0, Math.min(10000, Math.floor(index))),
    shortDescription: (project.shortDescription || 'Описание проекта.')
      .trim()
      .slice(0, 500),
    fullDescription: (project.fullDescription || '').trim().slice(0, 4000),
    highlights: (project.highlights || '').trim().slice(0, 2000),
    role: (project.role || '').trim().slice(0, 120),
    tags: safeTags,
    metrics: safeMetrics,
    imageUrl: coverImage,
    galleryImages: safeGallery,
    fallbackTheme: (project.fallbackTheme || 'sci-fi') as VisualFallbackTheme,
    demoUrl: (project.demoUrl || '').trim().slice(0, 500),
    repoUrl: (project.repoUrl || '').trim().slice(0, 500),
    demoType:
      project.demoType === 'playable-canvas' ? 'playable-canvas' : 'web-app',
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };
}

export async function checkIsUserAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (
    user.email &&
    BOOTSTRAPPED_ADMIN_EMAILS.includes(user.email.toLowerCase())
  ) {
    return true;
  }
  const adminDocPath = `${ADMINS_PATH}/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, ADMINS_PATH, user.uid));
    return snap.exists();
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.toLowerCase().includes('permission')
    ) {
      return false;
    }
    handleFirestoreError(error, OperationType.GET, adminDocPath);
  }
}

export function subscribePortfolioState(
  onProfileUpdate: (profile: PortfolioProfile) => void,
  onProjectsUpdate: (projects: PortfolioProject[] | null) => void
): Unsubscribe {
  const configRef = doc(db, SITE_CONFIG_PATH, SITE_CONFIG_DOC_ID);
  const unsubConfig = onSnapshot(
    configRef,
    (snap) => {
      if (!snap.exists()) {
        onProfileUpdate(DEFAULT_PORTFOLIO_STATE.profile);
        return;
      }
      const d = snap.data();
      const rawAuthor =
        typeof d.authorName === 'string'
          ? d.authorName.trim()
          : DEFAULT_PORTFOLIO_STATE.profile.authorName;
      const sanitizedAuthor = /зороглян|зараглян|зоруглян|лёв/i.test(rawAuthor)
        ? DEFAULT_PORTFOLIO_STATE.profile.authorName
        : rawAuthor || DEFAULT_PORTFOLIO_STATE.profile.authorName;
      onProfileUpdate({
        authorName: sanitizedAuthor,
        brandWordmark:
          typeof d.brandWordmark === 'string'
            ? d.brandWordmark
            : DEFAULT_PORTFOLIO_STATE.profile.brandWordmark,
        headline:
          typeof d.headline === 'string'
            ? d.headline
            : DEFAULT_PORTFOLIO_STATE.profile.headline,
        subheadline:
          typeof d.subheadline === 'string'
            ? d.subheadline
            : DEFAULT_PORTFOLIO_STATE.profile.subheadline,
        heroImageUrl:
          typeof d.heroImageUrl === 'string' && d.heroImageUrl
            ? resolveBundledAssetUrl(d.heroImageUrl)
            : DEFAULT_PORTFOLIO_STATE.profile.heroImageUrl,
        contactEmail:
          typeof d.contactEmail === 'string'
            ? d.contactEmail
            : DEFAULT_PORTFOLIO_STATE.profile.contactEmail,
        telegram: typeof d.telegram === 'string' ? d.telegram : '',
      });
    },
    (error) => {
      handleFirestoreError(
        error,
        OperationType.GET,
        `${SITE_CONFIG_PATH}/${SITE_CONFIG_DOC_ID}`
      );
    }
  );

  const projectsQuery = query(
    collection(db, PROJECTS_PATH),
    orderBy('order', 'asc'),
    limit(50)
  );
  const unsubProjects = onSnapshot(
    projectsQuery,
    (snapshot) => {
      if (snapshot.empty) {
        onProjectsUpdate(null);
        return;
      }
      const list: PortfolioProject[] = snapshot.docs.map((docSnap, idx) => {
        const d = docSnap.data();
        const remoteGallery = Array.isArray(d.galleryImages)
          ? d.galleryImages
              .filter(
                (img): img is string =>
                  typeof img === 'string' && Boolean(img.trim())
              )
              .map((img) => resolveBundledAssetUrl(img))
          : [];
        const fallbackSingle =
          typeof d.imageUrl === 'string' && d.imageUrl.trim()
            ? resolveBundledAssetUrl(d.imageUrl)
            : '';
        const galleryImages =
          remoteGallery.length > 0
            ? remoteGallery
            : fallbackSingle
              ? [fallbackSingle]
              : [];

        return {
          id: typeof d.id === 'string' ? d.id : docSnap.id,
          title: typeof d.title === 'string' ? d.title : 'Проект',
          categoryLabel:
            typeof d.categoryLabel === 'string' ? d.categoryLabel : 'Проект',
          platformLabel:
            typeof d.platformLabel === 'string' ? d.platformLabel : '',
          year: typeof d.year === 'string' ? d.year : '2026',
          order: typeof d.order === 'number' ? d.order : idx,
          shortDescription:
            typeof d.shortDescription === 'string' ? d.shortDescription : '',
          fullDescription:
            typeof d.fullDescription === 'string' ? d.fullDescription : '',
          highlights: typeof d.highlights === 'string' ? d.highlights : '',
          role: typeof d.role === 'string' ? d.role : '',
          tags: Array.isArray(d.tags)
            ? d.tags.filter((t): t is string => typeof t === 'string')
            : [],
          metrics: Array.isArray(d.metrics)
            ? d.metrics.filter(
                (m): m is { label: string; value: string } =>
                  Boolean(
                    m &&
                      typeof m.label === 'string' &&
                      typeof m.value === 'string'
                  )
              )
            : [],
          imageUrl: galleryImages[0] || fallbackSingle,
          galleryImages,
          fallbackTheme:
            typeof d.fallbackTheme === 'string'
              ? (d.fallbackTheme as VisualFallbackTheme)
              : 'sci-fi',
          demoUrl: typeof d.demoUrl === 'string' ? d.demoUrl : '',
          repoUrl: typeof d.repoUrl === 'string' ? d.repoUrl : '',
          demoType:
            d.demoType === 'playable-canvas' ? 'playable-canvas' : 'web-app',
        };
      });
      onProjectsUpdate(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, PROJECTS_PATH);
    }
  );

  return () => {
    unsubConfig();
    unsubProjects();
  };
}

export async function savePortfolioToFirestore(
  nextState: PortfolioState,
  existingRemoteProjectIds: string[],
  uid: string
): Promise<void> {
  const batch = writeBatch(db);

  const configRef = doc(db, SITE_CONFIG_PATH, SITE_CONFIG_DOC_ID);
  batch.set(configRef, sanitizeSiteConfigPayload(nextState.profile, uid));

  const nextIds = new Set<string>();
  nextState.projects.forEach((proj, idx) => {
    const payload = sanitizeProjectPayload(proj, idx, uid);
    nextIds.add(payload.id);
    const projRef = doc(db, PROJECTS_PATH, payload.id);
    batch.set(projRef, payload);
  });

  for (const oldId of existingRemoteProjectIds) {
    if (!nextIds.has(oldId)) {
      batch.delete(doc(db, PROJECTS_PATH, oldId));
    }
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `${PROJECTS_PATH} & ${SITE_CONFIG_PATH}`
    );
  }
}
