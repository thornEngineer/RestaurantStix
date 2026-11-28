import type { SearchResultsProps } from "./SearchResult.interface";
import "./SearchResults.scss";

const SearchResults = ({ results, onSelect }: SearchResultsProps) => {
  return (
    <div className="search_results">
      {results.length > 0 ? (
        results.map((result) => (
          <button
            key={`${result.type}-${result.id}`}
            className="search_results_item"
            type="button"
            onClick={() => onSelect(result)}
          >
            <div className="search_results_information">
              <span className="search_results_type">{result.type}</span>

              <h4>{result.title}</h4>

              <p>{result.description}</p>
            </div>
          </button>
        ))
      ) : (
        <div className="search_results_empty">No results found</div>
      )}
    </div>
  );
};

export default SearchResults;
