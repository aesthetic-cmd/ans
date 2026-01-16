import {
    initDOMCache,
    getDOMElement,
    fetchNavigationData,
    toggleSidebar,
    updateNavHighlight,
    setupNavClickHandlers,
    logDOMElements
} from './utils.js';

import { handleSearch, setupSearchListeners } from './search.js';

// Global navigation data
let navigationData = [];

/**
 * Render content sections from navigation data
 * @param {Array} data - Navigation data to render
 */
function renderContent(data) {
    const contentArea = getDOMElement('content-area');
    if (!contentArea) return;
    
    contentArea.innerHTML = '';
    
    data.forEach(category => {
        const section = document.createElement('section');
        section.id = category.id;
        section.className = 'scroll-mt-24';
        
        section.innerHTML = `
            <div class="flex items-center gap-2 mb-6 border-l-4 border-blue-500 pl-4">
                <i data-lucide="${category.icon}" class="w-5 h-5 text-slate-800"></i>
                <h2 class="text-xl font-bold text-slate-800">${category.title}</h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                ${category.links.map(link => `
                    <a href="${link.url}" target="_blank" class="card-hover bg-white p-4 rounded-xl border border-slate-100 flex items-start gap-4 group">
                        <div class="w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden bg-slate-50 flex items-center justify-center border border-slate-100 p-2">
                            <img src="${link.icon}" alt="${link.name}" class="w-full h-full object-contain" onerror="this.src='https://ui-avatars.com/api/?name=${link.name}&background=random'">
                        </div>
                        <div class="flex-1 min-w-0">
                            <h3 class="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors mb-1 truncate">${link.name}</h3>
                            <p class="text-xs text-slate-500 line-clamp-2 leading-relaxed">${link.desc}</p>
                        </div>
                    </a>
                `).join('')}
            </div>
        `;
        contentArea.appendChild(section);
    });
    
    // Initialize icons for new elements
    if (window.lucide) {
        lucide.createIcons();
    }
}

/**
 * Initialize application
 */
async function initApp() {
    console.log('========================================');
    console.log('APP INITIALIZATION STARTED');
    console.log('========================================');
    
    // Initialize DOM cache
    console.log('1. Initializing DOM cache...');
    initDOMCache();
    
    // Log DOM elements
    console.log('2. Logging DOM elements...');
    logDOMElements();
    
    // Fetch navigation data
    console.log('3. Fetching navigation data...');
    try {
        const fetchedData = await fetchNavigationData();
        navigationData = fetchedData;
        console.log('Data fetched successfully:', navigationData);
    } catch (error) {
        console.error('Error fetching data:', error);
        // Fallback data already set
        console.log('Using fallback data');
    }
    
    // Render initial content
    console.log('Rendering content...');
    renderContent(navigationData);
    
    // Set up event listeners
    console.log('Setting up event listeners...');
    setupEventListeners();
    
    // Initialize icons
    if (window.lucide) {
        lucide.createIcons();
    }
    
    console.log('App initialization complete!');
    console.log('========================================');
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Sidebar toggle
    const menuToggle = getDOMElement('menuToggle');
    const overlay = getDOMElement('overlay');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleSidebar);
    }
    
    if (overlay) {
        overlay.addEventListener('click', toggleSidebar);
    }
    
    // Search functionality
    setupSearchListeners(handleSearch, navigationData, renderContent);
    
    // Navigation click handlers
    setupNavClickHandlers();
    
    // Scroll event for nav highlighting
    window.addEventListener('scroll', updateNavHighlight);
}

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}