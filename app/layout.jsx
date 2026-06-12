import "./globals.css";
import Link from "next/link";
import { SITE_NAME, LEAGUE_ID, YEAR } from "../league.config";

export const metadata = { title: SITE_NAME, description: "Fantasy league hub powered by the MFL API" };

const NAV = [
  ["/", "Home"],
  ["/standings", "Standings"],
  ["/rosters", "Rosters"],
  ["/matchups", "Matchups"],
  ["/transactions", "Trades & Waivers"],
  ["/rankings", "Power Rankings"],
  ["/drafts", "Draft"],
  ["/records", "Records"],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <aside className="sidebar">
            <Link href="/" className="brand">{SITE_NAME}</Link>
            <nav>
              {NAV.map(([href, label]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
              <a
                href={`https://www.myfantasyleague.com/${YEAR}/home/${LEAGUE_ID}`}
                target="_blank" rel="noreferrer"
              >
                Go to MFL ↗
              </a>
            </nav>
          </aside>
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
