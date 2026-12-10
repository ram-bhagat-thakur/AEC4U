import {
  Bell,
  ChevronDown,
  Compass,
  LoaderCircle,
  Menu,
  Search,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [noticeCount, setNoticeCount] = useState(0);

  const isActive = (path) => location.pathname === path;
  const linkClass = (path) =>
    `transition ${isActive(path) ? "text-teal-dark" : "text-navy/70 hover:text-teal-dark"}`;

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/notices?limit=1`)
      .then((response) =>
        response.ok
          ? response.json()
          : Promise.reject(new Error("Unable to load notices")),
      )
      .then((data) => {
        if (active) setNoticeCount(data.totalNotices || 0);
      })
      .catch(() => {
        if (active) setNoticeCount(0);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const query = search.trim();
    if (!query) return undefined;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      setSearchLoading(true);
      setSearchError("");
      fetch(
        `${API_URL}/colleges?search=${encodeURIComponent(query)}&page=1&limit=6`,
        { signal: controller.signal },
      )
        .then((response) =>
          response.ok
            ? response.json()
            : Promise.reject(new Error("Search is unavailable right now")),
        )
        .then((data) => setResults(data.colleges || []))
        .catch((error) => {
          if (error.name !== "AbortError") {
            setResults([]);
            setSearchError(error.message);
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setSearchLoading(false);
        });
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  function openSearch() {
    setSearchOpen(true);
    setTimeout(() => document.getElementById("college-search")?.focus(), 0);
  }

  function closeSearch() {
    setSearchOpen(false);
    setSearch("");
    setResults([]);
    setSearchError("");
  }

  function chooseResult(id) {
    closeSearch();
    navigate(`/colleges/${id}`);
  }

  function updateSearch(event) {
    const value = event.target.value;
    setSearch(value);
    if (!value.trim()) {
      setResults([]);
      setSearchError("");
      setSearchLoading(false);
    }
  }

  function closeMobile() {
    setMobileOpen(false);
    setToolsOpen(false);
  }

  function toggleTools() {
    setToolsOpen((open) => !open);
  }

  return (
    <nav className="relative z-30 border-b border-navy/5 bg-slate/90 px-6 py-5 backdrop-blur lg:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3"
          aria-label="Education Consultancy For You home"
          onClick={closeMobile}
        >
          <span className="grid size-11 place-items-center rounded-2xl bg-teal text-navy shadow-lg shadow-teal/20">
            <Compass size={22} />
          </span>
          <span className="font-display text-lg font-bold leading-tight">
            Education
            <br />
            <span className="text-teal-dark">Consultancy For You</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-sm font-semibold xl:flex">
          <Link to="/colleges" className={linkClass("/colleges")}>
            Study in India
          </Link>
          <Link to="/abroad" className={linkClass("/abroad")}>
            Study Abroad
          </Link>
          <div className="relative">
            <button
              type="button"
              className={`flex items-center gap-1 ${isActive("/exams") || isActive("/tools") ? "text-teal-dark" : "text-navy/70 hover:text-teal-dark"}`}
              onClick={toggleTools}
              aria-expanded={toolsOpen}
              aria-haspopup="menu"
            >
              Guidance &amp; Tools{" "}
              <ChevronDown
                size={15}
                className={toolsOpen ? "rotate-180" : ""}
              />
            </button>
            {toolsOpen && (
              <div
                className="absolute left-0 top-9 w-56 rounded-2xl border border-navy/5 bg-white p-2 shadow-2xl shadow-navy/10"
                role="menu"
              >
                <Link
                  className="block rounded-xl px-3 py-2.5 hover:bg-teal/10"
                  to="/exams"
                  onClick={() => setToolsOpen(false)}
                >
                  Exam Hub
                </Link>
                <Link
                  className="block rounded-xl px-3 py-2.5 hover:bg-teal/10"
                  to="/tools?tool=rank"
                  onClick={() => setToolsOpen(false)}
                >
                  Rank Predictor
                </Link>
                <Link
                  className="block rounded-xl px-3 py-2.5 hover:bg-teal/10"
                  to="/tools?tool=finder"
                  onClick={() => setToolsOpen(false)}
                >
                  College Finder
                </Link>
                <Link
                  className="block rounded-xl px-3 py-2.5 hover:bg-teal/10"
                  to="/tools?tool=budget"
                  onClick={() => setToolsOpen(false)}
                >
                  Fee Calculator
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            className={`flex items-center gap-2 rounded-full border bg-white px-4 py-2.5 text-sm font-semibold transition ${searchOpen ? "border-teal text-navy" : "border-navy/10 text-navy/55 hover:border-teal hover:text-navy"}`}
            onClick={openSearch}
            aria-expanded={searchOpen}
            aria-controls="college-search"
          >
            <Search size={16} /> Search
          </button>
          <Link
            to="/notices"
            className={`relative grid size-11 place-items-center rounded-full border bg-white transition ${isActive("/notices") ? "border-teal text-teal-dark" : "border-navy/10 text-navy/65 hover:border-teal hover:text-teal-dark"}`}
            aria-label={`${noticeCount} announcements available`}
          >
            <Bell size={18} />
            {noticeCount > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-teal px-1 py-0.5 text-[10px] font-bold text-navy ring-2 ring-white">
                {noticeCount > 99 ? "99+" : noticeCount}
              </span>
            )}
          </Link>
          <Link
            to="/book"
            className="rounded-full bg-navy px-5 py-3 text-sm font-bold text-white shadow-xl shadow-navy/15 transition hover:bg-teal hover:text-navy"
          >
            Book consultation
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>
      {mobileOpen && (
        <div className="absolute left-6 right-6 top-full mt-1 rounded-2xl border border-navy/5 bg-white p-4 shadow-2xl lg:hidden">
          <div className="grid gap-1 font-semibold">
            <Link
              to="/colleges"
              className={`rounded-xl px-3 py-3 hover:bg-teal/10 ${isActive("/colleges") ? "bg-teal/10 text-teal-dark" : ""}`}
              onClick={closeMobile}
            >
              Study in India
            </Link>
            <Link
              to="/abroad"
              className={`rounded-xl px-3 py-3 hover:bg-teal/10 ${isActive("/abroad") ? "bg-teal/10 text-teal-dark" : ""}`}
              onClick={closeMobile}
            >
              Study Abroad
            </Link>
            <button
              type="button"
              className="flex items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-teal/10"
              onClick={toggleTools}
              aria-expanded={toolsOpen}
            >
              Guidance &amp; Tools{" "}
              <ChevronDown
                size={16}
                className={toolsOpen ? "rotate-180" : ""}
              />
            </button>
            {toolsOpen && (
              <div className="ml-3 grid gap-1 border-l border-navy/10 pl-3">
                <Link
                  to="/exams"
                  className="rounded-xl px-3 py-2 hover:bg-teal/10"
                  onClick={closeMobile}
                >
                  Exam Hub
                </Link>
                <Link
                  to="/tools?tab=finder"
                  className="rounded-xl px-3 py-2 hover:bg-teal/10"
                  onClick={closeMobile}
                >
                  College Finder
                </Link>
                <Link
                  to="/tools"
                  className="rounded-xl px-3 py-2 hover:bg-teal/10"
                  onClick={closeMobile}
                >
                  Student Tools
                </Link>
              </div>
            )}
            <button
              type="button"
              className="mt-1 flex items-center gap-2 rounded-xl border border-navy/10 px-3 py-3 text-left"
              onClick={() => {
                closeMobile();
                openSearch();
              }}
            >
              <Search size={16} /> Search colleges
            </button>
            <Link
              to="/notices"
              className={`rounded-xl px-3 py-3 ${isActive("/notices") ? "bg-teal/10 text-teal-dark" : ""}`}
              onClick={closeMobile}
            >
              Announcements{" "}
              {noticeCount > 0 && (
                <span className="ml-1 rounded-full bg-teal px-2 py-0.5 text-xs text-navy">
                  {noticeCount}
                </span>
              )}
            </Link>
            <Link
              to="/book"
              className="mt-2 rounded-xl bg-navy px-3 py-3 text-center text-white"
              onClick={closeMobile}
            >
              Book a consultation
            </Link>
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          className="absolute right-6 top-full mt-3 w-[min(28rem,calc(100vw-3rem))] rounded-2xl border border-navy/5 bg-white p-4 shadow-2xl shadow-navy/15 lg:right-10"
          role="dialog"
          aria-label="Search colleges"
        >
          <div className="flex items-center gap-2 rounded-xl border border-navy/10 bg-slate px-3">
            <Search size={17} className="text-navy/45" />
            <input
              id="college-search"
              className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm outline-none"
              value={search}
              onChange={updateSearch}
              placeholder="Search colleges, cities, or streams"
              autoComplete="off"
            />
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
            >
              <X size={17} />
            </button>
          </div>
          {searchLoading && (
            <p className="flex items-center gap-2 px-2 py-4 text-sm text-navy/50">
              <LoaderCircle className="animate-spin" size={16} /> Searching
              colleges...
            </p>
          )}
          {searchError && (
            <p
              className="px-2 py-4 text-sm font-semibold text-red-700"
              role="alert"
            >
              {searchError}
            </p>
          )}
          {!searchLoading &&
            !searchError &&
            search.trim() &&
            !results.length && (
              <p className="px-2 py-4 text-sm text-navy/50">
                No colleges matched that search.
              </p>
            )}
          {results.length > 0 && (
            <div className="mt-2 grid gap-1">
              {results.map((college) => (
                <button
                  type="button"
                  className="rounded-xl px-3 py-3 text-left hover:bg-teal/10"
                  key={college._id}
                  onClick={() => chooseResult(college._id)}
                >
                  <span className="block font-bold text-navy">
                    {college.name}
                  </span>
                  <span className="mt-1 block text-xs text-navy/50">
                    {[college.city, college.state, college.country]
                      .filter(Boolean)
                      .join(", ")}{" "}
                    <span className="ml-1 rounded-full bg-teal/15 px-2 py-0.5 font-semibold text-teal-dark">
                      {college.stream || college.course}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
