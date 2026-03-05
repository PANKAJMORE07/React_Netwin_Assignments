function SearchBar({ value, setValue }) {

  return (
    <input
      className="form-control mb-3"
      placeholder="Search tasks..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

export default SearchBar;