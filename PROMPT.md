Role & Task:
Act as a Principal Full-Stack MERN Developer. Refine top navigation dropdown structure, add a visitor review submission form directly below the review carousel, and expand the admin college manager with a preference/featured flag to control top recognized pathway colleges dynamically.

---

### Key Requirements & Technical Fixes

1. Navigation Consolidation (`Navbar.jsx`):
   - Merge "Exam Hub", "College Finder", and "Tools" into a single dropdown menu labeled "Student Tools" (or "Guidance & Tools").
   - Dropdown options should cleanly navigate to:
     * Exam Hub (`/exams`)
     * College Finder (`/tools?tab=finder`)
     * Rank Predictor & Calculators (`/tools`)

2. Interactive Student Review Submission (`Home.jsx` / `Reviews.jsx`):
   - Add a visible "Share Your Experience" / "Submit Review" button right below the student review testimonial card section.
   - Clicking this button opens a modal form allowing visitors to enter:
     * Full Name
     * Course / College / Stream
     * Rating (1–5 Stars)
     * Testimonial / Review Text
   - Submit handler posts to `POST /api/reviews` and marks status as pending for admin approval.

3. Admin College Curation & Top Recognized Colleges (`CollegeManager.jsx`, Backend Schema, Home/Abroad Feed):
   - Database Schema Expansion: Add a `isFeatured` (boolean) or `preferenceTier` (dropdown string: `Standard`, `Top Recognized Pathway`, `Featured`) field to the College model (`/server/models/College.js`).
   - Admin Form Dropdown: In the Admin College Manager form (`AdminDashboard.jsx`), add a dropdown field labeled "College Category / Placement Preference" with options like `Standard Listing`, `Top Recognized Pathway`, or `Featured Home`.
   - Dynamic Component Query: Update the home and abroad pages to filter top-recognized pathway cards directly from the database using this setting (`isFeatured: true` or `preferenceTier: "Top Recognized Pathway"`).