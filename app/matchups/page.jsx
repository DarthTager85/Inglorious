import Link from "next/link";
import { getSchedule, getFranchiseMap, arr } from "../../lib/mfl";
import Franchise from "../../components/Franchise";
import ErrorCard from "../../components/ErrorCard";

export const revalidate = 300;
export const metadata = { title: "Matchups" };

export default async function Matchups({ searchParams }) {
  let schedule, fmap;
  try {
    [schedule, fmap] = await Promise.all([getSchedule(), getFranchiseMap()]);
  } catch (e) {
    return (<><h1>Matchups</h1><ErrorCard error={e} /></>);
  }

  const weeks = schedule.map((w) => w.week);
  // default: first week with an unplayed game, else last week
  const defaultWeek =
    schedule.find((w) => arr(w.matchup).some((m) => arr(m.franchise).every((f) => !f.score)))?.week ||
    weeks[weeks.length - 1];
  const week = searchParams?.week || defaultWeek;
  const current = schedule.find((w) => w.week === week);

  return (
    <>
      <h1>Matchups</h1>
      <div className="card" style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        {weeks.map((w) => (
          <Link key={w} href={`/matchups?week=${w}`} className="badge"
            style={w === week ? { background: "var(--accent)", color: "#fff" } : undefined}>
            Wk {w}
          </Link>
        ))}
      </div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Week {week}</h2>
        {arr(current?.matchup).map((m, i) => {
          const [a, b] = arr(m.franchise);
          const as = a?.score != null && a.score !== "" ? Number(a.score) : null;
          const bs = b?.score != null && b.score !== "" ? Number(b.score) : null;
          return (
            <div className="matchup" key={i}>
              <span style={{ flex: 1 }}><Franchise f={fmap[a?.id]} /></span>
              <span className="num" style={{ width: 140, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>
                {as != null && bs != null ? `${as.toFixed(1)} — ${bs.toFixed(1)}` : "vs"}
              </span>
              <span style={{ flex: 1, textAlign: "right" }}><Franchise f={fmap[b?.id]} /></span>
            </div>
          );
        })}
        {!current && <p className="muted">No schedule found for this week.</p>}
      </div>
    </>
  );
}
