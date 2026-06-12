import Link from "next/link";
import { getLeague, getStandings, getTransactions, getFranchiseMap, powerRankings } from "../lib/mfl";
import { WELCOME_TEXT } from "../league.config";
import Franchise from "../components/Franchise";
import ErrorCard from "../components/ErrorCard";

export const revalidate = 300;

export default async function Home() {
  let league, standings, transactions, fmap;
  try {
    [league, standings, transactions, fmap] = await Promise.all([
      getLeague(), getStandings(), getTransactions(8), getFranchiseMap(),
    ]);
  } catch (e) {
    return (<><h1>Home</h1><ErrorCard error={e} /></>);
  }

  const rankings = powerRankings(standings).slice(0, 5);

  return (
    <>
      <h1>{league?.name || "League Home"}</h1>
      <div className="card"><p>{WELCOME_TEXT}</p></div>

      <div className="grid2">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Power Rankings <Link href="/rankings" className="muted" style={{ fontSize: "0.8rem" }}>view all</Link></h2>
          <table>
            <thead><tr><th>#</th><th>Team</th><th className="num">Record</th><th className="num">PF</th></tr></thead>
            <tbody>
              {rankings.map((t, i) => (
                <tr key={t.id}>
                  <td>{i + 1}</td>
                  <td><Franchise f={fmap[t.id]} /></td>
                  <td className="num">{t.w}-{t.l}{t.t ? `-${t.t}` : ""}</td>
                  <td className="num">{t.pf.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0 }}>Recent Activity <Link href="/transactions" className="muted" style={{ fontSize: "0.8rem" }}>view all</Link></h2>
          {transactions.length === 0 && <p className="muted">No transactions yet this season.</p>}
          {transactions.map((tx, i) => (
            <div className="matchup" key={i}>
              <span><Franchise f={fmap[tx.franchise]} /></span>
              <span className="badge">{tx.type}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
