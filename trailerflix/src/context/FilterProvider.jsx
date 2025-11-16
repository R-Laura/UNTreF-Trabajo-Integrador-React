import useFilterMovies from "../hooks/useFilterMovies"
import { FilterContext } from "./FilterContext"

export default function FilterProvider({ children }) {
  const filters = useFilterMovies()
  return (
    <FilterContext.Provider value={filters}>
      {children}
    </FilterContext.Provider >
  )
}
