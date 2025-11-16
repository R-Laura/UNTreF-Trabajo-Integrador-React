import Filters from "../components/Filters";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import MoviesSection from "../components/MoviesSection";
import FilterProvider from "../context/FilterProvider";

export default function Home() {
  return (
    <>
      <Header />
      <FilterProvider>
        <main>
          <section className="search-filters-section">
            <SearchBar />
            <Filters />
            <div id="resultsCount" className="results-count">
            </div>
          </section>
          <MoviesSection />
        </main>
      </FilterProvider>
    </>
  )
}
