// Pure race generator, shared by index.html and check.mjs (classic script, no DOM).
// Fairness: the winner is picked uniformly with crypto FIRST; boat motion is then generated to match.
const DT = 0.05; // table resolution (seconds)
const rand = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;

function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Smooth random wobble: sum of 3 sines with periods in [minP, maxP].
function wave(amp, minP, maxP) {
  const parts = Array.from({ length: 3 }, () => ({
    w: (2 * Math.PI) / (minP + rand() * (maxP - minP)),
    p: rand() * 2 * Math.PI,
    a: 0.5 + rand() * 0.5,
  }));
  const sum = parts.reduce((s, q) => s + q.a, 0);
  return (t) => (amp * parts.reduce((s, q) => s + q.a * Math.sin(q.w * t + q.p), 0)) / sum;
}

// Linear interpolation into a table sampled every DT seconds.
function sample(arr, t) {
  const x = t / DT, k = Math.floor(x);
  if (k < 0) return arr[0];
  if (k >= arr.length - 1) return arr[arr.length - 1];
  return arr[k] + (arr[k + 1] - arr[k]) * (x - k);
}

// Returns { boats: [{name, i, T, table, phase}], winner, endTime }.
// table[s] = progress (0..1, >=1 after finish) at time s*DT; boat i crosses the line exactly at T.
function makeRace(names, duration) {
  const n = names.length, winner = Math.floor(rand() * n);
  const T = duration * (0.9 + rand() * 0.2), spread = Math.min(8, T * 0.35);
  const finish = Array(n);
  finish[winner] = T;
  const gaps = Array.from({ length: n - 1 }, () => 0.1 + rand() * spread).sort((a, b) => a - b);
  shuffle(names.map((_, i) => i).filter((i) => i !== winner)).forEach((i, k) => (finish[i] = T + gaps[k]));

  const endTime = Math.max(...finish) + 3, steps = Math.ceil(endTime / DT) + 1;
  const boats = names.map((name, i) => {
    const Ti = finish[i], wobble = wave(0.35, T * 0.15, T * 0.5);
    // One speed burst per boat; the winner's comes late for a comeback feel.
    const peak = (i === winner ? 0.7 + rand() * 0.25 : 0.1 + rand() * 0.7) * Ti;
    const boost = 0.4 + rand() * 0.4, width = Ti * 0.12;
    const speed = (t) =>
      Math.max(0.05, 1 + wobble(t) + boost * Math.exp(-(((t - peak) / width) ** 2))) * Math.min(1, t / 0.8);
    const cum = new Float64Array(steps);
    for (let s = 1; s < steps; s++) cum[s] = cum[s - 1] + speed((s - 0.5) * DT) * DT;
    const atT = sample(cum, Ti), table = new Float32Array(steps);
    for (let s = 0; s < steps; s++) {
      const t = s * DT;
      table[s] = t < Ti ? Math.min(0.9995, cum[s] / atT) : 1 + 0.01 * (1 - Math.exp(-(t - Ti) * 3));
    }
    return { name, i, T: Ti, table, phase: rand() * 10 };
  });
  return { boats, winner, endTime };
}
