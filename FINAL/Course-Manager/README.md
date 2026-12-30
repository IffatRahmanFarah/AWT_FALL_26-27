# Course Manager (React Practice Problem)

A small React app where a teacher can see courses, add new ones, spot popular courses (40+ students), and hide/show the list.

## Files
| File | What it is |
|---|---|
| `src/app/course-manager/page.tsx` | The Next.js solution (this folder is a ready-to-run Next.js project) |
| `page.tsx` | Same solution, kept as a copy you can paste into another Next.js project |
| `course-manager.html` | Same app as a single HTML file (React + Babel from CDN) |
| `React_Course_Manager.pdf` | Original problem statement |

## Run it from this folder (quickest)
```powershell
pnpm install
pnpm dev
```
Open http://localhost:3000 (it redirects to /course-manager).

## Setup — Option A: Next.js in another project

1. Install Node.js (LTS) from https://nodejs.org, then install pnpm:
   ```powershell
   npm install -g pnpm
   pnpm -v
   ```
   If PowerShell says *"running scripts is disabled"*, run once:
   ```powershell
   Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
   ```
2. Open your Next.js boilerplate folder in VS Code (or create one):
   ```powershell
   pnpm create next-app@latest course-app --ts --app --src-dir --eslint --import-alias "@/*"
   cd course-app
   ```
3. Install packages:
   ```powershell
   pnpm install
   ```
4. Create the folder `src/app/course-manager/` and copy `page.tsx` into it.
   The first line must be `"use client";`.
5. Run the dev server:
   ```powershell
   pnpm dev
   ```
6. Open http://localhost:3000/course-manager

## Setup — Option B: Plain HTML
Double-click `course-manager.html` (needs internet for the React/Babel CDN scripts).

## What to check
- "Total courses: 3" and three cards; only Web Technologies shows 🔥 Popular
- Browser tab title: **Courses: 3**
- Type a name → **Add** (or Enter) adds a card; empty name does nothing
- **Hide / Show** toggles the list
- Extras: **+1 student**, **Delete**, search box, "No courses yet" when empty

## Requirement → code map
| Requirement | Code |
|---|---|
| Component | `Header` |
| Props | `CourseCard({ name, students })` |
| Conditional rendering `&&` | `{students >= 40 && <span>🔥 Popular</span>}` |
| `.map()` + key | `visibleCourses.map(course => <CourseCard key={course.id} … />)` |
| State | `useState(initialCourses)` |
| Events + controlled input + spread | `value`/`onChange`, `setCourses([...courses, newCourse])` |
| Empty check | `if (name === "") return;` |
| Boolean state + `? :` | `showList ? (list) : "List is hidden"` |
| `{ }` display | `Total courses: {total}` |
| `useEffect` | ``document.title = `Courses: ${courses.length}` `` |

## Troubleshooting
- **"useState only works in Client Components"** → add `"use client";` as line 1
- **404 at /course-manager** → path must be exactly `src/app/course-manager/page.tsx`
- **Port 3000 in use** → `pnpm dev -p 3001`
