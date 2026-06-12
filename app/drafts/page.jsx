import { getDraftResults, getFranchiseMap, getPlayersMap, fmtPlayerName, arr } from "../../lib/mfl";
import Franchise from "../../components/Franchise";
import ErrorCard from "../../components/ErrorCard";

export const revalidate = 3600;
export const metadata = { title: "Draft" };

export default async function Drafts() {
  let draft, fmap, players;
  try {
    [draft, fmap, players] = await Promise.all([getDraftResults(), getFranchiseMap(), getPlayersMap()]);
  } catch (e) {
    return (<><h1>Draft</h1><ErrorCard error={e} /></>);
  }

  const units = arr(draft);
  const picks = units.flatMap((u) => arr(u.draftPick));

  return (
    <>
      <h1>Draft Results</h1>
      <div className="card">
        {picks.length === 0 && <p className="muted">No draft results available for this season.</p>}
        {picks.length > 0 && (
          <table>
            <thead><tr><th>Rd</th><th>Pick</th><th>Team</th><th>Player</th><th>Pos</th></tr></thead>
            <tbody>
              {picks.map((p, i) => {
                const info = players[p.player];
                return (
                  <tr key={i}>
                    <td>{p.round}</td>
                    <td>{p.pick}</td>
                    <td><Franchise f={fmap[p.franchise]} /></td>
                    <td>{p.player && p.player !== "----" ? fmtPlayerName(info) : <span className="muted">—</span>}</td>
                    <td>{info?.position || ""}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
