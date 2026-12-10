import {
  BellPlus,
  Check,
  CheckCircle2,
  ClipboardList,
  Download,
  Edit3,
  FileText,
  LogOut,
  MessageSquareQuote,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const emptyNotice = {
  title: "",
  summary: "",
  content: "",
  targetExam: "",
  targetCollege: "",
  tags: "",
};
const emptyCollege = {
  name: "",
  country: "",
  state: "",
  city: "",
  course: "",
  stream: "",
  preferenceTier: "Standard",
  courseDurationYears: 1,
  collegeType: "Private",
  tuitionFee: "",
  hostelFee: "",
  totalPackageCost: "",
  accreditationTags: "",
  cutoffExam: "",
  cutoffScore: "",
  mediumOfInstruction: "",
  seatMatrix: "",
  description: "",
  imageUrl: "",
  officialWebsiteUrl: "",
  officialPortalUrl: "",
};

async function apiRequest(path, token, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });
  if (response.status === 401) throw new Error("Session expired");
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || "Request failed");
  }
  return response.status === 204 ? null : response.json();
}

function AdminDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");
  const admin = JSON.parse(localStorage.getItem("adminUser") || "{}");
  const [activeTab, setActiveTab] = useState("overview");
  const [leads, setLeads] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [notices, setNotices] = useState([]);
  const [notice, setNotice] = useState(emptyNotice);
  const [editingNoticeId, setEditingNoticeId] = useState(null);
  const [colleges, setColleges] = useState([]);
  const [college, setCollege] = useState(emptyCollege);
  const [editingCollegeId, setEditingCollegeId] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const signOut = useCallback(() => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin/login", { replace: true });
  }, [navigate]);
  useEffect(() => {
    Promise.all([
      apiRequest("/bookings", token),
      apiRequest("/reviews/all", token),
      apiRequest("/admin/manage/notices", token),
      apiRequest("/admin/manage/colleges", token),
    ])
      .then(([leadData, reviewData, noticeData, collegeData]) => {
        setLeads(leadData);
        setReviews(reviewData);
        setNotices(noticeData.notices || []);
        setColleges(collegeData.colleges || []);
      })
      .catch((error) => {
        if (error.message === "Session expired") signOut();
        else setStatus(error.message);
      })
      .finally(() => setLoading(false));
  }, [signOut, token]);
  async function updateLead(id, updates) {
    try {
      const updated = await apiRequest(`/bookings/${id}`, token, {
        method: "PATCH",
        body: JSON.stringify(updates),
      });
      setLeads(leads.map((lead) => (lead._id === id ? updated : lead)));
    } catch (error) {
      setStatus(error.message);
    }
  }
  async function deleteLead(id) {
    try {
      await apiRequest(`/bookings/${id}`, token, { method: "DELETE" });
      setLeads(leads.filter((lead) => lead._id !== id));
      setStatus("Lead deleted.");
    } catch (error) {
      setStatus(error.message);
    }
  }
  function exportLeads() {
    const headers = ["Name", "Email", "Phone", "State", "College", "Course", "Budget", "Status"];
    const rows = leads.map((lead) => [lead.name, lead.email, lead.phone, lead.state, lead.collegeName, lead.courseInterest, lead.budgetRange, lead.status]);
    const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value || "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "aec4u-leads.csv";
    link.click();
    URL.revokeObjectURL(url);
  }
  async function moderateReview(id, isApproved) {
    try {
      const updated = await apiRequest(`/reviews/${id}/approve`, token, {
        method: "PATCH",
        body: JSON.stringify({ isApproved }),
      });
      setReviews(
        reviews.map((review) => (review._id === id ? updated : review)),
      );
    } catch (error) {
      setStatus(error.message);
    }
  }
  async function deleteReview(id) {
    try {
      await apiRequest(`/reviews/${id}`, token, { method: "DELETE" });
      setReviews(reviews.filter((review) => review._id !== id));
    } catch (error) {
      setStatus(error.message);
    }
  }
  async function saveNotice(event) {
    event.preventDefault();
    try {
      const payload = {
        ...notice,
        tags: notice.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      };
      const saved = await apiRequest(
        editingNoticeId ? `/notices/${editingNoticeId}` : "/notices",
        token,
        {
          method: editingNoticeId ? "PUT" : "POST",
          body: JSON.stringify(payload),
        },
      );
      setNotices(
        editingNoticeId
          ? notices.map((item) => (item._id === editingNoticeId ? saved : item))
          : [saved, ...notices],
      );
      setNotice(emptyNotice);
      setEditingNoticeId(null);
      setStatus(
        editingNoticeId
          ? "Notice updated successfully."
          : "Notice published successfully.",
      );
      setActiveTab("notices");
    } catch (error) {
      setStatus(error.message);
    }
  }
  async function deleteNotice(id) {
    try {
      await apiRequest(`/notices/${id}`, token, { method: "DELETE" });
      setNotices(notices.filter((item) => item._id !== id));
      setStatus("Notice deleted.");
    } catch (error) {
      setStatus(error.message);
    }
  }
  async function saveCollege(event) {
    event.preventDefault();
    try {
      const payload = {
        ...college,
        courseDurationYears: Number(college.courseDurationYears),
        tuitionFee: college.tuitionFee === "" ? undefined : Number(college.tuitionFee),
        hostelFee: college.hostelFee === "" ? undefined : Number(college.hostelFee),
        totalPackageCost:
          college.totalPackageCost === ""
            ? undefined
            : Number(college.totalPackageCost),
        accreditationTags: college.accreditationTags.split(",").map((tag) => tag.trim()).filter(Boolean),
      };
      const saved = await apiRequest(
        editingCollegeId ? `/colleges/${editingCollegeId}` : "/colleges",
        token,
        {
          method: editingCollegeId ? "PUT" : "POST",
          body: JSON.stringify(payload),
        },
      );
      setColleges(
        editingCollegeId
          ? colleges.map((item) =>
              item._id === editingCollegeId ? saved : item,
            )
          : [saved, ...colleges],
      );
      setCollege(emptyCollege);
      setEditingCollegeId(null);
      setStatus(
        editingCollegeId
          ? "College updated successfully."
          : "College added successfully.",
      );
      setActiveTab("colleges");
    } catch (error) {
      setStatus(error.message);
    }
  }
  async function deleteCollege(id) {
    try {
      await apiRequest(`/colleges/${id}`, token, { method: "DELETE" });
      setColleges(colleges.filter((item) => item._id !== id));
      setStatus("College deleted.");
    } catch (error) {
      setStatus(error.message);
    }
  }
  if (!token) return <Navigate to="/admin/login" replace />;
  const pendingReviews = reviews.filter((review) => !review.isApproved).length;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const tabs = [
    { id: "overview", label: "Overview", icon: ClipboardList },
    { id: "leads", label: "Lead manager", icon: Users },
    { id: "reviews", label: "Review moderation", icon: MessageSquareQuote },
    { id: "notices", label: "Notice publisher", icon: FileText },
    { id: "colleges", label: "College manager", icon: Edit3 },
  ];
  return (
    <main className="min-h-screen bg-slate text-navy">
      <header className="border-b border-navy/10 bg-white px-6 py-5 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
              Admin workspace
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold">
              Good to see you, {admin.name || "Admin"}
            </h1>
          </div>
          <button
            className="flex items-center gap-2 rounded-full border border-navy/10 px-4 py-2 text-sm font-bold text-navy/60 hover:border-teal hover:text-teal-dark"
            type="button"
            onClick={signOut}
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[220px_1fr] lg:px-10">
        <aside className="h-fit rounded-3xl bg-navy p-3 text-white">
          <div className="mb-4 flex items-center gap-2 px-3 py-3 text-sm font-bold">
            <ShieldCheck className="text-teal" size={19} /> Operations
          </div>
          <nav className="grid gap-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold ${activeTab === id ? "bg-teal text-navy" : "text-white/60 hover:bg-white/10 hover:text-white"}`}
                type="button"
                onClick={() => {
                  setActiveTab(id);
                  setStatus("");
                }}
                key={id}
              >
                <Icon size={17} /> {label}
              </button>
            ))}
          </nav>
        </aside>
        <section className="min-w-0">
          {status && (
            <div
              className="mb-5 rounded-2xl border border-teal/30 bg-teal/10 px-4 py-3 text-sm font-semibold text-teal-dark"
              role="status"
            >
              {status}
            </div>
          )}
          {loading ? (
            <div className="rounded-3xl bg-white p-10 text-center text-sm text-navy/50">
              Loading workspace data...
            </div>
          ) : (
            <>
              {activeTab === "overview" && (
                <Overview
                  leads={leads}
                  reviews={reviews}
                  notices={notices}
                  pendingReviews={pendingReviews}
                  newLeads={newLeads}
                  setActiveTab={setActiveTab}
                />
              )}
              {activeTab === "leads" && (
                <LeadManager leads={leads} updateLead={updateLead} deleteLead={deleteLead} exportLeads={exportLeads} />
              )}
              {activeTab === "reviews" && (
                <ReviewManager
                  reviews={reviews}
                  moderateReview={moderateReview}
                  deleteReview={deleteReview}
                />
              )}
              {activeTab === "notices" && (
                <NoticePublisher
                  notice={notice}
                  setNotice={setNotice}
                  saveNotice={saveNotice}
                  setEditingNoticeId={setEditingNoticeId}
                  notices={notices}
                  deleteNotice={deleteNotice}
                />
              )}
              {activeTab === "colleges" && (
                <CollegeManager
                  college={college}
                  setCollege={setCollege}
                  saveCollege={saveCollege}
                  editingCollegeId={editingCollegeId}
                  setEditingCollegeId={setEditingCollegeId}
                  colleges={colleges}
                  deleteCollege={deleteCollege}
                />
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}

function Overview({ leads, notices, pendingReviews, newLeads, setActiveTab }) {
  const cards = [
    { label: "Total leads", value: leads.length, icon: Users, tab: "leads" },
    { label: "New inquiries", value: newLeads, icon: BellPlus, tab: "leads" },
    {
      label: "Pending reviews",
      value: pendingReviews,
      icon: MessageSquareQuote,
      tab: "reviews",
    },
    {
      label: "Published notices",
      value: notices.length,
      icon: FileText,
      tab: "notices",
    },
  ];
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm text-navy/50">
          A quick pulse on your student pipeline.
        </p>
        <h2 className="mt-1 font-display text-4xl font-bold">
          Today at a glance
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, tab }) => (
          <button
            className="rounded-3xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1"
            type="button"
            onClick={() => setActiveTab(tab)}
            key={label}
          >
            <span className="grid size-11 place-items-center rounded-2xl bg-teal/15 text-teal-dark">
              <Icon size={21} />
            </span>
            <p className="mt-6 text-sm font-semibold text-navy/50">{label}</p>
            <p className="mt-1 font-display text-4xl font-bold">{value}</p>
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-navy p-7 text-white">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-teal">
            Lead pipeline
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold">
            Keep the next call personal.
          </h3>
          <p className="mt-2 text-sm leading-6 text-white/55">
            Review new inquiries first, then keep status and notes current so
            the whole team sees the same story.
          </p>
          <button
            className="mt-6 text-sm font-bold text-teal"
            type="button"
            onClick={() => setActiveTab("leads")}
          >
            Open lead manager &rarr;
          </button>
        </div>
        <div className="rounded-3xl bg-white p-7 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
            Moderation queue
          </p>
          <h3 className="mt-3 font-display text-2xl font-bold">
            Student trust is curated here.
          </h3>
          <p className="mt-2 text-sm leading-6 text-navy/55">
            Approve useful, authentic reviews and keep public testimonials
            grounded in real journeys.
          </p>
          <button
            className="mt-6 text-sm font-bold text-teal-dark"
            type="button"
            onClick={() => setActiveTab("reviews")}
          >
            Review submissions &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}

function LeadManager({ leads, updateLead, deleteLead, exportLeads }) {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm text-navy/50">
          Follow up, qualify, and keep context close.
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="mt-1 font-display text-4xl font-bold">Lead manager</h2><button className="flex items-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white hover:bg-teal hover:text-navy" type="button" onClick={exportLeads}><Download size={16} /> Export CSV</button></div>
      </div>
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <div className="hidden grid-cols-[1.2fr_1fr_1fr_1fr] gap-4 border-b border-navy/10 px-6 py-4 text-xs font-bold uppercase tracking-wider text-navy/40 md:grid">
          <span>Lead details</span>
          <span>Interest</span>
          <span>Contact</span>
          <span>Status</span>
        </div>
        {leads.length ? (
          leads.map((lead) => (
            <div
              className="grid gap-4 border-b border-navy/10 px-6 py-5 last:border-0 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:items-center"
              key={lead._id}
            >
              <div>
                <p className="font-bold">{lead.name}</p>
                <p className="mt-1 text-xs text-navy/50">
                  {lead.state || "State not added"}
                </p>
                {lead.collegeName && (
                  <p className="mt-2 text-xs font-semibold text-teal-dark">
                    College: {lead.collegeName}
                  </p>
                )}
              </div>
              <p className="text-sm text-navy/65">
                {lead.courseInterest || "Not specified"}
                <span className="mt-1 block text-xs text-navy/40">
                  {lead.budgetRange || "Budget pending"}
                </span>
              </p>
              <p className="text-sm text-navy/65">
                {lead.phone}
                <span className="mt-1 block text-xs text-navy/40">
                  {lead.email || "No email"}
                </span>
              </p>
              <select
                className="rounded-xl border border-navy/10 bg-slate px-3 py-2 text-sm font-semibold"
                value={lead.status}
                onChange={(event) =>
                  updateLead(lead._id, { status: event.target.value })
                }
              >
                <option>New</option>
                <option>Contacted</option>
                <option>In Progress</option>
                <option>Enrolled</option>
              </select>
              <button className="flex items-center gap-2 text-sm font-bold text-red-700 md:col-start-4" type="button" onClick={() => deleteLead(lead._id)}><Trash2 size={15} /> Delete</button>
            </div>
          ))
        ) : (
          <EmptyState text="No leads yet. New booking requests will appear here." />
        )}
      </div>
    </div>
  );
}

function ReviewManager({ reviews, moderateReview, deleteReview }) {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm text-navy/50">
          Approve, reject, or remove public testimonials.
        </p>
        <h2 className="mt-1 font-display text-4xl font-bold">
          Review moderation
        </h2>
      </div>
      <div className="grid gap-4">
        {reviews.length ? (
          reviews.map((review) => (
            <article
              className="rounded-3xl bg-white p-6 shadow-sm"
              key={review._id}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-display text-xl font-bold">
                    {review.name}
                  </p>
                  <p className="mt-1 text-sm text-navy/50">
                    {review.course} · {review.university}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${review.isApproved ? "bg-teal/15 text-teal-dark" : "bg-amber-100 text-amber-800"}`}
                >
                  {review.isApproved ? "Approved" : "Pending"}
                </span>
              </div>
              <p className="mt-5 leading-7 text-navy/70">{review.content}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  className="flex items-center gap-2 rounded-xl bg-teal px-4 py-2 text-sm font-bold text-navy"
                  type="button"
                  onClick={() => moderateReview(review._id, !review.isApproved)}
                >
                  {review.isApproved ? <X size={15} /> : <Check size={15} />}
                  {review.isApproved ? "Reject" : "Approve"}
                </button>
                <button
                  className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-sm font-bold text-red-700"
                  type="button"
                  onClick={() => deleteReview(review._id)}
                >
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-3xl bg-white p-10 text-center text-sm text-navy/50">
            No submitted reviews yet.
          </div>
        )}
      </div>
    </div>
  );
}

function NoticePublisher({
  notice,
  setNotice,
  saveNotice,
  setEditingNoticeId,
  notices,
  deleteNotice,
}) {
  const update = (event) =>
    setNotice({ ...notice, [event.target.name]: event.target.value });
  const edit = (item) => {
    setNotice({ ...item, tags: (item.tags || []).join(", ") });
    setEditingNoticeId(item._id);
  };
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm text-navy/50">
          Share exam alerts, admissions news, and helpful guidance.
        </p>
        <h2 className="mt-1 font-display text-4xl font-bold">
          Notice publisher
        </h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <form
          className="rounded-3xl bg-white p-7 shadow-sm"
          onSubmit={saveNotice}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-teal/15 text-teal-dark">
              <Plus size={19} />
            </span>
            <p className="font-display text-xl font-bold">
              {notice._id ? "Edit notice" : "Create a notice"}
            </p>
          </div>
          <div className="grid gap-3">
            <input
              className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
              name="title"
              value={notice.title}
              onChange={update}
              required
              placeholder="Notice title"
            />
            <input
              className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
              name="summary"
              value={notice.summary}
              onChange={update}
              placeholder="Short summary"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="targetExam"
                value={notice.targetExam}
                onChange={update}
                placeholder="Target exam"
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="targetCollege"
                value={notice.targetCollege}
                onChange={update}
                placeholder="Target college"
              />
            </div>
            <textarea
              className="min-h-44 rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
              name="content"
              value={notice.content}
              onChange={update}
              required
              placeholder="Write the full notice or article..."
            />
            <input
              className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
              name="tags"
              value={notice.tags}
              onChange={update}
              placeholder="Tags, separated by commas"
            />
          </div>
          <button
            className="mt-5 flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-teal hover:text-navy"
            type="submit"
          >
            <Send size={16} /> {notice._id ? "Save changes" : "Publish notice"}
          </button>
        </form>
        <div className="rounded-3xl bg-navy p-7 text-white">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-teal">
            <FileText size={15} /> Published feed
          </p>
          <div className="mt-6 grid gap-4">
            {notices.slice(0, 5).map((item) => (
              <div
                className="border-b border-white/10 pb-4 last:border-0"
                key={item._id}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold">{item.title}</p>
                    <p className="mt-1 text-xs text-white/50">
                      {item.targetExam ||
                        item.targetCollege ||
                        "General update"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="text-teal"
                      type="button"
                      onClick={() => edit(item)}
                      aria-label={`Edit ${item.title}`}
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      className="text-red-300"
                      type="button"
                      onClick={() => deleteNotice(item._id)}
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {!notices.length && (
              <p className="text-sm text-white/55">
                Published notices will appear here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CollegeManager({
  college,
  setCollege,
  saveCollege,
  editingCollegeId,
  setEditingCollegeId,
  colleges,
  deleteCollege,
}) {
  const update = (event) =>
    setCollege({ ...college, [event.target.name]: event.target.value });
  const edit = (item) => {
    setCollege({ ...emptyCollege, ...item, accreditationTags: (item.accreditationTags || []).join(", ") });
    setEditingCollegeId(item._id);
  };
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm text-navy/50">
          Keep the college directory current for students and advisors.
        </p>
        <h2 className="mt-1 font-display text-4xl font-bold">
          College manager
        </h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <form
          className="rounded-3xl bg-white p-7 shadow-sm"
          onSubmit={saveCollege}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-teal/15 text-teal-dark">
              <Plus size={19} />
            </span>
            <p className="font-display text-xl font-bold">
              {editingCollegeId ? "Edit college" : "Add a college"}
            </p>
          </div>
          <div className="grid gap-3">
            {[
              ["name", "College name"],
              ["country", "Country"],
              ["state", "State"],
              ["city", "City"],
              ["course", "Course"],
              ["stream", "Stream"],
            ].map(([name, placeholder]) => (
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                key={name}
                name={name}
                value={college[name]}
                onChange={update}
                required={["name", "country", "course", "stream"].includes(
                  name,
                )}
                placeholder={placeholder}
              />
            ))}
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                type="number"
                min="1"
                max="12"
                name="courseDurationYears"
                value={college.courseDurationYears}
                onChange={update}
                required
                placeholder="Duration in years"
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                type="number"
                min="0"
                name="totalPackageCost"
                value={college.totalPackageCost}
                onChange={update}
                placeholder="Total package cost"
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                type="number"
                min="0"
                name="tuitionFee"
                value={college.tuitionFee}
                onChange={update}
                placeholder="Tuition fee"
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                type="number"
                min="0"
                name="hostelFee"
                value={college.hostelFee}
                onChange={update}
                placeholder="Hostel / mess fee"
              />
            </div>
            <label className="grid gap-2 text-sm font-semibold">College Preference Tier<select className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal" name="preferenceTier" value={college.preferenceTier} onChange={update}><option>Standard</option><option>Top Recognized Pathway</option><option>Featured</option></select></label>
            <input className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal" name="accreditationTags" value={college.accreditationTags} onChange={update} placeholder="Recognitions, comma separated (NMC, NAAC A++, WDOMS)" />
            <div className="grid gap-3 sm:grid-cols-2"><input className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal" name="cutoffExam" value={college.cutoffExam} onChange={update} placeholder="Cutoff exam (e.g. NEET UG)" /><input className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal" name="cutoffScore" value={college.cutoffScore} onChange={update} placeholder="Stored cutoff range (e.g. 650-590)" /></div>
            <div className="grid gap-3 sm:grid-cols-2"><input className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal" name="mediumOfInstruction" value={college.mediumOfInstruction} onChange={update} placeholder="Medium of instruction" /><input className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal" name="seatMatrix" value={college.seatMatrix} onChange={update} placeholder="Total seats available" /></div>
            <input className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal" name="officialPortalUrl" value={college.officialPortalUrl} onChange={update} placeholder="Official admission portal URL" type="url" />
            <textarea
              className="min-h-28 rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
              name="description"
              value={college.description}
              onChange={update}
              placeholder="Description"
            />
          </div>
          <div className="mt-5 flex gap-3">
            <button
              className="flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-teal hover:text-navy"
              type="submit"
            >
              <Send size={16} />{" "}
              {editingCollegeId ? "Save changes" : "Add college"}
            </button>
            {editingCollegeId && (
              <button
                className="rounded-xl border border-navy/10 px-5 py-3 text-sm font-bold"
                type="button"
                onClick={() => {
                  setCollege(emptyCollege);
                  setEditingCollegeId(null);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        <div className="rounded-3xl bg-white p-7 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
            College directory
          </p>
          <div className="mt-6 grid gap-3">
            {colleges.map((item) => (
              <div
                className="flex items-center justify-between gap-3 border-b border-navy/10 pb-3 last:border-0"
                key={item._id}
              >
                <div>
                  <p className="font-bold">{item.name}</p>
                  <p className="text-xs text-navy/50">
                    {item.country} · {item.course}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    className="text-teal-dark"
                    type="button"
                    onClick={() => edit(item)}
                    aria-label={`Edit ${item.name}`}
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    className="text-red-700"
                    type="button"
                    onClick={() => deleteCollege(item._id)}
                    aria-label={`Delete ${item.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            {!colleges.length && (
              <p className="text-sm text-navy/50">No colleges added yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="px-6 py-12 text-center text-sm text-navy/50">
      <CheckCircle2 className="mx-auto mb-3 text-teal" size={25} />
      {text}
    </div>
  );
}

export default AdminDashboard;
