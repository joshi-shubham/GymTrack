import { useEffect, useState } from "react";
import {
  RefreshCw,
  Dumbbell,
  Layers,
  Weight,
  ChevronDown,
  Activity,
  LayoutGrid,
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Muscle } from "./components/Muscle";
import type { Workout, WorkoutResponse } from "../shared/workout";

async function get(path: string) {
  const res = await fetch("/api/" + path, {
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw Error(String(res.status));
  return res.json();
}
function Exercise({ row }: { row: Workout }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="rounded-2xl bg-panel border border-white/8 overflow-hidden">
      <Button
        variant="ghost"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="w-full rounded-none text-left p-3 sm:p-4 gap-3 sm:gap-5"
      >
        <Muscle name={row.muscle} />
        <span className="grow">
          <span className="label text-primary">{row.muscle}</span>
          <strong className="block text-base sm:text-lg">{row.machine}</strong>
          <span className="sm:hidden text-sm text-muted">
            {row.sets} sets × {row.reps} reps
          </span>
        </span>
        <span className="hidden sm:block text-muted w-44">
          {row.sets} sets × {row.reps} reps
        </span>
        <span className="sm:w-28 text-right">
          <b className="text-xl">{row.weight}</b>{" "}
          <span className="text-muted text-sm">kg</span>
        </span>
        <ChevronDown size={18} className={open ? "rotate-180" : "text-muted"} />
      </Button>
      {open && (
        <div className="px-5 pb-4 text-sm text-muted">
          {Array.from({ length: row.sets }, (_, i) => (
            <p
              key={i}
              className="flex justify-between border-t border-white/10 py-2"
            >
              Set {i + 1}
              <span>
                {row.reps} reps × {row.weight} kg
              </span>
            </p>
          ))}
          <p className="text-right text-white">
            Total volume · {row.reps * row.weight * row.sets} kg
          </p>
        </div>
      )}
    </article>
  );
}
export function App() {
  const [rows, setRows] = useState<Workout[]>([]);
  const [filter, setFilter] = useState("All");
  const [status, setStatus] = useState("Checking");
  async function load() {
    setStatus("Checking");
    const [health, data] = await Promise.allSettled([
      get("health"),
      get("workouts"),
    ]);
    if (data.status === "rejected" || !Array.isArray(data.value?.workouts)) {
      setStatus("Unavailable");
      return;
    }
    const { workouts }: WorkoutResponse = data.value;
    setRows(workouts);
    setFilter((prev) =>
      workouts.some((w) => w.muscle === prev) ? prev : "All",
    );
    setStatus(
      health.status === "fulfilled" && health.value?.status === "ok"
        ? "Connected"
        : "Offline",
    );
  }
  useEffect(() => {
    void load();
  }, []);
  const groups = ["All", ...new Set(rows.map((w) => w.muscle))];
  const visible = rows.filter((w) => filter === "All" || filter === w.muscle);
  const stats = [
    { icon: Dumbbell, label: "Exercises", value: rows.length },
    {
      icon: Layers,
      label: "Total sets",
      value: rows.reduce((s, w) => s + w.sets, 0),
    },
    {
      icon: Weight,
      label: "Volume",
      value:
        rows
          .reduce((s, w) => s + w.sets * w.reps * w.weight, 0)
          .toLocaleString("en-US") + " kg",
    },
  ];
  return (
    <>
      <header className="border-b border-white/10">
        <div className="wrap h-18 flex items-center gap-3">
          <img src="/icon-192.png" alt="" className="size-9 rounded-xl" />
          <h1 className="font-bold text-2xl tracking-tight grow">
            Gym<span className="text-primary">Track</span>
          </h1>
          <span
            role="status"
            className="flex items-center gap-2 text-xs sm:text-sm text-muted"
          >
            <span
              className={
                "size-2 rounded-full " +
                (status === "Connected" ? "bg-emerald-400" : "bg-primary")
              }
            />
            {status}
          </span>
          <Button
            aria-label="Refresh workout"
            disabled={status === "Checking"}
            onClick={load}
            className="size-10 p-0"
          >
            <RefreshCw size={16} />
          </Button>
        </div>
      </header>
      <main className="wrap py-6 sm:py-9">
        <section className="hero rounded-3xl border border-white/10 overflow-hidden relative p-5 sm:p-8">
          <img
            src="/strength.svg"
            alt=""
            className="absolute h-full top-0 right-0"
          />
          <div className="relative">
            <p className="label text-primary flex gap-2 items-center">
              <Activity size={17} />
              Sample workout
            </p>
            <h2 className="headline">Full Body Strength</h2>
            <div className="flex gap-4 sm:gap-7">
              {stats.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="border-l border-white/15 first:border-0 pl-4 sm:pl-7 first:pl-0"
                >
                  <p className="flex gap-2 items-center text-muted text-xs sm:text-sm">
                    <Icon size={16} className="hidden sm:block text-primary" />
                    {label}
                  </p>
                  <strong className="text-lg sm:text-2xl">
                    {rows.length ? value : "—"}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </section>
        <h2 className="mt-8 mb-4 font-semibold text-2xl tracking-tight">
          Exercises{" "}
          <span className="text-muted text-base ml-1">{visible.length}</span>
        </h2>
        <nav className="flex flex-wrap gap-2 mb-5" aria-label="Target muscle">
          {groups.map((g) => (
            <Button
              key={g}
              aria-pressed={g === filter}
              onClick={() => setFilter(g)}
            >
              {g === "All" && <LayoutGrid size={15} />}
              {g}
            </Button>
          ))}
        </nav>
        {status === "Unavailable" && (
          <p role="alert" className="mb-4">
            Workout refresh failed.{" "}
            {rows.length ? "Showing previous data." : ""}{" "}
            <Button onClick={load}>Retry</Button>
          </p>
        )}
        {status === "Offline" && (
          <p className="mb-4">
            Health check unavailable. Workout data may be cached.
          </p>
        )}
        {!rows.length && status !== "Unavailable" && (
          <p>
            {status === "Checking"
              ? "Loading workout…"
              : "No exercises available."}
          </p>
        )}
        <div className="grid gap-3">
          {visible.map((row) => (
            <Exercise key={row.id} row={row} />
          ))}
        </div>
      </main>
    </>
  );
}
