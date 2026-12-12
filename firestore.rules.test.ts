// Phase 0 Security Test Suite specification for FLASHBAK Firestore rules.
// Designed for @firebase/rules-unit-testing against Firestore Emulator.

export interface DirtyPayloadCase {
  name: string;
  actor: 'anon' | 'nonAdmin' | 'unverifiedAdminEmail' | 'admin';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED' | 'ALLOW';
}

export const DIRTY_DOZEN_CASES: DirtyPayloadCase[] = [
  {
    name: '1. Anon create on /projects/p1',
    actor: 'anon',
    operation: 'create',
    path: 'projects/p1',
    payload: { id: 'p1', title: 'Hack' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '2. Non-admin create on /projects/p1',
    actor: 'nonAdmin',
    operation: 'create',
    path: 'projects/p1',
    payload: { id: 'p1', title: 'Hack' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '3. Unverified email spoofing admin on /siteConfig/main',
    actor: 'unverifiedAdminEmail',
    operation: 'update',
    path: 'siteConfig/main',
    payload: { brandWordmark: 'SPOOF' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '4. Shadow field injection on /projects/p1',
    actor: 'admin',
    operation: 'create',
    path: 'projects/p1',
    payload: { id: 'p1', title: 'Valid', isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '5. Mismatched path/body ID on /projects/p1',
    actor: 'admin',
    operation: 'create',
    path: 'projects/p1',
    payload: { id: 'p2', title: 'Mismatch' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '6. Invalid characters in document ID',
    actor: 'admin',
    operation: 'create',
    path: 'projects/bad$id',
    payload: { id: 'bad$id', title: 'Bad ID' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '7. Client-forged timestamp on /projects/p1',
    actor: 'admin',
    operation: 'create',
    path: 'projects/p1',
    payload: { id: 'p1', title: 'Forged Time', updatedAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '8. Oversized title (>140 chars)',
    actor: 'admin',
    operation: 'create',
    path: 'projects/p1',
    payload: { id: 'p1', title: 'A'.repeat(141) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '9. Oversized tags array (>10 items)',
    actor: 'admin',
    operation: 'create',
    path: 'projects/p1',
    payload: { id: 'p1', tags: Array(11).fill('t') },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '10. Spoofed updatedBy UID',
    actor: 'admin',
    operation: 'create',
    path: 'projects/p1',
    payload: { id: 'p1', updatedBy: 'other-uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '11. Non-admin self-escalation in /admins',
    actor: 'nonAdmin',
    operation: 'create',
    path: 'admins/user-123',
    payload: { uid: 'user-123', addedBy: 'user-123' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '12. Unauthenticated read on /admins',
    actor: 'anon',
    operation: 'get',
    path: 'admins/user-123',
    expected: 'PERMISSION_DENIED',
  },
];
