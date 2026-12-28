# Azher Ali Studio — Security Specification

## Data Invariants
1. **Identity Integrity**: Every enquiry document in `/enquiries/{enquiryId}` must have `ownerId == request.auth.uid` on create and remain immutable on update.
2. **Verified Users**: All client writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **PII Isolation**: Enquiries contain client contact info (`email`, `whatsappNumber`). Read (`get`/`list`) is strictly restricted to `resource.data.ownerId == request.auth.uid || isAdmin()`.
4. **Admin Authorization**: Only verified admins (`exists(/databases/$(database)/documents/admins/$(request.auth.uid))` or verified bootstrapped admin email) can create/update/delete portfolio projects, testimonials, studio settings, or change enquiry workflow status/admin notes.
5. **Strict Timestamps & Keys**: `createdAt == request.time` on create and immutable thereafter; `updatedAt == request.time` on create/update. Every `create` checks `hasAll` + `hasOnly`. Every `update` wraps `isValid[Entity](incoming())` and checks `affectedKeys().hasOnly(...)`.
6. **Terminal State Locking**: Once an enquiry reaches `status == 'closed'`, non-admin updates are denied.
7. **ID Hardening**: Single-doc operations enforce `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars).
8. **Safe URL Validation**: Live URLs must start with `https://`; optional image/social URLs must be empty or start with `https://`.

## The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated Enquiry Create**: Write to `/enquiries/enq_1` with `request.auth == null`.
2. **Spoofed Owner ID**: Verified user `uid_a` creates `/enquiries/enq_2` with `ownerId: "uid_b"`.
3. **Unverified Admin Email Spoof**: User with `email: "shariqanispk@gmail.com"` and `email_verified: false` lists `/enquiries`.
4. **Shadow Field Injection**: Create enquiry with extra field `isPriority: true`.
5. **Status Escalation on Create**: Non-admin creates enquiry with `status: "quoted"`.
6. **Client-Spoofed Timestamp**: Create enquiry with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
7. **Non-Owner PII Read**: User `uid_b` calls `get` or `list` on `uid_a`'s enquiry.
8. **Non-Admin Status Mutation**: Owner updates their own enquiry's `status` or `adminNote`.
9. **Terminal State Reopen**: Non-admin edits `details` on an enquiry whose `status == "closed"`.
10. **Non-Admin Portfolio Write**: Regular user creates/updates `/projects/proj_hack`.
11. **Poisoned Document ID**: Write to `/enquiries/bad$id/..` or a 200-char ID.
12. **Resource Exhaustion / Type Poisoning**: Submit enquiry with `details` > 2000 chars or `javascript:alert(1)` in `liveUrl`.
