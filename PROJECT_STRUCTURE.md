# AI 导航站项目目录结构

## 项目概览
本项目是一个专注于AI工具/AI资源/学习网站的导航站，采用静态站技术栈，支持响应式设计和快速搜索功能。

## 完整目录结构

```
ai-nav-simple2/
├── index.html              # 首页（主入口）
├── README.md              # 项目说明文档
├── PROJECT_STRUCTURE.md   # 项目结构说明
├── categories/            # 分类页面目录
│   ├── writing.html       # AI写作工具分类页
│   ├── image.html         # AI绘画工具分类页
│   ├── coding.html        # AI编程工具分类页
│   ├── office.html        # AI办公工具分类页
│   ├── video.html         # AI视频工具分类页
│   ├── learning.html      # AI学习资源分类页
│   └── index.html         # 分类页索引
├── assets/                # 静态资源目录
│   ├── css/               # 样式文件目录
│   │   ├── main.css       # 主样式文件
│   │   ├── responsive.css # 响应式设计样式
│   │   └── components.css # 组件样式
│   ├── js/                # JavaScript文件目录
│   │   ├── app.js         # 主应用逻辑（当前项目已实现）
│   │   ├── search.js      # 搜索功能模块
│   │   ├── filter.js      # 筛选功能模块
│   │   ├── utils.js       # 工具函数库
│   │   └── vendors/       # 第三方库
│   │       └── lucide.min.js # 图标库（当前项目已引用CDN）
│   ├── images/            # 图片资源目录
│   │   ├── logos/         # 工具/网站Logo
│   │   ├── icons/         # 功能图标
│   │   └── banners/       # 横幅图片
│   └── fonts/             # 字体资源目录
├── data/                  # 数据文件目录
│   ├── tools.json         # AI工具数据（当前项目数据在app.js中）
│   ├── categories.json    # 分类信息数据
│   └── tags.json          # 标签数据
├── docs/                  # 文档目录
│   ├── installation.md    # 安装指南
│   ├── usage.md           # 使用说明
│   └── contributing.md    # 贡献指南
└── deploy/                # 部署相关文件
    ├── netlify.toml       # Netlify部署配置
    ├── vercel.json        # Vercel部署配置
    └── .github/           # GitHub Actions配置
        └── workflows/     # GitHub工作流
            └── deploy.yml # 部署工作流配置
```

## 目录说明

### 根目录
- **index.html**: 项目主入口文件，包含页面结构和基本布局
- **README.md**: 项目说明文档，包含项目介绍、特性、技术栈和快速开始指南
- **PROJECT_STRUCTURE.md**: 项目结构说明文档

### categories/ 目录
包含各个AI工具分类的独立页面，方便用户直接访问特定分类的工具列表，同时有利于SEO优化。

### assets/ 目录
存放项目所需的所有静态资源文件：
- **css/**: 样式文件，采用Tailwind CSS（当前项目已引用CDN）
- **js/**: JavaScript文件，包含应用逻辑和功能模块
- **images/**: 图片资源，包括工具Logo、功能图标和横幅图片
- **fonts/**: 自定义字体文件

### data/ 目录
存放项目的数据文件：
- **tools.json**: 所有AI工具的详细信息，包括名称、分类、描述、URL和标签
- **categories.json**: 分类信息，包括分类名称、描述和图标
- **tags.json**: 标签数据，用于快速搜索和筛选

### docs/ 目录
项目文档目录，包含安装指南、使用说明和贡献指南等。

### deploy/ 目录
部署相关配置文件，支持Netlify、Vercel和GitHub Pages等多种部署方式。

## 技术栈实现

1. **前端框架**: 原生HTML/CSS/JavaScript
2. **CSS框架**: Tailwind CSS（当前项目已引用CDN）
3. **搜索功能**: 原生JavaScript实现（当前项目已实现），支持关键词搜索
4. **图标库**: Lucide Icons（当前项目已引用CDN）
5. **响应式设计**: 媒体查询实现，适配移动端和桌面端
6. **静态部署**: 支持Vercel、Netlify、GitHub Pages等平台

## 功能模块划分

1. **导航模块**: 侧边栏导航，支持分类浏览
2. **搜索模块**: 实时搜索功能，支持工具名称和描述搜索
3. **内容展示模块**: 工具卡片展示，包含名称、描述、链接和图标
4. **筛选模块**: 标签筛选功能，支持按标签快速查找工具
5. **响应式模块**: 适配不同屏幕尺寸的布局调整

## 项目扩展建议

1. **添加新分类**: 在categories/目录下创建新的分类页面，在data/categories.json中添加分类信息
2. **添加新工具**: 在data/tools.json中添加工具数据
3. **扩展搜索功能**: 集成Fuse.js实现更强大的搜索功能
4. **添加AI辅助生成**: 集成AI API实现工具简介自动生成
5. **添加用户功能**: 实现工具收藏、点赞等用户交互功能

## 部署方式

1. **本地预览**: 直接用浏览器打开index.html或使用`npx serve .`
2. **静态部署**: 部署到Vercel、Netlify或GitHub Pages等平台

---

**项目结构说明**: 本目录结构基于README.md中的描述和当前项目的实际实现，包含了所有关键组件和功能模块，便于项目的维护和扩展。