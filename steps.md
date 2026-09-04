Phase 1: Initial Workspace Setup
Create Project Folder

Open your terminal or command prompt.

Run:

Bash
mkdir education-consultancy
cd education-consultancy
Open Project in VS Code

Run code . or open VS Code manually and select the education-consultancy folder.

Save the Master Blueprint

Create a new file in the root directory named PROMPT.md.

Copy the updated master prompt from our previous response and paste it into PROMPT.md.

Save the file (Ctrl + S or Cmd + S).

Phase 2: Building Backend (Step-by-Step Prompts)
Open your AI Agent panel in VS Code (Copilot Chat, Cline, Roo Code, or Cursor) and run these prompts sequentially:

Prompt 1 (Server Setup & Database Models):

"Read @PROMPT.md. First, set up the backend structure in a /server folder. Initialize package.json, install express, mongoose, dotenv, cors, jsonwebtoken, and bcryptjs. Build the Express server.js file, MongoDB Atlas connection, and Mongoose schemas for Lead, College, Review, Notice, and Admin."

Prompt 2 (Backend Routes & JWT Authentication):

"Read @PROMPT.md. Now build all REST API routes inside /server/routes for auth.js, bookings.js, colleges.js, reviews.js, and notices.js. Include JWT authentication middleware for admin routes."

Phase 3: Building Frontend (Step-by-Step Prompts)
Prompt 3 (React + Tailwind Setup):

"Read @PROMPT.md. Create a modern React (Vite) app in a /client folder. Install react-router-dom, lucide-react, and set up Tailwind CSS with custom theme colors (Deep Navy Blue, Teal/Cyan, Light Slate Gray)."

Prompt 4 (Navigation, Layout, & Floating CTAs):

"Read @PROMPT.md. Create the main layout components in /client/src/components: Navbar (with logo, multi-level dropdowns, search bar, notification bell with unread badge), Header Top Bar (Hotline, WhatsApp link), Footer, and Floating WhatsApp/Call CTAs."

Prompt 5 (Home Page & Interactive Quick Tools):

"Read @PROMPT.md. Build the complete Home Page (/client/src/pages/Home.jsx) containing the Hero Section, Key Stats, Quick Lead Capture Form, Top Recognized Universities Grid, Approved Reviews Carousel, and Interactive Quick Tools (NEET Rank Predictor & College Finder)."

Prompt 6 (India, Abroad, Exam & Review Pages):

"Read @PROMPT.md. Build the student pages: Study in India (/india), Study Abroad (/abroad), Exam & Counselling Hub (/exams), Multi-Step Consultation Booking (/book), and Public Review Submission Page (/reviews)."

Prompt 7 (Admin Dashboard & Review Moderation):

"Read @PROMPT.md. Build the Admin Portal: Login Page (/admin/login), Secured Admin Dashboard (/admin/dashboard), Lead Manager, Review Moderation System (Approve/Reject), and Notice/Short Blog Publisher."

Phase 4: Local Testing & Deployment
Start Backend & Frontend

Backend:

Bash
cd server
npm run start
Frontend:

Bash
cd client
npm run dev
Free Deployment Options

Backend & Database: Deploy Node.js server on Render (Free Tier) and database on MongoDB Atlas (Free M0 Cluster).

Frontend: Deploy React app on Vercel or Netlify (Free Tiers).