interface SearchBarProps {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
}

export function SearchBar({ keyword, onKeywordChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <label htmlFor="user-search">Search</label>
      <input
        id="user-search"
        type="text"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
        placeholder="Search by name or email"
      />
    </div>
  );
}
