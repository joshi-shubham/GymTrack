const shapes: Record<string, string> = {
  Chest: "M31 21Q16 13 13 26Q14 35 30 32Z",
  Back: "M31 13L14 21Q14 34 29 45Z",
  Legs: "M19 51Q13 64 23 81Q30 77 30 59Z",
  Biceps: "M13 27Q5 27 6 42Q15 41 13 27",
  Triceps: "M13 26Q5 26 5 41L11 37Z",
};
export function Muscle({ name }: { name: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 86"
      className="size-14 shrink-0 rounded-xl bg-white/5 py-1"
    >
      {[false, true].map((flip) => (
        <g
          key={String(flip)}
          transform={flip ? "translate(64) scale(-1 1)" : undefined}
          fill="#74777c"
          stroke="#202125"
          strokeWidth="1"
        >
          <path d="M32 5H26L25 12L11 17Q5 19 5 31L3 41L0 57L5 56L13 40L16 32L20 45L16 59L19 81H27L32 58" />
          <path fill="none" d="M32 15V52M16 32L32 34M20 45L32 54M10 26L15 26" />
          <path fill="#ff743d" d={shapes[name]} />
        </g>
      ))}
    </svg>
  );
}
