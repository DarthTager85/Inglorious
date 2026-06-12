import { LEAGUE_ID, YEAR, MFL_HOST, API_KEY } from "../league.config";

const BASE = `https://${MFL_HOST}.myfantasyleague.com/${YEAR}/export`;

async function mfl(type, params = {}, revalidate = 300) {
  const qs = new URLSearchParams({ TYPE: type, L: LEAGUE_ID, JSON: "1", ...params });
  if (API_KEY) qs.set("APIKEY", API_KEY);
  const url = `${BASE}?${qs.toString()}`;
  const res = await fetch(url, {
    next: { revalidate },
    headers: { "User-Agent": "mfl-league-site/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`MFL ${type} request failed: ${res.status}`);
  const data = await res.json();
  if (data.error) throw new Error(`MFL ${type}: ${data.error.$t || JSON.stringify(data.error)}`);
  return data;
}

// Always return arrays even when MFL returns a single object
export const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);

export async function getLeague() {
  const d = await mfl("league", {}, 3600);
  return d.league;
}

export async function getStandings() {
  const d = await mfl("leagueStandings");
  return arr(d.leagueStandings?.franchise);
}

export async function getRosters() {
  const d = await mfl("rosters");
  return arr(d.rosters?.franchise);
}

export async function getTransactions(count = 50) {
  const d = await mfl("transactions", { COUNT: String(count) });
  return arr(d.transactions?.transaction);
}

export async function getSchedule() {
  const d = await mfl("schedule", {}, 3600);
  return arr(d.schedule?.weeklySchedule);
}

export async function getWeeklyResults(week) {
  const d = await mfl("weeklyResults", { W: String(week) });
  return d.weeklyResults;
}

export async function getDraftResults() {
  const d = await mfl("draftResults", {}, 3600);
  return d.draftResults?.draftUnit;
}

let _playersCache = null;
export async function getPlayersMap() {
  if (_playersCache) return _playersCache;
  const d = await mfl("players", {}, 86400);
  const map = {};
  for (const p of arr(d.players?.player)) map[p.id] = p;
  _playersCache = map;
  return map;
}

export async function getFranchiseMap() {
  const league = await getLeague();
  const map = {};
  for (const f of arr(league?.franchises?.franchise)) map[f.id] = f;
  return map;
}

// Power rankings: blend of win% and points-for, normalized
export function powerRankings(standings) {
  const teams = standings.map((f) => {
    const w = Number(f.h2hw || 0), l = Number(f.h2hl || 0), t = Number(f.h2ht || 0);
    const games = w + l + t;
    const winPct = games ? (w + 0.5 * t) / games : 0;
    return { id: f.id, w, l, t, winPct, pf: Number(f.pf || 0), pa: Number(f.pa || 0) };
  });
  const maxPf = Math.max(...teams.map((t) => t.pf), 1);
  return teams
    .map((t) => ({ ...t, score: 0.6 * t.winPct + 0.4 * (t.pf / maxPf) }))
    .sort((a, b) => b.score - a.score);
}

export function fmtPlayerName(p) {
  if (!p) return "Unknown Player";
  // MFL stores names as "Last, First"
  const [last, first] = (p.name || "").split(", ");
  return first ? `${first} ${last}` : p.name;
}
