// DOM Elements Cache
let domElements = {};

/**
 * Initialize DOM elements cache
 */
export function initDOMCache() {
    domElements = {
        contentArea: document.getElementById('content-area'),
        searchInput: document.getElementById('search-input'),
        menuToggle: document.getElementById('menu-toggle'),
        sidebar: document.getElementById('sidebar'),
        overlay: document.getElementById('sidebar-overlay'),
        navItems: document.querySelectorAll('.nav-item')
    };
    return domElements;
}

/**
 * Log DOM elements to console for debugging
 */
export function logDOMElements() {
    console.log('DOM Elements:', domElements);
}

/**
 * Log fetched data to console for debugging
 */
export function logData(data) {
    console.log('Fetched Data:', data);
}

/**
 * Get cached DOM element
 * @param {string} elementName - Name of the DOM element to retrieve
 * @returns {HTMLElement|NodeList|null} The DOM element or null if not found
 */
export function getDOMElement(elementName) {
    return domElements[elementName] || null;
}

/**
 * Fetch navigation data from JSON file
 * @returns {Promise<Array>} Navigation data
 */
export async function fetchNavigationData() {
    try {
        // Try multiple possible paths
        const possiblePaths = [
            './data/tools.json',
            '/data/tools.json',
            '../data/tools.json',
            'data/tools.json'
        ];

        let response = null;

        for (const path of possiblePaths) {
            try {
                response = await fetch(path);
                if (response.ok) {
                    console.log('Successfully fetched data from:', path);
                    return await response.json();
                }
            } catch (e) {
                console.log(`Failed to fetch from ${path}:`, e.message);
            }
        }

        throw new Error('Failed to fetch navigation data from all paths');
    } catch (error) {
        console.error('Error fetching navigation data:', error);
        // Return default data if fetch fails
        return [
            {
                "id": "recommend",
                "title": "精选推荐",
                "icon": "star",
                "links": [
                    { "name": "Google", "url": "https://google.com", "desc": "全球最大的搜索引擎", "icon": "https://www.google.com/favicon.ico" },
                    { "name": "GitHub", "url": "https://github.com", "desc": "面向开源及私有软件项目的托管平台", "icon": "https://github.com/favicon.ico" }
                ]
            }
        ];
    }
}

/**
 * Toggle sidebar visibility
 */
export function toggleSidebar() {
    const sidebar = getDOMElement('sidebar');
    const overlay = getDOMElement('overlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('sidebar-closed');
        overlay.classList.toggle('hidden');
    }
}

/**
 * Highlight active navigation item based on scroll position
 * @param {Array} data - Navigation data
 */
export function updateNavHighlight() {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navItems = getDOMElement('navItems');
    
    if (!navItems) return;
    
    const scrollPosition = window.scrollY + 120;
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (scrollPosition >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active-nav');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active-nav');
        }
    });
}

/**
 * Set up sidebar navigation click handlers
 */
export function setupNavClickHandlers() {
    console.log('setupNavClickHandlers called');
    
    // Get all nav items directly
    const navItems = document.querySelectorAll('.nav-item');
    console.log('Found nav items:', navItems.length);
    
    if (navItems.length === 0) {
        console.error('No nav items found!');
        return;
    }
    
    navItems.forEach((item, index) => {
        console.log(`Adding click handler to nav item ${index}:`, item.textContent.trim(), 'href:', item.getAttribute('href'));
        
        item.addEventListener('click', (e) => {
            console.log('Nav item clicked!', e.target);
            
            const targetId = item.getAttribute('href').slice(1);
            console.log('Target ID:', targetId);
            
            const targetSection = document.getElementById(targetId);
            console.log('Target section found:', !!targetSection);
            
            if (targetSection) {
                console.log('Scrolling to section:', targetId, 'at position:', targetSection.offsetTop);
                
                // Close mobile sidebar if needed
                if (window.innerWidth < 768) {
                    console.log('Toggling sidebar for mobile');
                    toggleSidebar();
                }
                
                // Let the default anchor behavior work
                // Browser will handle smooth scrolling automatically with CSS
                // If needed, we can add custom scroll behavior here
            } else {
                console.error('Target section not found:', targetId);
                // Log all existing sections
                const allSections = document.querySelectorAll('section');
                console.log('Existing sections:', Array.from(allSections).map(s => s.id));
            }
        });
    });
}