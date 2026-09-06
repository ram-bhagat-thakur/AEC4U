import {
  ArrowRight,
  Globe2,
  LoaderCircle,
  Plane,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../components/Pagination";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Abroad() {
  const [country, setCountry] = useState("");
  const [stream, setStream] = useState("");
  const [data, setData] = useState({
    colleges: [],
    totalPages: 0,
    currentPage: 1,
    totalColleges: 0,
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      page: String(page),
      limit: "6",
    });
    if (country) params.set("country", country);
    if (stream) params.set("stream", stream);
    fetch(`${API_URL}/colleges?${params}`, { signal: controller.signal })
      .then((response) =>
        response.ok
          ? response.json()
          : Promise.reject(new Error("Unable to load international colleges")),
      )
      .then(setData)
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [country, stream, page]);
  function updateCountry(event) {
    setCountry(event.target.value);
    setPage(1);
    setLoading(true);
    setError("");
  }
  function updateStream(event) {
    setStream(event.target.value);
    setPage(1);
    setLoading(true);
    setError("");
  }
  const streams = [...new Set(data.colleges.map((college) => college.stream).filter(Boolean))].sort();
  return (
    <main className="bg-slate text-navy">
      <section className="bg-[#e5f3f1] px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
              Study abroad
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold leading-tight sm:text-6xl">
              A global education, planned around your reality.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-navy/65">
              Explore live college records across streams with cost, duration,
              recognition, and official portal details.
            </p>
          </div>
          <div className="rounded-3xl bg-navy p-6 text-white">
            <Plane className="text-teal" size={28} />
            <p className="mt-8 font-display text-3xl font-bold">
              Go farther with fewer surprises.
            </p>
            <p className="mt-3 text-sm leading-6 text-white/60">
              Compare real database records before you apply.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-teal-dark">
              <Globe2 size={16} /> International college directory
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">
              {data.totalColleges} pathways to compare
            </h2>
          </div>
          <div className="flex flex-wrap gap-3"><select className="rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-semibold" value={stream} onChange={updateStream}><option value="">All streams</option>{streams.map((item) => <option key={item}>{item}</option>)}</select><select className="rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-semibold" value={country} onChange={updateCountry}><option value="">All countries</option><option>Russia</option><option>Georgia</option><option>Kazakhstan</option><option>Philippines</option></select></div>
        </div>
        {error && (
          <p
            className="mt-5 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700"
            role="alert"
          >
            {error}
          </p>
        )}
        {loading ? (
          <p className="flex justify-center gap-2 py-16 text-sm text-navy/50">
            <LoaderCircle className="animate-spin" size={18} /> Loading
            destinations...
          </p>
        ) : (
          <>
            {data.colleges.length ? (
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {data.colleges.map((college) => (
                  <article
                    className="rounded-3xl bg-white p-6 shadow-sm"
                    key={college._id}
                  >
                    <div className="flex items-start justify-between">
                      <span className="rounded-full bg-teal/15 px-3 py-1 text-xs font-bold text-teal-dark">
                        {college.country}
                      </span>
                      <ShieldCheck className="text-teal-dark" size={20} />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold">
                      {college.name}
                    </h3>
                    <p className="mt-2 text-sm text-navy/55">
                      {college.course} · {college.mediumOfInstruction}
                    </p>
                    <div className="mt-5 border-y border-navy/10 py-4 text-sm">
                      <p>
                        <strong>
                          Rs {college.totalPackageCost?.toLocaleString("en-IN")}
                        </strong>{" "}
                        package estimate
                      </p>
                      <p className="mt-1 text-navy/50">
                        {college.courseDurationYears} years ·{" "}
                        {college.cutoffExam || "Eligibility review"}
                      </p>
                    </div>
                    <Link
                      className="mt-5 inline-block text-sm font-bold text-teal-dark"
                      to={`/colleges/${college._id}`}
                    >
                      View pathway{" "}
                      <ArrowRight className="ml-1 inline" size={15} />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <p className="py-16 text-center text-sm text-navy/50">
                No international colleges match this country.
              </p>
            )}
            <Pagination
              page={data.currentPage || page}
              totalPages={data.totalPages}
              onChange={setPage}
            />
          </>
        )}
      </section>
    </main>
  );
}

export default Abroad;
