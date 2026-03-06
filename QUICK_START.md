# InvestConnect - Quick Start Guide

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Firebase project set up (credentials in `.env.local`)

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Start development server:**

```bash
npm run dev
```

3. **Open browser:**
   Visit `http://localhost:3000`

---

## 👥 User Roles & Features

### 1. **INVESTOR** 📈

**What they can do:**

- Browse and discover startups with filters (industry, stage, search)
- Invest in startups and track investments
- View portfolio metrics (total invested, current value, MOIC, IRR)
- Shortlist startups for later review
- Schedule calls with entrepreneurs

**Key Pages:**

- `/Investor` - Dashboard with recommended startups
- `/Investor/discover` - Browse all startups
- `/Investor/investments` - Track portfolio and returns
- `/Investor/shortlisted` - View saved startups

**Typical Flow:**

1. Login → `/Investor` dashboard
2. Click "Discover Startups"
3. Browse with filters
4. Click "Invest" on a startup → Enter amount → Submit
5. View investment on `/Investor/investments`
6. Click "Shortlist" to save for later

---

### 2. **ENTREPRENEUR** 💼

**What they can do:**

- Create and manage startup profile
- Apply for bank loans
- Track loan applications and status
- View banker's feedback and remarks
- Connect with investors
- Pitch to investors

**Key Pages:**

- `/Entrepreneur` - Dashboard with startup stats
- `/Entrepreneur/profile` - View/edit startup profile
- `/Entrepreneur/loans` - Track loan applications
- `/Entrepreneur/fundraising` - Fundraising tools

**Typical Flow:**

1. Login → `/Entrepreneur` dashboard
2. Complete startup profile (`/Entrepreneur/profile`)
3. Go to `/Entrepreneur/loans`
4. Click "Apply for Loan"
5. Fill loan details → Submit
6. Wait for banker review
7. Check status and remarks when updated

---

### 3. **BANKER** 🏦

**What they can do:**

- Review all pending loan applications
- Approve or reject loans
- Add remarks and feedback
- Track loan statistics
- Manage disbursements (future)

**Key Pages:**

- `/Banker` - Dashboard with loan stats
- `/Banker/loans` - Review all applications
- `/Banker/disbursements` - Manage disbursements

**Typical Flow:**

1. Login → `/Banker` dashboard
2. Go to `/Banker/loans`
3. View all pending applications in table
4. Click loan row → See details
5. Click "💬 Remarks" → Add feedback → Select "Mark Under Review"
6. Click "✅ Approve" to approve OR "❌ Reject" to reject
7. Status updates immediately in database

---

### 4. **BUSINESS ADVISOR** 📊 (Coming Soon)

- Manage client relationships
- Schedule advisory sessions
- Upload documents and resources
- Track client progress

---

### 5. **ADMIN** 👨‍💻 (Coming Soon)

- Manage all users
- Monitor platform compliance
- View platform analytics
- Moderate content

---

## 🎯 Complete User Journeys

### Scenario 1: Investor Invests in a Startup

1. **Sign up as Investor** (if new)
   - Email, password, investor type, budget range
   - Verify email → Redirected to `/Investor` dashboard

2. **Discover startups**
   - `/Investor/discover`
   - Use filters: Industry (FinTech), Stage (Seed)
   - Click "Invest" on "FinEdge Technologies"

3. **Submit investment**
   - Modal opens: Amount = ₹50,00,000, Equity = 2.5%
   - Click "Confirm Investment"

4. **Track investment**
   - Go to `/Investor/investments`
   - See investment in "Active Investments" tab
   - View metrics: Amount Invested, Current Value, MOIC

5. **Shortlist for later**
   - Back to discover, click "Shortlist" on another startup
   - View on `/Investor/shortlisted`
   - Can schedule call or view details

---

### Scenario 2: Entrepreneur Applies for Loan

1. **Sign up as Entrepreneur** (if new)
   - Email, password, startup details
   - Verify email → Redirected to `/Entrepreneur` dashboard

2. **Complete startup profile**
   - Click "Edit Profile" on profile page
   - Fill: stage, location, team size, problem, solution, revenue
   - Save

3. **Apply for loan**
   - Go to `/Entrepreneur/loans`
   - Click "Apply for Loan"
   - Fill: Amount (₹25,00,000), Tenure (36 months), Purpose, etc.
   - Submit

4. **Track application**
   - Stays on loans page
   - See application with status: **Pending**
   - Stats updated: +1 Total Applications

5. **Wait for banker review**
   - Banker reviews on their `/Banker/loans` page
   - Adds remarks and approves/rejects

6. **Check status & remarks**
   - Refresh loans page
   - Status changes to **Approved** or **Rejected**
   - Read banker's remarks

---

### Scenario 3: Banker Reviews & Approves Loan

1. **Login as Banker**
   - Email, password
   - Redirected to `/Banker` dashboard

2. **View all applications**
   - Click `/Banker/loans` (or from sidebar)
   - See table with all submitted loans
   - Stats: Pending (42), Approved (76), Rejected (10)

3. **Review application**
   - See "FinEdge Technologies" loan (₹25,00,000)
   - Status: **Pending**

4. **Add remarks**
   - Click "💬 Remarks" button
   - Type: "Good financial health, approved for processing"
   - Click "Save & Mark Under Review"
   - Status changes to **Under Review**

5. **Approve loan**
   - Click "✅ Approve" button
   - Status changes to **Approved**
   - Green badge shows in table

6. **Entrepreneur sees update**
   - Entrepreneur checks `/Entrepreneur/loans`
   - Sees their loan is **Approved**
   - Reads banker's remarks

---

## 📊 Real-Time Data Flow

```
Investor submits investment
    ↓
POST /api/investments {investorId, startupId, amount}
    ↓
Data saved to Firestore "investments" collection
    ↓
Investor refreshes /Investor/investments
    ↓
GET /api/investments?investorId=xxx fetches data
    ↓
Investment appears in Active Investments list
```

```
Banker approves loan
    ↓
PUT /api/loans/[id] {status: "Approved", remarks: "..."}
    ↓
Firestore document updated
    ↓
Entrepreneur's loans page auto-refreshes via useEffect
    ↓
Loan status changes to "Approved" ✅
```

---

## 🛠️ API Reference

### Investment APIs

- `POST /api/investments` - Submit investment
- `GET /api/investments?investorId=xxx` - Fetch investor's investments

### Shortlist APIs

- `POST /api/shortlist` - Add to shortlist
- `GET /api/shortlist?investorId=xxx` - Get shortlist
- `DELETE /api/shortlist` - Remove from shortlist

### Loan APIs

- `POST /api/loans` - Submit loan application
- `GET /api/loans?entrepreneurId=xxx` - Get entrepreneur's loans
- `GET /api/loans` - Get all loans (banker view)
- `PUT /api/loans/[id]` - Update loan status

### Startup APIs

- `GET /api/startups` - Get all startups
- `POST /api/startups` - Create/update startup

---

## 🔐 Authentication

### Signup Process

1. User enters email, password, name, role
2. Firebase creates auth user
3. User data + role stored in Firestore
4. Verification email sent
5. User clicks link to verify
6. Redirected to `/verify-email`
7. Once verified, auto-redirects to role dashboard

### Login Process

1. User enters email, password
2. Firebase authenticates
3. Role fetched from Firestore
4. Redirected to `/Investor`, `/Entrepreneur`, or `/Banker`

---

## 🐛 Troubleshooting

### "Page not found" after login

- Make sure email is verified
- Check user role in Firestore `user` collection
- Clear browser cache

### Investments/Loans not showing

- Check browser console for errors
- Verify investor/entrepreneur ID in localStorage
- Check Firestore security rules

### Forms not submitting

- Fill all required fields (\*)
- Check network tab for API response
- Look for error message in modal

### Styles look broken

- Run `npm run build` to check for CSS issues
- Clear `.next` cache: `rm -rf .next`
- Restart dev server

---

## 📚 File Structure

```
investconnect/
├── app/
│   ├── api/                    # API routes
│   │   ├── loans/              # Loan endpoints
│   │   ├── investments/        # Investment endpoints
│   │   ├── shortlist/          # Shortlist endpoints
│   │   └── startups/           # Startup endpoints
│   ├── (auth)/                 # Authentication pages
│   │   ├── login/
│   │   ├── signup/
│   │   └── verify-email/
│   ├── Investor/               # Investor dashboard
│   │   ├── discover/
│   │   ├── investments/
│   │   └── shortlisted/
│   ├── Entrepreneur/           # Entrepreneur dashboard
│   │   ├── loans/
│   │   ├── profile/
│   │   └── fundraising/
│   ├── Banker/                 # Banker dashboard
│   │   ├── loans/
│   │   └── disbursements/
│   └── ...
├── components/                 # Shared components
├── context/                    # Auth context
└── lib/                        # Utilities & Firebase config
```

---

## ✅ Quality Checklist

- [x] All core APIs working
- [x] Real-time data updates
- [x] Error handling on forms
- [x] Loading states on data fetch
- [x] Role-based access control
- [x] Firebase integration
- [x] Responsive design
- [x] No TypeScript errors

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Firestore](https://firebase.google.com/docs/firestore)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Hooks](https://react.dev/reference/react/hooks)

---

## 📞 Need Help?

1. Check browser **Console** (F12) for error messages
2. Check **Network tab** to see API requests/responses
3. Verify **Firestore** for data persistence
4. Read the **IMPLEMENTATION_SUMMARY.md** for detailed feature docs

---

**Status:** ✅ **READY TO USE**

The platform is fully functional. All major workflows (invest, apply for loan, review loans) are implemented and working!
