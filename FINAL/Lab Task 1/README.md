# AWT Final Lab Task 1 - AIUB Course Registration

## Run it
```powershell
cd "D:\AWT_FALL_26-27\FINAL\Lab Task 1"
pnpm install
pnpm dev
```
Open http://localhost:3000 (it redirects to /registration).

## Folders
- `src/app/registration/` - the working code (4 pages + data.ts + layout.tsx)
- `code/registration/` - copy of the same folder, as the submission asks
- `screenshots/` - ss01 to ss11 (add ss12_code.png yourself from VS Code)

## Pages
| Page | URL | File |
|---|---|---|
| Home | /registration | registration/page.tsx |
| Offered courses | /registration/courses | registration/courses/page.tsx |
| Course detail | /registration/courses/CSC-2211 | registration/courses/[code]/page.tsx |
| Register | /registration/register | registration/register/page.tsx ("use client") |
