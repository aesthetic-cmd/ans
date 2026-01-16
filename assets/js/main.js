// Navigation Data
const navigationData = [
    {
        id: 'recommend',
        title: '精选推荐',
        icon: 'star',
        links: [
            { name: 'Google', url: 'https://google.com', desc: '全球最大的搜索引擎', icon: 'https://www.google.com/favicon.ico' },
            { name: 'GitHub', url: 'https://github.com', desc: '面向开源及私有软件项目的托管平台', icon: 'https://github.com/favicon.ico' },
            { name: 'YouTube', url: 'https://youtube.com', desc: '全球最大的视频分享网站', icon: 'https://www.youtube.com/favicon.ico' },
            { name: 'Notion', url: 'https://notion.so', desc: '一站式数字化协作平台', icon: 'https://www.notion.so/images/favicon.ico' },
            { name: 'Stack Overflow', url: 'https://stackoverflow.com', desc: '程序员的问答社区', icon: 'https://stackoverflow.com/favicon.ico' },
            { name: 'Wikipedia', url: 'https://wikipedia.org', desc: '自由的百科全书', icon: 'https://wikipedia.org/favicon.ico' }
        ]
    },
    {
        id: 'tools',
        title: '在线工具',
        icon: 'wrench',
        links: [
            { name: 'Canva', url: 'https://canva.com', desc: '人人都能上手的平面设计工具', icon: 'https://www.canva.com/favicon.ico' },
            { name: 'Tinypng', url: 'https://tinypng.com', desc: '智能无损图片压缩', icon: 'https://tinypng.com/images/favicon.ico' },
            { name: 'Regex101', url: 'https://regex101.com', desc: '在线正则表达式测试', icon: 'https://regex101.com/static/favicon.ico' },
            { name: 'Removebg', url: 'https://remove.bg', desc: '全自动智能抠图', icon: 'https://www.remove.bg/favicon.ico' }
        ]
    },
    {
        id: 'design',
        title: '设计资源',
        icon: 'palette',
        links: [
            { name: 'Dribbble', url: 'https://dribbble.com', desc: '设计师展示作品的社区', icon: 'https://dribbble.com/favicon.ico' },
            { name: 'Behance', url: 'https://behance.net', desc: 'Adobe旗下的设计师社区', icon: 'https://www.behance.net/favicon.ico' },
            { name: 'Unsplash', url: 'https://unsplash.com', desc: '高质量无版权图片库', icon: 'https://unsplash.com/favicon.ico' },
            { name: 'Pinterest', url: 'https://pinterest.com', desc: '视觉探索及灵感库', icon: 'https://www.pinterest.com/favicon.ico' }
        ]
    },
    {
        id: 'dev',
        title: '开发框架',
        icon: 'code',
        links: [
            { name: 'Vue.js', url: 'https://vuejs.org', desc: '渐进式 JavaScript 框架', icon: 'https://vuejs.org/logo.svg' },
            { name: 'React', url: 'https://react.dev', desc: '用于构建用户界面的库', icon: 'https://react.dev/favicon.ico' },
            { name: 'Tailwind CSS', url: 'https://tailwindcss.com', desc: '原子类优先的 CSS 框架', icon: 'https://tailwindcss.com/favicons/favicon-32x32.png' },
            { name: 'Vite', url: 'https://vitejs.dev', desc: '下一代前端开发与构建工具', icon: 'https://vitejs.dev/logo.svg' }
        ]
    },
    {
        id: 'learning',
        title: '学习平台',
        icon: 'book-open',
        links: [
            { name: 'Bilibili', url: 'https://bilibili.com', desc: '国内领先的年轻人视频社区', icon: 'https://www.bilibili.com/favicon.ico' },
            { name: 'Coursera', url: 'https://coursera.org', desc: '全球在线课程平台', icon: 'https://www.coursera.org/favicon.ico' },
            { name: 'LeetCode', url: 'https://leetcode.cn', desc: '极客程序员算法刷题平台', icon: 'https://leetcode.cn/favicon.ico' }
        ]
    },
    {
        id: 'ai',
        title: '人工智能',
        icon: 'cpu',
        links: [
            { name: 'ChatGPT', url: 'https://chat.openai.com', desc: '强大的 AI 语言模型对话', icon: 'https://chat.openai.com/favicon.ico' },
            { name: 'Midjourney', url: 'https://midjourney.com', desc: '最顶尖的 AI 绘画工具', icon: 'https://www.midjourney.com/favicon.ico' },
            { name: 'Claude', url: 'https://claude.ai', desc: 'Anthropic 开发的智能助手', icon: 'https://claude.ai/favicon.ico' },
            { name: 'Hugging Face', url: 'https://huggingface.co', desc: '机器学习社区和模型库', icon: 'https://huggingface.co/favicon.ico' }
        ]
    },
    {
        id: 'fun',
        title: '摸鱼神技',
        icon: 'gamepad-2',
        links: [
            { name: 'YouTube', url: 'https://youtube.com', desc: '全球最大的视频分享网站', icon: 'https://www.youtube.com/favicon.ico' },
            { name: 'Reddit', url: 'https://reddit.com', desc: '全球最大的社区平台', icon: 'https://www.reddit.com/favicon.ico' },
            { name: 'Twitch', url: 'https://twitch.tv', desc: '全球最大的游戏直播平台', icon: 'https://www.twitch.tv/favicon.ico' },
            { name: 'Pinterest', url: 'https://pinterest.com', desc: '视觉探索及灵感库', icon: 'https://www.pinterest.com/favicon.ico' }
        ]
    }
];

// DOM Elements
const contentArea = document.getElementById('content-area');
const searchInput = document.getElementById('search-input');
const menuToggle = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebar-overlay');
const navItems = document.querySelectorAll('.nav-item');

// Render Content
function renderContent(data) {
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

// Search Functionality
function handleSearch(query) {
    const term = query.toLowerCase().trim();
    if (!term) {
        renderContent(navigationData);
        return;
    }

    const filteredData = navigationData.map(category => {
        const filteredLinks = category.links.filter(link =>
            link.name.toLowerCase().includes(term) ||
            link.desc.toLowerCase().includes(term) ||
            category.title.toLowerCase().includes(term)
        );
        return { ...category, links: filteredLinks };
    }).filter(category => category.links.length > 0);

    renderContent(filteredData);
}

// Sidebar Controls
function toggleSidebar() {
    if (sidebar && overlay) {
        sidebar.classList.toggle('sidebar-closed');
        overlay.classList.toggle('hidden');
    }
}

// Navigation Highlight based on scroll position
function updateNavHighlight() {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY >= sectionTop - 120) {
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

// Event Listeners
if (menuToggle) {
    menuToggle.addEventListener('click', toggleSidebar);
}

if (overlay) {
    overlay.addEventListener('click', toggleSidebar);
}

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        handleSearch(e.target.value);
    });
}

// Search Tag Click
document.querySelectorAll('.search-tag').forEach(tag => {
    tag.addEventListener('click', () => {
        const text = tag.textContent;
        if (searchInput) {
            searchInput.value = text;
            handleSearch(text);
        }
    });
});

// Scroll event for nav highlighting
window.addEventListener('scroll', updateNavHighlight);

// Initialize app when DOM is ready
function initApp() {
    console.log('Initializing app...');

    // Re-get nav items after DOM is fully loaded
    const navItems = document.querySelectorAll('.nav-item');
    console.log('Found nav items:', navItems.length);

    // Re-setup navigation click handlers
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const targetId = item.getAttribute('href').slice(1);
            console.log('Nav clicked, target ID:', targetId);

            const targetSection = document.getElementById(targetId);
            console.log('Target section found:', !!targetSection);

            if (targetSection) {
                console.log('Scrolling to section...');
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                console.error('Target section not found:', targetId);
                // Log all available sections
                const allSections = document.querySelectorAll('section');
                console.log('Available sections:', Array.from(allSections).map(s => s.id));
            }

            // Close mobile sidebar if needed
            if (window.innerWidth < 768) {
                toggleSidebar();
            }
        });
    });

    // Initial Render
    console.log('Rendering content...');
    renderContent(navigationData);

    if (window.lucide) {
        lucide.createIcons();
    }

    console.log('App initialized successfully!');
    console.log('Total categories:', navigationData.length);
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
