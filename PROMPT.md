Role & Task:
Act as a Principal Full-Stack MERN Developer. Refine navigation UI, complete dynamic database rendering, expand Admin CRUD forms, build full Notice pages and pagination, and clean up unnecessary topbar elements for "Education Consultancy For You".

---

### Key Requirements & Fixes

1. Notice Module Upgrades (`Notices.jsx` & `NoticeDetail.jsx`):
   - Dynamic Full Notice Page: Ensure `/notices/:id` fetches and renders full content dynamically instead of showing "Notice details are coming next."
   - Notice Pagination: Implement client/server pagination on `/notices` (e.g., 6–9 notices per page) with Previous/Next controls.

2. Navigation & Top Bar Cleanup (`Navbar.jsx` & `HeaderTopBar.jsx`):
   - Remove Redundant Navbar Dropdowns: Remove dropdown menus from "Study in India" and "Study Abroad" since page-level filters handle selection. Convert them into direct clean links (`/colleges` and `/abroad`).
   - Top Bar Optimization: Remove "NMC portal" link from the top bar. Replace it with a useful quick link like "Latest Notices" or "Direct Call".

3. Dynamic Study Abroad Streams (`Abroad.jsx`):
   - All Stream Support: Remove hardcoded Medical-only restriction in `Abroad.jsx`. Fetch and display all streams (Engineering, Management, Law, Medical, etc.) from the backend database according to admin-entered data.

4. Reviews Page Enhancement (`Reviews.jsx`):
   - Review Submission Control: Add a prominent "Write a Review" / "Submit Review" button on `/reviews` that opens a modal with a form (Name, Course/Stream, Rating, Review Body) to send a `POST /api/reviews` request.

5. Footer Information Pages (`Footer.jsx` & Policy Pages):
   - Mandatory Legal & Info Links: Under the Footer structure, add direct routes and dedicated pages for:
     * About Us (`/about`)
     * Privacy Policy (`/privacy-policy`)
     * Terms of Service (`/terms`)
     * Contact Us (`/contact`)

6. Admin Lead Manager Controls (`AdminDashboard.jsx` / `LeadManager.jsx`):
   - Delete Lead Capability: Add a "Delete" button (`DELETE /api/leads/:id`) for each lead row.
   - Excel Export Functionality: Add an "Export to Excel / CSV" button to download lead table data formatted as `.csv`.

7. Admin College Manager Field Expansion (`CollegeManager.jsx` & Backend Model):
   - Schema & Form Parity: Expand the "Add / Edit College" form fields in `AdminDashboard.jsx` to match all visual cards on `CollegeDetail.jsx`:
     * Tuition Fee & Hostel / Mess Fee
     * Duration (e.g., "5.5 years", "4 years")
     * Recognitions & Accreditation tags (e.g., NMC, NAAC A++, WDOMS)
     * Cutoff Exam & Stored Cutoff Range (e.g., "NEET UG", "650-590")
     * Medium of Instruction (e.g., "English")
     * Total Seats available (e.g., "250 MBBS seats")
     * Official Admission Portal URL