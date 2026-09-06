import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { Abroad, Booking, Exams, India, Reviews } from "./pages";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import AdminProtectedRoute from "./pages/AdminProtectedRoute";
import Tools from "./pages/Tools";
import Colleges from "./pages/Colleges";
import Notices from "./pages/Notices";
import CollegeDetail from "./pages/CollegeDetail";
import Layout from "./components/Layout";

function Placeholder({ title }) {
  return (
    <main className="grid min-h-screen place-items-center bg-slate p-6">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-dark">
          Education Consultancy For You
        </p>
        <h1 className="mt-3 font-display text-5xl font-bold text-navy">
          {title}
        </h1>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-navy px-5 py-3 font-bold text-white"
        >
          Back home
        </Link>
      </div>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/india"
        element={
          <Layout>
            <India />
          </Layout>
        }
      />
      <Route
        path="/abroad"
        element={
          <Layout>
            <Abroad />
          </Layout>
        }
      />
      <Route
        path="/exams"
        element={
          <Layout>
            <Exams />
          </Layout>
        }
      />
      <Route
        path="/tools"
        element={
          <Layout>
            <Tools />
          </Layout>
        }
      />
      <Route
        path="/colleges"
        element={
          <Layout>
            <Colleges />
          </Layout>
        }
      />
      <Route
        path="/colleges/:id"
        element={
          <Layout>
            <CollegeDetail />
          </Layout>
        }
      />
      <Route
        path="/notices"
        element={
          <Layout>
            <Notices />
          </Layout>
        }
      />
      <Route
        path="/notices/:id"
        element={
          <Layout>
            <Placeholder title="Notice details are coming next." />
          </Layout>
        }
      />
      <Route
        path="/book"
        element={
          <Layout>
            <Booking />
          </Layout>
        }
      />
      <Route
        path="/reviews"
        element={
          <Layout>
            <Reviews />
          </Layout>
        }
      />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="*"
        element={
          <Layout>
            <Placeholder title="Your pathway is taking shape." />
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
