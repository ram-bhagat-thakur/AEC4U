import {
  ArrowLeft,
  ArrowRight,
  Filter,
  LoaderCircle,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function CollegeFinder() {
  const [filters, setFilters] = useState({
    stream: "",
    locationType: "state",
    location: "",
    maxBudget: "",
    collegeType: "",
  });
  const [data, setData] = useState({
    colleges: [],
    totalPages: 0,
    currentPage: 1,
    totalColleges: 0,
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), limit: "6" });
    if (filters.stream) params.set("stream", filters.stream);
    if (filters.location) params.set(filters.locationType, filters.location);
    if (filters.maxBudget) params.set("maxBudget", filters.maxBudget);
    if (filters.collegeType) params.set("collegeType", filters.collegeType);
    fetch(`${API_URL}/colleges?${params}`, { signal: controller.signal })
      .then((response) =>
        response.ok
          ? response.json()
          : response
              .json()
              .then((body) =>
                Promise.reject(
                  new Error(body.message || "Unable to load colleges"),
                ),
              ),
      )
      .then((result) => setData(result))
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [filters, page]);

  function updateFilter(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value });
    setPage(1);
    setLoading(true);
    setError("");
  }

  function changePage(nextPage) {
    setPage(nextPage);
    setLoading(true);
    setError("");
  }

  return (
    <section className="rounded-3xl bg-navy p-6 text-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-teal">
            <Filter size={15} /> Live database finder
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold">
            Find your college fit
          </h2>
          <p className="mt-2 text-sm text-white/55">
            Results and pagination come directly from MongoDB-backed API
            filters.
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <select
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white"
          name="stream"
          value={filters.stream}
          onChange={updateFilter}
        >
          <option className="text-navy" value="">
            All streams
          </option>
          <option className="text-navy">Medical</option>
          <option className="text-navy">Engineering</option>
          <option className="text-navy">Management</option>
          <option className="text-navy">Law</option>
        </select>
        <select
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white"
          name="locationType"
          value={filters.locationType}
          onChange={updateFilter}
        >
          <option className="text-navy" value="state">
            Indian state
          </option>
          <option className="text-navy" value="country">
            Country
          </option>
        </select>
        <input
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white placeholder:text-white/40"
          name="location"
          value={filters.location}
          onChange={updateFilter}
          placeholder={
            filters.locationType === "state"
              ? "e.g. Maharashtra"
              : "e.g. Russia"
          }
        />
        <input
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white placeholder:text-white/40"
          name="maxBudget"
          value={filters.maxBudget}
          onChange={updateFilter}
          inputMode="numeric"
          placeholder="Max total INR"
        />
        <select
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-white"
          name="collegeType"
          value={filters.collegeType}
          onChange={updateFilter}
        >
          <option className="text-navy" value="">
            All types
          </option>
          <option className="text-navy">Government</option>
          <option className="text-navy">Private</option>
          <option className="text-navy">Deemed</option>
        </select>
      </div>
      {error && (
        <p
          className="mt-5 rounded-xl bg-red-500/15 p-3 text-sm font-semibold text-red-100"
          role="alert"
        >
          {error}
        </p>
      )}
      {loading ? (
        <p className="flex items-center justify-center gap-2 py-12 text-sm text-white/60">
          <LoaderCircle className="animate-spin" size={18} /> Loading
          colleges...
        </p>
      ) : (
        <>
          {data.colleges.length > 0 ? (
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {data.colleges.map((college) => (
                <Link
                  className="block rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                  to={`/colleges/${college._id}`}
                  key={college._id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold">{college.name}</h3>
                      <p className="mt-1 flex items-center gap-1 text-xs text-white/50">
                        <MapPin size={13} />{" "}
                        {[college.city, college.state, college.country]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    </div>
                    <ShieldCheck className="shrink-0 text-teal" size={18} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/65">
                    <span className="rounded-full bg-white/10 px-2 py-1">
                      {college.stream}
                    </span>
                    <span className="rounded-full bg-white/10 px-2 py-1">
                      Rs {college.totalPackageCost?.toLocaleString("en-IN")}{" "}
                      total
                    </span>
                  </div>
                  <span className="mt-4 inline-block text-sm font-bold text-teal">
                    View details{" "}
                    <ArrowRight className="ml-1 inline" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-white/60">
              No colleges match those filters.
            </p>
          )}
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
            <span className="text-white/50">
              {data.totalColleges} colleges found
            </span>
            <div className="flex items-center gap-2">
              <button
                className="grid size-9 place-items-center rounded-lg bg-white/10 disabled:opacity-40"
                type="button"
                onClick={() => changePage(page - 1)}
                disabled={page <= 1 || loading}
                aria-label="Previous page"
              >
                <ArrowLeft size={15} />
              </button>
              <span>
                Page {data.currentPage || page} of {data.totalPages || 1}
              </span>
              <button
                className="grid size-9 place-items-center rounded-lg bg-white/10 disabled:opacity-40"
                type="button"
                onClick={() => changePage(page + 1)}
                disabled={page >= data.totalPages || loading}
                aria-label="Next page"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default CollegeFinder;
