import { Bell, CalendarDays, ChevronRight, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "../components/Pagination";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function Notices() {
  const [category, setCategory] = useState("");
  const [data, setData] = useState({
    notices: [],
    totalPages: 0,
    currentPage: 1,
    totalNotices: 0,
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), limit: "6" });
    if (category) params.set("category", category);
    fetch(`${API_URL}/notices?${params}`, { signal: controller.signal })
      .then((response) =>
        response.ok
          ? response.json()
          : Promise.reject(new Error("Unable to load notices")),
      )
      .then(setData)
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [category, page]);
  function changeCategory(event) {
    setCategory(event.target.value);
    setPage(1);
    setLoading(true);
    setError("");
  }
  return (
    <main className="bg-slate px-6 py-14 text-navy lg:px-10 lg:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
              <Bell size={15} /> Updates and guidance
            </p>
            <h1 className="mt-3 font-display text-5xl font-bold">
              Notices that help you act.
            </h1>
            <p className="mt-4 text-lg text-navy/60">
              Exam deadlines, admissions updates, visa guidance, and practical
              advice.
            </p>
          </div>
          <select
            className="rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-semibold"
            value={category}
            onChange={changeCategory}
          >
            <option value="">All categories</option>
            <option>Exams</option>
            <option>Admissions</option>
            <option>Visas</option>
            <option>General</option>
          </select>
        </div>
        {error && (
          <p
            className="mt-8 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700"
            role="alert"
          >
            {error}
          </p>
        )}
        {loading ? (
          <p className="flex justify-center gap-2 py-16 text-sm text-navy/50">
            <LoaderCircle className="animate-spin" size={18} /> Loading
            notices...
          </p>
        ) : (
          <>
            {data.notices.length ? (
              <div className="mt-10 grid gap-4">
                {data.notices.map((notice) => (
                  <article
                    className="rounded-3xl bg-white p-6 shadow-sm"
                    key={notice._id}
                  >
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
                      <span className="rounded-full bg-teal/15 px-3 py-1 text-teal-dark">
                        {notice.category}
                      </span>
                      <span className="flex items-center gap-1 text-navy/40">
                        <CalendarDays size={14} />{" "}
                        {new Date(
                          notice.publishedAt || notice.createdAt,
                        ).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-bold">
                      {notice.title}
                    </h2>
                    <p className="mt-3 leading-7 text-navy/60">
                      {notice.summary || notice.content}
                    </p>
                    <Link
                      className="mt-5 inline-block text-sm font-bold text-teal-dark"
                      to={`/notices/${notice._id}`}
                    >
                      Read full notice{" "}
                      <ChevronRight className="ml-1 inline" size={15} />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <p className="py-16 text-center text-sm text-navy/50">
                No published notices in this category.
              </p>
            )}
            <p className="mt-8 text-center text-sm text-navy/50">
              {data.totalNotices} published notices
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

export default Notices;
