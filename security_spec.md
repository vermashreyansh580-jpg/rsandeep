# Security Specification — R Sandeep Photography Firestore Rules

## 1. Data Invariants
1. Public catalog collections (`settings`, `categories`, `photos`, `services`, `videos`, `packages`, `reviews`, `faqs`) are globally readable (`get`, `list`) so visitors load the website immediately without signing in.
2. Only authenticated Studio Admins (`isAdmin()`) may create, update, or delete any document in the public catalog collections.
3. `isAdmin()` requires `request.auth != null` AND either:
   - The caller's UID exists at `/databases/$(database)/documents/admins/$(request.auth.uid)`, OR
   - `request.auth.token.email == 'vermashreyansh580@gmail.com' && request.auth.token.email_verified == true`.
4. `enquiries` holds customer PII (`name`, `phone`, `email`, `venue`, `message`). Unauthenticated visitors may ONLY `create` a valid enquiry with `status == 'new'` and `createdAt == request.time`. Reading, listing, updating, or deleting enquiries is strictly restricted to `isAdmin()`.
5. All document IDs target-matched on `get`/`create`/`update`/`delete` must satisfy `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
6. All create and update operations validate exact allowed/required keys (`hasAll` / `hasOnly` / `affectedKeys().hasOnly(...)`), strict value types, and `.size()` caps on every string field.
7. `createdAt` is immortal on update (`incoming().createdAt == existing().createdAt`) and strictly `request.time` on create. `updatedAt` is strictly `request.time` on both create and update.
8. `/admins/{uid}` forbids ALL client writes (`create`, `update`, `delete`) and allows `get` only for `request.auth.uid == uid` or `isAdmin()`, preventing self-assigned admin escalation.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. Unauthenticated write to `/settings/studio` (`brandName: "Hacked"`).
2. Unauthenticated `list` or `get` on `/enquiries` (PII scraping).
3. Public enquiry `create` with spoofed `status: "booked"` instead of `"new"`.
4. Public enquiry `create` with forged client `createdAt: "2020-01-01T00:00:00Z"` instead of `serverTimestamp()`.
5. Public enquiry `create` with ghost field `{ ..., isAdmin: true }` (Shadow Update / create).
6. Public enquiry `create` with 100 KB `message` string (Resource Poisoning).
7. Non-admin authenticated user with unverified email `vermashreyansh580@gmail.com` (`email_verified: false`) attempting to write `/photos/p1` (Email Spoofing).
8. Non-admin authenticated user attempting to write `/admins/{ownUid}` `{ role: "admin" }` (Privilege Escalation).
9. Admin creating a `/photos/{badId}` document with a 200-char or slash/space ID (ID Poisoning).
10. Admin updating `/photos/p1` with `url: "javascript:alert(1)"` or non-string `title: 12345` (Value Poisoning).
11. Admin updating `/enquiries/e1` while changing immutable `createdAt` or `phone` (Immortal Field Violation).
12. Any client attempting to write `/arbitrary_collection/doc1` (Global Default Deny Safety Net).
