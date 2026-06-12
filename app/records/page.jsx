import { getSchedule, getFranchiseMap, arr } from "../../lib/mfl";
import Franchise from "../../components/Franchise";
import ErrorCard from "../../components/ErrorCard";

export const revalidate = 600;
export const metadata = { title: "Records" };

export default async function Records() {
  let schedule, fmap;
  try {
    [schedule, fmap] = await Promise.all([getSchedule(), getFranchiseMap()]);
  } catch (e) {
    return (<><h1>Records</h1><ErrorCard error={e} /></>);
  }

  const scores = []; // { id, week, score }
  const games = []; // { week, winner, loser, margin, total }
  for (const w of schedule) {
    for (const m of arr(w.matchup)) {
      const fs = arr(m.franchise).filter((f) => f.score != null && f.score !== "");
      for (const f of fs) scores.push({ id: f.id, week: w.week, score: Number(f.score) });
      if (fs.length === 2) {
        const [a, b] = fs.map((f) => ({ id: f.id, s: Number(f.score) }));
        const [hi, lo] = a.s >= b.s ? [a, b] : [b, a];
        games.push({ week: w.week, winner: hi.id, loser: lo.id, margin: hi.s - lo.s, total: a.s + b.s });
      }
    }
  }

  if (scores.length === 0) {
    return (
      <>
        <h1>Records</h1>
        <div className="card"><p className="muted">No games have been played yet this season. Records will appear once scores are in.</p></div>
      </>
    );
  }

  const topScores = [...scores].sort((a, b) => b.score - a.score).slice(0, 10);
  const lowScores = [...scores].sort((a, b) => a.score - b.score).slice(0, 5);
  const blowouts = [...games].sort((a, b) => b.margin - a.margin).slice(0, 5);
  const nailbiters = [...games].filter((g) => g.margin > 0).sort((a, b) => a.margin - b.margin).slice(0, 5);

  const Row = ({ children }) => <div className="matchup">{children}</div>;

  return (
    <>
      <h1>Season Records</h1>
      <div className="grid2">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Highest Weekly Scores</h2>
          {topScores.map((s, i) => (
            <Row key={i}>
              <span><Franchise f={fmap[s.id]} /> <span className="muted">Wk {s.week}</span></span>
              <strong>{s.score.toFixed(1)}</strong>
            </Row>
          ))}
        </div>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Lowest Weekly Scores</h2>
          {lowScores.map((s, i) => (
            <Row key={i}>
              <span><Franchise f={fmap[s.id]} /> <span className="muted">Wk {s.week}</span></span>
              <strong>{s.score.toFixed(1)}</strong>
            </Row>
          ))}
        </div>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Biggest Blowouts</h2>
          {blowouts.map((g, i) => (
            <Row key={i}>
              <span><Franchise f={fmap[g.winner]} /> <span className="muted">over</span> <Franchise f={fmap[g.loser]} /> <span className="muted">Wk {g.week}</span></span>
              <strong>+{g.margin.toFixed(1)}</strong>
            </Row>
          ))}
        </div>
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Closest Games</h2>
          {nailbiters.map((g, i) => (
            <Row key={i}>
              <span><Franchise f={fmap[g.winner]} /> <span className="muted">over</span> <Franchise f={fmap[g.loser]} /> <span className="muted">Wk {g.week}</span></span>
              <strong>+{g.margin.toFixed(1)}</strong>
            </Row>
          ))}
        </div>
      </div>
    </>
  );
}
