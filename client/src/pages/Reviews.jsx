import { ArrowRight, CheckCircle2, Share2, Star, X } from "lucide-react";
import { useEffect, useState } from "react";

const fallbackReviews = [
  {
    name: "Ananya Sharma",
    university: "Tbilisi State Medical University",
    course: "Medicine",
    rating: 5,
    content:
      "The team helped me compare real costs and recognition before I applied.",
  },
  {
    name: "Rohan Mehta",
    university: "Kazan Federal University",
    course: "MBBS",
    rating: 5,
    content:
      "Every next step was explained in plain language. That made the decision feel possible.",
  },
];
const initialForm = {
  name: "",
  university: "",
  course: "",
  rating: 5,
  content: "",
  photoUrl: "",
};

function Reviews() {
  const [reviews, setReviews] = useState(fallbackReviews);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [shareStatus, setShareStatus] = useState("");
  useEffect(() => {
    fetch(
      `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/reviews/approved`,
    )
      .then((response) => (response.ok ? response.json() : { reviews: [] }))
      .then((data) => {
        if (data.reviews?.length) setReviews(data.reviews);
      })
      .catch(() => {});
  }, []);
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  async function submit(event) {
    event.preventDefault();
    setStatus("Submitting your review...");
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, rating: Number(form.rating) }),
        },
      );
      if (!response.ok) throw new Error("Request failed");
      setStatus(
        "Your review has been submitted and is pending verification by our team.",
      );
      setForm(initialForm);
    } catch {
      setStatus(
        "We could not submit your review right now. Please try again soon.",
      );
    }
  }
  async function sharePage() {
    const shareData = { title: "Education Consultancy For You reviews", text: "Read student experiences and share your own.", url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(shareData.url);
        setShareStatus("Review page link copied.");
      }
    } catch (error) {
      if (error.name !== "AbortError") setShareStatus("Unable to share this page right now.");
    }
  }
  return (
    <main className="bg-slate px-6 py-14 text-navy lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
              Verified student voices
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold leading-tight sm:text-6xl">
              Real journeys. Useful perspective.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-navy/60">
              Read experiences from students who have navigated the same
              choices, then share what you learned.
            </p>
          </div>
          <div className="rounded-3xl bg-navy p-7 text-white">
            <p className="font-display text-3xl font-bold">
              Have you found your fit?
            </p>
            <p className="mt-3 text-sm leading-6 text-white/60">
              Your story could help another family ask a better question.
            </p>
            <button className="mt-6 inline-flex items-center text-sm font-bold text-teal" type="button" onClick={() => setModalOpen(true)}>
              Share your experience{" "}
              <ArrowRight className="ml-1 inline" size={15} />
            </button>
            <button className="mt-4 flex items-center gap-2 text-sm font-bold text-white/70 hover:text-teal" type="button" onClick={sharePage}>
              <Share2 size={15} /> Share reviews
            </button>
            {shareStatus && <p className="mt-3 text-xs font-semibold text-teal" role="status">{shareStatus}</p>}
          </div>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              className="rounded-3xl bg-white p-7 shadow-sm"
              key={`${review.name}-${review.university}`}
            >
              <div className="flex gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    fill={star <= review.rating ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-2xl font-semibold leading-snug">
                “{review.content}”
              </blockquote>
              <div className="mt-7 border-t border-navy/10 pt-5">
                <p className="font-bold">{review.name}</p>
                <p className="mt-1 text-sm text-navy/50">
                  {review.course} · {review.university}
                </p>
                <p className="mt-3 flex items-center gap-2 text-xs font-bold text-teal-dark">
                  <CheckCircle2 size={15} /> Approved review
                </p>
              </div>
            </article>
          ))}
        </div>
        {modalOpen && <div className="fixed inset-0 z-50 grid place-items-center bg-navy/60 p-4" role="presentation" onClick={() => setModalOpen(false)}><section className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl lg:p-10" role="dialog" aria-modal="true" aria-labelledby="share-title" onClick={(event) => event.stopPropagation()}>
          <div className="mb-6 flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">Share your experience</p><h2 id="share-title" className="mt-3 font-display text-4xl font-bold">Help the next student feel less alone.</h2></div><button className="grid size-10 place-items-center rounded-full border border-navy/10" type="button" onClick={() => setModalOpen(false)} aria-label="Close review form"><X size={18} /></button></div>
          <div>
            <p className="mt-4 leading-7 text-navy/60">
              Every submission is reviewed before it appears publicly.
            </p>
          </div>
          <form className="grid gap-3 sm:grid-cols-2" onSubmit={submit}>
            <input
              className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
              name="name"
              value={form.name}
              onChange={update}
              required
              placeholder="Your name"
            />
            <input
              className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
              name="university"
              value={form.university}
              onChange={update}
              required
              placeholder="University"
            />
            <input
              className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal"
              name="course"
              value={form.course}
              onChange={update}
              required
              placeholder="Course"
            />
            <select
              className="rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm"
              name="rating"
              value={form.rating}
              onChange={update}
            >
              <option value="5">5 stars</option>
              <option value="4">4 stars</option>
              <option value="3">3 stars</option>
              <option value="2">2 stars</option>
              <option value="1">1 star</option>
            </select>
            <textarea
              className="min-h-32 rounded-xl border border-navy/10 bg-slate px-4 py-3 text-sm outline-none focus:border-teal sm:col-span-2"
              name="content"
              value={form.content}
              onChange={update}
              required
              placeholder="What would you tell a student starting today?"
            />
            <button
              className="rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-teal hover:text-navy sm:col-span-2"
              type="submit"
            >
              Submit for verification{" "}
              <ArrowRight className="ml-1 inline" size={15} />
            </button>
            {status && (
              <p
                className="text-sm font-semibold text-teal-dark sm:col-span-2"
                role="status"
              >
                {status}
              </p>
            )}
          </form>
        </section></div>}
      </div>
    </main>
  );
}

export default Reviews;
