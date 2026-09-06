Role & Task:
Act as a Principal Full-Stack MERN Developer. Fix all UI bugs, missing frontend controls, navigation routing errors, form field mismatches, and complete full Admin CRUD management across the "Education Consultancy For You" application.

---

### Core Bug Fixes & Feature Enhancements

1. Footer & Navigation Fixes (`Navbar.jsx` & `Footer.jsx`):
   - Admin Links: Add "Admin Login" links in `Footer.jsx` (under a dedicated "Internal / Portal" column) and in `HeaderTopBar.jsx`.
   - Navbar Active Tab Highlight: Fix `Navbar.jsx` highlighting logic so ONLY the current route is active (compare `location.pathname` precisely instead of triggering active styling on all links).

2. Admin Workspace Enhancements (`AdminDashboard.jsx`, `/server/routes/`):
   - Admin Registration: Add a toggle on `/admin/login` or build a `/admin/register` page guarded by a Secret Admin Passcode (e.g., `ADMIN_SECRET_KEY`).
   - Notice CRUD Operations: In `Notice publisher`, add Edit and Delete buttons for each item in the "PUBLISHED FEED" sidebar (`PUT /api/notices/:id` & `DELETE /api/notices/:id`).
   - College CRUD Operations: Add a complete "College Manager" tab in the Admin Dashboard with forms to create, update, and delete colleges (`POST`, `PUT`, `DELETE /api/colleges`).
   - College Direct Inquiry Mapping: When a student fills out a consultation form from a specific college detail page (`/colleges/:id`), capture the `collegeName` and `collegeId` in the lead submission and render it in the Admin Lead Manager table.

3. Student Notices Experience (`Notices.jsx` & `NoticeDetail.jsx`):
   - User Notice Viewing: Ensure clicking any notice card opens a full notice detail view modal or navigates to `/notices/:id` displaying full article body text, tags, and a direct inquiry CTA.

4. Search & Filter Normalization (`Colleges.jsx` & Backend Queries):
   - Flexible Search Filters: Modify the frontend and Express backend regex query so users don't need exact capitalizations or full string matches for Country, State, or Budget filters (e.g., matching "India" when searching "ind", handling flexible budget inputs without breaking results).

5. Expanded Streams & Admin-Managed Abroad Destinations (`Exams.jsx` & `Abroad.jsx`):
   - Multi-Stream Expansion: Ensure Exam Hub and Abroad pages support all streams (Medical, Engineering, Management, Law, Arts & Science, Abroad Exams) with dedicated tabs.
   - Admin-Managed Destinations: Enable admins to dynamically add new study abroad countries via the College/Destination CRUD manager.

6. Reviews, Share Buttons & Form Consistency (`Reviews.jsx`, `Home.jsx`, `Booking.jsx`):
   - Review Form Navigation: Add a visible "Write a Review" / "Share Experience" button on `/reviews` that smoothly scrolls or opens the review form modal. Fix the share button using standard Web Share API (`navigator.share`) or clipboard fallback.
   - Email Input Standardization: Add an optional/required `Email` input field to ALL booking forms (`Home.jsx`, `Booking.jsx`, Modal, and College Detail page) so leads captured on the backend always include the email field expected in the Admin Lead Manager table.

7. Tools Navigation & Landing Page Fixes (`Home.jsx` & `Tools.jsx`):
   - Tool Cards Navigation: Make tool cards on `Home.jsx` ("NEET rank predictor", "College finder", "Fee calculator") directly navigate to `/tools` with the relevant tab auto-selected.
   - Clickable College Cards in Tools: Make college cards returned inside the College Finder tool directly clickable, navigating to their respective `/colleges/:id` page.