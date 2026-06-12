import { getStandings, getFranchiseMap } from "../../lib/mfl";
import Franchise from "../../components/Franchise";
import ErrorCard from "../../components/ErrorCard";

export const revalidate = 300;
export const metadata = { title: "Standings" };

export default async function Standings() {
  let standings, fmap;
  try {
    [standings, fmap] = await Promise.all([getStandings(), getFranchiseMap()]);
  } catch (e) {
    return (<><h1>Standings</h1><ErrorCard error={e} /></>);
  }

  const sorted = [...standings].sort((a, b) => {
    const wp = (f) => {
      const w = +f.h2hw || 0, l = +f.h2hl || 0, t = +f.h2ht || 0;
      return w + l + t ? (w + 0.5 * t) / (w + l + t) : 0;
    };
    return wp(b) - wp(a) || (+b.pf || 0) - (+a.pf || 0);
  });

  return (
    <>
      <h1>Standings</h1>
      <div className="card">
        <table>
          <thead>
            <tr><th>#</th><th>Team</th><th className="num">W</th><th className="num">L</th><th className="num">T</th><th className="num">PF</th><th className="num">PA</th></tr>
          </thead>
          <tbody>
            {sorted.map((f, i) => (
              <tr key={f.id}>
                <td>{i + 1}</td>
                <td><Franchise f={fmap[f.id]} /></td>
                <td className="num">{f.h2hw || 0}</td>
                <td className="num">{f.h2hl || 0}</td>
                <td className="num">{f.h2ht || 0}</td>
                <td className="num">{(+f.pf || 0).toFixed(1)}</td>
                <td className="num">{(+f.pa || 0).toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
