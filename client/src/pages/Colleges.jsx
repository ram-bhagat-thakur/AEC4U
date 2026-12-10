import {
  ArrowRight,
  LoaderCircle,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../components/Pagination";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Colleges() {
  const [filters, setFilters] = useState({
    search: "",
    stream: "",
    country: "",
    state: "",
    maxBudget: "",
  });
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
    const params = new URLSearchParams({ page: String(page), limit: "9" });
    Object.entries(filters).forEach(([key, value]) => {
      if (value.trim())
        params.set(key === "maxBudget" ? "maxBudget" : key, value.trim());
    });
    fetch(`${API_URL}/colleges?${params}`, { signal: controller.signal })
      .then((response) =>
        response.ok
          ? response.json()
          : Promise.reject(new Error("Unable to load colleges")),
      )
      .then(setData)
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [filters, page]);

  function update(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value });
    setPage(1);
    setLoading(true);
    setError("");
  }
  return (
    <main className="bg-slate px-6 py-14 text-navy lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
          College directory
        </p>
        <h1 className="mt-3 font-display text-5xl font-bold leading-tight">
          Compare real colleges, not vague promises.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-navy/60">
          Search the database by stream, country, state, and total package
          budget.
        </p>
        <div className="mt-10 grid gap-3 rounded-3xl bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
          <label className="flex items-center gap-2 rounded-xl border border-navy/10 bg-slate px-3">
            <Search size={16} className="text-navy/45" />
            <input
              className="min-w-0 bg-transparent px-1 py-3 text-sm outline-none"
              name="search"
              value={filters.search}
              onChange={update}
              placeholder="Search colleges"
            />
          </label>
          <select
            className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm"
            name="stream"
            value={filters.stream}
            onChange={update}
          >
            <option value="">All streams</option>
            <option>Medical</option>
            <option>Engineering</option>
            <option>Management</option>
            <option>Law</option>
          </select>
          <input
            className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm"
            name="country"
            value={filters.country}
            onChange={update}
            placeholder="Country"
          />
          <input
            className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm"
            name="state"
            value={filters.state}
            onChange={update}
            placeholder="State"
          />
          <input
            className="rounded-xl border border-navy/10 bg-slate px-3 py-3 text-sm"
            name="maxBudget"
            value={filters.maxBudget}
            onChange={update}
            inputMode="numeric"
            placeholder="Max total INR"
          />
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
            directory...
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
                        {college.stream}
                      </span>
                      <ShieldCheck className="text-teal-dark" size={20} />
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold">
                      {college.name}
                    </h2>
                    <p className="mt-2 flex items-center gap-1 text-sm text-navy/50">
                      <MapPin size={14} />{" "}
                      {[college.city, college.state, college.country]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                    <div className="mt-5 border-y border-navy/10 py-4 text-sm">
                      <p>
                        <strong>
                          Rs {college.totalPackageCost?.toLocaleString("en-IN")}
                        </strong>{" "}
                        estimated package
                      </p>
                      <p className="mt-1 text-navy/50">
                        {college.courseDurationYears} years ·{" "}
                        {college.collegeType}
                      </p>
                    </div>
                    <Link
                      className="mt-5 inline-block text-sm font-bold text-teal-dark"
                      to={`/colleges/${college._id}`}
                    >
                      View college details{" "}
                      <ArrowRight className="ml-1 inline" size={15} />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <p className="py-16 text-center text-sm text-navy/50">
                No colleges matched your filters.
              </p>
            )}
            <p className="mt-8 text-center text-sm text-navy/50">
              {data.totalColleges} colleges found
            </p>
            <Pagination
              page={data.currentPage || page}
              totalPages={data.totalPages}
              onChange={setPage}
            />
          </>
        )}
      </div>
    </main>
  );
}

export default Colleges;
