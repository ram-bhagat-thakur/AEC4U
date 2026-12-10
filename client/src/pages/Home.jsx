import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  ChevronRight,
  CircleDollarSign,
  GraduationCap,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const universities = [
  {
    name: "Kazan Federal University",
    country: "Russia",
    course: "General Medicine",
    fee: "Rs 28L total",
    rank: "#1,062",
    intake: "September",
    tone: "bg-[#dcefeb]",
  },
  {
    name: "Tbilisi State Medical University",
    country: "Georgia",
    course: "Medicine (MD)",
    fee: "Rs 32L total",
    rank: "#1,576",
    intake: "October",
    tone: "bg-[#e1eafa]",
  },
  {
    name: "Astana Medical University",
    country: "Kazakhstan",
    course: "MBBS",
    fee: "Rs 22L total",
    rank: "#2,104",
    intake: "September",
    tone: "bg-[#f5e8d7]",
  },
];

const reviews = [
  {
    quote:
      "From NEET counselling to my visa file, every next step was explained in plain language. That made the decision feel possible.",
    name: "Rohan Mehta",
    detail: "MBBS, Kazan Federal University",
    initials: "RM",
  },
  {
    quote:
      "I was looking at the wrong colleges for my budget. The shortlist and honest fee breakdown saved my family months of stress.",
    name: "Sana Khan",
    detail: "MBBS, Astana Medical University",
    initials: "SK",
  },
];

const toolCards = [
  {
    title: "NEET rank predictor",
    tool: "rank",
    description: "Turn your score into a sensible college shortlist.",
    icon: BarChart3,
  },
  {
    title: "College finder",
    tool: "finder",
    description: "Filter recognized universities by budget and course.",
    icon: GraduationCap,
  },
  {
    title: "Fee calculator",
    tool: "budget",
    description: "See tuition, hostel, and living costs together.",
    icon: CircleDollarSign,
  },
];
const initialReviewForm = {
  name: "",
  university: "",
  course: "",
  rating: 5,
  content: "",
};

function Home() {
  const [lead, setLead] = useState({
    name: "",
    phone: "",
    email: "",
    courseInterest: "MBBS Abroad",
    state: "",
  });
  const [leadStatus, setLeadStatus] = useState("");
  const [score, setScore] = useState("");
  const [prediction, setPrediction] = useState("");
  const [finder, setFinder] = useState({
    course: "All courses",
    budget: "Any budget",
    country: "All destinations",
  });
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState(initialReviewForm);
  const [reviewStatus, setReviewStatus] = useState("");
  const [featuredColleges, setFeaturedColleges] = useState([]);

  useEffect(() => {
    fetch(
      `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/colleges?preferenceTier=${encodeURIComponent("Top Recognized Pathway")}&page=1&limit=3`,
    )
      .then((response) =>
        response.ok
          ? response.json()
          : Promise.reject(new Error("Unable to load featured colleges")),
      )
      .then((data) => setFeaturedColleges(data.colleges || []))
      .catch(() => setFeaturedColleges([]));
  }, []);

  const filteredUniversities = universities.filter((university) => {
    const courseMatch =
      finder.course === "All courses" ||
      university.course.includes(finder.course);
    const countryMatch =
      finder.country === "All destinations" ||
      university.country === finder.country;
    const budgetMatch =
      finder.budget === "Any budget" ||
      (finder.budget === "Under Rs 25L" && university.fee.includes("22L")) ||
      (finder.budget === "Under Rs 30L" && !university.fee.includes("32L"));
    return courseMatch && countryMatch && budgetMatch;
  });

  function updateLead(event) {
    setLead({ ...lead, [event.target.name]: event.target.value });
  }

  async function submitLead(event) {
    event.preventDefault();
    setLeadStatus("Sending your details...");
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/bookings`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lead),
        },
      );
      if (!response.ok) throw new Error("Request failed");
      setLeadStatus("Thanks. An advisor will call you shortly.");
      setLead({
        name: "",
        phone: "",
        email: "",
        courseInterest: "MBBS Abroad",
        state: "",
      });
    } catch {
      setLeadStatus(
        "We could not connect right now. Please call +91 98765 43210.",
      );
    }
  }

  function updateReview(event) {
    setReviewForm({ ...reviewForm, [event.target.name]: event.target.value });
  }

  async function submitReview(event) {
    event.preventDefault();
    setReviewStatus("Submitting your review...");
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...reviewForm,
            rating: Number(reviewForm.rating),
          }),
        },
      );
      if (!response.ok) throw new Error("Request failed");
      setReviewStatus("Thanks. Your review is pending admin approval.");
      setReviewForm(initialReviewForm);
    } catch {
      setReviewStatus(
        "We could not submit your review right now. Please try again.",
      );
    }
  }

  function predictRank(event) {
    event.preventDefault();
    const numericScore = Number(score);
    if (!numericScore || numericScore < 1 || numericScore > 720) {
      setPrediction("Enter a NEET score between 1 and 720.");
    } else if (numericScore >= 620) {
      setPrediction(
        "Strong range for government options. Let us compare your state quota and counselling paths.",
      );
    } else if (numericScore >= 450) {
      setPrediction(
        "A broad range of private India and recognized abroad options may fit your score.",
      );
    } else {
      setPrediction(
        "Recognized international pathways could widen your options. We can build a budget-first shortlist.",
      );
    }
  }

  const review = reviews[reviewIndex];

  return (
    <main className="overflow-hidden bg-slate text-navy">
      <section className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-24 lg:pt-20">
        <div className="relative z-10 self-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
            <Sparkles size={15} /> Your next chapter starts here
          </div>
          <h1 className="font-display max-w-3xl text-5xl font-bold leading-[.98] tracking-tight text-navy sm:text-7xl">
            Make a confident choice for{" "}
            <span className="text-teal-dark">what comes next.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-navy/65">
            Personal guidance for medical, engineering, management, and law
            admissions across India and the world.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/book"
              className="rounded-full bg-teal px-6 py-4 font-bold text-navy shadow-xl shadow-teal/25 transition hover:-translate-y-0.5"
            >
              Find my pathway <ArrowRight className="ml-2 inline" size={18} />
            </Link>
            <Link
              to="/colleges"
              className="rounded-full border border-navy/15 bg-white px-6 py-4 font-bold text-navy transition hover:border-teal"
            >
              Explore colleges
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-8 border-t border-navy/10 pt-6">
            <div>
              <strong className="font-display text-3xl">5k+</strong>
              <p className="text-xs font-semibold uppercase tracking-wider text-navy/50">
                Students placed
              </p>
            </div>
            <div>
              <strong className="font-display text-3xl">100+</strong>
              <p className="text-xs font-semibold uppercase tracking-wider text-navy/50">
                Partner universities
              </p>
            </div>
            <div>
              <strong className="font-display text-3xl">99%</strong>
              <p className="text-xs font-semibold uppercase tracking-wider text-navy/50">
                Visa success
              </p>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-navy p-7 text-white shadow-2xl shadow-navy/20 lg:min-h-142.5 lg:p-9">
          <div className="absolute -right-20 -top-20 size-72 rounded-full border-36 border-teal/20" />
          <div className="absolute -bottom-20 -left-20 size-64 rounded-full border-30 border-cyan/20" />
          <form
            className="relative rounded-3xl bg-white p-6 text-navy shadow-2xl"
            onSubmit={submitLead}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
                  Start with one conversation
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  Get a free shortlist
                </h2>
              </div>
              <Send className="text-teal-dark" size={22} />
            </div>
            <div className="grid gap-3">
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="name"
                value={lead.name}
                onChange={updateLead}
                placeholder="Your full name"
                required
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="phone"
                value={lead.phone}
                onChange={updateLead}
                placeholder="Phone number"
                type="tel"
                required
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="email"
                value={lead.email}
                onChange={updateLead}
                placeholder="Email address"
                type="email"
                required
              />
              <select
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="courseInterest"
                value={lead.courseInterest}
                onChange={updateLead}
              >
                <option>MBBS Abroad</option>
                <option>MBBS India</option>
                <option>Engineering</option>
                <option>Management</option>
                <option>Law</option>
              </select>
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="state"
                value={lead.state}
                onChange={updateLead}
                placeholder="Your state"
                required
              />
            </div>
            <button
              className="mt-4 w-full rounded-xl bg-navy px-4 py-3.5 text-sm font-bold text-white transition hover:bg-teal hover:text-navy"
              type="submit"
            >
              Build my shortlist{" "}
              <ArrowRight className="ml-2 inline" size={16} />
            </button>
            {leadStatus && (
              <p
                className="mt-3 text-center text-xs font-semibold text-teal-dark"
                role="status"
              >
                {leadStatus}
              </p>
            )}
          </form>
          <div className="relative mt-7 flex items-center gap-2 text-xs font-semibold text-white/60">
            <ShieldCheck size={17} className="text-teal" /> Recognition-first
            guidance
          </div>
        </div>
      </section>

      <section className="border-y border-navy/5 bg-white px-6 py-5 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm font-semibold text-navy/55">
          <span>Trusted guidance for ambitious students</span>
          <span>India</span>
          <span>Russia</span>
          <span>Georgia</span>
          <span>Kazakhstan</span>
          <span>UK · USA · Canada</span>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
              Choose with clarity
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold">
              Tools for your next decision
            </h2>
          </div>
          <Link to="/tools" className="text-sm font-bold text-teal-dark">
            View all tools <ChevronRight className="ml-1 inline" size={16} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {toolCards.map(({ title, description, icon: Icon, tool }, index) => (
            <div
              className={`rounded-3xl p-6 ${index === 1 ? "bg-navy text-white" : "bg-white"} shadow-sm`}
              key={title}
            >
              <span
                className={`grid size-12 place-items-center rounded-2xl ${index === 1 ? "bg-teal text-navy" : "bg-teal/15 text-teal-dark"}`}
              >
                <Icon size={22} />
              </span>
              <h3 className="mt-7 font-display text-xl font-bold">{title}</h3>
              <p
                className={`mt-2 text-sm leading-6 ${index === 1 ? "text-white/60" : "text-navy/60"}`}
              >
                {description}
              </p>
              <Link
                className={`mt-7 inline-block text-sm font-bold ${index === 1 ? "text-teal" : "text-teal-dark"}`}
                to={`/tools?tool=${tool}`}
              >
                Try it <ArrowRight className="ml-1 inline" size={15} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-20 lg:px-10" id="predictor">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
              Interactive quick tools
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold">
              Start with a signal, finish with a plan.
            </h2>
            <p className="mt-4 max-w-md leading-7 text-navy/60">
              Use these quick checks as a starting point. Your advisor will add
              the details that scores and filters cannot see.
            </p>
            <form
              className="mt-8 rounded-3xl bg-slate p-6"
              onSubmit={predictRank}
            >
              <label className="text-sm font-bold" htmlFor="neet-score">
                NEET score
              </label>
              <div className="mt-3 flex gap-3">
                <input
                  id="neet-score"
                  className="min-w-0 flex-1 rounded-xl border border-navy/10 bg-white px-4 py-3 outline-none focus:border-teal"
                  inputMode="numeric"
                  value={score}
                  onChange={(event) => setScore(event.target.value)}
                  placeholder="e.g. 540"
                />
                <button
                  className="rounded-xl bg-navy px-4 font-bold text-white hover:bg-teal hover:text-navy"
                  type="submit"
                  aria-label="Predict my rank"
                >
                  Predict
                </button>
              </div>
              {prediction && (
                <p
                  className="mt-4 text-sm font-semibold text-teal-dark"
                  role="status"
                >
                  {prediction}
                </p>
              )}
            </form>
          </div>
          <div className="rounded-3xl bg-navy p-7 text-white" id="finder">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-teal">
                  College finder
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  Find your fit
                </h3>
              </div>
              <GraduationCap className="text-teal" size={28} />
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <select
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white outline-none"
                value={finder.course}
                onChange={(event) =>
                  setFinder({ ...finder, course: event.target.value })
                }
              >
                <option className="text-navy">All courses</option>
                <option className="text-navy">MBBS</option>
                <option className="text-navy">Medicine</option>
              </select>
              <select
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white outline-none"
                value={finder.budget}
                onChange={(event) =>
                  setFinder({ ...finder, budget: event.target.value })
                }
              >
                <option className="text-navy">Any budget</option>
                <option className="text-navy">Under Rs 25L</option>
                <option className="text-navy">Under Rs 30L</option>
              </select>
              <select
                className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white outline-none"
                value={finder.country}
                onChange={(event) =>
                  setFinder({ ...finder, country: event.target.value })
                }
              >
                <option className="text-navy">All destinations</option>
                <option className="text-navy">Russia</option>
                <option className="text-navy">Georgia</option>
                <option className="text-navy">Kazakhstan</option>
              </select>
            </div>
            <div className="mt-6 grid gap-3">
              {filteredUniversities.map((university) => (
                <div
                  className="flex items-center gap-4 rounded-2xl bg-white/10 p-4"
                  key={university.name}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal text-navy">
                    <BookOpen size={19} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-bold">{university.name}</p>
                    <p className="text-xs text-white/55">
                      {university.country} · {university.fee}
                    </p>
                  </div>
                  <ArrowRight
                    className="ml-auto shrink-0 text-teal"
                    size={17}
                  />
                </div>
              ))}
              {!filteredUniversities.length && (
                <p className="rounded-2xl bg-white/10 p-4 text-sm text-white/65">
                  No exact matches yet. Broaden your filters or talk to an
                  advisor.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
              Recognition matters
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold">
              Top recognized pathways
            </h2>
          </div>
          <Link className="text-sm font-bold text-teal-dark" to="/colleges">
            Browse all colleges <ArrowRight className="ml-1 inline" size={15} />
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {featuredColleges.map((college) => (
            <article
              className="overflow-hidden rounded-3xl bg-white shadow-sm"
              key={college._id}
            >
              <div className="flex h-36 items-end justify-between bg-[#dcefeb] p-5">
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-teal-dark">
                  Top recognized pathway
                </span>
                <MapPin className="text-navy/45" size={28} />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-dark">
                  {college.country}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold">
                  {college.name}
                </h3>
                <p className="mt-1 text-sm text-navy/55">{college.course}</p>
                <div className="mt-5 grid grid-cols-3 gap-2 border-y border-navy/10 py-4 text-xs">
                  <span>
                    <strong className="block text-sm text-navy">
                      {college.totalPackageCost
                        ? `Rs ${college.totalPackageCost.toLocaleString("en-IN")}`
                        : "On request"}
                    </strong>
                    Estimated cost
                  </span>
                  <span>
                    <strong className="block text-sm text-navy">
                      {college.cutoffScore || "Review"}
                    </strong>
                    Cutoff
                  </span>
                  <span>
                    <strong className="block text-sm text-navy">
                      {college.courseDurationYears
                        ? `${college.courseDurationYears} yrs`
                        : "Flexible"}
                    </strong>
                    Duration
                  </span>
                </div>
                <Link
                  className="mt-5 block text-sm font-bold text-teal-dark"
                  to={`/colleges/${college._id}`}
                >
                  View college details{" "}
                  <ArrowRight className="ml-1 inline" size={15} />
                </Link>
              </div>
            </article>
          ))}
          {!featuredColleges.length && (
            <p className="rounded-2xl bg-white p-6 text-sm text-navy/55 lg:col-span-3">
              Featured pathway colleges will appear here when an administrator
              marks them as Top Recognized Pathway.
            </p>
          )}
        </div>
      </section>

      <section className="bg-[#e5f3f1] px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
              Student voices
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold">
              A little less uncertainty goes a long way.
            </h2>
            <div className="mt-7 flex gap-1 text-amber-500">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={18} fill="currentColor" />
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-teal-dark">
                Verified student review
              </span>
              <span className="text-xs text-navy/40">
                {reviewIndex + 1} / {reviews.length}
              </span>
            </div>
            <blockquote className="mt-5 font-display text-2xl font-semibold leading-snug">
              “{review.quote}”
            </blockquote>
            <div className="mt-7 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-navy font-bold text-teal">
                {review.initials}
              </span>
              <div>
                <p className="text-sm font-bold">{review.name}</p>
                <p className="text-xs text-navy/50">{review.detail}</p>
              </div>
              <div className="ml-auto flex gap-2">
                <button
                  className="grid size-9 place-items-center rounded-full border border-navy/10 hover:border-teal"
                  type="button"
                  onClick={() =>
                    setReviewIndex(
                      (reviewIndex - 1 + reviews.length) % reviews.length,
                    )
                  }
                  aria-label="Previous review"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  className="grid size-9 place-items-center rounded-full bg-navy text-white hover:bg-teal hover:text-navy"
                  type="button"
                  onClick={() =>
                    setReviewIndex((reviewIndex + 1) % reviews.length)
                  }
                  aria-label="Next review"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
            <div className="mt-6 text-center">
              <button
                className="rounded-full bg-teal px-6 py-3 text-sm font-bold text-navy hover:bg-teal-dark"
                type="button"
                onClick={() => {
                  setReviewModalOpen(true);
                  setReviewStatus("");
                }}
              >
                Submit your thoughts / Write a review
              </button>
            </div>
            {reviewModalOpen && (
              <div
                className="fixed inset-0 z-50 grid place-items-center bg-navy/60 p-4"
                role="presentation"
                onClick={() => setReviewModalOpen(false)}
              >
                <section
                  className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-7 text-navy shadow-2xl"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="home-review-title"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
                        Student voice
                      </p>
                      <h2
                        id="home-review-title"
                        className="mt-2 font-display text-3xl font-bold"
                      >
                        Share your experience
                      </h2>
                    </div>
                    <button
                      className="grid size-10 place-items-center rounded-full border border-navy/10"
                      type="button"
                      onClick={() => setReviewModalOpen(false)}
                      aria-label="Close review form"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-navy/60">
                    Your review will be visible after our team verifies it.
                  </p>
                  <form className="mt-6 grid gap-3" onSubmit={submitReview}>
                    <input
                      className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                      name="name"
                      value={reviewForm.name}
                      onChange={updateReview}
                      placeholder="Full name"
                      required
                    />
                    <input
                      className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                      name="university"
                      value={reviewForm.university}
                      onChange={updateReview}
                      placeholder="College or university"
                      required
                    />
                    <input
                      className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                      name="course"
                      value={reviewForm.course}
                      onChange={updateReview}
                      placeholder="Course / stream"
                      required
                    />
                    <select
                      className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm"
                      name="rating"
                      value={reviewForm.rating}
                      onChange={updateReview}
                    >
                      <option value="5">5 stars</option>
                      <option value="4">4 stars</option>
                      <option value="3">3 stars</option>
                      <option value="2">2 stars</option>
                      <option value="1">1 star</option>
                    </select>
                    <textarea
                      className="min-h-32 rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                      name="content"
                      value={reviewForm.content}
                      onChange={updateReview}
                      placeholder="Tell us about your experience"
                      required
                    />
                    <button
                      className="rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-teal hover:text-navy"
                      type="submit"
                    >
                      Submit review
                    </button>
                    {reviewStatus && (
                      <p
                        className="text-sm font-semibold text-teal-dark"
                        role="status"
                      >
                        {reviewStatus}
                      </p>
                    )}
                  </form>
                </section>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-navy px-6 py-16 text-white lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-display text-3xl font-bold">
              Your shortlist can start today.
            </p>
            <p className="mt-2 text-white/55">
              One honest conversation. A clearer route forward.
            </p>
          </div>
          <Link
            className="rounded-full bg-teal px-6 py-4 font-bold text-navy"
            to="/book"
          >
            Book a free consultation{" "}
            <ArrowRight className="ml-2 inline" size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
