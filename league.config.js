// League configuration — edit these values for your league
export const LEAGUE_ID = "12691";
export const YEAR = "2026";
// Optional: if your league lives on a specific MFL host (e.g. "www46"), set it here.
// Leave as "api" unless you hit issues — api.myfantasyleague.com redirects automatically.
export const MFL_HOST = "api";
// Optional: for private leagues, create an API key at
// https://api.myfantasyleague.com/{year}/api_info and paste it here (or set env MFL_APIKEY)
export const API_KEY = process.env.MFL_APIKEY || "";

export const SITE_NAME = "MFL League Hub";
export const WELCOME_TEXT =
  "Welcome to the league home page. Standings, rosters, matchups, trades and more — pulled live from MyFantasyLeague.";
