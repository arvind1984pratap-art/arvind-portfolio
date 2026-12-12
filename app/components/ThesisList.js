"use client";
import { useMemo, useState } from "react";

export default function ThesisList({ theses }) {
  const levels = useMemo(() => ["All", ...new Set(theses.map((t) => t.level))], [theses]);
  const [active, setActive] = useState("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return theses.filter(
      (t) =>
        (active === "All" || t.level === active) &&
        (!s || [t.title, t.student, t.area, t.role, t.year, t.note].join(" ").toLowerCase().includes(s))
    );
  }, [theses, active, q]);

  return (
    <>
      <div className="tools">
        <div className="filters">
          {levels.map((l) => (
            <button key={l} className={`chip${l === active ? " on" : ""}`} onClick={() => setActive(l)}>
              {l}
            </button>
          ))}
        </div>
        <input
          id="q"
          type="search"
          placeholder="Search thesis, student, topic…"
          aria-label="Search theses"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="cols">
        {list.length === 0 && <div className="empty">No theses match your search.</div>}
        {list.map((t, i) => (
          <article key={i} className="card thesis">
            <div className="meta">
              <span>{t.level} · {t.year}</span>
              <span className={`status ${t.status}`}>{t.status}</span>
            </div>
            <h3>{t.title}</h3>
            <p>{t.student}</p>
            <p>{t.note}</p>
            <div className="tags">
              <span className="tag">{t.role}</span>
              <span className="tag">{t.area}</span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
