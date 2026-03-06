# InvestConnect AI Coding Guidelines

## 🏗️ Architecture Overview

InvestConnect is a **Next.js 16 multi-role fintech platform** connecting investors, entrepreneurs, bankers, and advisors. The system uses **Firebase (Firestore + Auth)** for backend and **Tailwind CSS + HeroUI** for UI.

### Core User Roles & Collections

- **Entrepreneur**: Apply for loans, manage startups (`loanApplications`, `startups` collections)
- **Investor**: Discover startups with `visible: true` filter, invest in deals
- **Banker**: Review and approve/reject loan applications, add remarks
- **BusinessAdvisor**: Advise startups, manage client sessions
- **Admin**: Platform compliance, user management, content moderation

### Key Data Flow Pattern

1. **Entrepreneur** registers → stored in `user` + `profile` + `startups` collections
2. **Investor** queries `GET /api/startups?visible=true` with filters (industry, stage, search)
3. **Entrepreneur** submits loan via `LoanApplicationForm` → `POST /api/loans`
4. **Banker** reviews pending loans → updates via `/api/loans` with remarks & status

---

## 🗂️ Critical File Locations

| Component          | Path                                                                   | Purpose                                                                |
| ------------------ | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Auth Logic         | [`context/AuthContext_Enhanced.jsx`](context/AuthContext_Enhanced.jsx) | Firebase auth state + role fetching from `user` collection             |
| Role-Based Routing | [`lib/redirect.js`](lib/redirect.js)                                   | `getDashboardPath(role)` maps roles to dashboard URLs                  |
| Protected Routes   | [`components/ProtectedRoute.jsx`](components/ProtectedRoute.jsx)       | Wraps pages; redirects unauthenticated users to `/login`               |
| Middleware         | [`middleware.js`](middleware.js)                                       | Checks auth token in cookies; applies to `/admin/*`, `/Banker/*`, etc. |
| Firebase Config    | [`lib/firebase/firebase.jsx`](lib/firebase/firebase.jsx)               | Initializes auth, db (Firestore), storage                              |
| API Routes         | [`app/api/`](app/api)                                                  | `auth/`, `loans/`, `startups/`, `users/`, `investments/`               |
| Dashboards         | [`app/{Investor,Entrepreneur,Banker,etc}/`](app)                       | Role-specific pages with Sidebar + Header components                   |

---

## 🔌 API Patterns

### Standard Structure

```javascript
// GET with optional filters
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const filter = searchParams.get("status");

  // Query Firestore
  const q = query(collection(db, "collection"), where(...));
  const snapshot = await getDocs(q);

  return new Response(JSON.stringify(snapshot.docs.map(d => ({id: d.id, ...d.data()}))),
    { status: 200, headers: { "Content-Type": "application/json" } });
}

// POST with validation
export async function POST(request) {
  const body = await request.json();
  if (!body.requiredField) return new Response(JSON.stringify({error: "..."}), {status: 400});

  const docRef = await addDoc(collection(db, "collection"), {
    ...body,
    createdAt: new Date().toISOString()
  });

  return new Response(JSON.stringify({success: true, id: docRef.id}), {status: 201});
}
```

### Key API Routes

- `/api/loans` - POST (create), GET (filter by entrepreneurId/status)
- `/api/startups` - GET (with `visible=true` filter for investors)
- `/api/auth/login`, `/signup`, `/logout`
- `/api/users` - GET user profile, PUT user updates

---

## 🎯 Component Conventions

### Modal Forms (e.g., `LoanApplicationForm.jsx`)

1. Accept `entrepreneurId`, `startupId`, `startupName`, `onSubmit`, `onClose` as props
2. Use controlled state: `[formData, setFormData]` + `[loading, error, success]`
3. Prevent submission when loading
4. Fetch to API endpoint, validate response status, show success/error
5. Close modal on success via `setTimeout(() => onClose(), 1500)`
6. Always include close (X) button and backdrop for dismissal

### Sidebar & Header Components

- Consistent across all role dashboards (`app/{Role}/components/{Sidebar,Header}.jsx`)
- Sidebar has navigation links to role-specific features
- Header shows user role/name, logout button, search/filters
- Use Lucide React icons (`lucide-react`) for UI elements

### Card Components (StartupCard, InvestmentCard, etc.)

- Display key data fields in a grid/flex layout
- Include action buttons (View Details, Shortlist, Apply, etc.)
- Use Tailwind: `bg-slate-900 border-slate-700 text-white` for dark theme
- Add hover states and responsive design (mobile-friendly)

---

## 🔐 Authentication Flow

### Email Verification (Post-Signup)

1. User signs up → `sendEmailVerification()` triggered in signup page
2. Redirects to `/verify-email` page (NOT dashboard yet)
3. Verify-email page polls every 3 seconds: `reload(user)` + check `user.emailVerified`
4. On verification, auto-redirects to role dashboard via `getDashboardPath(role)`
5. User can manually resend verification email if needed

### Key Pattern: AuthContext + ProtectedRoute

```jsx
// In page.jsx - protect with ProtectedRoute wrapper
import ProtectedRoute from "@/components/ProtectedRoute";

export default function Page() {
  return <ProtectedRoute><YourContent /></ProtectedRoute>;
}

// Access user/role/emailVerified in components
import { useAuth } from "@/context/AuthContext";

export default function YourComponent() {
  const { user, role, emailVerified, loading } = useAuth();
  // user.uid, role = "Entrepreneur", emailVerified = true/false
}
```

### Role Detection & Email Verification

- **Role**: Fetched from Firestore `user` collection: `user[userId].role`
- **Email Verified**: Checked from Firebase Auth (`user.emailVerified`) and passed via AuthContext
- **Never trust** role from URL; always validate via AuthContext
- **Dashboard access** requires BOTH authenticated user AND verified email (ProtectedRoute enforces this)
- **Redirect logic**: Use `getDashboardPath(role)` from `lib/redirect.js`

---

## 🛠️ Development Workflows

### Run Development Server

```bash
npm run dev
# Starts on http://localhost:3000
# File changes auto-refresh (except API routes - restart needed)
```

### Build & Production

```bash
npm run build
npm start
```

### Dependencies

- **Next.js 16** - App Router + SSR
- **Firebase 12.6** - Auth + Firestore (real-time sync) + Storage
- **Tailwind CSS 4** - Utility-first styling
- **HeroUI 2.8.7** - Pre-built UI components
- **Lucide React** - Icon library
- **React 19.2** - Latest hooks API

---

## ⚠️ Project-Specific Patterns

### Do NOT Do

- ❌ Hardcode role names outside `getDashboardPath()`; add new roles there first
- ❌ Fetch user data from URL params; always use `useAuth()` hook
- ❌ Make unprotected API routes without validation (check entrepreneurId, role, etc.)
- ❌ Use React 18 patterns (old hooks); use React 19 API
- ❌ Add environment variables without `.env.local` template documentation

### Firestore Collection Schema Reference

```
users/
  ├── [uid]
  │   └── {role: "Entrepreneur", email, firstName, lastName, ...}
profiles/
  ├── [uid]
  │   └── {role-specific data: startup details, experience, etc.}
startups/
  ├── [startupId]
  │   └── {startupName, industry, stage, revenue, visible: true, ...}
loanApplications/
  ├── [loanId]
  │   └── {entrepreneurId, loanAmount, tenure, status: "Pending"|"Approved"|"Rejected", createdAt, ...}
```

---

## 📍 Common Tasks

### Add New API Endpoint

1. Create `app/api/[feature]/route.js`
2. Export `GET(request)` and/or `POST(request)` functions
3. Use Firestore query/addDoc from `firebase.jsx`
4. Return `Response` with JSON + proper status code

### Add New Role Dashboard

1. Create `app/[RoleName]/layout.jsx` (with Sidebar + Header)
2. Create `app/[RoleName]/page.jsx` (main dashboard)
3. Create role-specific components in `app/[RoleName]/components/`
4. Add role to `getDashboardPath()` in `lib/redirect.js`
5. Update middleware.js matcher array to protect route
6. Add `role` field when creating user in `user` collection

### Modify Loan Application Flow

- Form: `app/Entrepreneur/components/LoanApplicationForm.jsx`
- API: `app/api/loans/route.js`
- Review UI: `app/Banker/loans/page.jsx` (fetch + display applications)

---

## 🐛 Debugging Tips

- **Auth issues**: Check AuthContext loading state; verify `user[uid]` exists in Firestore with `role` field
- **Redirect loops**: Verify role in AuthContext matches `getDashboardPath()` keys
- **API 404**: Check that route handler file exports `GET`/`POST`, not default export
- **Firestore errors**: Enable Firebase console logging; check collection/document paths match schema
- **Styling issues**: Verify Tailwind `bg-`, `text-`, `border-` classes; check `postcss.config.mjs` is loaded

---

## 📚 External Resources

- [Next.js 16 App Router](https://nextjs.org/docs/app)
- [Firebase Firestore Guide](https://firebase.google.com/docs/firestore)
- [Tailwind CSS 4](https://tailwindcss.com/docs)
- [HeroUI Components](https://heroui.com)
- [Lucide React Icons](https://lucide.dev)
