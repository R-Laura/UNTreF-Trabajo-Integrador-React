export default function MoviesCount({ count }) {
  return (
    <p id="resultsCount" className="results-count" style={{ display: "block" }}>
      Se encontraron {count} resultado{count !== 1 ? "s" : ""}
    </p>
  )
}
