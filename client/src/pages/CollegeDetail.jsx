import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  LoaderCircle,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function CollegeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [inquiry, setInquiry] = useState({
    name: "",
    phone: "",
    email: "",
    state: "",
  });
  const [status, setStatus] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/colleges/${id}`, { signal: controller.signal })
      .then((response) =>
        response.ok
          ? response.json()
          : response
              .json()
              .then((body) =>
                Promise.reject(new Error(body.message || "College not found")),
              ),
      )
      .then(setCollege)
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id]);
  function update(event) {
    setInquiry({ ...inquiry, [event.target.name]: event.target.value });
  }
  async function submit(event) {
    event.preventDefault();
    setStatus("Sending inquiry...");
    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...inquiry,
          collegeId: college._id || id,
          collegeName: college.name,
          courseInterest: college.course,
          preferredLocation: college.name,
        }),
      });
      if (!response.ok) throw new Error("Unable to send inquiry");
      setStatus("Your inquiry is received. An advisor will call you shortly.");
      setInquiry({ name: "", phone: "", email: "", state: "" });
    } catch (requestError) {
      setStatus(requestError.message);
    }
  }
  if (loading)
    return (
      <main className="grid min-h-[60vh] place-items-center bg-slate text-navy">
        <p className="flex items-center gap-2 text-sm text-navy/50">
          <LoaderCircle className="animate-spin" size={18} /> Loading college
          details...
        </p>
      </main>
    );
  if (error || !college)
    return (
      <main className="grid min-h-[60vh] place-items-center bg-slate p-6 text-center text-navy">
        <div>
          <p className="text-sm font-bold text-red-700">
            {error || "College not found"}
          </p>
          <button
            className="mt-5 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white"
            type="button"
            onClick={() => navigate("/colleges")}
          >
            Back to colleges
          </button>
        </div>
      </main>
    );
  return (
    <main className="bg-slate px-6 py-14 text-navy lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <Link
          className="flex items-center gap-2 text-sm font-bold text-teal-dark"
          to="/colleges"
        >
          <ArrowLeft size={16} /> Back to college directory
        </Link>
        <section className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <div className="rounded-3xl bg-navy p-8 text-white lg:p-10">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-teal px-3 py-1 text-xs font-bold text-navy">
                {college.stream}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/75">
                {college.collegeType}
              </span>
            </div>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl">
              {college.name}
            </h1>
            <p className="mt-4 flex items-center gap-2 text-white/60">
              <MapPin size={17} /> {college.city}, {college.state},{" "}
              {college.country}
            </p>
            <p className="mt-6 max-w-2xl leading-7 text-white/65">
              {college.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-bold text-navy"
                href={college.officialWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official website <ExternalLink size={15} />
              </a>
              <a
                className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${college.name}, ${college.city}, ${college.country}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open map <MapPin size={15} />
              </a>
            </div>
          </div>
          <form
            className="rounded-3xl bg-white p-7 shadow-sm"
            onSubmit={submit}
          >
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-teal/15 text-teal-dark">
                <Send size={20} />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[.16em] text-teal-dark">
                  Direct inquiry
                </p>
                <h2 className="font-display text-2xl font-bold">
                  Ask about this college
                </h2>
              </div>
            </div>
            <div className="mt-7 grid gap-3">
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="name"
                value={inquiry.name}
                onChange={update}
                placeholder="Your name"
                required
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="phone"
                value={inquiry.phone}
                onChange={update}
                placeholder="Phone number"
                required
                type="tel"
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="email"
                value={inquiry.email}
                onChange={update}
                placeholder="Email address"
                required
                type="email"
              />
              <input
                className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
                name="state"
                value={inquiry.state}
                onChange={update}
                placeholder="Your state"
                required
              />
            </div>
            <button
              className="mt-4 w-full rounded-xl bg-navy px-4 py-3.5 text-sm font-bold text-white hover:bg-teal hover:text-navy"
              type="submit"
            >
              Request a call <ArrowRight className="ml-1 inline" size={16} />
            </button>
            {status && (
              <p
                className="mt-4 text-sm font-semibold text-teal-dark"
                role="status"
              >
                {status}
              </p>
            )}
          </form>
        </section>
        <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "Total package",
              `Rs ${college.totalPackageCost?.toLocaleString("en-IN")}`,
            ],
            [
              "Tuition fee",
              `Rs ${college.tuitionFee?.toLocaleString("en-IN")}`,
            ],
            [
              "Hostel / mess",
              `Rs ${college.hostelFee?.toLocaleString("en-IN")}`,
            ],
            ["Duration", `${college.courseDurationYears} years`],
          ].map(([label, value]) => (
            <div className="rounded-2xl bg-white p-5 shadow-sm" key={label}>
              <p className="text-xs font-bold uppercase tracking-wider text-navy/45">
                {label}
              </p>
              <p className="mt-2 font-display text-2xl font-bold">{value}</p>
            </div>
          ))}
        </section>
        <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_.8fr]">
          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h2 className="font-display text-2xl font-bold">
              Recognition and eligibility
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {(college.accreditationTags?.length
                ? college.accreditationTags
                : [
                    college.isNmcRecognized && "NMC",
                    college.isWhoApproved && "WHO listed",
                  ].filter(Boolean)
              ).map((tag) => (
                <span
                  className="flex items-center gap-2 rounded-full bg-teal/15 px-3 py-2 text-sm font-bold text-teal-dark"
                  key={tag}
                >
                  <CheckCircle2 size={16} /> {tag}
                </span>
              ))}
            </div>
            <div className="mt-7 grid gap-3 text-sm text-navy/65">
              <p>
                <strong className="text-navy">Cutoff exam:</strong>{" "}
                {college.cutoffExam || "Institution review"}
              </p>
              <p>
                <strong className="text-navy">Stored cutoff:</strong>{" "}
                {college.cutoffScore ||
                  (college.cutoffRank
                    ? `Rank ${college.cutoffRank}`
                    : "Check official portal")}
              </p>
              <p>
                <strong className="text-navy">Medium:</strong>{" "}
                {college.mediumOfInstruction || "Confirm with institution"}
              </p>
              <p>
                <strong className="text-navy">Seats:</strong>{" "}
                {college.seatMatrix || "Confirm current intake"}
              </p>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <h2 className="font-display text-2xl font-bold">
              Official admission portal
            </h2>
            <p className="mt-3 text-sm leading-6 text-navy/60">
              Use the official portal for current deadlines, fee schedules,
              eligibility, and applications.
            </p>
            <a
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-dark"
              href={college.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open official portal <ExternalLink size={15} />
            </a>
            <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-navy/50">
              <ShieldCheck className="text-teal-dark" size={16} /> Verify all
              current rules before payment.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default CollegeDetail;
