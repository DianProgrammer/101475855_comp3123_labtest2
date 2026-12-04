// Make search component and get props from App
function SearchBar({ cityName, setCityName, searchCity }) {

    // Return search section
    return (
        <div className="search-bar">

            {/* Get city name from user */}
            <input
                type="text"
                placeholder="Enter city name"
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
            />

            {/* Call search function when user clicks button */}
            <button onClick={searchCity}>
                Search
            </button>

        </div>
    );
}

// Export component to use in App
export default SearchBar;