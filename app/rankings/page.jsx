import { getStandings, getFranchiseMap, powerRankings } from "../../lib/mfl";
import Franchise from "../../components/Franchise";
import ErrorCard from "../../components/ErrorCard";

export const revalidate = 300;
export const metadata = { title: "Power Rankings" };

export default async function Rankings() {
  let standings, fmap;
  try {
    [standings, fmap] = await Promise.all([getStandings(), getFranchiseMap()]);
  } catch (e) {
    return (<><h1>Power Rankings</h1><ErrorCard error={e} /></>);
  }

  const ranked = powerRankings(standings);
  const max = ranked[0]?.score || 1;

  return (
    <>
      <h1>Power Rankings</h1>
      <p className="muted" style={{ marginBottom: "1rem" }}>60% win percentage, 40% points scored (normalized).</p>
      <div className="card">
        <table>
          <thead><tr><th>#</th><th>Team</th><th className="num">Record</th><th className="num">PF</th><th style={{ width: "30%" }}>Power</th></tr></thead>
          <tbody>
            {ranked.map((t, i) => (
              <tr key={t.id}>
                <td>{i + 1}</td>
                <td><Franchise f={fmap[t.id]} /></td>
                <td className="num">{t.w}-{t.l}{t.t ? `-${t.t}` : ""}</td>
                <td className="num">{t.pf.toFixed(1)}</td>
                <td>
                  <div style={{ background: "var(--surface2)", borderRadius: 6, height: 10 }}>
                    <div style={{ width: `${(t.score / max) * 100}%`, background: "var(--accent)", height: 10, borderRadius: 6 }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
