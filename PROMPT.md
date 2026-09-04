Role & Task:
Act as a Principal Full-Stack MERN Developer and UI/UX Designer. Refactor and finalize the "Education Consultancy For You" MERN web app into a fully operational, production-ready platform with zero placeholder data, real working interactive tools, backend-driven pagination, and active navigation tracking.

Technical Stack & Constraints:
- Frontend: React.js (Vite), Tailwind CSS, Lucide-React Icons, React Router DOM (v6), Axios.
- Backend: Node.js, Express.js.
- Database: MongoDB Atlas (Mongoose ODM).
- Authentication: JWT with bcryptjs.
- Strict Constraints: No paid APIs. Use custom algorithms and real pre-seeded datasets.

---

### 1. Interactive Navbar & Navigation UX (`Navbar.jsx` & `HeaderTopBar.jsx`)
- Active State Highlighting: Highlight the active navigation route using React Router DOM (`useLocation`).
- Real Live Search Modal: Connect search input to `GET /api/colleges?search=query`. Show live dropdown results with college names, locations, and stream tags that navigate directly to `/colleges/:id`.
- Dynamic Notification Count: Fetch unread count from `GET /api/notices` and display it as an active badge on the notification bell (`/notices`).
- Footer & Header External Links: Include functional external links to official regulatory portals (MCC, NMC, NTA, JoSAA, IIM CAT, CLAT, Indian Government Visa portals) with `target="_blank" rel="noopener noreferrer"`.

---

### 2. Fully Functional Interactive Tools (`/client/src/components/tools`)
Replace mock calculators with real working logic:
- `RankPredictor.jsx`:
  * Inputs: Exam selection (NEET UG, JEE Main, CAT, CLAT), Category (General/OBC/SC/ST), Score/Rank.
  * Logic: Filter college cutoff ranges stored in MongoDB and return "High Confidence", "Moderate Chance", or "Dream College" shortlist with an instant "Book Seat Counseling" CTA.
- `CollegeFinder.jsx`:
  * Inputs: Preferred Stream, Location (Indian State or Country), Maximum Annual Budget (INR/USD), Institution Type (Govt/Private).
  * Logic: Execute backend query to fetch matching colleges and display them in a paginated grid.
- `BudgetCalculator.jsx`:
  * Inputs: Selected College/Country, Duration (Years), Tuition Fee, Hostel/Mess, Insurance, Visa & Flight costs.
  * Logic: Output itemized total expense breakdown (Yearly vs Full Course) in INR and foreign currency equivalent.

---

### 3. Backend-Driven Pagination & Real Data Architecture (`/server`)
Update API endpoints and database logic to handle paginated queries and detailed records:
- `GET /api/colleges`: Support `page`, `limit` (default 6 or 9 per page), `stream`, `state`, `country`, `minBudget`, `maxBudget`, and `search`. Return `{ colleges, totalPages, currentPage, totalColleges }`.
- `GET /api/notices`: Support pagination and category filters (`Exams`, `Admissions`, `Visas`, `General`).
- `GET /api/reviews/approved`: Support paginated student testimonials with star rating metrics.
- `POST /api/bookings`: Validate student details, assign status (`New`), and persist lead directly into MongoDB.

---

### 4. Detailed Single College View (`/colleges/:id`)
- Build `/client/src/pages/CollegeDetail.jsx`:
  * Displays campus info, course list, fee breakup, recognition tags (NMC, WHO, AICTE, NAAC), location map link, and direct inquiry popup form.