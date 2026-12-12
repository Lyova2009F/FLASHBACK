# FLASHBAK Firestore Security Specification

## 1. Data Invariants
1. **Public Read, Admin-Only Write (Catalog & Brand Config)**: Any visitor can read `/siteConfig/main` and `/projects/{projectId}` so the showcase renders for everyone. Only verified admins (`isAdmin()`) may create, update, or delete records.
2. **Verified Identity**: `isAdmin()` requires `request.auth != null && request.auth.token.email_verified == true` and either the bootstrapped owner email (`testpochta2278@gmail.com`) or an existing `/admins/{uid}` record.
3. **Strict Schema & No Ghost Fields**: Every write validates required/allowed keys via `hasAll` and `hasOnly` inside standalone `isValid*` functions, plus `affectedKeys().hasOnly(...)` on updates.
4. **Server Temporal Integrity**: `updatedAt` / `createdAt` must equal `request.time`.
5. **Path-to-Body Binding & Size Caps**: Document IDs match `^[a-zA-Z0-9_-]+$` (`<= 128` chars), `data.id == projectId`, and all strings/arrays are bounded against resource exhaustion.
6. **Privilege Escalation Block**: Non-admins cannot read, list, create, update, or delete `/admins/{uid}`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated create on `/projects/p1`
2. Authenticated non-admin create on `/projects/p1`
3. Unverified email matching owner email (`email_verified: false`) writing to `/siteConfig/main`
4. Admin write to `/projects/p1` with a ghost field (`isVerified: true`)
5. Admin write to `/projects/p1` with `id: "other-id"` mismatched to path `p1`
6. Admin write to `/projects/bad$id` with invalid path characters
7. Admin write to `/projects/p1` with client-forged `updatedAt` (not `request.time`)
8. Admin write to `/projects/p1` with oversized `title` (`> 140` chars)
9. Admin write to `/projects/p1` with `tags` array exceeding 10 items
10. Admin write to `/projects/p1` with `updatedBy` spoofed to another UID
11. Non-admin self-registration into `/admins/{uid}`
12. Unauthenticated read or list on `/admins`
