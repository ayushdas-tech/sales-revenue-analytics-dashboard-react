/**
 * Controlled filter controls for Category and Region.
 * State lives in App.jsx and flows down via props + callbacks (unidirectional data flow).
 */
export default function FiltersBar({
  categories,
  regions,
  selectedCategory,
  selectedRegion,
  onCategoryChange,
  onRegionChange,
  onResetFilters,
}) {
  const hasActiveFilter = selectedCategory !== 'All' || selectedRegion !== 'All'

  return (
    <section className="filters-bar" aria-label="Dashboard filters">
      <div className="filters-group">
        <div className="filter-field">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="region-filter">Region</label>
          <select
            id="region-filter"
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
          >
            <option value="All">All Regions</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilter && (
        <button
          type="button"
          className="btn-reset"
          onClick={onResetFilters}
        >
          Reset Filters
        </button>
      )}
    </section>
  )
}
