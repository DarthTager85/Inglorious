import { getTransactions, getFranchiseMap, getPlayersMap, fmtPlayerName } from "../../lib/mfl";
import Franchise from "../../components/Franchise";
import ErrorCard from "../../components/ErrorCard";

export const revalidate = 300;
export const metadata = { title: "Trades & Waivers" };

function describe(tx, players) {
  const names = (ids) =>
    String(ids || "")
      .split(",")
      .filter((x) => x && /^\d+$/.test(x))
      .map((id) => fmtPlayerName(players[id]))
      .join(", ");

  if (tx.type === "TRADE") {
    return `Sent: ${names(tx.franchise1_gave_up) || "—"} · Received: ${names(tx.franchise2_gave_up) || "—"}`;
  }
  const t = tx.transaction || "";
  const [added, dropped] = t.split("|");
  const parts = [];
  if (names(added)) parts.push(`Added ${names(added)}`);
  if (names(dropped)) parts.push(`Dropped ${names(dropped)}`);
  return parts.join(" · ") || t;
}

export default async function Transactions() {
  let txs, fmap, players;
  try {
    [txs, fmap, players] = await Promise.all([getTransactions(100), getFranchiseMap(), getPlayersMap()]);
  } catch (e) {
    return (<><h1>Trades &amp; Waivers</h1><ErrorCard error={e} /></>);
  }

  return (
    <>
      <h1>Trades &amp; Waivers</h1>
      <div className="card">
        {txs.length === 0 && <p className="muted">No transactions yet this season.</p>}
        <table>
          <thead><tr><th>Date</th><th>Team</th><th>Type</th><th>Details</th></tr></thead>
          <tbody>
            {txs.map((tx, i) => (
              <tr key={i}>
                <td className="muted">{tx.timestamp ? new Date(Number(tx.timestamp) * 1000).toLocaleDateString() : "—"}</td>
                <td><Franchise f={fmap[tx.franchise]} /></td>
                <td><span className="badge">{tx.type}</span></td>
                <td className="muted">{describe(tx, players)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
