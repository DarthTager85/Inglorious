export default function ErrorCard({ error }) {
  return (
    <div className="error">
      <strong>Couldn&apos;t load data from MFL.</strong>
      <p className="muted" style={{ marginTop: "0.5rem" }}>{String(error?.message || error)}</p>
      <p style={{ marginTop: "0.5rem" }}>
        If the league is private, generate an API key on MFL (API → API Info) and set it in
        <code> league.config.js</code> or the <code>MFL_APIKEY</code> environment variable.
      </p>
    </div>
  );
}
