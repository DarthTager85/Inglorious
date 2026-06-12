import { getRosters, getFranchiseMap, getPlayersMap, fmtPlayerName, arr } from "../../lib/mfl";
import Franchise from "../../components/Franchise";
import ErrorCard from "../../components/ErrorCard";

export const revalidate = 600;
export const metadata = { title: "Rosters" };

const POS_ORDER = { QB: 0, RB: 1, WR: 2, TE: 3, PK: 4, Def: 5, DEF: 5 };

export default async function Rosters() {
  let rosters, fmap, players;
  try {
    [rosters, fmap, players] = await Promise.all([getRosters(), getFranchiseMap(), getPlayersMap()]);
  } catch (e) {
    return (<><h1>Rosters</h1><ErrorCard error={e} /></>);
  }

  return (
    <>
      <h1>Rosters</h1>
      <div className="grid2">
        {rosters.map((fr) => {
          const ps = arr(fr.player)
            .map((rp) => ({ ...rp, info: players[rp.id] }))
            .sort((a, b) => (POS_ORDER[a.info?.position] ?? 9) - (POS_ORDER[b.info?.position] ?? 9));
          return (
            <div className="card" key={fr.id}>
              <h2 style={{ marginTop: 0 }}><Franchise f={fmap[fr.id]} /></h2>
              <table>
                <thead><tr><th>Pos</th><th>Player</th><th>Team</th><th>Status</th></tr></thead>
                <tbody>
                  {ps.map((p) => (
                    <tr key={p.id}>
                      <td>{p.info?.position || "—"}</td>
                      <td>{fmtPlayerName(p.info)}</td>
                      <td>{p.info?.team || "FA"}</td>
                      <td><span className="badge">{p.status || "roster"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </>
  );
}
