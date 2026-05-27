# TODO

## Frontend
- [x] Update `src/pages/auth/LoginPage.jsx` to render the existing `BorderGlow` component around the login UI.
- [x] Use props compatible with the provided BorderGlow API (glowColor, glowRadius, borderRadius, colors, etc.).
- [x] Run `npm run build` to verify no errors.

## Backend / Database security hardening
- [x] Harden `backend/config/db.js`:
  - remove fallback DB credentials (`root` / empty password / default DB_NAME)
  - fail fast if required env vars are missing (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`)
- [x] Harden `backend/seeders/seed.js`:
  - remove fallback DB credentials
  - remove hardcoded seed passwords (`admin123` / `dosen123` / `mhs123`)
  - require seed passwords from env (`SEED_ADMIN_PASSWORD`, `SEED_DOSEN_PASSWORD`, `SEED_MHS_PASSWORD`)
- [ ] Deploy checklist:
  - [ ] Create a dedicated MySQL user for the app (not `root`)
  - [ ] Ensure `.env` is present on the server (do not commit it to git)
  - [ ] Use strong, non-default values for `JWT_SECRET` and seed passwords
  - [ ] Ensure DB is only reachable from your backend network (firewall/VPC/security group)



