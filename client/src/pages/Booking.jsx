import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  UserRound,
} from "lucide-react";
import { useState } from "react";

const steps = [
  "Personal details",
  "Course interest",
  "Budget and place",
  "Date and time",
];
const initialForm = {
  name: "",
  phone: "",
  email: "",
  state: "",
  courseInterest: "MBBS India",
  budgetRange: "Rs 10 - 25L",
  preferredLocation: "Open to options",
  preferredDate: "",
  preferredTimeSlot: "Morning (10 AM - 1 PM)",
};

function Booking() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const next = (event) => {
    event.preventDefault();
    setStep(Math.min(step + 1, steps.length - 1));
  };
  async function submit(event) {
    event.preventDefault();
    setStatus("Sending your request...");
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/bookings`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      if (!response.ok) throw new Error("Request failed");
      setStatus(
        "Your consultation request is confirmed. An advisor will call you shortly.",
      );
      setStep(0);
      setForm(initialForm);
    } catch {
      setStatus("We could not connect right now. Please call +91 98765 43210.");
    }
  }
  return (
    <main className="bg-slate px-6 py-14 text-navy lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.7fr_1.3fr]">
        <aside>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-dark">
            Free consultation
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold leading-tight">
            Let us make the next step simpler.
          </h1>
          <p className="mt-5 leading-7 text-navy/60">
            Tell us where you are and what you are considering. We will prepare
            a focused conversation, not a sales pitch.
          </p>
          <div className="mt-10 grid gap-5">
            {steps.map((label, index) => (
              <div
                className={`flex items-center gap-3 text-sm font-semibold ${index === step ? "text-teal-dark" : "text-navy/40"}`}
                key={label}
              >
                <span
                  className={`grid size-9 place-items-center rounded-full ${index < step ? "bg-teal text-navy" : index === step ? "border-2 border-teal text-teal-dark" : "bg-white"}`}
                >
                  {index < step ? <CheckCircle2 size={17} /> : index + 1}
                </span>
                {label}
              </div>
            ))}
          </div>
        </aside>
        <form
          className="rounded-3xl bg-white p-7 shadow-xl shadow-navy/5 sm:p-10"
          onSubmit={step === steps.length - 1 ? submit : next}
        >
          <div className="mb-9 flex items-center justify-between border-b border-navy/10 pb-5">
            <div>
              <p className="text-sm font-bold text-teal-dark">
                Step {step + 1} of {steps.length}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold">
                {steps[step]}
              </h2>
            </div>
            {step === 0 ? (
              <UserRound className="text-teal-dark" />
            ) : step === 3 ? (
              <CalendarDays className="text-teal-dark" />
            ) : (
              <MapPin className="text-teal-dark" />
            )}
          </div>
          {step === 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold sm:col-span-2">
                Full name
                <input
                  className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal outline-none focus:border-teal"
                  name="name"
                  value={form.name}
                  onChange={update}
                  required
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Phone
                <input
                  className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal outline-none focus:border-teal"
                  name="phone"
                  value={form.phone}
                  onChange={update}
                  required
                  type="tel"
                  placeholder="+91"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Email
                <input
                  className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal outline-none focus:border-teal"
                  name="email"
                  value={form.email}
                  onChange={update}
                  required
                  type="email"
                  placeholder="you@example.com"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                State
                <input
                  className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal outline-none focus:border-teal"
                  name="state"
                  value={form.state}
                  onChange={update}
                  required
                  placeholder="Your state"
                />
              </label>
            </div>
          )}
          {step === 1 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "MBBS India",
                "MBBS Abroad",
                "Engineering",
                "Management",
                "Law",
                "PG Medical",
              ].map((course) => (
                <label
                  className={`cursor-pointer rounded-2xl border p-5 font-semibold ${form.courseInterest === course ? "border-teal bg-teal/10" : "border-navy/10"}`}
                  key={course}
                >
                  <input
                    className="sr-only"
                    type="radio"
                    name="courseInterest"
                    value={course}
                    checked={form.courseInterest === course}
                    onChange={update}
                  />
                  {course}
                </label>
              ))}
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                Budget range
                <select
                  className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal"
                  name="budgetRange"
                  value={form.budgetRange}
                  onChange={update}
                >
                  <option>Under Rs 10L</option>
                  <option>Rs 10 - 25L</option>
                  <option>Rs 25 - 50L</option>
                  <option>Above Rs 50L</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Preferred location
                <input
                  className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal outline-none focus:border-teal"
                  name="preferredLocation"
                  value={form.preferredLocation}
                  onChange={update}
                  placeholder="City or country"
                />
              </label>
            </div>
          )}
          {step === 3 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                Preferred date
                <input
                  className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal outline-none focus:border-teal"
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={update}
                  required
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Time slot
                <select
                  className="rounded-xl border border-navy/10 bg-slate px-4 py-3 font-normal"
                  name="preferredTimeSlot"
                  value={form.preferredTimeSlot}
                  onChange={update}
                >
                  <option>Morning (10 AM - 1 PM)</option>
                  <option>Afternoon (2 PM - 5 PM)</option>
                  <option>Evening (6 PM - 8 PM)</option>
                </select>
              </label>
              <p className="flex items-center gap-2 text-sm text-navy/50 sm:col-span-2">
                <Clock3 size={16} /> We will confirm the exact slot by phone.
              </p>
            </div>
          )}
          <div className="mt-10 flex justify-between gap-3 border-t border-navy/10 pt-5">
            {step > 0 ? (
              <button
                type="button"
                className="rounded-full border border-navy/15 px-5 py-3 text-sm font-bold"
                onClick={() => setStep(step - 1)}
              >
                <ArrowLeft className="mr-1 inline" size={15} /> Back
              </button>
            ) : (
              <span />
            )}
            <button
              className="rounded-full bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-teal hover:text-navy"
              type="submit"
            >
              {step === steps.length - 1 ? "Confirm consultation" : "Continue"}{" "}
              <ArrowRight className="ml-1 inline" size={15} />
            </button>
          </div>
          {status && (
            <p
              className="mt-5 text-center text-sm font-semibold text-teal-dark"
              role="status"
            >
              {status}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

export default Booking;
