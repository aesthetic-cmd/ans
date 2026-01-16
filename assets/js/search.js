/**
 * Handle search functionality
 * @param {string} query - Search query
 * @param {Array} data - Navigation data
 * @param {Function} renderFunction - Function to render search results
 */
export function handleSearch(query, data, renderFunction) {
    const term = query.toLowerCase().trim();
    if (!term) {
        renderFunction(data);
        return;
    }

    const filteredData = data.map(category => {
        const filteredLinks = category.links.filter(link => 
            link.name.toLowerCase().includes(term) || 
            link.desc.toLowerCase().includes(term) ||
            category.title.toLowerCase().includes(term)
        );
        return { ...category, links: filteredLinks };
    }).filter(category => category.links.length > 0);

    renderFunction(filteredData);
}

/**
 * Set up search event listeners
 * @param {Function} handleSearchFunction - Function to handle search
 * @param {Array} data - Navigation data
 * @param {Function} renderFunction - Function to render search results
 */
export function setupSearchListeners(handleSearchFunction, data, renderFunction) {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            handleSearchFunction(e.target.value, data, renderFunction);
        });
    }

    // Search Tag Click
    document.querySelectorAll('.search-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            const text = tag.textContent;
            if (searchInput) {
                searchInput.value = text;
                handleSearchFunction(text, data, renderFunction);
            }
        });
    });
}