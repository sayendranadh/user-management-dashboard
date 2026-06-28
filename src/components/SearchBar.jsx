import { Search, X } from 'lucide-react';

function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar">
      <Search size={19} aria-hidden="true" />
      <span className="sr-only">Search users</span>
      <input
        type="search"
        value={value}
        placeholder="Search first name, last name, or email"
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button className="icon-button" type="button" aria-label="Clear search" onClick={() => onChange('')}>
          <X size={17} />
        </button>
      )}
    </label>
  );
}

export default SearchBar;
